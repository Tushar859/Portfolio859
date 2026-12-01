import { FiArrowUp } from 'react-icons/fi';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-big" aria-hidden="true">TUSHAR</div>
      <div className="footer-inner">
        <span>© {new Date().getFullYear()} Tushar Mishra. Designed and built from scratch.</span>
        <a href="#hero" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          Back to top <FiArrowUp style={{ verticalAlign: '-2px' }} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
