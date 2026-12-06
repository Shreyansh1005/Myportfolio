import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { feature } from 'topojson-client';
import landTopo from 'world-atlas/land-110m.json';

/*
  Tech Earth
  - dark ocean sphere with glowing land texture
  - dotted land layer (points only where there is land)
  - cyan coastlines, fresnel rim and atmosphere glow
  - animated data arcs from India to cities worldwide, with pulsing markers
  - two tilted orbits with satellites, and a star field
  - drag to spin (with inertia), slow auto-rotate, pauses off-screen
*/

const R = 4;
const DEG = Math.PI / 180;

const HUB = { name: 'India', lat: 22.5, lon: 79 };
const CITIES = [
  { name: 'Riyadh', lat: 24.7, lon: 46.7 },
  { name: 'Dubai', lat: 25.2, lon: 55.3 },
  { name: 'London', lat: 51.5, lon: -0.1 },
  { name: 'Frankfurt', lat: 50.1, lon: 8.7 },
  { name: 'New York', lat: 40.7, lon: -74 },
  { name: 'San Francisco', lat: 37.8, lon: -122.4 },
  { name: 'Singapore', lat: 1.35, lon: 103.8 },
  { name: 'Tokyo', lat: 35.7, lon: 139.7 },
  { name: 'Sydney', lat: -33.9, lon: 151.2 },
  { name: 'Nairobi', lat: -1.3, lon: 36.8 },
];

