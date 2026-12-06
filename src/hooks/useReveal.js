import { useEffect } from 'react';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Adds .is-visible to every [data-reveal] element as it scrolls into view. */
export default function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    if (reducedMotion()) { els.forEach((el) => el.classList.add('is-visible')); return; }
    const io = new IntersectionObserver(
      (en) => en.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* Counts [data-count] numbers up the first time they are seen. */
export function useCountUp() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-count]');
    const run = (el) => {
      const end = parseFloat(el.dataset.count);
      const suf = el.dataset.suffix || '';
      if (reducedMotion()) { el.textContent = end + suf; return; }
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min((now - t0) / 1500, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      (en) => en.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }),
      { threshold: 0.6 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* 3D tilt + light sheen on any [data-tilt] element (delegated, so cards
   added later — e.g. after filtering — work too). */
export function useTilt() {
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches || reducedMotion()) return;
    let current = null;
    const reset = (el) => { if (el) el.style.transform = ''; };
    const onMove = (e) => {
      const el = e.target.closest && e.target.closest('[data-tilt]');
      if (el !== current) { reset(current); current = el; }
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      const k = r.width > 520 ? 5 : 10;
      el.style.transform = `perspective(1000px) rotateY(${x * k}deg) rotateX(${-y * k}deg) translateZ(0)`;
      el.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
      el.style.setProperty('--my', `${(y + 0.5) * 100}%`);
    };
    const onLeave = () => { reset(current); current = null; };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);
}

/* A soft light that follows the cursor across the page. */
export function useCursorGlow() {
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return;
    const el = document.querySelector('.cursor-glow');
    if (!el) return;
    let x = window.innerWidth / 2, y = window.innerHeight / 2, cx = x, cy = y, raf;
    const onMove = (e) => { x = e.clientX; y = e.clientY; };
    const loop = () => {
      cx += (x - cx) * 0.12; cy += (y - cy) * 0.12;
      el.style.transform = `translate3d(${cx - 300}px, ${cy - 300}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', onMove); };
  }, []);
}

/* Fills the experience timeline line as you scroll through it. */
export function useTimelineFill() {
  useEffect(() => {
    const line = document.querySelector('.xp');
    const fill = document.querySelector('.xp__line-fill');
    if (!line || !fill) return;
    const onScroll = () => {
      const r = line.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 0.6 - r.top) / r.height, 0), 1);
      fill.style.transform = `scaleY(${p})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
}
