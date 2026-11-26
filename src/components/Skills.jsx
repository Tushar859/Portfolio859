import { FiLayout, FiServer, FiCpu, FiDatabase, FiShield, FiTool, FiArrowUpRight } from 'react-icons/fi';

const cats = [
  { icon: <FiLayout />, title: 'Frontend', skills: 'React, Tailwind, HTML, CSS, JavaScript, Context API, Streamlit' },
  { icon: <FiServer />, title: 'Backend', skills: 'Node.js, Express.js, REST APIs, Mongoose' },
  { icon: <FiCpu />, title: 'AI / LLM', skills: 'Python, RAG, LangChain, Hugging Face, Gemini, Llama, Sentence Transformers' },
  { icon: <FiDatabase />, title: 'Databases', skills: 'MongoDB, SQL, FAISS' },
  { icon: <FiShield />, title: 'Auth & Security', skills: 'JWT, bcrypt, OTP Verification' },
  { icon: <FiTool />, title: 'Tools', skills: 'Puppeteer, Nodemailer, Multer, PyPDFLoader, C++' },
];

const Skills = () => (
  <section className="skills-section" id="skills">
    <div className="section-container animate-on-scroll">
      <div className="section-header">
        <p className="section-num">03</p>
        <div>
          <h2 className="section-display">
            SKILLS <span className="teal">&amp; TOOLS</span>
          </h2>
          <p className="section-sub">Technologies I use to build modern web applications and GenAI products.</p>
        </div>
        <a href="#skills" className="section-link section-link-right">VIEW ALL <FiArrowUpRight /></a>
      </div>

      <div className="skills-grid">
        {cats.map((c) => (
          <div key={c.title} className="skill-box">
            <div className="skill-head">
              <span className="skill-icon">{c.icon}</span>
              <span className="skill-title">{c.title}</span>
            </div>
            <p className="skill-list">{c.skills}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
