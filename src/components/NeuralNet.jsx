import { useEffect, useRef } from 'react';

/**
 * Animated "neural network" of skills drawn on a 2D canvas.
 * Nodes drift slowly, link up when close, and signals travel along the links.
 * The cursor gently pushes nodes away and lights up the ones nearby.
 */
const LABELS = ['React', 'Node.js', 'LangChain', 'RAG', 'FAISS', 'Gemini', 'MongoDB', 'Python', 'LLMs', 'Express'];
const TEAL = [45, 212, 191];
const VIOLET = [167, 139, 250];

const rand = (a, b) => a + Math.random() * (b - a);
const mix = (c1, c2, t) => c1.map((v, i) => Math.round(v + (c2[i] - v) * t));
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

const NeuralNet = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true, last = performance.now(), spawnTimer = 0;
    const mouse = { x: -9999, y: -9999 };

    const nodes = [];
    LABELS.forEach((label, i) => {
      const angle = (i / LABELS.length) * Math.PI * 2 + rand(-0.25, 0.25);
      const radius = rand(0.2, 0.34);
      nodes.push({
        x: 0.5 + Math.cos(angle) * radius,
        y: 0.5 + Math.sin(angle) * radius,
        vx: rand(-1, 1) * 0.008, vy: rand(-1, 1) * 0.008,
        r: 3.2, label, c: mix(TEAL, VIOLET, i / LABELS.length), glow: 0,
      });
    });
    for (let i = 0; i < 34; i++) {
      nodes.push({
        x: rand(0.08, 0.92), y: rand(0.12, 0.88),
        vx: rand(-1, 1) * 0.012, vy: rand(-1, 1) * 0.012,
        r: rand(1.1, 2.1), c: mix(TEAL, VIOLET, Math.random()), glow: 0,
      });
    }
    const pulses = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const linkDist = () => Math.min(w, h) * 0.3;

    const drawLabel = (n, px, py) => {
      ctx.font = '500 12px Inter, system-ui, sans-serif';
      const tw = ctx.measureText(n.label).width;
      const bw = tw + 18, bh = 24;
      const bx = px - bw / 2, by = py - bh - 10;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 8);
      ctx.fillStyle = `rgba(12,14,20,${0.75 + n.glow * 0.2})`;
      ctx.fill();
      ctx.strokeStyle = rgba(n.c, 0.25 + n.glow * 0.6);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = `rgba(238,240,246,${0.75 + n.glow * 0.25})`;
      ctx.textBaseline = 'middle';
      ctx.fillText(n.label, bx + 9, by + bh / 2 + 0.5);
    };

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, w, h);
      const D = linkDist();

      // move
      for (const n of nodes) {
        if (!reduce) {
          n.x += n.vx * dt * 6; n.y += n.vy * dt * 6;
          if (n.x < 0.06 || n.x > 0.94) n.vx *= -1;
          if (n.y < 0.12 || n.y > 0.9) n.vy *= -1;
        }
        const px = n.x * w, py = n.y * h;
        const md = Math.hypot(px - mouse.x, py - mouse.y);
        const target = md < 140 ? 1 - md / 140 : 0;
        n.glow += (target - n.glow) * 0.1;
        if (md < 90 && md > 0.1 && !reduce) {
          n.x += ((px - mouse.x) / md) * 0.0009;
          n.y += ((py - mouse.y) / md) * 0.0009;
        }
      }

      // links
      const edges = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const ax = a.x * w, ay = a.y * h, bx = b.x * w, by = b.y * h;
          const d = Math.hypot(ax - bx, ay - by);
          if (d < D) {
            const t = 1 - d / D;
            const g = Math.max(a.glow, b.glow);
            ctx.strokeStyle = rgba(mix(a.c, b.c, 0.5), t * 0.22 + g * 0.35);
            ctx.lineWidth = a.label && b.label ? 1.2 : 0.8;
            ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
            edges.push([a, b]);
          }
        }
      }

      // signals travelling along links
      if (!reduce) {
        spawnTimer += dt;
        if (spawnTimer > 0.12 && edges.length && pulses.length < 26) {
          spawnTimer = 0;
          const [a, b] = edges[(Math.random() * edges.length) | 0];
          pulses.push(Math.random() > 0.5 ? { a, b, t: 0, s: rand(0.6, 1.2) } : { a: b, b: a, t: 0, s: rand(0.6, 1.2) });
        }
        for (let i = pulses.length - 1; i >= 0; i--) {
          const p = pulses[i];
          p.t += dt * p.s;
          const ax = p.a.x * w, ay = p.a.y * h, bx = p.b.x * w, by = p.b.y * h;
          if (p.t >= 1 || Math.hypot(ax - bx, ay - by) > D) {
            if (p.t >= 1) p.b.glow = Math.min(1, p.b.glow + 0.5);
            pulses.splice(i, 1);
            continue;
          }
          const x = ax + (bx - ax) * p.t, y = ay + (by - ay) * p.t;
          const grad = ctx.createRadialGradient(x, y, 0, x, y, 7);
          grad.addColorStop(0, 'rgba(255,255,255,0.95)');
          grad.addColorStop(0.35, rgba(mix(p.a.c, p.b.c, p.t), 0.6));
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = grad;
          ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.fill();
        }
      }

      // nodes
      for (const n of nodes) {
        const px = n.x * w, py = n.y * h;
        const halo = n.r * (n.label ? 5 : 3.5) + n.glow * 10;
        const g = ctx.createRadialGradient(px, py, 0, px, py, halo);
        g.addColorStop(0, rgba(n.c, 0.35 + n.glow * 0.4));
        g.addColorStop(1, rgba(n.c, 0));
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(px, py, halo, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = n.label ? '#ffffff' : rgba(n.c, 0.9);
        ctx.beginPath(); ctx.arc(px, py, n.r + n.glow * 1.2, 0, Math.PI * 2); ctx.fill();
      }
      for (const n of nodes) if (n.label) drawLabel(n, n.x * w, n.y * h);

      if (!reduce && visible) raf = requestAnimationFrame(frame);
    };

    const start = () => { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(frame); };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };

    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting && !document.hidden;
      if (visible && !was) start();
    });
    const onVis = () => {
      const was = visible;
      visible = !document.hidden;
      if (visible && !was) start();
    };

    resize();
    start();
    io.observe(canvas);
    const ro = new ResizeObserver(() => { resize(); if (reduce) start(); });
    ro.observe(canvas);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVis);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={canvasRef} aria-label="Animated network of Tushar's skills" role="img" />;
};

export default NeuralNet;
