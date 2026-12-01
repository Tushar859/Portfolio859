import { FiLayout, FiServer, FiCpu, FiDatabase, FiShield, FiTool, FiLink, FiMail, FiUpload, FiFileText, FiZap, FiCode } from 'react-icons/fi';
import { FaAws } from 'react-icons/fa';
import {
  SiReact, SiTailwindcss, SiHtml5, SiCss, SiJavascript, SiStreamlit, SiNodedotjs, SiExpress,
  SiMongodb, SiPython, SiLangchain, SiHuggingface, SiGooglegemini, SiMeta, SiMysql,
  SiJsonwebtokens, SiPuppeteer, SiCplusplus, SiVercel, SiRender, SiGit, SiGithub, SiPostman,
} from 'react-icons/si';

const groups = [
  {
    title: 'AI and LLMs', sub: 'Where most of my energy goes', icon: FiCpu, tone: 'v', wide: true,
    skills: [
      { n: 'Python', i: SiPython, c: '#FFD43B' },
      { n: 'LangChain', i: SiLangchain, c: '#1C9C8C' },
      { n: 'RAG pipelines', i: FiLink, c: '#2dd4bf' },
      { n: 'Hugging Face', i: SiHuggingface, c: '#FFD21E' },
      { n: 'Gemini API', i: SiGooglegemini, c: '#8E75F0' },
      { n: 'Groq API', i: FiZap, c: '#F55036' },
      { n: 'Llama', i: SiMeta, c: '#0866FF' },
      { n: 'Sentence Transformers', i: FiCpu, c: '#c4b5fd' },
    ],
  },
  {
    title: 'Frontend', sub: 'Fast, polished interfaces', icon: FiLayout, tone: 't',
    skills: [
      { n: 'React', i: SiReact, c: '#61DAFB' },
      { n: 'JavaScript', i: SiJavascript, c: '#F7DF1E' },
      { n: 'Tailwind', i: SiTailwindcss, c: '#38BDF8' },
      { n: 'HTML', i: SiHtml5, c: '#E34F26' },
      { n: 'CSS', i: SiCss, c: '#2965F1' },
      { n: 'Context API', i: SiReact, c: '#61DAFB' },
      { n: 'Streamlit', i: SiStreamlit, c: '#FF4B4B' },
    ],
  },
  {
    title: 'Backend', sub: 'APIs that hold up', icon: FiServer, tone: 'g',
    skills: [
      { n: 'Node.js', i: SiNodedotjs, c: '#5FA04E' },
      { n: 'Express', i: SiExpress, c: '#e5e7eb' },
      { n: 'REST APIs', i: FiServer, c: '#4ade80' },
      { n: 'Mongoose', i: SiMongodb, c: '#47A248' },
    ],
  },
  {
    title: 'Databases', sub: 'Documents, tables, vectors', icon: FiDatabase, tone: 'a',
    skills: [
      { n: 'MongoDB', i: SiMongodb, c: '#47A248' },
      { n: 'SQL', i: SiMysql, c: '#4479A1' },
      { n: 'FAISS', i: FiDatabase, c: '#fbbf5c' },
    ],
  },
  {
    title: 'Auth and security', sub: 'Keeping users safe', icon: FiShield, tone: 't',
    skills: [
      { n: 'JWT', i: SiJsonwebtokens, c: '#d63aff' },
      { n: 'bcrypt', i: FiShield, c: '#2dd4bf' },
      { n: 'OTP email verification', i: FiMail, c: '#60a5fa' },
    ],
  },
  {
    title: 'Cloud and tools', sub: 'Shipping and the glue in between', icon: FiTool, tone: 'v', wide: true,
    skills: [
      { n: 'AWS', i: FaAws, c: '#FF9900' },
      { n: 'Vercel', i: SiVercel, c: '#ffffff' },
      { n: 'Render', i: SiRender, c: '#46E3B7' },
      { n: 'Git', i: SiGit, c: '#F05032' },
      { n: 'GitHub', i: SiGithub, c: '#ffffff' },
      { n: 'Postman', i: SiPostman, c: '#FF6C37' },
      { n: 'Puppeteer', i: SiPuppeteer, c: '#40B5A4' },
      { n: 'Multer', i: FiUpload, c: '#f472b6' },
      { n: 'Nodemailer', i: FiMail, c: '#22c55e' },
      { n: 'PyPDFLoader', i: FiFileText, c: '#fb7185' },
    ],
  },
  {
    title: 'Languages', sub: 'What I write in', icon: FiCode, tone: 'a',
    skills: [
      { n: 'C++', i: SiCplusplus, c: '#00599C' },
      { n: 'Python', i: SiPython, c: '#FFD43B' },
      { n: 'JavaScript', i: SiJavascript, c: '#F7DF1E' },
      { n: 'SQL', i: SiMysql, c: '#4479A1' },
    ],
  },
];

const Skills = () => (
  <section className="section" id="skills">
    <div className="container">
      <div className="section-head reveal">
        <p className="eyebrow">Skills and tools</p>
        <h2 className="h2">The <span className="serif grad-text">toolkit</span> behind the work.</h2>
        <p className="lead">From the interface to the vector database, I'm comfortable owning the whole stack.</p>
      </div>

      <div className="skills-grid">
        {groups.map((g, gi) => {
          const Icon = g.icon;
          return (
            <div key={g.title} className={`card skill-card reveal ${g.wide ? 'wide' : ''}`} style={{ '--d': `${(gi % 3) * 90}ms` }}>
              <div className="skill-head">
                <span className={`stat-ico ${g.tone}`}><Icon /></span>
                <div>
                  <h3>{g.title}</h3>
                  <p>{g.sub}</p>
                </div>
              </div>
              <div className="skill-chips">
                {g.skills.map(({ n, i: SIcon, c }) => (
                  <span key={n} className="skill-chip" style={{ '--c': c }}>
                    <SIcon aria-hidden="true" /> {n}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default Skills;
