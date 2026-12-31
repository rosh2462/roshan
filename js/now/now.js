/* Chapter 06 · Now: OVGU, XR Researcher. One world, one camera, one move through it:
 *
 *   the line of light that chapter 05 closed to is a lamp; it slides aside and lights the headset
 *   the headset turns to glass, and the camera goes into its main chip                 (js/now/xray.js)
 *   there it opens along one cut, and the camera goes in, down to its transistors, and back out   (js/now/inside.js)
 *   that chip is one of hundreds on a wafer                                            (js/now/wafer.js)
 *   it leans back slowly, answers the visitor's finger or mouse a little, turns to the front and comes to
 *   the middle: the picture the next chapter finds in the headset's lens               (js/now/rest.js)
 *
 * All of it is worked out from one number, c: how many screens (an iPad's) the visitor is into the
 * chapter. So scrolling back runs it backwards, through the very same pictures. The words, and that
 * number, are js/now/boot.js's: they can't wait for all this to load.
 *
 * Everything but the headset is made here (what is downloaded besides the shared bundle: the headset, and the light in the chip).
 */
import * as THREE from 'three';
import { createNowPost } from './post.js';
import { compileInTurn, cardDone } from '../lab/compile.js';
import { buildXray } from './xray.js';
import { through } from './through.js';
import { WALL, makeStudio } from './studio.js';
import { TILE, buildWafer } from './wafer.js';
import { buildInside } from './inside.js';
import { buildRest } from './rest.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const ramp = (c, a, b) => smooth(seg(c, a, b));
const V = (x, y, z) => new THREE.Vector3(x, y, z);

const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
// (a file that hangs must not hold the whole chapter)
const late = (ms) => new Promise((_, no) => setTimeout(() => no(new Error('it takes too long')), ms));

/* ---------------- when things happen, in screens ----------------
   All of it but the opening chip is timed as one move, by p. While the chip is open p stands still; after it p goes
   on, and `known` says how fast: past the hundreds of chips quickly, more slowly while there is something to read. */
const LINE = 0.05;                       // until here the line of light stands still
const DIVE = [1.42, 1.80];               // into the chip; from its end on the picture is the wafer
const TOUCH = [2.80, 3.00, 3.40, 3.62];  // it can be turned a little: from when, all of it, until when, and no more
const LAST = 3.8;                        // the last picture
// The chip opens, from the moment the camera has come to it: [c, how deep] (0: its face fills the picture; 1: the
// transistors), and closes again, faster. And [how long after that, p], out over the hundreds of others without a stop.
// (All three so that what one sees moves at an even pace: slowly while the chip opens or closes, never not at all.)
const INTO = [[1.79, -0.03], [1.80, 0], [1.82, 0.05], [1.86, 0.074], [1.92, 0.10], [1.98, 0.127], [2.04, 0.158], [2.10, 0.207], [2.16, 0.258], [2.25, 0.335],
  [2.34, 0.41], [2.46, 0.495], [2.58, 0.578], [2.67, 0.666], [2.76, 0.788], [2.85, 0.91], [2.92, 0.975], [3.00, 1]];
const BACK = [[3.35, 1], [3.40, 0.925], [3.455, 0.72], [3.51, 0.595], [3.59, 0.47], [3.665, 0.35], [3.72, 0.262], [3.77, 0.195], [3.815, 0.15], [3.87, 0.10], [3.905, 0.05], [3.92, 0], [3.93, -0.03]];
const OPEN = [1.80, 3.35, 3.92];
const AFTER = [[-0.02, 1.765], [0, 1.80], [0.03, 1.862], [0.06, 1.902], [0.10, 1.952], [0.15, 2.014], [0.20, 2.074], [0.25, 2.133], [0.30, 2.193], [0.35, 2.259], [0.40, 2.345], [0.45, 2.465], [0.52, 2.66], [0.60, 2.82], [0.69, 2.95], [1.52, 3.37], [1.93, LAST]];
const by = (keys) => through(keys.map((k) => k[0]), keys.map((k) => k[1])), into = by(INTO), back = by(BACK), known = by(AFTER);

