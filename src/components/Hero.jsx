import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowRight, FiCpu, FiZap, FiMessageCircle } from 'react-icons/fi';
import {
  SiReact, SiNodedotjs, SiExpress, SiMongodb, SiPython, SiLangchain,
  SiHuggingface, SiGooglegemini, SiJavascript, SiTailwindcss, SiStreamlit, SiMeta,
} from 'react-icons/si';
import NeuralNet from './NeuralNet';
import useMagnetic from '../hooks/useMagnetic';

const stack = [
  { icon: SiReact, name: 'React' },
  { icon: SiNodedotjs, name: 'Node.js' },
  { icon: SiExpress, name: 'Express' },
  { icon: SiMongodb, name: 'MongoDB' },
  { icon: SiPython, name: 'Python' },
  { icon: SiLangchain, name: 'LangChain' },
  { icon: SiHuggingface, name: 'Hugging Face' },
  { icon: SiGooglegemini, name: 'Gemini' },
  { icon: SiMeta, name: 'Llama' },
  { icon: SiJavascript, name: 'JavaScript' },
  { icon: SiTailwindcss, name: 'Tailwind' },
  { icon: SiStreamlit, name: 'Streamlit' },
];

export const socials = [
  { icon: FiGithub, label: 'GitHub', href: 'https://github.com/Tushar859' },
  { icon: FiLinkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/mishtrat859' },
  { icon: FiMail, label: 'Email', href: 'mailto:mishrat859@gmail.com' },
];

const Hero = () => {
  const m1 = useMagnetic(0.2);
  const m2 = useMagnetic(0.2);
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="status-badge fade-up" style={{ '--d': '100ms' }}>
              <span className="status-dot" />
              Open to Software Development Engineer roles
            </div>

            <p className="hero-hello fade-up" style={{ '--d': '200ms' }}>
              Hi, I'm <strong>Tushar Mishra</strong> 👋
            </p>

            <h1 className="hero-title">
              <span className="line"><span style={{ '--d': '300ms' }}>I build</span></span>
              <span className="line"><span style={{ '--d': '420ms' }}><span className="serif grad-text">AI products</span></span></span>
              <span className="line"><span style={{ '--d': '540ms' }}>people actually use.</span></span>
            </h1>

            <p className="hero-sub fade-up" style={{ '--d': '750ms' }}>
              Final-year CSE (AI and ML) student at VIT Bhopal.
              I turn <strong>LLMs, RAG and the MERN stack</strong> into fast, useful apps,
              from medical chatbots to AI interview coaches.
            </p>

            <div className="hero-actions fade-up" style={{ '--d': '880ms' }}>
              <button className="btn btn-primary" onClick={() => go('projects')} {...m1}>
                See my work <FiArrowRight />
              </button>
              <a className="btn btn-ghost" href="/Tushar_Mishra_Resume.pdf" download="Tushar_Mishra_Resume.pdf" {...m2}>
                Download resume <FiDownload />
              </a>
            </div>

            <div className="hero-socials fade-up" style={{ '--d': '1000ms' }}>
              {socials.map(({ icon: Icon, label, href }) => (
                <a key={label} className="icon-btn" href={href} aria-label={label}
                   target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                  <Icon />
                </a>
              ))}
              <button className="ask-ai-link" onClick={() => window.dispatchEvent(new CustomEvent('open-chat'))}>
                <FiMessageCircle /> Ask my AI about me
              </button>
            </div>
          </div>

          <div className="hero-visual fade-up" style={{ '--d': '500ms' }}>
            <div className="card">
              <NeuralNet />
              <div className="viz-top">
                <span>skills.graph()</span>
                <span className="live"><i /> live</span>
              </div>
              <div className="viz-bottom">
                <div className="label">focus<b>GenAI + Full-stack</b></div>
                <div className="label" style={{ textAlign: 'right' }}>based in<b>India</b></div>
              </div>
            </div>
            <div className="float-card f1">
              <span className="ico"><FiCpu /></span>
              <div>MediBot<small>RAG over medical PDFs</small></div>
            </div>
            <div className="float-card f2">
              <span className="ico"><FiZap /></span>
              <div>300+ DSA<small>LeetCode problems</small></div>
            </div>
          </div>
        </div>
      </div>

      <div className="marquee fade-up" style={{ '--d': '1100ms' }} aria-label="Technologies I work with">
        <p className="marquee-label">TOOLS I BUILD WITH</p>
        <div className="marquee-track">
          {[...stack, ...stack].map(({ icon: Icon, name }, i) => (
            <span className="marquee-item" key={i} aria-hidden={i >= stack.length}>
              <Icon /> {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
