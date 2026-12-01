/* Chapter 06 · Now — the world inside the headset's lens.
 *
 * Told for anyone, no jargon: points gather into the word "Imagine", then
 * flow into a phone, a laptop and a car, and gather into one chip ("They all
 * run on chips"). The chip turns real where the points were: a processor with
 * a metal cap, which lifts off; the copper wiring inside rises into its layers
 * ("Chips are built in layers"). They come back down one by one, and one lands
 * twisted: it glows red and throws sparks ("One slip, and it's ruined"). The
 * picture rewinds, the layer lands straight ("In VR, you just try again") and
 * power flows out through the copper.
 *
 * Everything is a pure function of q (0..1, the scene's own clock between the
 * dive and the pull-back out of the lens) plus seconds on screen for the
 * points' breathing. js/now/now.js owns the renderer, the post passes and the
 * words; this file owns the objects, their lights and the camera's path.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;
const win = (p, a, b, c, d) => smooth(seg(p, a, b)) * (1 - smooth(seg(p, c, d)));
const rand = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function pchip(xs, ys) {   // monotone cubic: smooth through every key, no overshoot
  const n = xs.length, h = [], d = [], m = new Array(n).fill(0);
  for (let k = 0; k < n - 1; k++) { h[k] = xs[k + 1] - xs[k]; d[k] = (ys[k + 1] - ys[k]) / h[k]; }
  for (let k = 1; k < n - 1; k++) { if (d[k - 1] * d[k] <= 0) continue; const w1 = 2 * h[k] + h[k - 1], w2 = h[k] + 2 * h[k - 1]; m[k] = (w1 + w2) / (w1 / d[k - 1] + w2 / d[k]); }
  return (x) => {
    if (x <= xs[0]) return ys[0]; if (x >= xs[n - 1]) return ys[n - 1];
    let k = 0; while (x > xs[k + 1]) k++;
    const t = (x - xs[k]) / h[k], t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[k] + (t3 - 2 * t2 + t) * h[k] * m[k] + (-2 * t3 + 3 * t2) * ys[k + 1] + (t3 - t2) * h[k] * m[k + 1];
  };
}

/* The beats, on q. Each line of words is shown over its own stretch (now.js). */
export const BEATS = {
  shapes: [[0, 0], [0.06, 1], [0.11, 1], [0.17, 2], [0.2, 2], [0.26, 3], [0.29, 3], [0.35, 4], [0.38, 4], [0.44, 5]],
  lines: [
    [0.4, 0.43, 0.51, 0.54],     // They all run on chips.
    [0.55, 0.58, 0.65, 0.68],    // Chips are built in layers.
    [0.7, 0.715, 0.765, 0.78],   // One slip, and it's ruined.
    [0.785, 0.8, 0.92, 0.95],    // In VR, you just try again.
  ],
  rewind: [0.762, 0.772, 0.795, 0.805],
};

