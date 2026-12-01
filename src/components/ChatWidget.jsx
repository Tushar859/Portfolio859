import { useEffect, useRef, useState, Fragment } from 'react';
import { FiX, FiSend, FiRotateCcw, FiMessageCircle } from 'react-icons/fi';

const EMAIL = 'mishrat859@gmail.com';

const SUGGESTIONS = [
  'What has Tushar built with RAG?',
  'Tell me about InterviewAI',
  "What's his tech stack?",
  'Is he a fit for SDE or GenAI roles?',
];

const WELCOME = {
  role: 'assistant',
  content: "Hi! I'm Tushar's AI assistant. Ask me anything about his projects, skills, education or how to reach him.",
};

const ERRORS = {
  not_configured: `The AI assistant is offline right now. You can download Tushar's resume from the top of the page or email him at ${EMAIL}.`,
  rate_limited: `That's a lot of questions! Please wait a few minutes, or email Tushar directly at ${EMAIL}.`,
  default: `Sorry, I couldn't reach the AI just now. Please try again, or email Tushar at ${EMAIL}.`,
};

/* ---------- tiny, safe markdown renderer (bold, links, lists) ---------- */
const TOKEN = /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|\*\*[^*]+\*\*|https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+)/g;
const MD_LINK = /^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/;

const Inline = ({ text }) =>
  text.split(TOKEN).map((part, i) => {
    if (!part) return null;
    const md = part.match(MD_LINK);
    if (md) return <a key={i} href={md[2]} target="_blank" rel="noopener noreferrer">{md[1].replace(/\*\*/g, '')}</a>;
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}><Inline text={part.slice(2, -2)} /></strong>;
    if (/^https?:\/\//.test(part)) {
      const url = part.replace(/[.,]+$/, '');
      const tail = part.slice(url.length);
      return (
        <Fragment key={i}>
          <a href={url} target="_blank" rel="noopener noreferrer">{url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</a>{tail}
        </Fragment>
      );
    }
    if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(part)) {
      const mail = part.replace(/\.+$/, '');
      return <Fragment key={i}><a href={`mailto:${mail}`}>{mail}</a>{part.slice(mail.length)}</Fragment>;
    }
    return <Fragment key={i}>{part}</Fragment>;
  });

const Markdown = ({ text }) => {
  const blocks = [];
  let list = null;
  text.split('\n').forEach((raw) => {
    const line = raw.trim();
    const item = line.match(/^(?:[-*•]|\d+\.)\s+(.*)/);
    if (item) {
      if (!list) { list = []; blocks.push({ type: 'ul', items: list }); }
      list.push(item[1]);
    } else {
      list = null;
      if (line) blocks.push({ type: 'p', text: line.replace(/^#+\s*/, '') });
    }
  });
  return blocks.map((b, i) =>
    b.type === 'ul'
      ? <ul key={i}>{b.items.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ul>
      : <p key={i}><Inline text={b.text} /></p>
  );
};

/* ---------- widget ---------- */
const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const abortRef = useRef(null);

  const send = async (text) => {
    const question = text.trim();
    if (!question || busy) return;
    const history = [...messages, { role: 'user', content: question }];
    setMessages([...history, { role: 'assistant', content: '', pending: true }]);
    setInput('');
    setBusy(true);

    const update = (content, extra = {}) =>
      setMessages((prev) => {
        const next = prev.slice();
        next[next.length - 1] = { role: 'assistant', content, ...extra };
        return next;
      });

    try {
      abortRef.current = new AbortController();
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: abortRef.current.signal,
        body: JSON.stringify({
          messages: history.filter((m) => m !== WELCOME && !m.error).map(({ role, content }) => ({ role, content })),
        }),
      });
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({}));
        update(ERRORS[data.error] || ERRORS.default, { error: true });
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let answer = '';
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        update(answer, { pending: true });
      }
      update(answer.trim() || ERRORS.default, answer.trim() ? {} : { error: true });
    } catch (err) {
      if (err.name !== 'AbortError') update(ERRORS.default, { error: true });
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  };

  const reset = () => {
    abortRef.current?.abort();
    setMessages([WELCOME]);
    setBusy(false);
  };

  // open from anywhere: window.dispatchEvent(new CustomEvent('open-chat', { detail: 'question?' }))
  useEffect(() => {
    const onOpen = (e) => {
      setOpen(true);
      if (typeof e.detail === 'string') setTimeout(() => send(e.detail), 250);
    };
    window.addEventListener('open-chat', onOpen);
    return () => window.removeEventListener('open-chat', onOpen);
  });

  useEffect(() => {
    if (!open) return undefined;
    const t = setTimeout(() => inputRef.current?.focus(), 200);
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { clearTimeout(t); window.removeEventListener('keydown', onKey); };
  }, [open]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  const showSuggestions = messages.length === 1;

  return (
    <>
      <button
        className={`chat-launcher ${open ? 'hidden' : ''}`}
        onClick={() => setOpen(true)}
        aria-label="Ask Tushar's AI assistant"
        aria-expanded={open}
      >
        <span className="chat-launcher-ico"><FiMessageCircle /></span>
        <span className="chat-launcher-text">Ask my AI</span>
      </button>

      <section className={`chat-panel ${open ? 'open' : ''}`} role="dialog" aria-label="Chat with Tushar's AI assistant" aria-hidden={!open}>
        <header className="chat-head">
          <div className="chat-avatar">TM<i /></div>
          <div className="chat-title">
            <b>Tushar's AI</b>
            <span>Answers from his resume · powered by Groq</span>
          </div>
          <button className="chat-icon-btn" onClick={reset} aria-label="Start a new chat" title="New chat" tabIndex={open ? 0 : -1}><FiRotateCcw /></button>
          <button className="chat-icon-btn" onClick={() => setOpen(false)} aria-label="Close chat" tabIndex={open ? 0 : -1}><FiX /></button>
        </header>

        <div className="chat-list" ref={listRef} aria-live="polite">
          {messages.map((m, i) => (
            <div key={i} className={`chat-msg ${m.role} ${m.error ? 'error' : ''}`}>
              {m.role === 'assistant' && m.pending && !m.content
                ? <span className="typing"><i /><i /><i /></span>
                : m.role === 'assistant' ? <Markdown text={m.content} /> : m.content}
            </div>
          ))}
          {showSuggestions && (
            <div className="chat-suggest">
              {SUGGESTIONS.map((s) => (
                <button key={s} onClick={() => send(s)} tabIndex={open ? 0 : -1}>{s}</button>
              ))}
            </div>
          )}
        </div>

        <form className="chat-input" onSubmit={(e) => { e.preventDefault(); send(input); }}>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about Tushar's work…"
            maxLength={500}
            aria-label="Your question"
            tabIndex={open ? 0 : -1}
          />
          <button type="submit" disabled={busy || !input.trim()} aria-label="Send" tabIndex={open ? 0 : -1}><FiSend /></button>
        </form>
        <p className="chat-note">AI can make mistakes. Check the resume for details.</p>
      </section>
    </>
  );
};

export default ChatWidget;
