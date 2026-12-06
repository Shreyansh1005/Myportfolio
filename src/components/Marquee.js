import React from 'react';

const ITEMS = ['Zoho Creator', 'React', 'Deluge', 'Node.js', 'Three.js', 'MongoDB', 'React Native', 'Zoho CRM', 'Express', 'Expo', 'Zoho Books', 'JavaScript', 'Vercel', 'REST APIs'];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((t, i) => (
          <span key={i} className="marquee__item">
            {t}<i className="marquee__star">✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}
