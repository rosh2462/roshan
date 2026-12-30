/* Chapter 06 · Now: OVGU, XR Researcher. One world, one camera, one move through it:
 *
 *   the line of light that chapter 05 closed to is a lamp; it slides aside and lights the headset
 *   the headset turns to glass, and the camera goes into its main chip                 (js/now/xray.js)
 *   that chip is one of hundreds on a wafer; the wafer drops, breaks, and is whole again (js/now/wafer.js)
 *   under it a machine is 3D printed, layer by layer; the wafer is turned, its notch brought to the mark,
 *   and set down; an edge of light goes across, and what was a print is a photolithography machine,
 *   printing chips onto the wafer                                                     (js/now/machine.js)
 *
 * All of it is worked out from one number, c: how many screens (an iPad's) the visitor is into the
 * chapter. So scrolling back runs it backwards, through the very same pictures. The words, and that
 * number, are js/now/boot.js's: they can't wait for all this to load.
 *
 * Everything but the headset is made here (nothing to download besides the shared bundle).
 */
import * as THREE from 'three';
import { createNowPost } from './post.js';
import { compileInTurn, cardDone } from '../lab/compile.js';
import { buildXray } from './xray.js';
import { WALL, makeStudio } from './studio.js';
import { buildWafer, R, THICK, TILE, FIELD, ROW } from './wafer.js';
import { buildMachine, FLOOR, LENS, GLASS, LOAD } from './machine.js';
import { buildRest } from './rest.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const ramp = (c, a, b) => smooth(seg(c, a, b));
const V = (x, y, z) => new THREE.Vector3(x, y, z);

const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));

/* Through every key at an even pace, and never past one (Fritsch–Carlson). */
function through(xs, ys) {
  const n = xs.length, h = [], d = [], m = new Array(n).fill(0);
  for (let k = 0; k < n - 1; k++) { h[k] = xs[k + 1] - xs[k]; d[k] = (ys[k + 1] - ys[k]) / h[k]; }
  for (let k = 1; k < n - 1; k++) if (d[k - 1] * d[k] > 0) { const a = 2 * h[k] + h[k - 1], b = h[k] + 2 * h[k - 1]; m[k] = (a + b) / (a / d[k - 1] + b / d[k]); }
  return (x) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let k = 0; while (x > xs[k + 1]) k++;
    const t = (x - xs[k]) / h[k], t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[k] + (t3 - 2 * t2 + t) * h[k] * m[k] + (-2 * t3 + 3 * t2) * ys[k + 1] + (t3 - t2) * h[k] * m[k + 1];
  };
}

/* ---------------- when things happen, in screens ---------------- */
const LINE = 0.05;                       // until here the line of light stands still
const DIVE = [1.42, 1.80];               // into the chip; from its end on the picture is the wafer
const FALL = [2.62, 2.86], BURST = [2.86, 3.06], MEND = [3.32, 3.58], RISE = [3.46, 3.80];
const OVER = [4.08, 4.56], DOWN = [4.30, 4.74], SETTLE = [4.85, 4.94];
const GROW = [4.02, 4.60], GLIDE = [5.00, 5.24], EDGE = [5.06, 5.38, 5.58, 5.84], WORK = [5.32, 5.42];
const STEP = 0.088;                      // the stage steps on this often
export const END = 6.3;