function ll2v(lat, lon, r = R) {
  const phi = (90 - lat) * DEG;
  const theta = (lon + 180) * DEG;
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

/* Draws every land ring onto an equirectangular canvas, unwrapping longitudes
   so polygons that cross the date line close properly. */
function drawLand(ctx, W, H, rings, mode) {
  const px = (lon) => ((lon + 180) / 360) * W;
  const py = (lat) => ((90 - lat) / 180) * H;
  ctx.beginPath();
  rings.forEach((ring) => {
    let prev = ring[0][0];
    let shift = 0;
    const pts = ring.map(([lon, lat]) => {
      const d = lon - prev;
      if (d > 180) shift -= 360;
      else if (d < -180) shift += 360;
      prev = lon;
      return [lon + shift, lat];
    });
    [-W, 0, W].forEach((off) => {
      pts.forEach(([lon, lat], i) => {
        const x = px(lon) + off;
        const y = py(lat);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
    });
  });
  if (mode === 'fill') ctx.fill('evenodd');
  else ctx.stroke();
}

function landRings() {
  const geo = feature(landTopo, landTopo.objects.land);
  const rings = [];
  geo.features.forEach((f) => {
    const g = f.geometry;
    const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
    polys.forEach((poly) => poly.forEach((ring) => rings.push(ring)));
  });
  return rings;
}

function dotTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.35, 'rgba(255,255,255,0.9)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const arcVert = `
  varying vec2 vUv;
  void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
`;
const arcFrag = `
  uniform float uTime; uniform float uOffset; uniform vec3 uA; uniform vec3 uB;
  varying vec2 vUv;
  void main(){
    float t = vUv.x;
    float head = fract(uTime * 0.28 + uOffset) * 1.4 - 0.2;
    float d = head - t;
    float pulse = (d > 0.0 && d < 0.32) ? pow(1.0 - d / 0.32, 2.0) : 0.0;
    float base = 0.14;
    vec3 col = mix(uA, uB, t);
    gl_FragColor = vec4(col * (1.0 + pulse * 1.6), base + pulse);
  }
`;

const fresnelVert = `
  varying vec3 vN; varying vec3 vV;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position,1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;
const atmoFrag = `
  uniform vec3 uColor; uniform float uPow; uniform float uStrength;
  varying vec3 vN; varying vec3 vV;
  void main(){
    float f = pow(clamp(1.0 - abs(dot(vN, vV)), 0.0, 1.0), uPow) * uStrength;
    gl_FragColor = vec4(uColor * f, f);
  }
`;

export default function TechGlobe({ className = '' }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.innerWidth < 760;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, mount.clientWidth / mount.clientHeight, 0.1, 300);
    camera.position.set(0, 0.6, small ? 16.5 : 15.2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const disposables = [];
    const keep = (x) => { disposables.push(x); return x; };

    // ---------- stars ----------
    const starCount = small ? 700 : 1600;
    const sp = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(40 + Math.random() * 60);
      sp.set([v.x, v.y, v.z], i * 3);
    }
    const starGeo = keep(new THREE.BufferGeometry());
    starGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    const starMat = keep(new THREE.PointsMaterial({
      size: 0.22, map: keep(dotTexture()), color: 0xbfd8ff, transparent: true,
      opacity: 0.7, depthWrite: false,
    }));
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // ---------- globe group ----------
    const world = new THREE.Group();
    scene.add(world);
    const globe = new THREE.Group();
    world.add(globe);

    const rings = landRings();

    // land mask (used for the dotted layer)
    const MW = 1024, MH = 512;
    const mask = document.createElement('canvas');
    mask.width = MW; mask.height = MH;
    const mctx = mask.getContext('2d');
    mctx.fillStyle = '#fff';
    drawLand(mctx, MW, MH, rings, 'fill');
    const maskData = mctx.getImageData(0, 0, MW, MH).data;
    const isLand = (lat, lon) => {
      const x = Math.min(MW - 1, Math.max(0, Math.floor(((lon + 180) / 360) * MW)));
      const y = Math.min(MH - 1, Math.max(0, Math.floor(((90 - lat) / 180) * MH)));
      return maskData[(y * MW + x) * 4] > 128;
    };

    // surface texture: deep ocean + softly lit land + glowing coast
    const TW = 2048, TH = 1024;
    const tex = document.createElement('canvas');
    tex.width = TW; tex.height = TH;
    const t = tex.getContext('2d');
    const ocean = t.createLinearGradient(0, 0, 0, TH);
    ocean.addColorStop(0, '#04102a');
    ocean.addColorStop(0.5, '#061a3d');
    ocean.addColorStop(1, '#04102a');
    t.fillStyle = ocean;
    t.fillRect(0, 0, TW, TH);
    // faint lat/long grid
    t.strokeStyle = 'rgba(80,160,255,0.07)';
    t.lineWidth = 1;
    for (let i = 0; i <= 36; i++) { t.beginPath(); t.moveTo((i / 36) * TW, 0); t.lineTo((i / 36) * TW, TH); t.stroke(); }
    for (let i = 0; i <= 18; i++) { t.beginPath(); t.moveTo(0, (i / 18) * TH); t.lineTo(TW, (i / 18) * TH); t.stroke(); }
    t.fillStyle = '#0b3266';
    drawLand(t, TW, TH, rings, 'fill');
    t.strokeStyle = 'rgba(90,220,255,0.95)';
    t.lineWidth = 2.2;
    t.shadowColor = 'rgba(56,189,248,1)';
    t.shadowBlur = 14;
    drawLand(t, TW, TH, rings, 'stroke');
    t.shadowBlur = 0;
    const surfaceTex = keep(new THREE.CanvasTexture(tex));
    surfaceTex.colorSpace = THREE.SRGBColorSpace;
    surfaceTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const sphereGeo = keep(new THREE.SphereGeometry(R, 96, 96));
    const surfaceMat = keep(new THREE.MeshBasicMaterial({ map: surfaceTex }));
    globe.add(new THREE.Mesh(sphereGeo, surfaceMat));

    // dotted land
    const N = small ? 9000 : 16000;
    const dots = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const th = golden * i;
      const x = Math.cos(th) * rad;
      const z = Math.sin(th) * rad;
      const lat = Math.asin(y) / DEG;
      // invert ll2v for longitude
      let lon = Math.atan2(z, -x) / DEG - 180;
      if (lon < -180) lon += 360;
      if (isLand(lat, lon)) dots.push(x * R * 1.006, y * R * 1.006, z * R * 1.006);
    }
    const dotGeo = keep(new THREE.BufferGeometry());
    dotGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(dots), 3));
    const dotMat = keep(new THREE.PointsMaterial({
      size: small ? 0.075 : 0.06, map: keep(dotTexture()), color: 0x8be9ff,
      transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    globe.add(new THREE.Points(dotGeo, dotMat));

    // inner rim + outer atmosphere
    const rimMat = keep(new THREE.ShaderMaterial({
      vertexShader: fresnelVert, fragmentShader: atmoFrag,
      uniforms: { uColor: { value: new THREE.Color(0x38bdf8) }, uPow: { value: 3.0 }, uStrength: { value: 1.1 } },
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    const rim = new THREE.Mesh(keep(new THREE.SphereGeometry(R * 1.01, 64, 64)), rimMat);
    world.add(rim);

    const atmoMat = keep(new THREE.ShaderMaterial({
      vertexShader: fresnelVert, fragmentShader: atmoFrag,
      uniforms: { uColor: { value: new THREE.Color(0x3b82f6) }, uPow: { value: 4.5 }, uStrength: { value: 2.2 } },
      side: THREE.BackSide, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    const atmo = new THREE.Mesh(keep(new THREE.SphereGeometry(R * 1.22, 64, 64)), atmoMat);
    world.add(atmo);

    // ---------- arcs + markers ----------
    const hubV = ll2v(HUB.lat, HUB.lon, R);
    const arcMats = [];
    const pulses = [];
    const markerGeo = keep(new THREE.SphereGeometry(0.055, 16, 16));
    const ringGeo = keep(new THREE.RingGeometry(0.07, 0.1, 40));

    const addMarker = (v, color, size = 1, phase = 0) => {
      const m = new THREE.Mesh(markerGeo, keep(new THREE.MeshBasicMaterial({ color })));
      m.position.copy(v.clone().multiplyScalar(1.008));
      m.scale.setScalar(size);
      globe.add(m);
      const ringMat = keep(new THREE.MeshBasicMaterial({
        color, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false,
      }));
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(v.clone().multiplyScalar(1.012));
      ring.lookAt(v.clone().multiplyScalar(2));
      globe.add(ring);
      pulses.push({ ring, mat: ringMat, phase, size });
    };

    addMarker(hubV, 0xfbbf24, 1.8, 0);

    CITIES.forEach((c, i) => {
      const end = ll2v(c.lat, c.lon, R);
      const ang = hubV.angleTo(end);
      const lift = R + 0.6 + ang * 1.15;
      const c1 = hubV.clone().lerp(end, 0.25).normalize().multiplyScalar(lift);
      const c2 = hubV.clone().lerp(end, 0.75).normalize().multiplyScalar(lift);
      const curve = new THREE.CubicBezierCurve3(hubV.clone(), c1, c2, end);
      const tube = keep(new THREE.TubeGeometry(curve, 90, small ? 0.018 : 0.014, 8, false));
      const mat = keep(new THREE.ShaderMaterial({
        vertexShader: arcVert, fragmentShader: arcFrag,
        uniforms: {
          uTime: { value: 0 },
          uOffset: { value: i / CITIES.length },
          uA: { value: new THREE.Color(0xfbbf24) },
          uB: { value: new THREE.Color(i % 2 ? 0x22d3ee : 0xa78bfa) },
        },
        transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      arcMats.push(mat);
      globe.add(new THREE.Mesh(tube, mat));
      addMarker(end, i % 2 ? 0x22d3ee : 0xa78bfa, 1, (i + 1) * 0.37);
    });

    // ---------- orbits + satellites ----------
    const sats = [];
    const makeOrbit = (rx, rz, tiltX, tiltZ, color, speed, phase) => {
      const g = new THREE.Group();
      g.rotation.set(tiltX, 0, tiltZ);
      world.add(g);
      const curve = new THREE.EllipseCurve(0, 0, rx, rz, 0, Math.PI * 2);
      const pts = curve.getPoints(220).map((p) => new THREE.Vector3(p.x, 0, p.y));
      const lineGeo = keep(new THREE.BufferGeometry().setFromPoints(pts));
      const lineMat = keep(new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.38, blending: THREE.AdditiveBlending }));
      g.add(new THREE.LineLoop(lineGeo, lineMat));

      const sat = new THREE.Group();
      const bodyMat = keep(new THREE.MeshBasicMaterial({ color: 0xe2e8f0 }));
      const panelMat = keep(new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide }));
      const body = new THREE.Mesh(keep(new THREE.BoxGeometry(0.16, 0.16, 0.22)), bodyMat);
      const panelGeo = keep(new THREE.PlaneGeometry(0.34, 0.13));
      const p1 = new THREE.Mesh(panelGeo, panelMat); p1.position.x = 0.28;
      const p2 = new THREE.Mesh(panelGeo, panelMat); p2.position.x = -0.28;
      const glow = new THREE.Sprite(keep(new THREE.SpriteMaterial({
        map: keep(dotTexture()), color, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false,
      })));
      glow.scale.setScalar(0.6);
      sat.add(body, p1, p2, glow);
      g.add(sat);
      sats.push({ sat, rx, rz, speed, phase });
    };
    makeOrbit(6.0, 5.2, 1.15, 0.35, 0xfb923c, 0.22, 0);
    makeOrbit(5.5, 5.5, 1.75, -0.55, 0x22d3ee, 0.16, 2.1);
    makeOrbit(6.6, 5.9, 1.4, 0.95, 0xa78bfa, 0.12, 4.0);

    // ---------- initial orientation: India facing the viewer ----------
    globe.rotation.y = -Math.atan2(hubV.x, hubV.z) + 0.35;
    world.rotation.x = 0.28;
    world.rotation.z = -0.12;

    // ---------- interaction ----------
    let dragging = false;
    let lastX = 0, lastY = 0;
    let velY = 0, velX = 0;
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };

    const down = (e) => {
      dragging = true;
      lastX = e.clientX; lastY = e.clientY;
      mount.classList.add('is-grabbing');
    };
    const move = (e) => {
      const r = mount.getBoundingClientRect();
      tilt.tx = ((e.clientX - r.left) / r.width - 0.5) * 0.25;
      tilt.ty = ((e.clientY - r.top) / r.height - 0.5) * 0.18;
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      velY = dx * 0.006;
      velX = dy * 0.004;
      globe.rotation.y += velY;
      world.rotation.x = THREE.MathUtils.clamp(world.rotation.x + velX, -0.6, 0.9);
      lastX = e.clientX; lastY = e.clientY;
    };
    const up = () => { dragging = false; mount.classList.remove('is-grabbing'); };
    mount.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerup', up);

    let visible = true;
    const io = new IntersectionObserver((en) => { visible = en[0].isIntersecting; });
    io.observe(mount);

    const clock = new THREE.Clock();
    let raf;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const el = clock.getElapsedTime();

      if (!dragging) {
        velY *= 0.94; velX *= 0.9;
        globe.rotation.y += velY + (reduced ? 0 : 0.0016);
      }
      tilt.x += (tilt.tx - tilt.x) * 0.04;
      tilt.y += (tilt.ty - tilt.y) * 0.04;
      scene.rotation.y = tilt.x;
      scene.rotation.x = tilt.y;

      if (!reduced) {
        arcMats.forEach((m) => { m.uniforms.uTime.value = el; });
        pulses.forEach((p) => {
          const k = (el * 0.7 + p.phase) % 1;
          p.ring.scale.setScalar(p.size * (1 + k * 2.4));
          p.mat.opacity = 0.85 * (1 - k);
        });
        sats.forEach((s) => {
          const a = el * s.speed + s.phase;
          s.sat.position.set(Math.cos(a) * s.rx, 0, Math.sin(a) * s.rz);
          s.sat.rotation.y = -a;
        });
        stars.rotation.y = el * 0.004;
      }
      renderer.render(scene, camera);
    };
    loop();

    const resize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mount.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      disposables.forEach((d) => d.dispose && d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className={`globe-canvas ${className}`} aria-label="Interactive 3D globe — drag to spin" role="img" />;
}
