import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi';

const links = [
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
];

const Navbar = () => {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pill, setPill] = useState({ left: 0, width: 0, opacity: 0 });
  const linksRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const pos = window.scrollY + window.innerHeight * 0.35;
      let current = '';
      for (const l of links) {
        const el = document.getElementById(l.id);
        if (el && el.offsetTop <= pos) current = l.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useLayoutEffect(() => {
    const wrap = linksRef.current;
    const el = wrap?.querySelector(`[data-id="${active}"]`);
    if (!el) { setPill((p) => ({ ...p, opacity: 0 })); return; }
    setPill({ left: el.offsetLeft, width: el.offsetWidth, opacity: 1 });
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <a href="#hero" className="nav-brand" onClick={(e) => go(e, 'hero')} aria-label="Back to top">
        <span className="nav-logo">TM</span>
        <span>Tushar Mishra</span>
      </a>

      <nav ref={linksRef} className={`nav-links ${open ? 'open' : ''}`} aria-label="Main navigation">
        <span className="nav-pill" style={pill} aria-hidden="true" />
        {links.map((l) => (
          <a
            key={l.id}
            data-id={l.id}
            href={`#${l.id}`}
            className={`nav-link ${active === l.id ? 'active' : ''}`}
            onClick={(e) => go(e, l.id)}
          >
            {l.label}
          </a>
        ))}
      </nav>

      <a href="#contact" className="btn btn-ghost nav-cta" onClick={(e) => go(e, 'contact')}>
        Let's talk <FiArrowUpRight />
      </a>

      <button className="nav-toggle" onClick={() => setOpen((v) => !v)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
        {open ? <FiX /> : <FiMenu />}
      </button>
    </header>
  );
};

export default Navbar;
