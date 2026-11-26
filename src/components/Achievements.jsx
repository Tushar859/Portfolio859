import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si';

const Achievements = () => (
  <section className="achievements-section" id="achievements">
    <div className="section-container animate-on-scroll">
      <div className="section-header">
        <p className="section-num">05</p>
        <h2 className="section-display">ACHIEVEMENTS</h2>
      </div>

      <div className="ach-grid">
        <div className="ach-card">
          <div className="ach-icon"><SiLeetcode /></div>
          <div className="ach-platform">LeetCode</div>
          <div className="ach-big">300+</div>
          <div className="ach-label">Problems Solved</div>
          <p className="ach-detail">200 Days Coding Badge</p>
        </div>
        <div className="ach-card">
          <div className="ach-icon"><SiGeeksforgeeks /></div>
          <div className="ach-platform">GeeksforGeeks</div>
          <div className="ach-big">100+</div>
          <div className="ach-label">Problems Solved</div>
          <p className="ach-detail">Core DSA &amp; algorithms</p>
        </div>
      </div>
    </div>
  </section>
);

export default Achievements;
