/* The world inside the lens, as one story on one clock (q, 0..1):
 *
 *   0 → A      the chip story (js/now/chip.js): "Imagine" in points, devices,
 *              a chip, its lid off, its layers lifting apart
 *   → DIVE     the camera rises to look straight down on the layers, then drops
 *              into the copper, through a rush of points
 *   → STOPS    it lands among the switches (js/now/scale.js) and each scroll
 *              pulls out about ten times further: a virus, a blood cell, a hair,
 *              a grain of salt, the whole chip and a coin, the wafer
 *   → end      on the wafer: one slip (red spreads from this chip to all of
 *              them), a rewind, the second try (gold)
 *
 * Below what light can show (the first stops) the picture is an electron
 * image: grey, edges glowing (now.js's grade pass, by semAt). A scale bar
 * says how wide the view is.
 */
import * as THREE from 'three';
import { buildChipWorld } from './chip.js';
import { buildScaleWorld } from './scale.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;
const win = (p, a, b, c, d) => smooth(seg(p, a, b)) * (1 - smooth(seg(p, c, d)));
const rand = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

const A = 0.275, QC = 0.66;          // the chip story runs to its layers (chip.js q 0.66) by q = A
const RISE = [0.278, 0.326], DROP = [0.322, 0.352], CUT = 0.352;
const STOP_Q = [0.375, 0.47, 0.56, 0.65, 0.735, 0.82];
const STOP_LW = [0.15, 1.4, 2.75, 3.6, 4.6, 5.72];    // log10 of the view's width in µm: 1.4 µm … 0.5 m
const LW_IN = 1.5;                                      // where the drop lands, before settling on the switches
const cq = (q) => (q / A) * QC;                         // chip.js's own clock

const stopLine = (s) => [s - 0.032, s - 0.01, s + 0.05, s + 0.066];
export const LINES = [
  [0.4, 0.43, 0.51, 0.54].map((x) => (x / QC) * A),   // They all run on chips.
  [0.55, 0.58, 0.65, 0.68].map((x) => (x / QC) * A),  // Chips are built in layers.
  ...STOP_Q.slice(0, 5).map(stopLine),                  // virus · blood cell · hair · salt · chip
  [0.788, 0.81, 0.826, 0.836],                          // the wafer
  [0.84, 0.852, 0.882, 0.892],                          // One slip ruins them all.
  [0.918, 0.932, 0.985, 1.0],                           // In VR, you just try again.
];

