import React from 'react';
import Icon from './Icon';
import { EXPERIENCE } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <div className="head" data-reveal>
          <p className="kicker">What I have done so far</p>
          <h2 className="title">Work Experience<span className="dot">.</span></h2>
        </div>

        <div className="xp">
          <div className="xp__line"><i className="xp__line-fill" /></div>
          {EXPERIENCE.map((e, i) => (
            <div key={e.role + e.org} className={`xp__item ${i % 2 ? 'xp__item--r' : ''}`} data-reveal>
              <div className={`xp__node ${e.current ? 'is-live' : ''}`}>
                <Icon name={e.icon} size={20} />
              </div>
              <div className="xp__date">{e.period}</div>
              <div className="xp__card" data-tilt>
                <div className="sheen" />
                <span className="xp__arrow" />
                <h3>{e.role}</h3>
                <div className="xp__org">
                  {e.org}
                  {e.current && <span className="live-pill">Current</span>}
                </div>
                <ul>
                  {e.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
