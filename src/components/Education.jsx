const data = [
  { year: '2023 – 2027', inst: 'Vellore Institute of Technology', deg: 'B.Tech CSE (AI & ML)', score: 'CGPA: 8.56', current: true },
  { year: '2020 – 2021', inst: 'Divine Public School', deg: 'Class XII', score: '93.6%' },
  { year: '2018 – 2019', inst: "St. Joseph's School", deg: 'Class X', score: '85.6%' },
];

const Education = () => (
  <section className="education-section" id="education">
    <div className="section-container animate-on-scroll">
      <div className="section-header">
        <p className="section-num">04</p>
        <h2 className="section-display">EDUCATION</h2>
        <p className="section-side-text" aria-hidden="true">LEARNING<br />EVOLVING<br />GROWING</p>
      </div>

      <div className="edu-timeline">
        {data.map((e, i) => (
          <div key={i} className={`edu-item${e.current ? ' edu-current' : ''}`}>
            <div className="edu-dot" />
            <div className="edu-card">
              <span className="edu-year">{e.year}</span>
              <h3 className="edu-inst">{e.inst}</h3>
              <p className="edu-deg">{e.deg} — {e.score}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Education;