export async function buildInside({ renderer, pause, coarse, maxAniso }) {
  const group = new THREE.Group(); group.visible = false;
  const cw = await buildChipWorld({ renderer, pause, coarse, maxAniso });
  cw.group.visible = true; group.add(cw.group);
  const sw = await buildScaleWorld({ renderer, pause, coarse, maxAniso });
  sw.group.visible = false; group.add(sw.group);
  // Both worlds' lights stay in the scene all the time, only dimmed: the number of lights
  // is part of every material's compiled program, so hiding one set would recompile everything.
  const lightsC = [], lightsS = [];
  cw.group.traverse((o) => { if (o.isLight) lightsC.push(o); }); sw.group.traverse((o) => { if (o.isLight) lightsS.push(o); });
  for (const l of [...lightsC, ...lightsS]) { l.userData.k = l.intensity; group.attach(l); }

  /* the rush of points on the way down: they live in the camera's own space */
  const NR = coarse ? 1400 : 2600;
  const rush = (() => {
    const p = new Float32Array(NR * 3), r = new Float32Array(NR);
    for (let i = 0; i < NR; i++) { const a = rand(i * 1.3) * Math.PI * 2, d = 0.15 + Math.sqrt(rand(i * 2.7)) * 1.4; p.set([Math.cos(a) * d, Math.sin(a) * d, 0], i * 3); r[i] = rand(i * 4.1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aR', new THREE.BufferAttribute(r, 1));
    const u = { uA: { value: 0 }, uZ: { value: 0 }, uH: { value: 400 }, uWarm: { value: 1 } };
    const m = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: u, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute float aR; uniform float uA, uZ, uH, uWarm; varying float vA; varying vec3 vC;
        void main() {
          float z = -0.05 - 4.0 * fract(aR - uZ);                       // flowing towards the camera as it drops
          vec4 mv = vec4(position.xy, z, 1.0); gl_Position = projectionMatrix * mv;
          float nearF = smoothstep(4.05, 3.2, -z) * smoothstep(0.05, 0.6, -z);
          vA = uA * nearF * (0.5 + 0.5 * aR);
          vC = mix(vec3(0.75, 0.86, 1.0), vec3(1.0, 0.72, 0.42), uWarm * step(0.4, aR));
          gl_PointSize = clamp(0.012 * projectionMatrix[1][1] * uH / -z, 1.0, 14.0);
        }`,
      fragmentShader: `varying float vA; varying vec3 vC;
        void main() { vec2 d = gl_PointCoord - 0.5; float a = vA * exp(-dot(d, d) * 14.0); if (a < 0.003) discard; gl_FragColor = vec4(vC * a, 1.0); }`,
    }));
    m.frustumCulled = false; m.renderOrder = 10; m.matrixAutoUpdate = false;
    // drawn in the camera's frame, whichever camera this is
    m.onBeforeRender = (r2, s, cam) => { m.matrixWorld.copy(cam.matrixWorld); };
    group.add(m);
    return { m, u };
  })();

  /* the view width (log10 µm) at q, with a held moment at each stop */
  function lwAt(q) {
    if (q < STOP_Q[0]) return lerp(LW_IN, STOP_LW[0], ease(seg(q, CUT, STOP_Q[0])));
    for (let i = 0; i < STOP_Q.length - 1; i++) {
      if (q < STOP_Q[i + 1]) return lerp(STOP_LW[i], STOP_LW[i + 1], ease(seg(q, STOP_Q[i] + 0.026, STOP_Q[i + 1])));
    }
    return STOP_LW[STOP_LW.length - 1] - 0.06 * smooth(seg(q, 0.83, 1));   // a slow push in on the wafer
  }
  const slipAt = (q) => ({ red: ease(seg(q, 0.84, 0.88)) * (1 - ease(seg(q, 0.889, 0.912))), gold: ease(seg(q, 0.916, 0.99)) });
  const rewindAt = (q) => win(q, 0.884, 0.892, 0.908, 0.916);

  function update(q, T) {
    const inScale = q >= CUT;
    cw.group.visible = !inScale; sw.group.visible = inScale;
    for (const l of lightsC) l.intensity = inScale ? 0 : l.userData.k;
    if (!inScale) { cw.update(Math.min(cq(q), QC), T); for (const l of lightsS) l.intensity = 0; }
    else {
      const gathers = STOP_Q.slice(0, 5).map((s, i) => (i === 0 ? smooth(seg(q, CUT, s - 0.002)) : smooth(seg(q, s - 0.055, s - 0.004))));
      sw.frame(lwAt(q), gathers, T, slipAt(q));
    }
    rush.u.uA.value = win(q, 0.338, 0.348, 0.358, 0.372);   // only once the copper fills the view
    rush.u.uZ.value = seg(q, 0.33, 0.38) * 5.0; rush.u.uWarm.value = inScale ? 0.2 : 1;
    rush.m.visible = rush.u.uA.value > 0.002;
  }

  /* the camera */
  const tmp = new THREE.PerspectiveCamera(), up = V(0, 0, 0), T0 = V(0, 0, 0), n = V(0, 0, 0), dA = V(0, 0, 0), tA = V(0, 0, 0), pTop = V(0, 0, 0);
  let lastW = 1;   // the view's width in µm, for the scale bar
  function cameraAt(q, cam, fov, aspect) {
    if (q < RISE[0]) { cw.cameraAt(Math.min(cq(q), QC), cam, fov, aspect); return; }
    if (q < CUT) {
      // where chip.js's camera was, and where the top layer is
      cw.cameraAt(QC, tmp, fov, aspect); tmp.updateMatrixWorld();
      const top = cw.LAYERS[cw.LAYERS.length - 1].children[0]; top.updateWorldMatrix(true, false); top.getWorldPosition(T0);
      n.set(0, 1, 0).applyQuaternion(cw.chip.getWorldQuaternion(new THREE.Quaternion()));
      const D = tmp.position.distanceTo(T0);
      tmp.getWorldDirection(dA); tA.copy(tmp.position).addScaledVector(dA, D);
      const r = ease(seg(q, RISE[0], RISE[1]));
      pTop.copy(T0).addScaledVector(n, D);
      const pos = tmp.position.clone().lerp(pTop, r).sub(T0).setLength(D);    // round, not through
      const dd = Math.exp(lerp(0, Math.log(0.035 / D), Math.pow(seg(q, DROP[0], CUT), 1.6)));
      cam.position.copy(T0).addScaledVector(pos, dd);
      up.set(0, 1, 0).lerp(V(0, 0, -1), r).normalize(); cam.up.copy(up);
      cam.lookAt(tA.clone().lerp(T0, r));
      cam.near = Math.max(0.0005, D * dd * 0.05); cam.far = 30;
      return;
    }
    const lw = lwAt(q), w = 10 ** lw; lastW = w;
    const dist = w / 2 / Math.tan(THREE.MathUtils.degToRad(fov) / 2) / Math.min(aspect, 1.8);
    const tilt = lerp(0.0, 0.32, smooth(seg(q, CUT, STOP_Q[0] + 0.02)));
    const yaw = (q - CUT) * 0.9;          // a slow turn all the way out
    const hx = Math.sin(yaw), hz = Math.cos(yaw);      // the side the camera leans out to; screen-up points away from it
    cam.position.set(hx * Math.sin(tilt) * dist, Math.cos(tilt) * dist, hz * Math.sin(tilt) * dist);
    cam.up.set(-hx, 0, -hz);
    cam.lookAt(0, 0, 0);
    cam.near = dist * 0.01; cam.far = dist * 60;
  }

  // the electron-image look: full below about 30 µm across, gone by the chip
  const semAt = (q) => (q < CUT ? 0 : 1 - smooth(seg(lwAt(q), 3.1, 3.7)));
  // a flash at the cut between the two worlds
  const flashAt = (q) => 0.55 * win(q, 0.34, 0.352, 0.352, 0.366);
  // the scale bar: the round length nearest a fifth of the view's width
  function scaleAt(q, vw) {
    const a = q < CUT ? 0 : win(q, CUT + 0.01, STOP_Q[0], 0.83, 0.85);
    const target = lastW / 5, p = 10 ** Math.floor(Math.log10(target));
    const m = [1, 2, 5, 10].reduce((b, k) => (Math.abs(k * p - target) < Math.abs(b * p - target) ? k : b), 1), len = m * p;
    const label = len >= 10000 ? `${+(len / 10000).toPrecision(3)} cm` : len >= 1000 ? `${+(len / 1000).toPrecision(3)} mm` : len >= 1 ? `${+len.toPrecision(3)} µm` : `${Math.round(len * 1000)} nm`;
    return { a, px: (len / lastW) * vw, label };
  }
  function setSize(halfHeightPx) { cw.setSize(halfHeightPx); sw.setSize(halfHeightPx); rush.u.uH.value = halfHeightPx; }
  // for warming up: everything that will ever draw, at once
  function showAll() { cw.group.visible = sw.group.visible = true; sw.group.traverse((o) => { o.visible = true; }); rush.m.visible = true; }

  return { group, update, cameraAt, setSize, rewindAt, semAt, flashAt, scaleAt, showAll };
}
