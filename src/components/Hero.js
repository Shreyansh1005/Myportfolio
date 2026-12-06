import React, { useEffect, useState } from 'react';
import TechGlobe from '../three/TechGlobe';
import Icon from './Icon';
import { PROFILE } from '../data';

function useTypewriter(words) {
  const [text, setText] = useState('');
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setText(words[0]); return; }
    const full = words[i];
    const id = setTimeout(() => {
      if (!del) {
        const n = full.slice(0, text.length + 1);
        setText(n);
        if (n === full) setTimeout(() => setDel(true), 1500);
      } else {
        const n = full.slice(0, text.length - 1);
        setText(n);
        if (!n) { setDel(false); setI((x) => (x + 1) % words.length); }
      }
    }, del ? 35 : 75);
    return () => clearTimeout(id);
  }, [text, del, i, words]);
  return text;
}

export default function Hero() {
  const role = useTypewriter(PROFILE.roles);

  return (
    <section id="home" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__aurora hero__aurora--a" />
        <div className="hero__aurora hero__aurora--b" />
        <div className="hero__grid" />
      </div>

      <div className="hero__globe">
        <TechGlobe />
        <div className="chip chip--float chip--a">
          <span className="chip__dot chip__dot--amber" />
          <div><b>Based in India</b><span>Shipping worldwide</span></div>
        </div>
        <div className="chip chip--float chip--b">
          <span className="chip__ico"><Icon name="grid" size={15} /></span>
          <div><b>8+ Zoho apps</b><span>Creator · CRM · Books</span></div>
        </div>
        <div className="chip chip--float chip--c">
          <span className="chip__ico chip__ico--c"><Icon name="code" size={15} /></span>
          <div><b>MERN + Native</b><span>Web &amp; mobile</span></div>
        </div>
        <div className="hero__hint"><Icon name="drag" size={14} /> Drag to spin the globe</div>
      </div>

      <div className="hero__inner">
        <div className="hero__copy">
          <div className="hero__status"><span className="pulse" /> Available for freelance &amp; full-time</div>

          <div className="hero__line">
            <span className="hero__bar" />
            <div>
              <p className="hero__hi">Hi, I'm</p>
              <h1 className="hero__name">
                <span className="grad-text">Shreyansh</span>
                <br />Dubey
              </h1>
            </div>
          </div>

          <p className="hero__role" aria-live="polite">
            <span className="hero__role-pre">I'm a</span>{' '}
            <span className="hero__role-text">{role}</span>
            <span className="caret" />
          </p>

          <p className="hero__desc">
            I build web platforms, mobile apps and Zoho business systems —
            from the first requirement to a product people use every day.
          </p>

          <div className="hero__actions">
            <a href="#work" className="btn btn--primary">See my work <Icon name="arrow" size={16} /></a>
            <a href="#contact" className="btn btn--glass">Start a project</a>
          </div>

          <div className="hero__social">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" size={18} /></a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" size={18} /></a>
            <a href={`mailto:${PROFILE.email}`} aria-label="Email"><Icon name="mail" size={18} /></a>
            <span className="hero__social-line" />
            <span className="hero__social-txt">Follow the build</span>
          </div>
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll down">
        <span className="hero__mouse"><i /></span>
      </a>
    </section>
  );
}
