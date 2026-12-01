// POST /api/chat — portfolio assistant.
// Runs as a Vercel serverless function in production and through a Vite
// middleware during `npm run dev` (see vite.config.js).
//
// Body:    { messages: [{ role: 'user' | 'assistant', content: string }, ...] }
// Returns: a plain-text stream of the assistant's reply.
//
// Env vars: GROQ_API_KEY (required), GROQ_MODEL (optional).

import { SYSTEM_PROMPT } from './_knowledge.js';

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
// Tried in order; if Groq retires one (404), the next is used.
const FALLBACK_MODELS = ['openai/gpt-oss-120b', 'openai/gpt-oss-20b'];
const MAX_MESSAGES = 10;
const MAX_CHARS = 800;
const RATE_LIMIT = 20;               // requests…
const RATE_WINDOW_MS = 10 * 60_000;  // …per 10 minutes per IP (best effort, per instance)

const hits = new Map();

const rateLimited = (ip) => {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.reset) {
    hits.set(ip, { count: 1, reset: now + RATE_WINDOW_MS });
    if (hits.size > 5000) hits.clear();
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT;
};

const sendJson = (res, status, data) => {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
};

const readBody = async (req) => {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 50_000) throw new Error('Body too large');
  }
  return JSON.parse(raw || '{}');
};

export const cleanMessages = (input) => {
  if (!Array.isArray(input)) return [];
  return input
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_CHARS) }))
    .filter((m) => m.content)
    .slice(-MAX_MESSAGES);
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'method_not_allowed' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return sendJson(res, 503, { error: 'not_configured' });

  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  if (rateLimited(ip)) return sendJson(res, 429, { error: 'rate_limited' });

  let body;
  try {
    body = await readBody(req);
  } catch {
    return sendJson(res, 400, { error: 'bad_request' });
  }
  const messages = cleanMessages(body.messages);
  if (!messages.length || messages[messages.length - 1].role !== 'user') {
    return sendJson(res, 400, { error: 'bad_request' });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25_000);

  try {
    const models = [...new Set([process.env.GROQ_MODEL, ...FALLBACK_MODELS].filter(Boolean))];
    let upstream;
    for (const model of models) {
      const isReasoning = model.includes('gpt-oss') || model.includes('qwen3');
      upstream = await fetch(GROQ_URL, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          model,
          messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
          temperature: 0.4,
          max_completion_tokens: isReasoning ? 1200 : 500,
          ...(isReasoning ? { reasoning_effort: 'low' } : {}),
          stream: true,
        }),
      });
      if (upstream.ok) break;
      const detail = await upstream.text().catch(() => '');
      console.error('Groq error', model, upstream.status, detail.slice(0, 300));
      if (upstream.status !== 404 && upstream.status !== 400) break;
    }

    if (!upstream?.ok || !upstream.body) {
      return sendJson(res, 502, { error: 'upstream_error' });
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('X-Accel-Buffering', 'no');

    const reader = upstream.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop();
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith('data:')) continue;
        const data = trimmed.slice(5).trim();
        if (data === '[DONE]') continue;
        try {
          const delta = JSON.parse(data).choices?.[0]?.delta?.content;
          if (delta) res.write(delta);
        } catch { /* ignore keep-alive / partial lines */ }
      }
    }
    res.end();
  } catch (err) {
    console.error('Chat handler failed', err?.name || err);
    if (!res.headersSent) return sendJson(res, 502, { error: 'upstream_error' });
    res.end();
  } finally {
    clearTimeout(timeout);
  }
}
