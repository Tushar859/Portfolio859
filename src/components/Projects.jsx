import { useRef } from 'react';
import { FiArrowUpRight, FiGithub, FiSend } from 'react-icons/fi';

const projects = [
  {
    title: 'InterviewAI',
    year: '2025',
    kicker: 'An AI coach that gets you interview-ready.',
    desc: 'Upload your resume and a job description. InterviewAI builds a personal prep report: a job-match score, likely questions with model answers, your skill gaps and a day-by-day roadmap, plus a tailored ATS-friendly resume.',
    points: [
      'Structured Gemini output with Zod-derived JSON schemas across 5 report components',
      'React 19 + Vite frontend with React Router, Context API, an Axios API layer and protected routes',
      '8 Express REST endpoints for auth, resume upload and text extraction (Multer, PDF-Parse) and MongoDB reports',
      'Job-tailored ATS resumes: Gemini-generated HTML exported to PDF with Puppeteer',
      'JWT in HTTP-only cookies, bcrypt, token blacklisting; frontend on Vercel, backend on Render',
    ],
    tech: ['React 19', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Gemini', 'Zod', 'JWT', 'Puppeteer'],
    demo: 'https://interview-prep-ai-khaki-eight.vercel.app/',
    github: 'https://github.com/Tushar859',
    glow: 'rgba(139, 92, 246, 0.32)',
    Mock: () => (
      <>
        <div className="window-bar"><i /><i /><i /><span>interviewai · report</span></div>
        <div className="window-body">
          <div className="ia-top">
            <div className="ring">
              <svg viewBox="0 0 84 84">
                <circle cx="42" cy="42" r="36" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="8" />
                <circle cx="42" cy="42" r="36" fill="none" stroke="url(#ringg)" strokeWidth="8" strokeLinecap="round"
                        strokeDasharray={`${0.82 * 226} 226`} />
                <defs>
                  <linearGradient id="ringg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#a78bfa" /><stop offset="1" stopColor="#2dd4bf" />
                  </linearGradient>
                </defs>
              </svg>
              <b><span>82<small>match</small></span></b>
            </div>
            <div>
              <h4>Frontend Developer · Role fit</h4>
              <p>Strong match · 2 gaps flagged · 7-day roadmap</p>
            </div>
          </div>
          <div className="bar-row"><span>React</span><div className="track"><div className="fill" style={{ '--w': 0.92 }} /></div><em>92%</em></div>
          <div className="bar-row"><span>Node.js</span><div className="track"><div className="fill" style={{ '--w': 0.84 }} /></div><em>84%</em></div>
          <div className="bar-row"><span>System design</span><div className="track"><div className="fill low" style={{ '--w': 0.48 }} /></div><em>48%</em></div>
          <div className="bar-row"><span>Testing</span><div className="track"><div className="fill low" style={{ '--w': 0.4 }} /></div><em>40%</em></div>
          <div className="ia-q"><span>TECHNICAL QUESTION 3 · INTENT: SCALABILITY</span>How would you design a URL shortener that handles 10k requests per second?</div>
        </div>
      </>
    ),
  },
  {
    title: 'MediBot',
    year: '2026',
    kicker: 'An AI medical chatbot that answers from a medical encyclopedia.',
    desc: 'Ask a medical question in plain English. MediBot retrieves the most relevant passages from a medical encyclopedia PDF and has a Llama model answer from them, showing the source text alongside every answer.',
    points: [
      'PDF ingestion with PyPDFLoader and recursive chunking (500-character chunks, 50 overlap)',
      'Sentence Transformers embeddings indexed in FAISS for top-3 semantic retrieval',
      'LangChain RetrievalQA with a Groq-hosted Llama model and a context-focused prompt',
      'Sources shown beside every answer, chat history in session state, cached vector store',
      'Retrieval quality tested on sample medical queries',
    ],
    tech: ['Python', 'LangChain', 'FAISS', 'Hugging Face', 'Sentence Transformers', 'Groq', 'Llama', 'Streamlit'],
    demo: 'https://medibot-rag-assistant.streamlit.app',
    github: 'https://github.com/Tushar859',
    glow: 'rgba(45, 212, 191, 0.28)',
    Mock: () => (
      <>
        <div className="window-bar"><i /><i /><i /><span>medibot · chat</span></div>
        <div className="window-body">
          <div className="msg user">What is the first-line treatment for type 2 diabetes?</div>
          <div className="msg bot">
            Guidelines recommend lifestyle changes plus metformin as first-line therapy, unless it's contraindicated…
            <div className="src"><span>📄 encyclopedia.pdf · p.412</span><span>📄 encyclopedia.pdf · p.415</span></div>
          </div>
          <div className="msg user">Any common side effects?</div>
          <div className="typing"><i /><i /><i /></div>
          <div className="input-bar">Ask about your documents… <b><FiSend size={12} /></b></div>
        </div>
      </>
    ),
  },
];

const Project = ({ p, i }) => {
  const winRef = useRef(null);
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    winRef.current?.style.setProperty('--ry', `${x * 10}deg`);
    winRef.current?.style.setProperty('--rx', `${-y * 10}deg`);
  };
  const onLeave = () => {
    winRef.current?.style.setProperty('--ry', '0deg');
    winRef.current?.style.setProperty('--rx', '0deg');
  };
  const { Mock } = p;
  const hasDemo = p.demo && p.demo !== '#';

  return (
    <article className={`card project reveal ${i % 2 ? 'flip' : ''}`}>
      <div className="project-body">
        <div className="project-index"><b>0{i + 1}</b> / featured project · {p.year}</div>
        <h3 className="project-title">{p.title}</h3>
        <p className="project-kicker">{p.kicker}</p>
        <p className="project-desc">{p.desc}</p>
        <ul className="project-points">
          {p.points.map((pt) => <li key={pt}>{pt}</li>)}
        </ul>
        <div className="project-tags">
          {p.tech.map((t) => <span key={t} className="chip">{t}</span>)}
        </div>
        <div className="project-links">
          {hasDemo && (
            <a className="btn btn-primary" href={p.demo} target="_blank" rel="noopener noreferrer">
              Live demo <FiArrowUpRight />
            </a>
          )}
          <a className="btn btn-ghost" href={p.github} target="_blank" rel="noopener noreferrer">
            <FiGithub /> View code
          </a>
        </div>
      </div>
      <div className="project-media" style={{ '--glow': p.glow }} onMouseMove={onMove} onMouseLeave={onLeave}>
        <div className="dots" />
        <div className="window" ref={winRef}><Mock /></div>
      </div>
    </article>
  );
};

const Projects = () => (
  <section className="section" id="projects">
    <div className="container">
      <div className="section-head reveal">
        <p className="eyebrow">Selected work</p>
        <h2 className="h2">AI products with <span className="serif grad-text">real-world</span> use.</h2>
        <p className="lead">Each one started from a real problem: getting trustworthy medical answers, and walking into interviews prepared.</p>
      </div>
      <div className="projects">
        {projects.map((p, i) => <Project key={p.title} p={p} i={i} />)}
      </div>
    </div>
  </section>
);

export default Projects;
