import React from 'react';
import { PROFILE } from '../data';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__big" aria-hidden="true">SHREYANSH</div>
      <div className="wrap footer__row">
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <nav>
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <span>Built with React &amp; Three.js</span>
      </div>
    </footer>
  );
}
