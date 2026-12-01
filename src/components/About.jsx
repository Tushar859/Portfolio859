import { FiCode, FiAward, FiLayers, FiTrendingUp, FiMapPin, FiBookOpen } from 'react-icons/fi';
import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si';
import useCountUp from '../hooks/useCountUp';

const Stat = ({ value, suffix = '', label, icon: Icon, tone, tag, delay }) => {
  const decimals = value.includes('.') ? value.split('.')[1].length : 0;
  const { count, ref } = useCountUp(parseFloat(value), 1800);
  return (
    <div className="card reveal" style={{ '--d': delay }} ref={ref}>
      <div className="stat-top">
        <span className={`stat-ico ${tone}`}><Icon /></span>
        {tag && <span className="stat-tag">{tag}</span>}
      </div>
      <div className="stat-num">{decimals ? count.toFixed(decimals) : Math.round(count)}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

const About = () => (
  <section className="section" id="about">
    <div className="container">
      <div className="section-head reveal">
        <p className="eyebrow">About me</p>
        <h2 className="h2">Curious engineer, <span className="serif grad-text">shipping</span> real things.</h2>
      </div>

      <div className="bento">
        <div className="card b-intro reveal">
          <div>
            <div className="avatar-row">
              <div className="avatar">TM</div>
              <div>
                <h3>Tushar Mishra</h3>
                <span>Full-stack and GenAI engineer</span>
              </div>
            </div>
            <p>
              I'm a final-year <strong>B.Tech CSE (AI and ML)</strong> student at
              <strong> VIT Bhopal</strong>. I build and deploy <strong>full-stack web apps</strong> and
              <strong> GenAI products</strong> with React, Node.js, MongoDB and LLM APIs, and I'm
              looking for <strong>SDE</strong> and <strong>GenAI engineer</strong> roles.
            </p>
          </div>
          <div className="meta">
            <span className="chip"><FiMapPin /> India</span>
            <span className="chip"><FiBookOpen /> VIT Bhopal, class of 2027</span>
            <span className="chip"><FiLayers /> MERN + LLMs</span>
          </div>
        </div>

        <Stat value="400" suffix="+" label="DSA problems solved" icon={FiCode} tone="t" tag="LC + GFG" delay="80ms" />
        <Stat value="8.61" label="CGPA at VIT" icon={FiTrendingUp} tone="v" tag="B.Tech" delay="160ms" />
        <Stat value="200" label="Day LeetCode badge" icon={FiAward} tone="a" tag="streak" delay="240ms" />
        <Stat value="2" suffix="+" label="AI products shipped" icon={FiLayers} tone="g" tag="GenAI" delay="320ms" />

        <div className="card b-focus reveal" style={{ '--d': '100ms' }}>
          <p className="card-title">WHAT I'M DOING NOW</p>
          <div className="focus-list">
            <div className="focus-item"><i /> Looking for SDE and GenAI engineer roles</div>
            <div className="focus-item"><i /> Building GenAI products with RAG and LLMs</div>
            <div className="focus-item"><i /> Deploying full-stack apps on Vercel, Render and AWS</div>
          </div>
        </div>

        <div className="card b-focus reveal" style={{ '--d': '200ms' }}>
          <p className="card-title">CODING PROFILES</p>
          <div className="focus-list">
            <div className="focus-item" style={{ justifyContent: 'space-between' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}><SiLeetcode style={{ color: '#FFA116', fontSize: 20 }} /> LeetCode</span>
              <strong style={{ color: 'var(--text)', fontWeight: 500 }}>300+ solved</strong>
            </div>
            <div className="focus-item" style={{ justifyContent: 'space-between' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}><SiGeeksforgeeks style={{ color: '#2F8D46', fontSize: 20 }} /> GeeksforGeeks</span>
              <strong style={{ color: 'var(--text)', fontWeight: 500 }}>100+ solved</strong>
            </div>
            <div className="focus-item" style={{ justifyContent: 'space-between' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}><FiAward style={{ color: 'var(--amber)', fontSize: 20 }} /> LeetCode badge</span>
              <strong style={{ color: 'var(--text)', fontWeight: 500 }}>200 days</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
