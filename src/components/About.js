import React from 'react';
import LiquidScene from '../three/LiquidScene';
import Icon from './Icon';
import { SERVICES } from '../data';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <div className="about">
          <div className="about__copy" data-reveal>
            <p className="kicker">Introduction</p>
            <h2 className="title">Overview<span className="dot">.</span></h2>
            <p className="lead">
              I'm a developer who works in two worlds. On one side, custom
              products on the <b>MERN stack</b> and <b>React Native</b>. On the
              other, fast business systems on the <b>Zoho ecosystem</b> —
              Creator, CRM, Books and Deluge.
            </p>
            <p className="lead">
              That means the right tool for each job: a Creator app shipped in
              two weeks when speed matters, or a custom React platform with its
              own API and database when it doesn't fit a box.
            </p>
            <div className="about__numbers">
              <div><b data-count="15" data-suffix="+">0</b><span>Projects shipped</span></div>
              <div><b data-count="8" data-suffix="+">0</b><span>Zoho apps live</span></div>
              <div><b data-count="12" data-suffix="+">0</b><span>Technologies</span></div>
            </div>
          </div>

          <div className="about__visual" data-reveal>
            <LiquidScene />
            <div className="about__tag about__tag--a">Creator · Deluge</div>
            <div className="about__tag about__tag--b">React · Three.js</div>
            <div className="about__tag about__tag--c">Node · MongoDB</div>
          </div>
        </div>

        <div className="services">
          {SERVICES.map((s, i) => (
            <div key={s.title} className={`svc svc--${s.tone}`} data-reveal data-tilt
              style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="svc__inner">
                <div className="sheen" />
                <div className="svc__icon"><Icon name={s.icon} size={26} stroke={1.5} /></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