export async function buildChipWorld({ renderer, pause, coarse, maxAniso }) {
  const group = new THREE.Group(); group.visible = false;

  /* what the metal reflects: a dark studio with a few soft lights */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene(); envScene.background = new THREE.Color(0x020202);
  const box = (c, k, x, y, z, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); envScene.add(m); };
  box(0xfff1e0, 2.4, -2.2, 2.6, 2.4, 2.6, 1.2);   // a big warm softbox, high left
  box(0xcfe0ff, 1.4, 3, 0.8, -2.2, 0.6, 2.6);     // a cool strip behind, right
  box(0xffe6c8, 0.6, 0, -2, 3, 4, 0.6);           // a low bounce
  box(0xffffff, 1.2, 2.6, 2.2, 2.2, 0.8, 0.8);
  box(0xfff4e8, 1.5, 0.3, 4, 0.6, 3.2, 1.6);      // overhead: what the tops of the copper catch
  const env = pmrem.fromScene(envScene, 0.02).texture;
  pmrem.dispose(); envScene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });

  const key = new THREE.DirectionalLight(0xfff0dc, 3.4); key.position.set(-1.5, 3.2, 2.2);
  const rim = new THREE.DirectionalLight(0xbcd4ff, 2.4); rim.position.set(2.2, 1.6, -2.4);
  group.add(key, rim, new THREE.HemisphereLight(0xdfe6f0, 0x0a0806, 0.12));
  await pause();

  /* ---------------- the points: "Imagine", devices, a chip ---------------- */
  const NP = coarse ? 14000 : 22000;
  try { await document.fonts.load('600 200px "Space Grotesk"'); } catch (e) { /* a system face will do */ }
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
  const SHAPES = [
    null,   // a loose cloud
    (g, w, h) => { g.font = '600 220px "Space Grotesk", "Inter", "Segoe UI", system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Imagine', w / 2, h / 2 + 6); },
    (g, w, h) => {   // a phone
      g.lineWidth = 7; rr(g, w / 2 - 95, h / 2 - 205, 190, 410, 34); g.stroke();
      g.globalAlpha = 0.16; rr(g, w / 2 - 80, h / 2 - 190, 160, 380, 22); g.fill(); g.globalAlpha = 1;
      rr(g, w / 2 - 26, h / 2 - 186, 52, 15, 8); g.fill();
      g.globalAlpha = 0.55; for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { rr(g, w / 2 - 66 + i * 36, h / 2 - 140 + j * 44, 24, 24, 7); g.fill(); } g.globalAlpha = 1;
    },
    (g, w, h) => {   // a laptop
      g.lineWidth = 7; rr(g, w / 2 - 230, h / 2 - 190, 460, 290, 16); g.stroke();
      g.globalAlpha = 0.15; rr(g, w / 2 - 214, h / 2 - 174, 428, 258, 6); g.fill(); g.globalAlpha = 1;
      g.beginPath(); g.moveTo(w / 2 - 290, h / 2 + 112); g.lineTo(w / 2 + 290, h / 2 + 112); g.lineTo(w / 2 + 262, h / 2 + 140); g.lineTo(w / 2 - 262, h / 2 + 140); g.closePath(); g.fill();
      g.lineWidth = 4; g.beginPath(); g.moveTo(w / 2 - 40, h / 2 + 118); g.lineTo(w / 2 + 40, h / 2 + 118); g.stroke();
    },
    (g, w, h) => {   // a car, side on
      const y0 = h / 2 + 90; g.lineWidth = 7;
      g.beginPath(); g.moveTo(w / 2 - 330, y0 - 10);
      g.bezierCurveTo(w / 2 - 335, y0 - 70, w / 2 - 300, y0 - 88, w / 2 - 210, y0 - 96);
      g.bezierCurveTo(w / 2 - 150, y0 - 168, w / 2 - 90, y0 - 190, w / 2 + 10, y0 - 190);
      g.bezierCurveTo(w / 2 + 110, y0 - 190, w / 2 + 170, y0 - 150, w / 2 + 225, y0 - 102);
      g.bezierCurveTo(w / 2 + 310, y0 - 92, w / 2 + 340, y0 - 70, w / 2 + 335, y0 - 12);
      g.lineTo(w / 2 + 250, y0 - 12); g.moveTo(w / 2 + 110, y0 - 12); g.lineTo(w / 2 - 140, y0 - 12); g.moveTo(w / 2 - 280, y0 - 12); g.lineTo(w / 2 - 330, y0 - 10); g.stroke();
      g.globalAlpha = 0.5; g.lineWidth = 5;
      g.beginPath(); g.moveTo(w / 2 - 182, y0 - 100); g.bezierCurveTo(w / 2 - 130, y0 - 160, w / 2 - 80, y0 - 174, w / 2 - 10, y0 - 174); g.lineTo(w / 2 - 10, y0 - 100); g.closePath(); g.stroke();
      g.beginPath(); g.moveTo(w / 2 + 10, y0 - 174); g.bezierCurveTo(w / 2 + 90, y0 - 174, w / 2 + 140, y0 - 150, w / 2 + 185, y0 - 104); g.lineTo(w / 2 + 10, y0 - 100); g.closePath(); g.stroke();
      g.globalAlpha = 1; g.lineWidth = 7;
      for (const cx of [w / 2 - 210, w / 2 + 180]) { g.beginPath(); g.arc(cx, y0 - 10, 56, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 0.4; g.beginPath(); g.arc(cx, y0 - 10, 26, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1; }
      g.globalAlpha = 0.9; g.beginPath(); g.ellipse(w / 2 + 318, y0 - 58, 12, 8, 0, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
    },
    (g, w, h) => {   // a chip, from above
      g.lineWidth = 7; rr(g, w / 2 - 125, h / 2 - 125, 250, 250, 14); g.stroke();
      g.globalAlpha = 0.25; rr(g, w / 2 - 82, h / 2 - 82, 164, 164, 6); g.fill(); g.globalAlpha = 1;
      g.lineWidth = 9;
      for (let i = 0; i < 9; i++) {
        const t = -100 + i * 25;
        for (const [x0, y0, x1, y1] of [[w / 2 + t, h / 2 - 125, w / 2 + t, h / 2 - 160], [w / 2 + t, h / 2 + 125, w / 2 + t, h / 2 + 160], [w / 2 - 125, h / 2 + t, w / 2 - 160, h / 2 + t], [w / 2 + 125, h / 2 + t, w / 2 + 160, h / 2 + t]]) { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
      }
    },
  ];
  // a drawing becomes NP points, weighted by how bright each pixel is
  const CW = 1024, CH = 512, cv = document.createElement('canvas'); cv.width = CW; cv.height = CH;
  const cg = cv.getContext('2d', { willReadFrequently: true });
  const cum = new Float32Array(CW * CH);
  function shapePoints(draw, wWorld, seed) {
    cg.clearRect(0, 0, CW, CH); cg.strokeStyle = cg.fillStyle = '#fff'; cg.lineCap = cg.lineJoin = 'round'; cg.globalAlpha = 1;
    draw(cg, CW, CH);
    const img = cg.getImageData(0, 0, CW, CH).data; let tot = 0;
    for (let i = 0; i < CW * CH; i++) { tot += img[i * 4 + 3]; cum[i] = tot; }
    const out = new Array(NP);
    for (let k = 0; k < NP; k++) {
      const r = rand(k * 3.17 + seed) * tot; let lo = 0, hi = cum.length - 1;
      while (lo < hi) { const mid = (lo + hi) >> 1; if (cum[mid] < r) lo = mid + 1; else hi = mid; }
      const px = (lo % CW) + rand(k + seed * 7) - 0.5, py = Math.floor(lo / CW) + rand(k * 1.3 + seed) - 0.5;
      out[k] = [(px / CW - 0.5) * wWorld, -(py / CH - 0.5) * wWorld * 0.5, (rand(k * 2.1 + seed) - 0.5) * 0.03];
    }
    out.sort((a, b) => (a[0] + a[1] * 0.2) - (b[0] + b[1] * 0.2));   // neighbours stay neighbours as the shapes change
    return out;
  }
  const ptsGeo = new THREE.BufferGeometry();
  {
    const cloud = new Float32Array(NP * 3), a = new Float32Array(NP);
    for (let i = 0; i < NP; i++) {
      const u = rand(i * 1.7), v = rand(i * 2.9), r = 1.6 + rand(i * 4.1) * 2.2, th = u * Math.PI * 2, ph = Math.acos(2 * v - 1);
      cloud.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.6, r * Math.sin(ph) * Math.sin(th) - 1.0], i * 3); a[i] = rand(i * 5.3);
    }
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(cloud, 3));
    ptsGeo.setAttribute('aR', new THREE.BufferAttribute(a, 1));
    for (let s = 1; s < 6; s++) {
      const P = shapePoints(SHAPES[s], s === 1 ? 2.6 : 2.0, s * 101), f = new Float32Array(NP * 3);
      P.forEach((p, i) => f.set(p, i * 3));
      ptsGeo.setAttribute('p' + s, new THREE.BufferAttribute(f, 3));
      await pause();
    }
  }
  const ptsU = { uS: { value: 0 }, uT: { value: 0 }, uA: { value: 1 }, uWarm: { value: 0 }, uH: { value: 400 } };
  const ptsMat = new THREE.ShaderMaterial({
    uniforms: ptsU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 p1, p2, p3, p4, p5; attribute float aR;
      uniform float uS, uT, uA, uWarm, uH; varying float vA; varying vec3 vC;
      vec3 shapeAt(float i) { if (i < 0.5) return position; if (i < 1.5) return p1; if (i < 2.5) return p2; if (i < 3.5) return p3; if (i < 4.5) return p4; return p5; }
      void main() {
        float i = min(floor(uS), 4.0), f = uS - i;
        float k = clamp(f * 1.35 - aR * 0.35, 0.0, 1.0);
        float e = k * k * (3.0 - 2.0 * k);
        vec3 p = mix(shapeAt(i), shapeAt(i + 1.0), e);
        float lift = sin(e * 3.14159);
        p.z += lift * (0.18 + 0.25 * aR);                               // each point arcs gently towards us on its way
        p += lift * 0.05 * vec3(sin(aR * 31.0), cos(aR * 17.0), 0.0);
        p += 0.004 * vec3(sin(uT * 0.9 + aR * 40.0), cos(uT * 0.7 + aR * 23.0), 0.0);   // a breath while still
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        float tw = 0.75 + 0.25 * sin(uT * 2.0 + aR * 60.0);
        vA = uA * (0.55 + 0.3 * lift) * tw;
        vC = mix(mix(vec3(0.70, 0.82, 1.0), vec3(1.0, 0.97, 0.92), lift), vec3(1.0, 0.72, 0.38), uWarm);
        gl_PointSize = max(1.2, (0.0075 + 0.002 * lift) * projectionMatrix[1][1] * uH / -mv.z);
      }`,
    fragmentShader: `varying float vA; varying vec3 vC;
      void main() { vec2 d = gl_PointCoord - 0.5; float a = vA * exp(-dot(d, d) * 16.0); if (a < 0.003) discard; gl_FragColor = vec4(vC * a, 1.0); }`,
  });
  const points = new THREE.Points(ptsGeo, ptsMat); points.frustumCulled = false; group.add(points);
  await pause();

  /* ---------------- the real chip ---------------- */
  const chip = new THREE.Group(); group.add(chip);
  const S = 0.42, PK = 0.66;               // the silicon, and the package around it
  const matU = { uMat: { value: 0 } };      // materialising: 0 nothing, 1 solid
  const materialise = (m) => {
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uMat = matU.uMat;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vMP;')
        .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvMP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vMP; uniform float uMat;')
        .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
          float nz = fract(sin(dot(floor(vMP * 90.0), vec3(12.9898, 78.233, 37.719))) * 43758.5453);
          if (nz > uMat * 1.08) discard;`)
        .replace('#include <dithering_fragment>', `#include <dithering_fragment>
          float edge = smoothstep(uMat * 1.08 - 0.1, uMat * 1.08, nz) * (1.0 - step(0.999, uMat));
          gl_FragColor.rgb += vec3(1.0, 0.72, 0.4) * edge * 1.2;`);
    };
    m.customProgramCacheKey = () => 'materialise';
    return m;
  };
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso; return t; };
  const epoxy = materialise(new THREE.MeshPhysicalMaterial({ color: 0x0e0f11, roughness: 0.55, envMap: env, envMapIntensity: 0.7 }));
  const lidMat = materialise(new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: 0.32, envMap: env, envMapIntensity: 1, transparent: true,
    map: tex(512, 512, (g, w, h) => {
      g.fillStyle = '#b7bbc2'; g.fillRect(0, 0, w, h); g.fillStyle = '#8c9097';
      g.font = '600 56px "Space Grotesk", "Segoe UI", sans-serif'; g.textAlign = 'center'; g.fillText('XR-01', w / 2, h / 2 + 14);
      g.font = '400 26px "Space Grotesk", "Segoe UI", sans-serif'; g.fillText('MAGDEBURG  ·  2026', w / 2, h / 2 + 60);
      g.beginPath(); g.arc(70, 70, 16, 0, 7); g.fill();
    }) }));
  const pinMat = materialise(new THREE.MeshPhysicalMaterial({ color: 0xc9ccd2, metalness: 1, roughness: 0.28, envMap: env, envMapIntensity: 1.2 }));
  {
    // a flat base the silicon sits on (no walls: nothing hides the layers), and its pins
    const base = new THREE.Mesh(new RoundedBoxGeometry(PK, 0.045, PK, 2, 0.012), epoxy); base.position.y = -0.0225; chip.add(base);
    const pins = [];
    for (let s = 0; s < 4; s++) for (let i = 0; i < 14; i++) {
      const t = -PK / 2 + 0.06 + (i / 13) * (PK - 0.12), a = (s * Math.PI) / 2;
      const p = new THREE.BoxGeometry(0.018, 0.012, 0.09); p.translate(0, 0, PK / 2 + 0.04); p.rotateY(a);
      const off = V(Math.cos(a), 0, -Math.sin(a)).multiplyScalar(t); p.translate(off.x, -0.02, off.z); pins.push(p);
    }
    chip.add(new THREE.Mesh(mergeGeometries(pins), pinMat));
  }
  // the metal cap over the silicon, as on a real processor
  const lid = new THREE.Mesh(new RoundedBoxGeometry(S + 0.1, 0.03, S + 0.1, 3, 0.012), lidMat); chip.add(lid);
  // silicon: rows and rows of tiny transistors, with the faint rainbow a real die has
  const silicon = new THREE.Mesh(new THREE.BoxGeometry(S, 0.02, S), new THREE.MeshPhysicalMaterial({
    color: 0xffffff, metalness: 0.4, roughness: 0.22, envMap: env, envMapIntensity: 1, iridescence: 0.9, iridescenceThicknessRange: [220, 680],
    map: tex(1024, 1024, (g, w, h) => {
      g.fillStyle = '#2b2f36'; g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 12) { g.fillStyle = (x * 7 + y * 3) % 5 ? '#59606b' : '#7b8492'; g.fillRect(x + 2, y + 2, 7, 3); }
      g.fillStyle = 'rgba(120,170,255,.08)'; for (let i = 0; i < 9; i++) g.fillRect(rand(i) * w * 0.8, rand(i + 3) * h * 0.8, w * 0.2, h * 0.14);
    }) }));
  silicon.position.y = 0.01; chip.add(silicon);
  await pause();

  // copper wiring in five levels; power, at the end, spreads through it as light
  const powerU = { uWave: { value: -1 }, uPow: { value: 0 } };
  const copper = () => {
    const m = new THREE.MeshPhysicalMaterial({ color: 0xe8a070, metalness: 1, roughness: 0.26, envMap: env, envMapIntensity: 1.6 });
    const U = { uRed: { value: 0 } };
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, powerU, U);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vIP;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvIP = (instanceMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vIP; uniform float uWave, uPow, uRed;')
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          float dr = length(vIP.xz) - uWave; float ring = exp(-dr * dr * 900.0);
          totalEmissiveRadiance += vec3(1.0, 0.78, 0.45) * uPow * (1.3 * ring + 0.09 * step(length(vIP.xz), uWave));
          totalEmissiveRadiance += vec3(1.0, 0.1, 0.05) * uRed * 1.4;`);
    };
    m.customProgramCacheKey = () => 'copper';
    m.userData.U = U; return m;
  };
  const tungsten = new THREE.MeshPhysicalMaterial({ color: 0x9aa1ab, metalness: 1, roughness: 0.35, envMap: env, envMapIntensity: 1 });
  const unit = new THREE.BoxGeometry(1, 1, 1), M = new THREE.Matrix4(), Q = new THREE.Quaternion();
  const LAYERS = [];
  let zc = 0.02;   // compact height so far, on top of the silicon
  for (let i = 0; i < 5; i++) {
    const pitch = S * (0.028 + 0.016 * i), w = pitch * 0.46, h = 0.006 + 0.003 * i, alongX = i % 2 === 0;
    const mats = []; let n = 0;
    for (let t = -S / 2 + pitch / 2; t < S / 2; t += pitch) {
      let s = -S / 2 + rand(i * 50 + n) * 0.02;
      while (s < S / 2 - 0.01) {
        const len = Math.min(S / 2 - s, S * (0.06 + rand(i * 997 + n * 3) * 0.5)), mid = s + len / 2;
        if (rand(i * 31 + n * 7) > 0.12) mats.push(alongX ? M.clone().compose(V(mid, 0, t), Q, V(len, h, w)) : M.clone().compose(V(t, 0, mid), Q, V(w, h, len)));
        s += len + S * (0.012 + rand(n * 13 + i) * 0.03); n++;
      }
    }
    const mat = copper();
    const lines = new THREE.InstancedMesh(unit, mat, mats.length);
    mats.forEach((m, k) => lines.setMatrixAt(k, m));
    const L = new THREE.Group(); L.add(lines);
    // the little pillars that join this level to the one above
    const nv = 90 - i * 12, vh = 0.014, vias = new THREE.InstancedMesh(unit, tungsten, nv);
    for (let k = 0; k < nv; k++) {
      const x = Math.round((rand(k * 3 + i * 101) - 0.5) * S / pitch) * pitch * 0.98, z = (rand(k * 7 + i * 59) - 0.5) * S * 0.96;
      vias.setMatrixAt(k, M.clone().compose(V(alongX ? z : x, h / 2 + vh / 2, alongX ? x : z), Q, V(w * 0.8, vh, w * 0.8)));
    }
    L.add(vias);
    L.userData = { compact: zc + h / 2, mat };
    zc += h + 0.012;
    chip.add(L); LAYERS.push(L);
  }
  // a clear protective coat on top
  const coat = new THREE.Mesh(new THREE.BoxGeometry(S, 0.004, S), new THREE.MeshPhysicalMaterial({ color: 0x9fb4c8, metalness: 0.2, roughness: 0.08, transparent: true, opacity: 0.35,
    envMap: env, envMapIntensity: 1.3, iridescence: 1, iridescenceThicknessRange: [300, 900], depthWrite: false }));
  coat.position.y = LAYERS[4].userData.compact + 0.006; chip.add(coat);
  await pause();

  // sparks where the bad layer lands
  const NS = 420, spGeo = new THREE.BufferGeometry();
  {
    const o = new Float32Array(NS * 3), v = new Float32Array(NS * 3);
    for (let i = 0; i < NS; i++) {
      const c = i % 4, cx = (c % 2 ? 1 : -1) * S * 0.42, cz = (c < 2 ? 1 : -1) * S * 0.42;
      o.set([cx + (rand(i) - 0.5) * 0.08, 0, cz + (rand(i + 9) - 0.5) * 0.08], i * 3);
      const a = rand(i * 3) * Math.PI * 2, sp = 0.25 + rand(i * 5) * 0.7;
      v.set([Math.cos(a) * sp, 0.4 + rand(i * 7) * 0.9, Math.sin(a) * sp], i * 3);
    }
    spGeo.setAttribute('position', new THREE.BufferAttribute(o, 3)); spGeo.setAttribute('aV', new THREE.BufferAttribute(v, 3));
  }
  const spU = { uT: { value: 0 }, uA: { value: 0 }, uY: { value: 0 }, uH: { value: 400 } };
  const sparks = new THREE.Points(spGeo, new THREE.ShaderMaterial({ uniforms: spU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 aV; uniform float uT, uA, uY, uH; varying float vA;
      void main() { float t = uT * (0.6 + 0.4 * fract(aV.x * 13.7)); vec3 p = position + aV * t * 0.35 - vec3(0.0, 0.9, 0.0) * t * t * 0.35; p.y += uY;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; vA = uA * (1.0 - t) * step(0.0, t);
        gl_PointSize = max(1.0, 0.012 * projectionMatrix[1][1] * uH / -mv.z); }`,
    fragmentShader: `varying float vA; void main() { vec2 d = gl_PointCoord - 0.5; float a = vA * exp(-dot(d, d) * 18.0); if (a < 0.003) discard; gl_FragColor = vec4(vec3(1.0, 0.45, 0.15) * a * 2.5, 1.0); }` }));
  sparks.frustumCulled = false; chip.add(sparks);

  /* ---------------- the timeline ---------------- */
  function layerY(i, q) {
    const c = LAYERS[i].userData.compact, ex = c + 0.06 + i * 0.085;
    const e = smooth(seg(q, 0.52, 0.6));
    let y = lerp(c, ex, e), rot = 0, ox = 0, oz = 0, red = 0;
    const land = (a, b) => ease(seg(q, a, b));
    if (i < 3) y = lerp(y, c, land(0.62 + i * 0.022, 0.655 + i * 0.022));
    if (i === 3) {
      const l1 = land(0.69, 0.72), back = ease(seg(q, 0.77, 0.8)), l2 = land(0.8, 0.83), sl = l1 * (1 - back);
      y = lerp(lerp(ex, c + 0.004, l1), ex, back); y = lerp(y, c, l2);
      rot = 0.16 * sl; ox = 0.045 * sl; oz = -0.03 * sl;
      red = smooth(seg(q, 0.715, 0.725)) * (1 - smooth(seg(q, 0.765, 0.785)));
    }
    if (i === 4) y = q < 0.6 ? lerp(c, ex, e) : lerp(ex, c, land(0.83, 0.86));
    return { y, rot, ox, oz, red };
  }
  const shapeAt = (q) => { const K = BEATS.shapes; for (let k = 0; k < K.length - 1; k++) { const [a, sa] = K[k], [b, sb] = K[k + 1]; if (q <= b) return sa + (sb - sa) * seg(q, a, b); } return 5; };

  function update(q, T) {
    ptsU.uS.value = shapeAt(q); ptsU.uT.value = T; ptsU.uWarm.value = smooth(seg(q, 0.38, 0.45));
    // already a faint cloud as the lens fills the screen; gone once the chip is real
    ptsU.uA.value = lerp(0.5, 1, smooth(seg(q, 0, 0.05))) * (1 - smooth(seg(q, 0.44, 0.5)));
    points.visible = ptsU.uA.value > 0.001;
    matU.uMat.value = smooth(seg(q, 0.43, 0.485));
    chip.visible = q > 0.425;
    chip.rotation.x = lerp(Math.PI / 2, 0.12, ease(seg(q, 0.45, 0.55)));   // faces us like the drawing, then lies back
    const off = ease(seg(q, 0.49, 0.555));
    lid.position.set(0, zc + 0.03 + off * 0.32, -off * 0.1); lid.rotation.x = -off * 0.35;
    lidMat.opacity = 1 - smooth(seg(q, 0.52, 0.56)); lid.visible = lidMat.opacity > 0.01;
    coat.material.opacity = 0.35 * (1 - smooth(seg(q, 0.52, 0.56)));
    const inside = q > 0.495;
    LAYERS.forEach((L, i) => {
      const s = layerY(i, q); L.position.set(s.ox, s.y - L.userData.compact, s.oz); L.rotation.y = s.rot;
      L.visible = inside; L.userData.mat.userData.U.uRed.value = s.red;
    });
    silicon.visible = inside;
    spU.uT.value = seg(q, 0.715, 0.765); spU.uA.value = q > 0.715 && q < 0.77 ? 1 : 0; spU.uY.value = LAYERS[3].userData.compact + 0.01;
    sparks.visible = spU.uA.value > 0;
    powerU.uWave.value = lerp(-0.02, S * 0.75, seg(q, 0.86, 1)); powerU.uPow.value = smooth(seg(q, 0.855, 0.875));
  }
  // the instanced lines sit at their compact height inside each layer
  LAYERS.forEach((L) => { L.children.forEach((c) => { c.position.y = L.userData.compact; }); });

  /* the camera: around a target, on a smooth path; [q, yaw, pitch, distance, target height] */
  const keys = [[0, 0, 0.0, 3.4, 0], [0.11, 0.04, 0.02, 3.1, 0], [0.38, -0.04, 0.0, 3.0, 0], [0.44, 0.0, 0.02, 2.4, 0], [0.53, 0.35, 0.34, 1.9, 0.06],
                [0.6, 0.6, 0.3, 2.05, 0.24], [0.68, 0.75, 0.36, 1.7, 0.14], [0.76, 0.7, 0.4, 1.55, 0.1], [0.86, 0.5, 0.36, 1.6, 0.07], [1, 0.3, 0.32, 1.75, 0.05]];
  const ch = [1, 2, 3, 4].map((c) => pchip(keys.map((k) => k[0]), keys.map((k) => k[c])));
  const tgt = V(0, 0, 0);
  // fov: the camera's own; on a narrow screen it stands further back so the shapes still fit across
  function cameraAt(q, cam, fov, aspect) {
    const yaw = ch[0](q), pitch = ch[1](q), tz = ch[3](q);
    const fit = Math.max(1, 0.544 / (Math.tan(THREE.MathUtils.degToRad(fov) / 2) * aspect));
    const dist = ch[2](q) * lerp(fit, Math.max(1, fit * 0.75), smooth(seg(q, 0.44, 0.55)));
    tgt.set(0, tz, 0);
    cam.position.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(dist).add(tgt);
    cam.up.set(0, 1, 0); cam.lookAt(tgt);
    cam.near = 0.05; cam.far = 30;
  }
  function setSize(halfHeightPx) { ptsU.uH.value = spU.uH.value = halfHeightPx; }
  const rewindAt = (q) => win(q, ...BEATS.rewind);
  return { group, update, cameraAt, setSize, rewindAt, LAYERS, chip };
}
