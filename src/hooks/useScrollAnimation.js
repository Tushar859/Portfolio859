import { useEffect } from 'react';

/**
 * Global motion helpers:
 *  - adds `.in` to every `.reveal` element when it scrolls into view
 *  - feeds cursor position into `.card` elements (--mx / --my) for the spotlight border
 */
const useScrollAnimation = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    const onMove = (e) => {
      const cards = document.querySelectorAll('.card');
      cards.forEach((card) => {
        const r = card.getBoundingClientRect();
        if (e.clientY < r.top - 300 || e.clientY > r.bottom + 300) return;
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    };
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (fine) window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, []);
};

export default useScrollAnimation;
