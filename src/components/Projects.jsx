import { FiArrowUpRight } from 'react-icons/fi';

const projects = [
  {
    num: '01',
    title: 'MediBot',
    year: '2026',
    subtitle: 'Medical PDF RAG Chatbot',
    desc: 'Chat with medical reference PDFs using RAG, LangChain, FAISS and LLMs.',
    tech: ['Python', 'LangChain', 'FAISS', 'Streamlit'],
    demo: '#',
    github: 'https://github.com/Tushar859',
    mockLabel: 'MediBot',
  },
  {
    num: '02',
    title: 'InterviewAI',
    year: '2025',
    subtitle: 'AI-Powered Interview Preparation',
    desc: 'Resume & job description analysis, skill gap report, mock interviews and ATS-ready resumes.',
    tech: ['React', 'Node.js', 'MongoDB', 'Gemini'],
    demo: '#',
    github: 'https://github.com/Tushar859',
    mockLabel: 'InterviewPrepAI',
  },
];

const MockUI = ({ label }) => (
  <div className="project-mock">
    <div className="mock-bar">
      <span className="mock-dot" />
      <span className="mock-dot" />
      <span className="mock-dot" />
    </div>
    <div className="mock-body">
      <div className="mock-sidebar" />
      <div className="mock-main">
        <div className="mock-line w80" />
        <div className="mock-line w60" />
        <div className="mock-line w90" />
        <div className="mock-line w40" />
        <p className="mock-label">{label}</p>
      </div>
    </div>
  </div>
);

const Projects = () => (
  <section className="projects-section" id="projects">
    <div className="section-container animate-on-scroll">
      <div className="section-header">
        <p className="section-num">02</p>
        <div>
          <h2 className="section-display">
            FEATURED<br /><span className="teal">PROJECTS</span>
          </h2>
          <p className="section-sub">
            AI-powered products that combine real-world utility with modern technology.
          </p>
          <a href="#projects" className="section-link">View all projects <FiArrowUpRight /></a>
        </div>
      </div>

      <div className="projects-grid">
        {projects.map((p) => (
          <article key={p.num} className="project-card">
            {/* Info half */}
            <div className="project-info">
              <div className="project-top-row">
                <h3 className="project-title">{p.title}</h3>
                <span className="project-year">{p.year}</span>
              </div>
              <p className="project-subtitle">{p.subtitle}</p>
              <p className="project-desc">{p.desc}</p>
              <div className="project-tags">
                {p.tech.map((t) => (
                  <span key={t} className="project-tag">{t}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={p.demo} target="_blank" rel="noopener noreferrer">Live Demo <FiArrowUpRight /></a>
                <a href={p.github} target="_blank" rel="noopener noreferrer">GitHub <FiArrowUpRight /></a>
              </div>
            </div>
            {/* Mock screenshot */}
            <div className="project-visual">
              <MockUI label={p.mockLabel} />
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
