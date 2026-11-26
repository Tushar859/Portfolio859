import { Suspense, lazy } from 'react';
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowRight, FiArrowDown } from 'react-icons/fi';

const ParticleGlobe = lazy(() => import('./ParticleGlobe'));

const Hero = () => {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="hero" id="hero">
      {/* Diagonal teal accent panel */}
      <div className="hero-diagonal" aria-hidden="true" />

      <div className="hero-inner">
        {/* Left — text */}
        <div className="hero-text">
          <p className="hero-eyebrow">FULL-STACK DEVELOPER /<br />GENAI BUILDER</p>

          <h1 className="hero-name">
            <span className="hero-name-line">TUSHAR</span>
            <span className="hero-name-line">MISHRA</span>
          </h1>

          <p className="hero-tagline">
            ENGINEERING THE <span className="teal">NEXT DIMENSION.</span>
          </p>

          <p className="hero-desc">
            I build full-stack web applications and AI-powered products
            using the MERN stack, large language models, and
            retrieval-augmented generation.
          </p>

          <div className="hero-actions">
            <button className="btn-teal" onClick={() => scrollTo('projects')}>
              Explore Projects <FiArrowRight />
            </button>
            <a
              href="/Tushar_Mishra_Resume.pdf"
              download="Tushar_Mishra_Resume.pdf"
              className="btn-outline"
            >
              Download Resume <FiDownload />
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/Tushar859" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FiGithub /> <span>GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/mishtrat859" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FiLinkedin /> <span>LinkedIn</span>
            </a>
            <a href="mailto:mishrat859@gmail.com" aria-label="Email">
              <FiMail /> <span>Mail</span>
            </a>
          </div>
        </div>

        {/* Right — particle globe */}
        <div className="hero-globe">
          <Suspense fallback={<div className="globe-fallback" />}>
            <ParticleGlobe />
          </Suspense>
        </div>
      </div>

      {/* Far-right vertical labels */}
      <div className="hero-side-labels" aria-hidden="true">
        <span><strong>01</strong> IDEAS</span>
        <span><strong>02</strong> BUILD</span>
        <span><strong>03</strong> DEPLOY</span>
        <span><strong>04</strong> IMPACT</span>
      </div>

      {/* Scroll cue */}
      <button className="hero-scroll" onClick={() => scrollTo('about')} aria-label="Scroll down">
        <FiArrowDown />
        <span>SCROLL TO EXPLORE</span>
      </button>
    </section>
  );
};

export default Hero;