export async function startNow({ canvas, stage, state, words, quest, pause = nextFrame }) {
  // Loading is done in small steps, one per frame (or per pause in the
  // scrolling), so a scrolling visitor never meets a long freeze.
  const mark = (n) => performance.mark(`now:${n}`);
  let sliceAt = performance.now();
  const yieldNow = () => (window.scheduler?.yield ? window.scheduler.yield() : new Promise((r) => setTimeout(r, 0)));
  const tick = async () => { if (performance.now() - sliceAt > 8) { await yieldNow(); sliceAt = performance.now(); } };
  // No multisampling on the canvas itself: the post pass has its own (and FXAA).
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  renderer.debug.checkShaderErrors = false; // (reading each program's log holds the page)
  const coarse = matchMedia('(pointer: coarse)').matches;
  const baseDpr = Math.min(devicePixelRatio || 1, 2);
  renderer.setPixelRatio(baseDpr);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  mark('renderer'); await pause();

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x000000);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.02, 60);

  /* ---------------- what stands in it ---------------- */
  const studio = makeStudio();
  // (where it hits the floor: a little beside the notch, so that it is not the notch that breaks)
  const HIT = -1.9;
  const wafer = await buildWafer({ studio, coarse, pause, hit: HIT, off: new THREE.Vector2(0.5, 0.5) });
  mark('wafer'); await pause(true);
  let xr = null;
  if (quest) { try { xr = await buildXray({ quest, renderer, pause, coarse, studio, wafer }); scene.add(xr.group); } catch (err) { console.warn('Now chapter: no headset —', err); xr = null; } }
  if (!xr) words.noHeadset();
  mark('xray'); await pause(true);
  const machine = buildMachine({ studio, coarse, chip: wafer.chip });
  // (what is mirrored in the floor first, then the floor's own shine over it, then what stands on it)
  machine.under.renderOrder = -3; wafer.under.renderOrder = -2; machine.ground.renderOrder = -1;
  scene.add(machine.under, wafer.under, machine.ground, machine.group, wafer.group);
  // (what is under the floor is behind all that stands on it, whatever its depth says: a wall seen edge-on
  // has none to speak of, and sparks of it came through)
  machine.ground.onBeforeRender = () => renderer.clearDepth();
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: studio.wall, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: `${WALL} void main() { gl_FragColor = vec4(wall(), 1.0); }` }));
  const first = new THREE.Group(); first.renderOrder = -10; first.add(wall); wall.frustumCulled = false; scene.add(first);
  mark('machine'); await pause();
  // what comes after this chapter's last picture: out of the headset's lens, and it is put down (chapter 07)
  const rest = xr ? await buildRest({ xr, renderer, pause, tick, coarse, studio, through }) : null;
  mark('rest'); await pause();

  // S: the chip in the headset, which is where the wafer hangs. M: where the machine's light meets the
  // wafer. All of it stands on one floor.
  const S = xr ? xr.SOCW.clone() : V(0, -0.029, 0.109), M = V(S.x, S.y - 0.42, S.z - 0.98), floor = M.y - FLOOR;
  const FROM = [-2, -1];   // (the first field to be printed: to the left of the wafer's middle, and before it)
  wafer.U.uFloor.value = floor;
  wafer.U.uAxis.value.set(M.x, M.z); wafer.U.uFrom.value.set(FROM[0], FROM[1]);
  const LAND = V(S.x, floor + R * Math.cos(0.22) + 0.001, S.z), HANG = V(S.x, S.y - 0.16, S.z);

  /* Where the visitor points: a finger while it is down (it is, to scroll), or the mouse. The lights
     lean after it a little, and so does the wafer over its plate. Listened to on the window and never captured, so scrolling is untouched. */
  const hand = { on: false, x: 0, y: 0, sx: 0, sy: 0 };
  const onTouch = (e) => { const f = e.touches[0]; hand.on = !!f; if (f) { hand.x = f.clientX; hand.y = f.clientY; } };
  for (const n of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) window.addEventListener(n, onTouch, { passive: true });
  window.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { hand.on = true; hand.x = e.clientX; hand.y = e.clientY; } }, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => { hand.on = false; });

  /* ---------------- where the wafer is ---------------- */
  const at = V(0, 0, 0), turned = new THREE.Euler(0, 0, 0, 'YXZ'), pose = new THREE.Matrix4(), lean = new THREE.Matrix4(), tilt = new THREE.Euler(), spot = V(0, 0, 0);
  // (at the end as a hand does it: a little too far and back to the mark, and set down one edge first)
  const wrx = through([1.80, 2.32, 2.62, 2.86, 3.32, 3.80, 4.08, 4.50, 4.72, SETTLE[1], END], [0, -0.20, -0.21, -0.22, -0.22, -0.16, -0.18, -Math.PI / 2 + 0.13, -Math.PI / 2 + 0.05, -Math.PI / 2, -Math.PI / 2]);
  const wry = through([1.80, 2.32, 2.62, 2.86, 3.32, 3.80, 4.08, 4.50, END], [0, 0.50, 0.60, 0.50, 0.50, 0.42, 0.66, 0, 0]);
  const wrz = through([1.80, 2.32, 2.62, 2.86, 3.32, 3.80, 4.08, 4.40, 4.74, 4.84], [0, 0.10, 0.12, -Math.PI / 2 - HIT, -Math.PI / 2 - HIT, 0.62, 0.66, 0.92, -0.075, 0]);
  // the stage's own place while it prints: field after field, a row to the right and the next one back
  // (and in the last picture it stands, in the middle of printing one)
  const count = (c) => Math.min(9.3, Math.max(0, (c - WORK[0] - 0.02) / STEP));
  const middle = (i) => (i * FIELD + (FIELD - 1) / 2) * TILE;   // (of a field; the wafer's own middle is a chip's)
  const fieldX = (n) => { const i = n % ROW, j = Math.floor(n / ROW); return middle((j % 2 ? ROW - 1 - i : i) + FROM[0]); };
  const fieldY = (n) => middle(Math.floor(n / ROW) + FROM[1]);
  let stageX = 0, stageZ = 0, lit = 0, work = 0, field = -1;
  function run(c) {
    const n = count(c), k = Math.floor(n), f = n - k, go = smooth(seg(f, 0.76, 1));   // (it stands while it prints, then steps)
    const x = lerp(fieldX(k), fieldX(k + 1), go), y = lerp(fieldY(k), fieldY(k + 1), go), out = 1 - ramp(c, ...GLIDE);
    stageX = -x; stageZ = lerp(y, LOAD, out);
    work = ramp(c, ...WORK); lit = work * (1 - smooth(seg(f, 0.70, 0.78)) + smooth(seg(f, 0.94, 1)));   // (the lamp stays on: only the wafer's share of it is shut off)
    field = f > 0.86 ? k + 1 : k;
  }
  function placeWafer(c) {
    let broke = 0;
    at.copy(S);
    if (c > FALL[0]) { const t = seg(c, ...FALL); at.lerp(LAND, t * t); }
    if (c > BURST[0]) {
      // out at once, and then ever slower, so what hangs there is never quite still
      const t = seg(c, ...BURST), burst = 0.32 * (1 - (1 - t) ** 3) + 0.07 * seg(c, BURST[1], MEND[0]);
      broke = burst * (1 - smooth(seg(c, ...MEND)));
    }
    if (c > RISE[0]) at.lerp(HANG, ramp(c, ...RISE));
    if (c > OVER[0]) {
      const k = ramp(c, ...OVER);
      spot.set(M.x + stageX, M.y + lerp(0.150, 0.018, ramp(c, ...DOWN)) * (1 - ramp(c, ...SETTLE)), M.z + stageZ);
      at.lerp(spot, k);
    }
    turned.set(wrx(c), wry(c), wrz(c));
    pose.makeRotationFromEuler(turned);
    // (while it hangs over the plate it leans a little after the visitor's own finger, or the mouse;
    // less towards them, where it would mirror grey)
    const own = ramp(c, 4.24, 4.46) * (1 - ramp(c, 4.58, 4.76)); if (own > 0) pose.premultiply(lean.makeRotationFromEuler(tilt.set(Math.max(hand.sy, hand.sy * 0.3) * -0.13 * own, 0, hand.sx * -0.13 * own)));
    pose.setPosition(at.x, at.y + (c > OVER[0] ? THICK * ramp(c, ...OVER) : 0), at.z);
    wafer.place(pose, broke);
  }

  /* ---------------- the camera ----------------
     [c, what it looks at, how far round it stands and how high, how much must fit beside the words
      (half its width and height), how far that sticks out towards it, how far aside it is put (0: the
      middle of the picture, 1: beside or under the words), a lean, and what of this is another on a tall
      screen: few words leave it more room, and it goes nearer to the machine, which would be small there] */
  const KEYS = [
    [0, [0, -0.004, 0], -0.47, 0.07, [0.112, 0.092], 0.10, 1, 0],
    [0.95, [0, -0.004, 0], -0.40, 0.08, [0.110, 0.090], 0.10, 1, 0],
    [1.20, [0, -0.012, 0.02], -0.30, 0.10, [0.106, 0.078], 0.10, 1, 0, { put: 0.60 }],
    [DIVE[0], [0, -0.018, 0.04], -0.20, 0.10, [0.100, 0.070], 0.09, 1, 0.004, { put: 0.55 }],
    [DIVE[1], [S.x, S.y, S.z], 0, 0, null, 0, 0, 0],
    [2.31, [S.x, S.y, S.z], -0.06, 0.02, [0.144, 0.156], 0.02, 1, 0, { put: 0.56 }],
    [2.62, [S.x, S.y, S.z], -0.02, 0.03, [0.142, 0.153], 0.02, 1, 0, { put: 0.56 }],
    // (falling, the wafer leaves first, and the camera is there a moment after it)
    [2.74, [S.x, S.y - 0.095, S.z], 0.01, 0.05, [0.165, 0.165], 0.03, 1, 0, { put: 0.56 }],
    [2.86, [S.x, floor + 0.175, S.z], 0.03, 0.09, [0.190, 0.180], 0.03, 1, 0, { put: 0.58 }],
    [3.02, [S.x, floor + 0.128, S.z], 0.05, 0.11, [0.215, 0.186], 0.05, 1, 0, { put: 0.60 }],
    [3.32, [S.x, floor + 0.132, S.z], 0.10, 0.11, [0.205, 0.180], 0.05, 1, 0, { put: 0.60 }],
    [3.48, [S.x, floor + 0.148, S.z], 0.08, 0.10, [0.186, 0.174], 0.04, 1, 0, { put: 0.58 }],
    [3.64, [S.x, floor + 0.302, S.z], 0.05, 0.07, [0.172, 0.166], 0.03, 1, 0, { put: 0.56 }],
    [3.80, [HANG.x, HANG.y, HANG.z], 0.02, 0.05, [0.146, 0.157], 0.02, 1, 0, { put: 0.56 }],
    [4.08, [HANG.x, HANG.y, HANG.z], -0.04, 0.05, [0.143, 0.153], 0.02, 1, 0, { put: 0.62 }],
    [4.52, [M.x + 0.03, M.y + 0.015, M.z + LOAD], 0.26, 0.50, [0.180, 0.150], 0.13, 1, 0, { put: 1.12 }],
    [4.96, [M.x + 0.03, M.y, M.z + LOAD], 0.32, 0.56, [0.162, 0.130], 0.13, 1, 0, { put: 1.12 }],
    [5.34, [M.x, M.y + 0.172, M.z + 0.02], -0.52, 0.26, [0.205, 0.262], 0.16, 1, 0, { at: [M.x, M.y + 0.115, M.z + 0.02], az: -0.46, el: 0.25, fit: [0.150, 0.145] }],
    [5.62, [M.x, M.y + 0.166, M.z + 0.02], -0.47, 0.27, [0.200, 0.252], 0.16, 1, 0, { at: [M.x, M.y + 0.115, M.z + 0.02], az: -0.42, el: 0.26, fit: [0.146, 0.141] }],
    [5.98, [M.x, M.y + 0.122, M.z + 0.02], -0.44, 0.32, [0.186, 0.226], 0.16, 1, 0, { at: [M.x, M.y + 0.120, M.z + 0.02], az: -0.42, el: 0.29, fit: [0.143, 0.140], put: 0.86 }],
    [6.20, [M.x, M.y + 0.078, M.z + 0.02], -0.42, 0.34, null, 0, 0, 0, { put: 0.42 }],
  ];
  if (!xr) KEYS[5][8].put = 0.9;   // (without the headset the wafer stands under the chapter's name, which reaches further down)
  let VW = 1, VH = 1, halfV = 0.3, halfH = 0.4, fov = 34, path = null, putX = 0, putY = 0;
  function layCamera() {
    const narrow = VW / VH < 1;
    fov = narrow ? 50 : 34; halfV = Math.tan(THREE.MathUtils.degToRad(fov) / 2); halfH = halfV * VW / VH;
    // the part of the picture the words leave free, and its middle
    // (on a tall screen under them, wherever they end there; the tower stands a fifth over what is asked to fit)
    const w = narrow ? 0.96 : 0.60, h = narrow ? clamp((1.93 - 2 * words.low()) / 2.21, 0.36, 0.56) : 0.88; putX = narrow ? 0 : 0.37; putY = narrow ? h - 0.96 : -0.01;
    const keys = narrow ? KEYS.map((k) => { const o = k[8] || {}; return [k[0], o.at || k[1], o.az ?? k[2], o.el ?? k[3], o.fit || k[4], k[5], o.put ?? k[6], k[7]]; }) : KEYS;
    const far = keys.map(([c, , , , fit, deep]) => (fit ? Math.max(fit[0] / (halfH * w), fit[1] / (halfV * h)) + deep
      // (at the end of the dive the chip reaches past every edge of the picture; at the end of all, the machine does)
      : c < 3 ? 0.455 * TILE / Math.max(halfV, halfH) : Math.min(0.72, 0.215 / halfH + 0.12)));
    const cs = keys.map((k) => k[0]), one = (f) => through(cs, keys.map(f));
    // (the print's layers: three millimetres high, and more where that would be too few pixels to be seen)
    machine.U.uLayer.value = Math.max(0.003, 9 * halfV * far[KEYS.findIndex((k) => k[0] === 5.34)] / (VH * baseDpr));
    path = { x: one((k) => k[1][0]), y: one((k) => k[1][1]), z: one((k) => k[1][2]), az: one((k) => k[2]), el: one((k) => k[3]), d: one((k, i) => Math.log(far[i])), put: one((k) => k[6]), lean: one((k) => k[7]), far, low: narrow ? [5, 6, 7].map((n) => words.low(`:nth-child(${n})`)) : null };
  }
  const look = V(0, 0, 0);
  function placeCamera(c) {
    const d = Math.exp(path.d(c)), az = path.az(c), el = path.el(c);
    look.set(path.x(c), path.y(c), path.z(c));
    // (diving in, what it looks at comes to the chip as fast as the chip grows, so that never leaves the picture)
    if (c > DIVE[0] && c < DIVE[1]) { const a = path.far[3], b = path.far[4], k = (d - b) / (a - b), q = KEYS[3][1]; look.set(lerp(S.x, q[0], k), lerp(S.y, q[1], k), lerp(S.z, q[2], k)); }
    camera.fov = fov; camera.aspect = VW / VH; camera.near = Math.max(0.0003, d * 0.03); camera.far = d * 12 + 3;
    camera.position.set(look.x + Math.sin(az) * Math.cos(el) * d, look.y + Math.sin(el) * d, look.z + Math.cos(az) * Math.cos(el) * d);
    camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(path.lean(c));
    const x = putX * path.put(c), y = putY * path.put(c), wide = Math.min(1, VW / VH);
    aim(x, y); studio.wall.uMid.value.set(x, y + 0.12, 1.15 * Math.max(1, wide), 1.0 / Math.max(0.62, wide));
  }
  // moves the middle of the picture aside, as a view camera's sliding back does: nothing in it leans
  function aim(x, y) {
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[8] = -x; camera.projectionMatrix.elements[9] = -y;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert(); camera.updateMatrixWorld();
  }

  /* ---------------- the light ----------------
     Three soft boxes: [c, for each: where it hangs, what it looks at, how wide and high, how bright].
     Between two keys they glide. Colours stay: the first warm, the second nearly white, the third cool. */
  const from = (p, x, y, z) => [p.x + x, p.y + y, p.z + z], s = [S.x, S.y, S.z], h = [HANG.x, HANG.y, HANG.z], l = [LAND.x, LAND.y, LAND.z], m = [M.x, M.y + 0.12, M.z], q = from(M, 0, 0, LOAD);
  // (the headset's: a tall one to its right, where the lamp went; one behind its left that draws its edge; a long one over its brow)
  const SLATE = [[from(S, -1.05, 0.40, -0.30), s, 0.45, 1.5, 5.0], [from(S, 0.90, 0.45, 0.80), s, 0.75, 1.5, 3.6], [from(S, 0.0, 1.0, 0.10), s, 1.5, 0.45, 2.8]];
  // (so near the chip the lights stand large and close round the camera, so it is full of colour from edge to edge)
  const HERO = [[from(S, -1.0, 0.9, 0.2), s, 0.4, 1.8, 2.2], [from(S, 0.9, 0.9, 0.9), s, 1.6, 0.12, 2.0], [from(S, 1.3, 0.2, -0.3), s, 0.2, 1.4, 2.0]];
  const CHIP = [HERO[0], [from(S, 0.35, 0.42, 1.0), s, 1.9, 0.9, 1.5], HERO[2]];
  const BROKEN = [[from(LAND, -1.0, 0.9, 0.2), l, 0.4, 1.8, 2.2], [from(LAND, 0.9, 0.9, 0.9), l, 1.6, 0.12, 2.0], [from(LAND, 1.3, 0.2, -0.3), l, 0.2, 1.4, 2.0]];
  const AGAIN = [[from(HANG, -1.0, 0.8, 0.35), h, 0.4, 1.8, 2.2], [from(HANG, 0.9, 0.9, 0.9), h, 1.6, 0.12, 2.0], [from(HANG, 1.3, 0.2, -0.3), h, 0.2, 1.4, 2.0]];
  const PLATE = [[from(M, 0.0, 1.3, LOAD - 0.9), q, 2.2, 0.6, 2.7], [from(M, -1.2, 0.55, LOAD - 0.05), q, 0.5, 2.0, 4.6], [from(M, 1.1, 0.3, LOAD - 0.35), q, 0.3, 2.2, 3.0]];
  const SWING = [[...PLATE[0].slice(0, 4), 0.8], PLATE[1], PLATE[2]];   // (less from overhead while the wafer turns by: it would mirror that one over its whole face)
  const WORKING = [[from(M, 0.1, 1.3, -0.9), m, 1.7, 0.7, 3.3], [from(M, -1.1, 0.2, 0.75), m, 0.4, 2.4, 3.0], [from(M, 1.1, 0.2, -0.35), m, 0.3, 2.4, 4.0]];
  const LIGHTS = [
    [0.90, SLATE], [1.20, SLATE], [1.42, [HERO[0], [from(S, 0.55, 0.35, 1.1), s, 0.5, 1.4, 2.2], HERO[2]]], [1.74, CHIP], [1.86, CHIP], [2.26, HERO], [2.62, HERO],
    [2.90, BROKEN], [3.36, BROKEN], [3.80, AGAIN], [4.20, AGAIN], [4.42, SWING], [4.54, PLATE], [4.98, PLATE], [5.36, WORKING], [END, WORKING],
  ];
  const TINTS = [[1, 0.95, 0.88], [1, 0.97, 0.93], [0.92, 0.96, 1]], la = V(0, 0, 0), lt = V(0, 0, 0);
  function placeLights(c, T, dt) {
    const k = 1 - Math.exp(-dt * 3.5);
    hand.sx += ((hand.on ? clamp((hand.x / VW) * 2 - 1, -1, 1) : 0) - hand.sx) * k; hand.sy += ((hand.on ? clamp(1 - (hand.y / VH) * 2, -1, 1) : 0) - hand.sy) * k;
    let i = 0; while (i < LIGHTS.length - 2 && c > LIGHTS[i + 1][0]) i++;
    const a = LIGHTS[i], b = LIGHTS[i + 1], t = ramp(c, a[0], b[0]);
    for (let j = 0; j < 3; j++) {
      const p = a[1][j], r = b[1][j];
      la.set(lerp(p[0][0], r[0][0], t), lerp(p[0][1], r[0][1], t), lerp(p[0][2], r[0][2], t)); lt.set(lerp(p[1][0], r[1][0], t), lerp(p[1][1], r[1][1], t), lerp(p[1][2], r[1][2], t));
      // (a slow drift of their own, so the colours on the wafer are always just moving)
      la.x += Math.sin(T * 0.31 + j * 2.1) * 0.045 + hand.sx * 0.24; la.y += Math.sin(T * 0.23 + j * 1.3) * 0.035 + hand.sy * 0.16;
      studio.set(j, la, lt, lerp(p[2], r[2], t), lerp(p[3], r[3], t), TINTS[j], lerp(p[4], r[4], t));
    }
  }

  /* post: a light glow, the grade, tone mapping, FXAA, and the line of light (js/now/post.js) */
  const post = createNowPost(renderer), pu = post.uniforms;
  post.setGlow(0.30, 0.45, 0.9);
  pu.uBlack.value.set(5.2 / 255, 5.2 / 255, 7.2 / 255);   // (#050507, the stage's own: css/style.css)

  /* The lamp: a thin tall tube a hand's width in front of the headset. At the start it stands exactly
     where the page draws its line, then it goes out of the picture to the right. */
  const tip = V(0, 0, 0), toe = V(0, 0, 0), DEEP = 0.36;
  function placeLamp(c) {
    const k = seg(c, LINE, 0.47), go = k * k * (1.9 - 0.9 * k), near = 1 + 0.20 * go, x = lerp(0, 1.34, go);
    const sx = -camera.projectionMatrix.elements[8], sy = -camera.projectionMatrix.elements[9], z = DEEP * path.lamp;
    const H = VH, halfLine = Math.max(1.25, 0.0016 * H) * near;
    pu.uLine.value.set((x * 0.5 + 0.5) * VW, halfLine, H * (0.5 - 0.28 * near), H * (0.5 + 0.28 * near));
    pu.uGlow.value.set(0.018 * H * near, x < 1.3 && c >= LINE ? 1 : 0);
    if (!xr) return 0;
    const px = (x - sx) * halfH * z;
    tip.set(px, (0.56 * near - sy) * halfV * z, -z).applyMatrix4(camera.matrixWorld); toe.set(px, (-0.56 * near - sy) * halfV * z, -z).applyMatrix4(camera.matrixWorld);
    xr.U.uLampA.value.copy(toe); xr.U.uLampB.value.copy(tip);
    return smooth(seg(c, LINE, 0.20)) * (1 - ramp(c, 0.42, 0.60));
  }

  /* ---------------- out of the lens (js/now/rest.js) ---------------- */
  // this chapter's own picture made smaller and put aside, as the lens it is seen in goes away
  const mid = new THREE.Vector4();
  function shrink(kx, ky, x, y) {
    const e = camera.projectionMatrix.elements;
    for (let i = 0; i < 16; i += 4) { e[i] = e[i] * kx + e[i + 3] * x; e[i + 1] = e[i + 1] * ky + e[i + 3] * y; }
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    const m = studio.wall.uMid.value; mid.copy(m); m.set(m.x * kx + x, m.y * ky + y, m.z / kx, m.w / ky);
  }
  function whole() { camera.projectionMatrix.copy(plain); camera.projectionMatrixInverse.copy(plain).invert(); studio.wall.uMid.value.copy(mid); }
  const plain = new THREE.Matrix4();
  let kept = false;
  function leave(u, lights) {
    plain.copy(camera.projectionMatrix);
    if (!kept && u > 0.004 && u < 0.76) {
      // the picture both lenses show from where the second one comes up
      kept = true;
      const [x, y] = rest.share(fov, VW / VH); shrink(x, y, 0, 0); post.keep(scene, camera, rest.picture); whole();
    }
    const s = rest.update(u, fov, VW / VH, glow.now);
    rest.before();
    if (s.live) {
      lights(); shrink(s.k, s.k, s.x, s.y);
      post.render(scene, camera, { scene: rest.scene, camera: rest.camera, box: s.box, first: () => rest.light(u, glow.now) }); whole();
    } else post.render(rest.scene, rest.camera);
  }
  // (the lenses' light on the table swells once when the address has been copied: js/main.js)
  const glow = { now: 1 };

  /* ---------------- render ---------------- */
  const view = { t: 0 };
  let dim = '1', lastT = -1, drawn = -1, paused = 0, gone = -1, shone = 1;
  function render(paint = true) {
    const T = view.t, dt = lastT < 0 ? 1 : Math.max(0, T - lastT); lastT = T;
    const c = words.clock(dt), exit = rest ? state.exit || 0 : 0;
    words.draw(c);
    words.line(c < LINE);
    // (without the headset there is no way out of it: the last picture goes down behind chapter 07's words)
    if (!rest) { const d = (1 - 0.9 * ramp(state.exit || 0, 0.2, 0.6)).toFixed(3); if (d !== dim) canvas.style.opacity = dim = d; }
    if (!paint) return;
    // (while the page draws the line itself there is nothing behind it to draw twice)
    if (c < LINE && drawn === 0) return;
    // (put down, it lies there: nothing is drawn again until something changes)
    const to = state.reached ? 2.4 : 1; glow.now += (to - glow.now) * (1 - Math.exp(-dt * (state.reached ? 7 : 2.2))); if (Math.abs(glow.now - to) < 0.004) glow.now = to;
    if (exit > 0) { paused += dt; if (exit === gone && glow.now === shone) return; if (!(gone > 0)) rest.place(words.room()); }
    gone = exit; shone = glow.now;
    // without the headset the wafer has the first part to itself
    const p = xr || c > 2.34 ? c : 2.34 - (2.34 - c) * 0.04;
    run(p); placeWafer(p); placeCamera(p); placeLights(p, T - paused, exit > 0 ? 0 : dt);
    const inside = p < DIVE[1], on = c < LINE ? 0 : 1, wake = xr ? 1 : ramp(c, LINE, 0.45);
    const lamp = placeLamp(c);
    if (xr) {
      xr.group.visible = inside && on > 0;
      if (inside) xr.update(ramp(p, 0.94, 1.22), 1 - ramp(p, DIVE[0] + 0.02, DIVE[0] + 0.17), ramp(c, 0.18, 0.48), lamp);
    }
    wafer.group.visible = on > 0 && (!inside || !xr);
    wafer.U.uLit.value = wake;
    // (as it turns to lie down it would mirror each light over half its face: less of them then, so its colours stay)
    wafer.U.uGloss.value = 1 - 0.88 * ramp(p, 4.08, 4.17) * (1 - ramp(p, 5.04, 5.30));
    studio.wall.uWall.value = on * ramp(c, 0.10, 0.60);
    const low = p > FALL[0] - 0.1, stood = p > OVER[0] - 0.02;
    wafer.under.visible = low && p < OVER[1];
    machine.ground.visible = low; machine.groundU.uPool.value = ramp(p, FALL[0] - 0.1, FALL[1]) * lerp(1.5, 1, ramp(p, RISE[0], OVER[1]));
    machine.group.visible = machine.under.visible = stood;
    if (low) machine.place(M, stageX, stageZ);
    if (!stood) machine.groundU.uFoot.value.set(LAND.x, LAND.z, 0, 0);
    if (stood) {
      const v = machine.U, g = seg(p, ...GROW); v.uLit.value = ramp(p, OVER[0], 4.30);
      v.uGrown.value = g < 1 ? floor + (FLOOR + 0.458) * g : 1e3;
      v.uDisc.value.set(at.x, at.y, at.z, Math.max(0.0001, R * ramp(p, 4.16, 4.36)));   // (its shadow on the plate grows with the light)
      v.uSpot.value.set(M.x + stageX * 0.6, M.y + 0.05, M.z + stageZ * 0.8); v.uDim.value = lerp(5, 3.2, ramp(p, GLIDE[0], EDGE[1]));
      // (on a tall screen the tower goes up behind the words: its light ends under them until they have gone;
      // and they come up from a little lower)
      if (path.low) {
        const px = renderer.domElement.height, [a, b, d] = path.low, low = lerp(lerp(lerp(a, b + 0.04 * (1 - ramp(p, 5.18, 5.32)), ramp(p, 5.02, 5.16)), Math.min(b, d + 0.05), ramp(p, 5.62, 5.76)), -0.2, ramp(p, 5.99, 6.16));
        v.uTop.value.set(px * (1 - low), 1 / (0.07 * px));
      } else v.uTop.value.set(1e6, 1);
      v.uEdge.value = p < EDGE[1] ? lerp(0.80, 0.005, 1 - (1 - seg(p, EDGE[0], EDGE[1])) ** 2) : p < EDGE[2] ? lerp(0.005, -0.045, seg(p, EDGE[1], EDGE[2])) : lerp(-0.045, -0.95, seg(p, EDGE[2], EDGE[3]) ** 1.6);
      v.uWork.value = work * (0.7 + 0.3 * lit);
    }
    wafer.U.uWork.value = stood ? lit : 0; wafer.U.uStep.value = stood && p > WORK[0] ? field : -1;
    wafer.U.uLens.value.set(M.y + LENS, GLASS, p > GLIDE[0] ? 1 : 0);
    pu.uVig.value = on * ramp(c, LINE, 0.4); pu.uGrain.value = on * ramp(c, LINE, 0.3);
    drawn = on;
    if (exit > 0) leave(exit, () => placeLights(p, T - paused, 0)); else { kept = false; post.render(scene, camera); }
  }

  /* Quality levels. It starts at full quality: 4x multisampled edges. Only if frames really drop (well
     under 60 a second, for a couple of seconds) does it go down a level (2x, then FXAA smoothing the
     edges); when there is time to spare it comes back up.
     A phone or a tablet starts at 2x (as the site's opening does): its screen is already finer than
     the eye, and at 4x this one target took 170 MB of an iPad's graphics memory. There the edges are
     not what costs, so its steps are others: a little fewer pixels, then the picture comes at a
     steady 30 a second (the words stay at the screen's own pace), which looks smoother than frames
     that now make it and now don't. One way only. */
  // (asked only when wanted: the question makes the page wait for the graphics card, up to 0.3 s)
  const gpuName = () => {
    try {
      const gl = renderer.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info');
      return String(e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    } catch (err) { return ''; }
  };
  const LEVELS = coarse ? [{ samples: 2 }, { samples: 2, dpr: 1.6 }, { samples: 2, dpr: 1.6, half: true }]
    : [{ samples: 4 }, { samples: 2 }, { samples: 0 }];
  const TOP = coarse && window.SceneWeak ? 1 : 0;   // (an earlier scene already found this phone slow)
  const Z = { level: TOP, top: TOP, good: 0, slow: 0, blocked: new Map(), fails: new Map() };
  const lv = () => LEVELS[Z.level];
  // The buffers the size of the screen (about 170 MB on an iPad) are held only while the visitor is
  // within a few screens of the chapter; further away they are parked at next to nothing.
  let sized = '', parked = true, parking = 0;
  function resize() {
    VW = Math.max(1, stage.clientWidth); VH = Math.max(1, stage.clientHeight);
    layCamera(); path.lamp = path.far[0] / 0.62;
    post.setSamples(lv().samples);
    const [w, h, d] = parked ? [4, 4, 1] : [VW, VH, Math.min(baseDpr, lv().dpr || 9)];
    pu.uSize.value.set(VW, VH);
    const sizeKey = `${w}x${h}@${d}`;
    if (sizeKey === sized) return;
    sized = sizeKey; drawn = gone = -1; kept = false; if (parked) rest?.letGo();
    renderer.setDrawingBufferSize(w, h, d); post.setSize(w, h, d); studio.wall.uPx.value.set(renderer.domElement.width, renderer.domElement.height);
  }
  function letGo() {
    if (state.visible || state.soon || parked) return;
    clearTimeout(parking); parked = true; resize();
  }
  function fit() {   // (js/now/boot.js calls it as the visitor comes near, and as they go)
    clearTimeout(parking);
    if (state.visible || state.soon) {
      window.SceneIdle?.claim('now');
      if (!parked) return;
      parked = false; resize();
      if (live) render();      // drawn at once, so the first frame that is seen has nothing to set up
    } else if (window.SceneIdle?.leaving('now')) letGo();
    else if (!parked) parking = setTimeout(() => {
      // (letting go of that much memory can hold the page for a moment: not in the middle of a scroll)
      (window.SceneIdle ? window.SceneIdle.quiet(250, 8000) : Promise.resolve()).then(() => {
        if (state.visible || state.soon || parked) return;
        parked = true; resize();
      });
    }, 3000);
  }
  window.SceneIdle?.holds('now', letGo);
  /* A new size clears the canvas, and this is told of one after the frame has been drawn: following
     every step of a dragged window edge (or of an iPad's split view) painted the chapter black for the
     whole drag, and made every buffer again each time. So the page stretches the old picture until
     the size has settled, and then the new one is made and drawn in one go. */
  let settling = 0, live = false;
  const ro = new ResizeObserver(() => {
    clearTimeout(settling);
    settling = setTimeout(() => { resize(); if (live && !parked) render(); }, 120);
  });
  await cardDone(renderer);   // (a new size waits for the card too)
  resize();
  const gov = { best: 1000, n: 0, buf: new Array(40).fill(0) };
  function govern(ms, now) {
    if (!(ms > 0) || ms > 250) return;              // a stall from elsewhere says nothing about the scene
    gov.best = Math.min(gov.best, Math.max(ms, 4));
    gov.buf[gov.n++] = ms;
    if (gov.n < gov.buf.length) return;
    gov.n = 0;
    // Aim for 60 a second: the average, leaving out the three slowest, so a one-off stall doesn't count.
    const kept = gov.buf.slice().sort((x, y) => x - y).slice(0, -3);
    const target = Math.max(gov.best, 16.4), mean = kept.reduce((x, y) => x + y, 0) / kept.length;
    gov.m = mean;
    if (coarse) {
      // (a screen that never goes faster than 30 a second, as in a phone's low power mode, isn't slow)
      if (!(mean > 20 && gov.best < 28 && Z.level < LEVELS.length - 1)) { Z.slow = 0; return; }
      if (++Z.slow < 2) return;
      Z.slow = 0; Z.level++; resize();
      window.SceneWeak = 1;
      return;
    }
    // A step down is a trial: if the next couple of seconds aren't clearly quicker, the
    // graphics card wasn't what held it back, so the quality goes straight back and stays.
    if (Z.trial) {
      const t = Z.trial; Z.trial = null;
      if (mean > t.m * 0.85) {
        // (tried again after a minute, then after four, and then no more)
        Z.miss = (Z.miss || 0) + 1; Z.hold = Z.miss >= 3 ? Infinity : now + 60000 * 4 ** (Z.miss - 1);
        Z.level = t.from; Z.good = 0; resize(); return;
      }
    }
    if (mean > 20 && Z.level < LEVELS.length - 1 && now > (Z.hold || 0)) {
      const f = (Z.fails.get(Z.level) || 0) + 1; Z.fails.set(Z.level, f);
      Z.blocked.set(Z.level, now + 30000 * 2 ** (f - 1));
      Z.trial = { from: Z.level, m: mean };
      Z.level++; Z.good = 0; resize();
    } else if (mean < target * 1.05 && Z.level > Z.top) {
      if (++Z.good >= 3 && now > (Z.blocked.get(Z.level - 1) || 0)) { Z.level--; Z.good = 0; resize(); }
    } else Z.good = 0;
  }

  /* ---------------- the frame loop: only while the chapter is on screen ---------------- */
  let raf = 0, last = 0, painted = 0, long = 0;
  function frame(now) {
    raf = 0;
    if (!state.visible) return;
    raf = requestAnimationFrame(frame);           // first, so one bad frame can never stop the loop
    const ms = last ? now - last : 0;
    // (one long frame is a hitch, and the move waits for it; if they are all long, it keeps to the time)
    const dt = Math.min(ms / 1000, Math.max(0.05, long)); long = Math.min(0.5, ms / 1000); last = now;
    view.t += dt;
    if (live && !document.hidden) govern(ms, now);   // before the drawing: a change of size clears the canvas
    // (while nobody scrolls only the light drifts: on battery half as many pictures do for that)
    const paint = !(lv().half || (coarse && words.still())) || now - painted > 30;
    if (paint) painted = now;
    render(paint);
  }
  function wake() { if (!raf && state.visible) { last = 0; raf = requestAnimationFrame(frame); } }

  /* Compile and upload everything before it is needed, one piece per pause, so no
     single step holds the page (some drivers, and Firefox, stall 100-400 ms on a
     program's first draw). */
  const keyTarget = new THREE.WebGLRenderTarget(1, 1);
  const parallel = !!renderer.extensions.get('KHR_parallel_shader_compile');
  // `lit`: whose lights the programs are made for. How many there are is part of what makes a program
  // the right one (even one that ignores them), so it must be what the first draw below will see:
  // the headset's, which stay on through the whole chapter, and for the post none.
  const compileFor = (objects, cam, toScreen = false, lights = null) => {
    const target = toScreen ? null : keyTarget;
    if (!parallel) {
      return compileInTurn(renderer, { objects, camera: cam, lights, target,
        gap: () => (window.SceneIdle?.pauseUntil ? window.SceneIdle.pauseUntil(() => state.visible, 80, 160) : nextFrame()) });
    }
    renderer.setRenderTarget(target);
    try { return renderer.compileAsync(objects, cam, lights); } finally { renderer.setRenderTarget(null); }
  };
  const quadGeo = new THREE.PlaneGeometry(2, 2);
  const postGroup = (toScreen) => {
    const g = new THREE.Group();
    for (const [mat, scr] of post.programs()) if (scr === toScreen) g.add(new THREE.Mesh(quadGeo, mat));
    return g;
  };
  // (everything there is, so that the first drawing below leaves nothing out)
  const showAll = () => {
    scene.traverse((o) => { o.visible = true; });
    run(1); placeWafer(3); placeCamera(1); placeLights(1, 0, 1); machine.place(M, 0, 0);
    scene.traverse((o) => { o.visible = true; });
  };
  showAll();
  const steps = [
    ...(xr ? [['xray', () => compileFor(xr.group, camera, false, scene)]] : []),
    ['wafer', () => compileFor(wafer.group, camera, false, scene)],
    ['machine', () => compileFor(machine.group, camera, false, scene)],
    ...(rest ? rest.scenes.map((x) => ['rest', () => compileFor(x, rest.camera)]) : []),
    ['floor', () => compileFor(machine.ground, camera, false, scene)], ['wall', () => compileFor(wall, camera, false, scene)],
    ['post', () => compileFor(postGroup(false), camera).then(() => compileFor(postGroup(true), camera, true))],
  ];
  // (one after another, so the graphics card is never swamped behind someone's scrolling; all at
  // once when the visitor is already here and waiting for the picture)
  const compiling = [];
  for (const [name, step] of steps) {
    const done = step().then(() => mark(`compiled-${name}`));
    if (state.visible) compiling.push(done); else await done;
    await pause();
  }
  await Promise.all(compiling);
  for (const prog of renderer.info.programs.slice()) { prog.getUniforms(); await tick(); }
  mark('first-use');
  const texs = new Set();
  scene.traverse((o) => {
    for (const mat of (!o.material ? [] : Array.isArray(o.material) ? o.material : [o.material])) {
      for (const v of [...Object.values(mat), ...Object.values(mat.uniforms || {}).map((x) => x && x.value)]) if (v && v.isTexture && !v.isRenderTargetTexture) texs.add(v);
    }
  });
  for (const t of texs) { renderer.initTexture(t); await tick(); }
  mark('textures'); await pause(true);
  // draw it once off screen at the quality it starts with, so nothing is first made as it is seen
  post.setSamples(lv().samples); showAll(); post.render(scene, camera); await cardDone(renderer); await pause();
  if (rest) { leave(0.1, () => {}); await cardDone(renderer); await pause(); leave(0.6); await cardDone(renderer); kept = false; await pause(); }
  fit(); ro.observe(stage);
  live = true; drawn = -1;
  render(); mark('ready');
  return { rest, wake, fit, render, renderer, view, scene, camera, stats: () => ({ frameMs: gov.m, dpr: baseDpr, level: Z.level, samples: lv().samples, gpu: gpuName(), programs: renderer.info.programs.length }) };
}
