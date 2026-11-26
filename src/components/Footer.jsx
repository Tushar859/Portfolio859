const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <span className="footer-brand">TM.</span>
      <p>Designed &amp; Built by Tushar Mishra &copy; {new Date().getFullYear()}</p>
      <a href="#hero" onClick={(e) => { e.preventDefault(); document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' }); }}>
        &uarr; Back to top
      </a>
    </div>
  </footer>
);

export default Footer;
