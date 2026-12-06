import React from 'react';
import TagSphere from '../three/TagSphere';
import { TAGS, SKILL_GROUPS } from '../data';

export default function Skills() {
  return (
    <section id="skills" className="section section--tint">
      <div className="wrap">
        <div className="skills">
          <div className="skills__sphere" data-reveal>
            <TagSphere tags={TAGS} />
            <p className="skills__hint">Move your pointer over the sphere, or drag it</p>
          </div>

          <div className="skills__copy" data-reveal>
            <p className="kicker">Toolkit</p>
            <h2 className="title">Skills<span className="dot">.</span></h2>
            <p className="lead">
              Custom code where a product needs it, low-code where speed wins.
              These are the tools I reach for every week.
            </p>

            <div className="meters">
              {SKILL_GROUPS.map((g) => (
                <div key={g.name} className={`meter meter--${g.kind}`}>
                  <div className="meter__row">
                    <b>{g.name}</b>
                    <span>{g.level}%</span>
                  </div>
                  <div className="meter__track"><i style={{ '--w': `${g.level}%` }} /></div>
                  <p>{g.items}</p>
                </div>
              ))}
            </div>

            <div className="legend">
              <span><i className="lg lg--zoho" />Zoho</span>
              <span><i className="lg lg--web" />Frontend</span>
              <span><i className="lg lg--back" />Backend</span>
              <span><i className="lg lg--mobile" />Mobile</span>
              <span><i className="lg lg--tool" />Tools</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
