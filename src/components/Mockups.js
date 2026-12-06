import React from 'react';

/* Stylised device mockups built in CSS — no screenshots needed. */

function Browser({ url, children }) {
  return (
    <div className="mk-browser">
      <div className="mk-browser__bar">
        <span /><span /><span />
        <div className="mk-browser__url">{url}</div>
      </div>
      <div className="mk-browser__body">{children}</div>
    </div>
  );
}

export function ZuariMock() {
  const bars = [42, 64, 51, 78, 69, 88, 74, 95, 81, 70, 86, 99];
  return (
    <Browser url="zuari-insights.vercel.app/claims">
      <div className="zm">
        <aside className="zm__side">
          <div className="zm__logo">ZI</div>
          {['Claims', 'Policies', 'Customers', 'Meets', 'Reports'].map((x, i) => (
            <div key={x} className={`zm__nav ${i === 0 ? 'is-on' : ''}`}>{x}</div>
          ))}
        </aside>
        <div className="zm__main">
          <div className="zm__head">
            <div>
              <div className="zm__eyebrow">CLAIMS · OCT 2026</div>
              <div className="zm__title">Pending Claims Summary</div>
            </div>
            <div className="zm__btn">Export PDF</div>
          </div>
          <div className="zm__kpis">
            {[['Open claims', '64', '+8'], ['Avg ageing', '23 d', '−4'], ['Value at risk', '₹2.4 Cr', '+12%'], ['Settled', '91%', '+3%']].map(([k, v, d]) => (
              <div key={k} className="zm__kpi">
                <span>{k}</span><strong>{v}</strong><em>{d}</em>
              </div>
            ))}
          </div>
          <div className="zm__charts">
            <div className="zm__chart">
              <div className="zm__chart-t">Monthly intake</div>
              <div className="zm__bars">
                {bars.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
              </div>
            </div>
            <div className="zm__donut-wrap">
              <div className="zm__chart-t">By ageing</div>
              <div className="zm__donut"><span>64</span></div>
              <div className="zm__legend"><b className="l1" />0–30 <b className="l2" />31–90 <b className="l3" />90+</div>
            </div>
          </div>
        </div>
      </div>
    </Browser>
  );
}

export function GameStatsMock() {
  return (
    <div className="mk-phone">
      <div className="mk-phone__notch" />
      <div className="gs">
        <div className="gs__top">
          <div>
            <div className="gs__hi">Career · Smash Karts</div>
            <div className="gs__name">Player One</div>
          </div>
          <div className="gs__lvl">LV 42</div>
        </div>
        <div className="gs__tiles">
          <div className="gs__tile"><span>Matches</span><strong>432</strong></div>
          <div className="gs__tile gs__tile--g"><span>1st rate</span><strong>31.4%</strong></div>
          <div className="gs__tile gs__tile--c"><span>Smash/Death</span><strong>2.18</strong></div>
          <div className="gs__tile gs__tile--v"><span>Top-3</span><strong>58%</strong></div>
        </div>
        <div className="gs__card">
          <div className="gs__card-t">Win rate · 30 days</div>
          <svg viewBox="0 0 200 70" className="gs__spark" preserveAspectRatio="none">
            <defs>
              <linearGradient id="gsg" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#22d3ee" stopOpacity="0.45" />
                <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 52 L18 46 L36 50 L54 38 L72 42 L90 30 L108 34 L126 22 L144 28 L162 16 L180 20 L200 10 L200 70 L0 70Z" fill="url(#gsg)" />
            <path d="M0 52 L18 46 L36 50 L54 38 L72 42 L90 30 L108 34 L126 22 L144 28 L162 16 L180 20 L200 10" fill="none" stroke="#22d3ee" strokeWidth="2" />
            <circle cx="200" cy="10" r="3.5" fill="#22d3ee" />
          </svg>
        </div>
        <div className="gs__card">
          <div className="gs__card-t">Leaderboard</div>
          {[['1', 'Player One', '2,166'], ['2', 'NightOwl', '1,904'], ['3', 'Rocketeer', '1,771']].map(([r, n, s]) => (
            <div key={r} className="gs__row"><b>{r}</b><span>{n}</span><em>{s}</em></div>
          ))}
        </div>
        <div className="gs__tabbar"><i className="is-on" /><i /><i /><i /></div>
      </div>
    </div>
  );
}

export function CreatorMock() {
  const stages = [
    ['Requisition', 'PR-1042', 'done'],
    ['Purchase Order', 'PO-0388', 'done'],
    ['GRN', 'GRN-0217', 'live'],
    ['Issue', 'Pending', 'wait'],
  ];
  return (
    <Browser url="creator.zoho.com/procurement-suite">
      <div className="cm">
        <div className="cm__head">
          <div className="cm__app"><span className="cm__dot" />Procurement Suite</div>
          <div className="cm__tabs"><b className="is-on">Dashboard</b><b>Requisitions</b><b>Orders</b><b>Stock</b></div>
        </div>
        <div className="cm__flow">
          {stages.map(([t, id, s], i) => (
            <React.Fragment key={t}>
              <div className={`cm__stage cm__stage--${s}`}>
                <div className="cm__stage-t">{t}</div>
                <div className="cm__stage-id">{id}</div>
              </div>
              {i < stages.length - 1 && <div className={`cm__link ${s === 'done' ? 'is-done' : ''}`} />}
            </React.Fragment>
          ))}
        </div>
        <div className="cm__grid">
          <div className="cm__panel">
            <div className="cm__panel-t">Approvals waiting</div>
            {[['PR-1051', 'Store Manager', '2h'], ['PO-0391', 'Finance Head', '5h'], ['PR-1049', 'Plant Head', '1d']].map(([a, b, c]) => (
              <div className="cm__row" key={a}><b>{a}</b><span>{b}</span><em>{c}</em></div>
            ))}
          </div>
          <div className="cm__panel">
            <div className="cm__panel-t">Stock by store</div>
            {[['Main Store', 82], ['Site A', 54], ['Site B', 31]].map(([n, v]) => (
              <div className="cm__meter" key={n}>
                <span>{n}</span>
                <div><i style={{ width: `${v}%` }} /></div>
                <em>{v}%</em>
              </div>
            ))}
          </div>
        </div>
        <div className="cm__deluge">
          <span className="k">on success</span> {'{'} <span className="f">zoho.inventory.updateRecord</span>(<span className="s">"items"</span>, orgId, itemId, stockMap); {'}'}
        </div>
      </div>
    </Browser>
  );
}

export const MOCKS = { zuari: ZuariMock, gamestats: GameStatsMock, creator: CreatorMock };
