import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/*
  Liquid iridescent blob (custom noise shader) wrapped by a chrome torus,
  with small iridescent orbs orbiting. The blob ripples harder when the
  pointer is over it and turns to follow the cursor.
*/

const NOISE = `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const blobVert = `
uniform float uTime; uniform float uAmp;
varying vec3 vN; varying vec3 vV; varying float vNoise;
${NOISE}
float disp(vec3 p){
  return snoise(p*0.55 + vec3(uTime*0.2)) * uAmp + snoise(p*1.3 - vec3(uTime*0.15)) * uAmp * 0.12;
}
void main(){
  vec3 p = position;
  vec3 n = normalize(p);
  float d = disp(p);
  vec3 pos = p + n * d;
  vec3 tg = normalize(abs(n.y) > 0.99 ? cross(n, vec3(1.0,0.0,0.0)) : cross(n, vec3(0.0,1.0,0.0)));
  vec3 bt = normalize(cross(n, tg));
  float e = 0.012; float len = length(p);
  vec3 p1 = normalize(p + tg*e) * len; vec3 p2 = normalize(p + bt*e) * len;
  vec3 q1 = p1 + normalize(p1) * disp(p1);
  vec3 q2 = p2 + normalize(p2) * disp(p2);
  vec3 nn = normalize(cross(q1 - pos, q2 - pos));
  vN = normalize(normalMatrix * nn);
  vec4 mv = modelViewMatrix * vec4(pos,1.0);
  vV = normalize(-mv.xyz);
  vNoise = d;
  gl_Position = projectionMatrix * mv;
}`;

const blobFrag = `
uniform float uTime;
varying vec3 vN; varying vec3 vV; varying float vNoise;
vec3 pal(float t){
  t = fract(t) * 3.0;
  vec3 c1 = vec3(0.13, 0.83, 0.93); vec3 c2 = vec3(0.57, 0.37, 1.0); vec3 c3 = vec3(0.96, 0.45, 0.71);
  if (t < 1.0) return mix(c1, c2, smoothstep(0.0, 1.0, t));
  if (t < 2.0) return mix(c2, c3, smoothstep(0.0, 1.0, t - 1.0));
  return mix(c3, c1, smoothstep(0.0, 1.0, t - 2.0));
}
void main(){
  vec3 N = normalize(vN); vec3 V = normalize(vV);
  float ndv = max(dot(N,V), 0.0);
  float fres = pow(1.0 - ndv, 2.4);
  vec3 irid = pal(fres*0.85 + vNoise*1.1 + uTime*0.035 + 0.58);
  
  vec3 L1 = normalize(vec3(0.5,0.85,0.6)); vec3 L2 = normalize(vec3(-0.85,-0.25,0.45));
  float spec = pow(max(dot(N, normalize(L1+V)),0.0), 70.0)*1.25 + pow(max(dot(N, normalize(L2+V)),0.0), 26.0)*0.35;
  float diff = max(dot(N,L1),0.0)*0.3 + 0.12;
  vec3 base = vec3(0.04,0.05,0.13);
  vec3 col = base*diff*3.0 + irid*(0.18 + fres*1.25) + vec3(spec);
  gl_FragColor = vec4(col, 1.0);
}`;

export default function LiquidScene({ className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const mount = ref.current;
    if (!mount) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 10.8);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    mount.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const envTex = pmrem.fromScene(room, 0.04).texture;
    scene.environment = envTex;

    const group = new THREE.Group();
    scene.add(group);

    const blobGeo = new THREE.IcosahedronGeometry(1.75, 48);
    const blobMat = new THREE.ShaderMaterial({
      vertexShader: blobVert,
      fragmentShader: blobFrag,
      uniforms: { uTime: { value: 0 }, uAmp: { value: 0.34 } },
    });
    const blob = new THREE.Mesh(blobGeo, blobMat);
    group.add(blob);

    const ringGeo = new THREE.TorusGeometry(2.75, 0.2, 48, 220);
    const chrome = new THREE.MeshPhysicalMaterial({
      color: 0x9d7bff, metalness: 1, roughness: 0.1, clearcoat: 1, clearcoatRoughness: 0.05,
      iridescence: 1, iridescenceIOR: 1.35, iridescenceThicknessRange: [180, 620],
      envMapIntensity: 1.6,
    });
    const ring = new THREE.Mesh(ringGeo, chrome);
    ring.rotation.set(1.15, 0.35, 0.4);
    group.add(ring);

    const orbGeo = new THREE.SphereGeometry(1, 48, 48);
    const orbMat = new THREE.MeshPhysicalMaterial({
      color: 0x6d5bff, metalness: 0.9, roughness: 0.14, clearcoat: 1,
      iridescence: 1, iridescenceIOR: 1.5, envMapIntensity: 1.5,
    });
    const orbs = [0.34, 0.24, 0.18].map((s, i) => {
      const o = new THREE.Mesh(orbGeo, orbMat);
      o.scale.setScalar(s);
      o.userData = { r: 3.1 + i * 0.35, speed: 0.35 + i * 0.12, phase: i * 2.1, tilt: 0.6 + i * 0.4 };
      group.add(o);
      return o;
    });

    const key = new THREE.PointLight(0x22d3ee, 30, 30);
    key.position.set(4, 3, 5);
    const fill = new THREE.PointLight(0xe879f9, 24, 30);
    fill.position.set(-5, -2, 4);
    scene.add(key, fill, new THREE.AmbientLight(0xffffff, 0.25));

    const pointer = { x: 0, y: 0, tx: 0, ty: 0, hover: 0, thover: 0 };
    const onMove = (e) => {
      const r = mount.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      pointer.tx = nx; pointer.ty = ny;
      pointer.thover = Math.abs(nx) < 0.5 && Math.abs(ny) < 0.5 ? 1 : 0;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver((en) => { visible = en[0].isIntersecting; });
    io.observe(mount);

    const clock = new THREE.Clock();
    let raf;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const t = clock.getElapsedTime();
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      pointer.hover += (pointer.thover - pointer.hover) * 0.04;

      if (!reduced) {
        blobMat.uniforms.uTime.value = t;
        blobMat.uniforms.uAmp.value = 0.34 + pointer.hover * 0.18;
        blob.rotation.y = t * 0.12;
        ring.rotation.z = 0.4 + t * 0.25;
        ring.rotation.x = 1.15 + Math.sin(t * 0.4) * 0.12;
        orbs.forEach((o) => {
          const { r, speed, phase, tilt } = o.userData;
          const a = t * speed + phase;
          o.position.set(Math.cos(a) * r, Math.sin(a * 1.3) * tilt, Math.sin(a) * r * 0.55);
        });
        group.position.y = Math.sin(t * 0.8) * 0.12;
      }
      group.rotation.y = pointer.x * 0.7;
      group.rotation.x = pointer.y * 0.45;
      renderer.render(scene, camera);
    };
    loop();

    const ro = new ResizeObserver(() => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    });
    ro.observe(mount);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      [blobGeo, blobMat, ringGeo, chrome, orbGeo, orbMat, envTex].forEach((d) => d.dispose());
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={ref} className={`liquid-canvas ${className}`} aria-hidden="true" />;
}
