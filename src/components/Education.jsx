import { useEffect, useRef } from 'react';
import { FiBookOpen, FiAward, FiFlag } from 'react-icons/fi';

const data = [
  { year: '2023 – 2027 (expected)', inst: 'Vellore Institute of Technology, Bhopal', deg: 'B.Tech, Computer Science and Engineering (specialisation in AI and ML)', score: '8.61', unit: 'CGPA', icon: FiBookOpen, current: true },
  { year: '2020 – 2021', inst: 'Divine Public School', deg: 'Class XII, CBSE · Maharajganj, UP', score: '93.6%', unit: 'Score', icon: FiAward },
  { year: '2018 – 2019', inst: "St. Joseph's School", deg: 'Class X, CBSE · Maharajganj, UP', score: '85.6%', unit: 'Score', icon: FiFlag },
];

const Education = () => {
  const lineRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const start = window.innerHeight * 0.8;
      const p = Math.min(1, Math.max(0, (start - r.top) / r.height));
      lineRef.current?.style.setProperty('--p', p.toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="section" id="education">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Education</p>
          <h2 className="h2">Always <span className="serif grad-text">learning.</span></h2>
        </div>

        <div className="timeline" ref={wrapRef}>
          <div className="timeline-line" ref={lineRef}><span /></div>
          {data.map((e, i) => {
            const Icon = e.icon;
            return (
              <div key={e.inst} className={`t-item reveal ${e.current ? 'current' : ''}`} style={{ '--d': `${i * 120}ms` }}>
                <div className="t-node"><Icon /></div>
                <div className="card t-card">
                  <span className="t-year">{e.year}</span>
                  <h3>
                    {e.inst}
                    {e.current && <span className="t-badge">CURRENT</span>}
                  </h3>
                  <div className="t-score"><b className={e.current ? 'grad-text' : ''}>{e.score}</b><span>{e.unit}</span></div>
                  <p>{e.deg}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