export async function startNow({ canvas, stage, state, words, quest, light, pause = nextFrame }) {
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
  const wafer = await buildWafer({ studio, coarse, pause });
  mark('wafer'); await pause(true);
  let xr = null;
  if (quest) { try { xr = await buildXray({ quest, renderer, pause, coarse, studio, wafer }); scene.add(xr.group); } catch (err) { console.warn('Now chapter: no headset —', err); xr = null; } }
  if (!xr) words.noHeadset();
  mark('xray'); await pause(true);
  scene.add(wafer.mesh);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: studio.wall, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: `${WALL} void main() { gl_FragColor = vec4(wall(), 1.0); }` }));
  const first = new THREE.Group(); first.renderOrder = -10; first.add(wall); wall.frustumCulled = false; scene.add(first);
  mark('wall'); await pause();
  // the chip that opens (without the picture of its light it stays shut, and the chapter goes straight on to the wafer)
  let inside = null;
  if (xr) { try { inside = await buildInside({ studio, wafer, light: await Promise.race([light, late(8000)]), pause }); scene.add(inside.group); } catch (err) { console.warn('Now chapter: the chip stays shut —', err); inside = null; } }
  if (!inside) await words.shut();
  mark('inside'); await pause();
  // what comes after this chapter's last picture: out of the headset's lens, and it is put down (chapter 07)
  const rest = xr ? await buildRest({ xr, renderer, pause, coarse, studio, through }) : null;
  mark('rest'); await pause();

  // S: the chip in the headset, which is where the wafer hangs
  const S = xr ? xr.SOCW.clone() : V(0, -0.029, 0.109);

  /* Where the visitor points: a finger while it is down (it is, to scroll), or the mouse. The lights
     lean after it a little, and the wafer turns with it. Listened to on the window and never captured, so
     scrolling is untouched. */
  const hand = { on: false, x: 0, y: 0, sx: 0, sy: 0, x0: 0, y0: 0, drag: false };
  const onTouch = (e) => { const f = e.touches[0]; if (f) { hand.x = f.clientX; hand.y = f.clientY; if (!hand.on || !hand.drag) { hand.x0 = hand.x; hand.y0 = hand.y; } hand.drag = true; } hand.on = !!f; };
  for (const n of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) window.addEventListener(n, onTouch, { passive: true });
  window.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { hand.on = true; hand.drag = false; hand.x = e.clientX; hand.y = e.clientY; } }, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => { hand.on = false; });

  /* ---------------- where the wafer is ---------------- */
  const turned = new THREE.Euler(0, 0, 0, 'YXZ'), pose = new THREE.Matrix4(), push = new THREE.Matrix4();
  // (it is leaning back already while the camera still pulls away)
  const wrx = through([1.80, 2.22, 2.62, 3.00, 3.30, LAST], [0, -0.19, -0.41, -0.60, -0.70, -0.36]);
  const wry = through([1.80, 2.22, 2.42, 2.78, 3.24, LAST], [0, 0.47, 0.525, 0.465, 0.22, 0]);
  const wrz = through([1.80, 2.32, 2.62, LAST], [0, 0.10, 0.12, 0]);
  /* The visitor's push: it goes a few degrees with a finger, or towards the mouse, and back when let go;
     like a thing with weight on a soft spring, so it starts late and swings a little past. */
  const spin = { x: 0, y: 0, vx: 0, vy: 0 }, SOFT = 4.4, DAMP = 0.52, soft = (x, most) => most * Math.tanh(x / most);
  function turnBy(c, dt) {
    const give = ramp(c, TOUCH[0], TOUCH[1]) * (1 - ramp(c, TOUCH[2], TOUCH[3])); let y = 0, x = 0;
    if (hand.on && give > 0) {
      const w = Math.min(VW, VH);
      [y, x] = hand.drag ? [soft((hand.x - hand.x0) / w * 0.9, 0.20), soft((hand.y - hand.y0) / w * 0.6, 0.12)]
        : [0.17 * clamp((hand.x / VW) * 2 - 1, -1, 1), 0.10 * clamp((hand.y / VH) * 2 - 1, -1, 1)];
    }
    for (let left = Math.min(dt, 0.25); left > 0; left -= 0.017) {
      const h = Math.min(left, 0.017);
      spin.vy += (SOFT * SOFT * (y * give - spin.y) - 2 * DAMP * SOFT * spin.vy) * h; spin.y += spin.vy * h;
      spin.vx += (SOFT * SOFT * (x * give - spin.x) - 2 * DAMP * SOFT * spin.vx) * h; spin.x += spin.vx * h;
    }
    return Math.abs(spin.x) + Math.abs(spin.y) + Math.abs(spin.vx) + Math.abs(spin.vy) > 2e-4;
  }
  function placeWafer(c, T) {
    // (hung up like this it is never quite still; in the first picture of it only the light moves, and in the last)
    const live = ramp(c, 2.62, 3.0) * (1 - ramp(c, 3.5, LAST));
    turned.set(wrx(c) + live * 0.009 * Math.sin(T * 0.41 + 1), wry(c) + live * 0.014 * Math.sin(T * 0.29), wrz(c));
    pose.makeRotationFromEuler(turned);
    if (spin.x || spin.y) { turned.set(spin.x, spin.y, 0); pose.premultiply(push.makeRotationFromEuler(turned)); }
    pose.setPosition(S.x, S.y, S.z);
    wafer.place(pose);
  }

  /* ---------------- the camera ----------------
     [c, what it looks at, how far round it stands and how high, how much must fit beside the words
      (half its width and height), how far that sticks out towards it, how far aside it is put (0: the
      middle of the picture, 1: beside or under the words), a lean, and how far aside on a tall screen,
      where few words leave it more room] */
  const KEYS = [
    [0, [0, -0.004, 0], -0.47, 0.07, [0.112, 0.092], 0.10, 1, 0],
    [0.95, [0, -0.004, 0], -0.40, 0.08, [0.110, 0.090], 0.10, 1, 0],
    [1.20, [0, -0.012, 0.02], -0.30, 0.10, [0.106, 0.078], 0.10, 1, 0, 0.60],
    [DIVE[0], [0, -0.018, 0.04], -0.20, 0.10, [0.100, 0.070], 0.09, 1, 0.004, 0.55],
    [DIVE[1], [S.x, S.y, S.z], 0, 0, null, 0, 0, 0],
    [2.22, [S.x, S.y, S.z], -0.054, 0.018, [0.0995, 0.1077], 0.0136, 0.905, 0, 0.507],
    [2.34, [S.x, S.y, S.z], -0.058, 0.0194, [0.129, 0.140], 0.018, 0.969, 0, 0.543],
    [2.62, [S.x, S.y, S.z], -0.02, 0.03, [0.144, 0.156], 0.02, 1, 0, 0.56],
    [3.00, [S.x, S.y - 0.002, S.z], -0.02, 0.12, [0.152, 0.146], 0.07, 1, 0],
    [3.28, [S.x, S.y, S.z], -0.02, 0.11, [0.148, 0.148], 0.05, 1, 0],
    [LAST, [S.x, S.y, S.z], 0, 0.06, null, 0, 0, 0],
  ];
  if (!xr) KEYS[5][8] = KEYS[6][8] = KEYS[7][8] = 0.9;   // (without the headset the wafer stands under the chapter's name, which reaches further down)
  let VW = 1, VH = 1, halfV = 0.3, halfH = 0.4, fov = 34, path = null, said = 0;
  function layCamera() {
    const narrow = VW / VH < 1;
    fov = narrow ? 50 : 34; halfV = Math.tan(THREE.MathUtils.degToRad(fov) / 2); halfH = halfV * VW / VH;
    // the part of the picture the words leave free, and its middle: on a tall screen under them, wherever
    // they end there (the headset and the first wafer keep some air under theirs, which are few)
    const w = narrow ? 0.96 : 0.60, under = (low, by, most) => (narrow ? clamp((1.93 - 2 * low) / by, 0.36, most) : 0.88);
    const h1 = under(words.low('few') + (VW < 600 ? 52.5 : 29) / VH + 0.042, 2.21, 0.56), h2 = under(words.low(), 2, 0.60), high = (c) => (c < 2.9 ? h1 : h2);
    said = narrow && inside ? words.low(':nth-child(2)') : 0;   // (how far down the transistors' words reach)
    const keys = narrow ? KEYS.map((k) => [...k.slice(0, 6), k[8] ?? k[6], k[7]]) : KEYS;
    const far = keys.map(([c, , , , fit, deep]) => (fit ? Math.max(fit[0] / (halfH * w), fit[1] / (halfV * high(c))) + deep
      // (at the end of the dive the chip reaches past every edge of the picture; at the end of all the whole wafer is in it, with some room round it)
      : c < 3 ? 0.455 * TILE / Math.max(halfV, halfH) : Math.max((narrow ? 0.160 : 0.205) / halfH, 0.168 / halfV) + 0.02));
    const cs = keys.map((k) => k[0]), one = (f) => through(cs, keys.map(f));
    path = { x: one((k) => k[1][0]), y: one((k) => k[1][1]), z: one((k) => k[1][2]), az: one((k) => k[2]), el: one((k) => k[3]), d: one((k, i) => Math.log(far[i])), putX: one((k) => (narrow ? 0 : 0.37 * k[6])), putY: one((k) => (narrow ? high(k[0]) - 0.96 : -0.01) * k[6]), lean: one((k) => k[7]), far };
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
    const x = path.putX(c), y = path.putY(c), wide = Math.min(1, VW / VH);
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
  const from = (p, x, y, z) => [p.x + x, p.y + y, p.z + z], s = [S.x, S.y, S.z];
  // (the headset's: a tall one to its right, where the lamp went; one behind its left that draws its edge; a long one over its brow)
  const SLATE = [[from(S, -1.05, 0.40, -0.30), s, 0.45, 1.5, 5.0], [from(S, 0.90, 0.45, 0.80), s, 0.75, 1.5, 3.6], [from(S, 0.0, 1.0, 0.10), s, 1.5, 0.45, 2.8]];
  // (so near the chip the lights stand large and close round the camera, so it is full of colour from edge to edge)
  const HERO = [[from(S, -1.0, 0.9, 0.2), s, 0.4, 1.8, 2.2], [from(S, 0.9, 0.9, 0.9), s, 1.6, 0.12, 2.0], [from(S, 1.3, 0.2, -0.3), s, 0.2, 1.4, 2.0]];
  const CHIP = [HERO[0], [from(S, 0.35, 0.42, 1.0), s, 1.9, 0.9, 1.5], HERO[2]];
  const LIGHTS = [
    [0.90, SLATE], [1.20, SLATE], [1.42, [HERO[0], [from(S, 0.55, 0.35, 1.1), s, 0.5, 1.4, 2.2], HERO[2]]], [1.74, CHIP], [1.86, CHIP], [2.26, HERO],
  ];
  /* From then on they go with the wafer, without a stop: [when, where from its middle, how wide and high,
     how bright]. The first stays behind it and draws its edge; the long thin one grows short and soft and
     keeps its colours at the upper left (and stays the least bit wider than high: the colours lie along its
     longer side, and jumped when both were the same); the third, wide and very faint, is what the dark rest mirrors.
     (`led`: they begin with the disc, which leans back before the camera has quite come away.) */
  const led = through([1.80, 2.22, 2.30, 2.44, 2.61, 2.785, 2.886, 3.00, LAST], [1.80, 2.22, 2.64, 2.754, 2.825, 2.892, 2.935, 3.00, LAST]);
  const LATE = 2.62, WITH = [
    [[LATE, -1.0, 0.9, 0.2, 0.4, 1.8, 2.2], [2.90, -1.10, 0.65, -0.20, 0.35, 1.7, 1.2], [3.10, -1.15, 0.45, -0.50, 0.3, 1.6, 1.8], [LAST, -1.15, 0.45, -0.60, 0.3, 1.6, 2.0]],
    [[LATE, 0.9, 0.9, 0.9, 1.6, 0.12, 2.0], [2.78, 0.66, 1.21, 0.81, 1.1, 0.18, 2.4], [2.92, 0.20, 1.50, 0.51, 0.7, 0.28, 3.0], [3.06, -0.16, 1.58, 0.21, 0.5, 0.35, 3.8], [3.18, -0.36, 1.56, -0.05, 0.46, 0.35, 4.0],
      [3.30, -0.48, 1.51, -0.24, 0.42, 0.34, 4.2], [3.45, -0.55, 1.49, -0.15, 0.39, 0.34, 4.3], [3.62, -0.58, 1.45, 0.33, 0.36, 0.33, 4.3], [LAST, -0.59, 1.35, 0.62, 0.32, 0.3195, 4.3]],
    [[LATE, 1.3, 0.2, -0.3, 0.2, 1.4, 2.0], [2.78, 1.54, 0.43, -0.11, 0.4, 1.4, 0.7], [2.92, 1.40, 0.76, 0.15, 0.9, 1.3, 0.3], [3.06, 1.17, 1.04, 0.34, 1.4, 1.2, 0.15], [3.18, 0.99, 1.18, 0.43, 1.4, 1.2, 0.15],
      [3.30, 0.85, 1.26, 0.49, 1.4, 1.2, 0.15], [3.45, 0.70, 1.21, 0.78, 1.4, 1.2, 0.15], [3.62, 0.51, 0.91, 1.21, 1.4, 1.2, 0.15], [LAST, 0.40, 0.69, 1.39, 1.4, 1.2, 0.15]],
  ].map((l) => [1, 2, 3, 4, 5, 6].map((n) => through(l.map((k) => k[0]), l.map((k) => k[n]))));
  const TINTS = [[1, 0.95, 0.88], [1, 0.97, 0.93], [0.92, 0.96, 1]], base = TINTS.map((c) => ({ at: [0, 0, 0], w: 0, h: 0, c, p: 0 })), la = V(0, 0, 0), lt = V(0, 0, 0), head = V(0, 1, 0);
  function placeLights(p, T, dt) {
    const c = p < 2.22 || p > 3 ? p : led(p);
    const k = 1 - Math.exp(-dt * 3.5);
    hand.sx += ((hand.on ? clamp((hand.x / VW) * 2 - 1, -1, 1) : 0) - hand.sx) * k; hand.sy += ((hand.on ? clamp(1 - (hand.y / VH) * 2, -1, 1) : 0) - hand.sy) * k;
    studio.U.uFade.value = ramp(c, 2.66, 3.00);
    const over = ramp(c, 2.80, 3.06); head.set(0, 1 - over, -over);   // (the second goes right over the wafer: it leans back with it)
    let i = 0; while (i < LIGHTS.length - 2 && c > LIGHTS[i + 1][0]) i++;
    const a = LIGHTS[i], b = LIGHTS[i + 1], t = ramp(c, a[0], b[0]);
    for (let j = 0; j < 3; j++) {
      let wide, high, power;
      if (c > LATE) {
        const w = WITH[j]; la.set(S.x + w[0](c), S.y + w[1](c), S.z + w[2](c)); lt.copy(S); wide = w[3](c); high = w[4](c); power = w[5](c);
      } else {
        const p = a[1][j], r = b[1][j];
        la.set(lerp(p[0][0], r[0][0], t), lerp(p[0][1], r[0][1], t), lerp(p[0][2], r[0][2], t)); lt.set(lerp(p[1][0], r[1][0], t), lerp(p[1][1], r[1][1], t), lerp(p[1][2], r[1][2], t));
        wide = lerp(p[2], r[2], t); high = lerp(p[3], r[3], t); power = lerp(p[4], r[4], t);
      }
      // (a slow drift of their own, so the colours on the wafer are always just moving)
      la.x += Math.sin(T * 0.31 + j * 2.1) * 0.045 + hand.sx * 0.24; la.y += Math.sin(T * 0.23 + j * 1.3) * 0.035 + hand.sy * 0.16;
      studio.set(j, la, lt, wide, high, TINTS[j], power, j === 1 && over > 0 ? head : null);
      const o = base[j]; la.toArray(o.at); o.w = wide; o.h = high; o.p = power;   // (what the opening chip starts from)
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
  function leave(u, lights, settled = true) {
    plain.copy(camera.projectionMatrix);
    if (!kept && u > (settled ? 0.004 : 0.05) && u < 0.76) {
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
  let dim = '1', turning = false, lastT = -1, drawn = -1, paused = 0, gone = -1, shone = 1, deep = -1;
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
    const open = inside !== null && c > OPEN[0] && c < OPEN[2], d = !open ? 0 : c < OPEN[1] ? into(c) : back(c);
    // (down among the transistors the lights hold still: while nobody scrolls the picture just stands)
    if (d > 0.5 && d === deep) return;
    deep = d;
    let p = c <= OPEN[0] ? c : open ? OPEN[0] : known(c - OPEN[inside ? 2 : 0]);
    // without the headset the wafer has the first part to itself
    if (!xr && p < 2.56) p = 2.56 - (2.56 - p) * 0.04;
    turning = turnBy(p, exit > 0 ? 0 : dt);
    placeWafer(p, T - paused); placeCamera(p); placeLights(p, T - paused, exit > 0 ? 0 : dt);
    const before = p < DIVE[1], on = c < LINE ? 0 : 1, wake = xr ? 1 : ramp(c, LINE, 0.45);
    const lamp = placeLamp(c);
    if (xr) {
      xr.group.visible = before && on > 0;
      if (before) xr.update(ramp(p, 0.94, 1.22), 1 - ramp(p, DIVE[0] + 0.02, DIVE[0] + 0.17), ramp(c, 0.18, 0.48), lamp);
    }
    wafer.mesh.visible = on > 0 && (!before || !xr) && d === 0;
    // (at 0 its picture is the wafer's, and it goes on from there: camera, light and all)
    if (inside) { inside.group.visible = d > 0; if (d > 0) inside.set({ d, at: S, camera, w: VW, h: VH, dpr: renderer.getPixelRatio(), base, low: said }); }
    wafer.U.uLit.value = wake;
    wafer.U.uDark.value = ramp(led(p), 2.60, 2.80);   // (its edge as one even line)
    studio.wall.uWall.value = on * ramp(c, 0.10, 0.60);
    pu.uVig.value = on * ramp(c, LINE, 0.4); pu.uGrain.value = on * ramp(c, LINE, 0.3);
    drawn = on;
    if (exit > 0) leave(exit, () => placeLights(p, T - paused, 0), p > LAST - 0.002); else { kept = false; post.render(scene, camera); }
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
    sized = sizeKey; drawn = gone = deep = -1; kept = false; if (parked) rest?.letGo();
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
    const paint = !(lv().half || (coarse && !turning && words.still())) || now - painted > 30;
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
    placeWafer(3, 0); placeCamera(1); placeLights(1, 0, 1);
    scene.traverse((o) => { o.visible = true; });
  };
  showAll();
  const steps = [
    ...(xr ? [['xray', () => compileFor(xr.group, camera, false, scene)]] : []),
    ['wafer', () => compileFor(wafer.mesh, camera, false, scene)],
    ...(inside ? [['inside', () => compileFor(inside.group, camera, false, scene)]] : []),
    ...(rest ? rest.scenes.map((x) => ['rest', () => compileFor(x, rest.camera)]) : []),
    ['wall', () => compileFor(wall, camera, false, scene)],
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
  return { wake, fit, render, renderer, view, scene, camera, stats: () => ({ frameMs: gov.m, dpr: baseDpr, level: Z.level, samples: lv().samples, gpu: gpuName(), programs: renderer.info.programs.length }) };
}
