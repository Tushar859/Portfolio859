import useCountUp from '../hooks/useCountUp';

const Stat = ({ value, suffix = '', label }) => {
  const numeric = parseFloat(value);
  const { count, ref } = useCountUp(numeric, 1800);
  return (
    <div className="about-stat" ref={ref}>
      <span className="about-stat-val">
        {value.includes('.') ? count.toFixed(2) : count}{suffix}
      </span>
      <span className="about-stat-lbl">{label}</span>
    </div>
  );
};

const About = () => (
  <section className="about-section" id="about">
    <div className="section-container animate-on-scroll">
      <div className="section-header">
        <p className="section-num">01</p>
        <div>
          <h2 className="section-display">
            ABOUT <span className="teal">ME</span>
          </h2>
        </div>
        <p className="section-side-text" aria-hidden="true">DISCIPLINE<br />BUILDS<br />FREEDOM</p>
      </div>

      <div className="about-grid">
        {/* Terminal card */}
        <div className="terminal-card">
          <div className="terminal-bar">
            <div className="terminal-dots">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
            </div>
            <span className="terminal-title">tushar@portfolio:~$ cat about.txt</span>
          </div>
          <div className="terminal-body">
            <p>
              I'm Tushar Mishra, a prefinal year B.Tech student
              in Computer Science &amp; Engineering (AI &amp; ML) at
              Vellore Institute of Technology. I build full-stack
              web applications and GenAI-powered products that
              solve real problems.
            </p>
            <div className="terminal-cursor-line">
              <span className="t-prompt">$</span>
              <span className="t-cursor">_</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="about-stats">
          <Stat value="300" suffix="+" label="DSA Problems" />
          <Stat value="2" suffix="+" label="Projects Built" />
          <Stat value="8.56" suffix="" label="CGPA" />
          <Stat value="2027" suffix="" label="Graduation" />
        </div>
      </div>
    </div>
  </section>
);

export default About;
