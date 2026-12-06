import React, { useEffect, useRef } from 'react';

/*
  A rotating 3D sphere of skill tags (pure DOM, crisp text, no extra WebGL).
  Spin direction and speed follow the pointer; drag to throw it.
*/
export default function TagSphere({ tags }) {
  const wrap = useRef(null);
  const items = useRef([]);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const n = tags.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const pts = tags.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      return { x: Math.cos(th) * r, y, z: Math.sin(th) * r };
    });

    let ax = 0.0022, ay = 0.0034;
    let tx = ax, ty = ay;
    let dragging = false, lx = 0, ly = 0;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      if (dragging) {
        ty = (e.clientX - lx) * 0.0016;
        tx = -(e.clientY - ly) * 0.0016;
        lx = e.clientX; ly = e.clientY;
        return;
      }
      const inside = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
      if (!inside) { tx = 0.0022; ty = 0.0034; return; }
      ty = ((e.clientX - r.left) / r.width - 0.5) * 0.02;
      tx = -((e.clientY - r.top) / r.height - 0.5) * 0.02;
    };
    const onDown = (e) => { dragging = true; lx = e.clientX; ly = e.clientY; el.classList.add('is-grabbing'); };
    const onUp = () => { dragging = false; el.classList.remove('is-grabbing'); };
    window.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);

    let visible = true;
    const io = new IntersectionObserver((en) => { visible = en[0].isIntersecting; });
    io.observe(el);

    let raf;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      ax += (tx - ax) * 0.06;
      ay += (ty - ay) * 0.06;
      const sx = Math.sin(reduced ? 0 : ax), cx = Math.cos(reduced ? 0 : ax);
      const sy = Math.sin(reduced ? 0 : ay), cy = Math.cos(reduced ? 0 : ay);
      const R = Math.min(el.clientWidth, el.clientHeight) * 0.4;
      pts.forEach((p, i) => {
        // rotate around X then Y
        const y1 = p.y * cx - p.z * sx;
        const z1 = p.y * sx + p.z * cx;
        const x2 = p.x * cy + z1 * sy;
        const z2 = -p.x * sy + z1 * cy;
        p.x = x2; p.y = y1; p.z = z2;
        const node = items.current[i];
        if (!node) return;
        const depth = (z2 + 1) / 2; // 0 back, 1 front
        const s = 0.6 + depth * 0.65;
        node.style.transform = `translate(-50%, -50%) translate3d(${x2 * R}px, ${y1 * R}px, 0) scale(${s})`;
        node.style.opacity = (0.22 + depth * 0.78).toFixed(3);
        node.style.zIndex = String(Math.round(depth * 100));
        node.style.filter = depth < 0.35 ? `blur(${(0.35 - depth) * 4}px)` : 'none';
      });
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [tags]);

  return (
    <div className="tagsphere" ref={wrap} aria-label="Skills sphere">
      <div className="tagsphere__core" />
      {tags.map((t, i) => (
        <span
          key={t.name}
          ref={(n) => (items.current[i] = n)}
          className={`tag tag--${t.kind}`}
        >
          {t.name}
        </span>
      ))}
    </div>
  );
}
