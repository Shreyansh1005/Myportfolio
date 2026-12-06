import React, { useState } from 'react';
import Icon from './Icon';
import { MOCKS } from './Mockups';
import { FEATURED, PROJECTS } from '../data';

const LABEL = { zoho: 'Zoho', web: 'Web App', mobile: 'Mobile', ai: 'AI / ML' };
const FILTERS = [['all', 'All'], ['zoho', 'Zoho'], ['web', 'Web'], ['ai', 'AI / ML']];

export default function Work() {
  const [f, setF] = useState('all');
  const list = f === 'all' ? PROJECTS : PROJECTS.filter((p) => p.tag === f);

  return (
    <section id="work" className="section">
      <div className="wrap">
        <div className="head" data-reveal>
          <p className="kicker">My work</p>
          <h2 className="title">Projects<span className="dot">.</span></h2>
          <p className="sub">
            Real products, from analytics platforms and mobile apps to Zoho
            Creator systems that run day-to-day operations.
          </p>
        </div>

        <div className="feat">
          {FEATURED.map((p, i) => {
            const Mock = MOCKS[p.mock];
            return (
              <article key={p.title} className={`feat__row ${i % 2 ? 'feat__row--r' : ''}`}>
                <div className={`feat__visual feat__visual--${p.mock}`} data-reveal>
                  <div className="feat__halo" />
                  <div className="feat__stage" data-tilt>
                    <Mock />
                  </div>
                </div>
                <div className="feat__copy" data-reveal>
                  <div className="feat__num">0{i + 1}</div>
                  <span className={`badge badge--${p.tag}`}>{LABEL[p.tag]}</span>
                  <h3>{p.title}</h3>
                  <p className="feat__kicker">{p.kicker}</p>
                  <p className="feat__text">{p.text}</p>
                  <ul className="feat__points">
                    {p.points.map((x) => (
                      <li key={x}><Icon name="check" size={14} stroke={2.4} />{x}</li>
                    ))}
                  </ul>
                  <div className="stack">
                    {p.stack.map((s) => <span key={s}>{s}</span>)}
                  </div>
                  {(p.links.live || p.links.code) && (
                    <div className="feat__links">
                      {p.links.live && <a href={p.links.live} className="btn btn--primary btn--sm">Live demo <Icon name="ext" size={14} /></a>}
                      {p.links.code && <a href={p.links.code} className="btn btn--glass btn--sm"><Icon name="github" size={14} /> Source</a>}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="more">
          <div className="more__head" data-reveal>
            <h3>More builds</h3>
            <div className="filters">
              {FILTERS.map(([id, label]) => (
                <button key={id} className={`filter ${f === id ? 'is-on' : ''}`} onClick={() => setF(id)}>
                  {label}
                  <span>{id === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.tag === id).length}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bento">
            {list.map((p) => (
              <article key={p.title} className={`card card--${p.tag}`} data-tilt>
                <div className="sheen" />
                <div className="card__top">
                  <span className={`badge badge--${p.tag}`}>{LABEL[p.tag]}</span>
                  <span className="card__go"><Icon name="arrow" size={16} /></span>
                </div>
                <h4>{p.title}</h4>
                <p className="card__sub">{p.sub}</p>
                <p className="card__text">{p.text}</p>
                <div className="stack stack--sm">
                  {p.stack.map((s) => <span key={s}>{s}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
