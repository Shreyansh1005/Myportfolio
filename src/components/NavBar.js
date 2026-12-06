import React, { useEffect, useState } from 'react';

const LINKS = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['work', 'Work'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (en) => en.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    LINKS.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav__pill">
        <a href="#home" className="nav__brand" aria-label="Back to top">
          <span className="nav__mark">SD</span>
          <span className="nav__name">Shreyansh<span>.dev</span></span>
        </a>
        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="nav__cta">Let's talk</a>
        <button className={`nav__burger ${open ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)}
          aria-label="Menu" aria-expanded={open}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
