/* Chapter 06 · Now: OVGU, XR Researcher. One world, one camera, one move through it:
 *
 *   the line of light that chapter 05 closed to is a lamp; it slides aside and lights the headset
 *   the headset turns to glass, and the camera goes into its main chip                 (js/now/xray.js)
 *   that chip is one of hundreds on a wafer                                            (js/now/wafer.js)
 *   it leans back and comes apart into its layers, which hang over one another and come down again, one
 *   by one; whole again it answers the visitor's finger or mouse                       (js/now/layers.js)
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
import { buildWafer } from './wafer.js';
import { TILE } from './disc.js';
import { FOILS } from './layers.js';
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
// each layer, from the transistors up to the contacts: when it leaves the wafer, and when it is back
const LIFT = [3.76, 3.65, 3.54, 3.42], LIFTS = 0.34, LAND = [4.36, 4.46, 4.56, 4.66], LANDS = 0.32;
const TOUCH = [4.90, 5.08, 5.50, 5.66];  // whole again, it can be turned a little: from when, all of it, until when, and no more
export const END = 5.8, LAST = 5.7;      // (the last picture stands from here)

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
  const wafer = await buildWafer({ studio, coarse, pause });
  mark('wafer'); await pause(true);
  let xr = null;
  if (quest) { try { xr = await buildXray({ quest, renderer, pause, coarse, studio, wafer }); scene.add(xr.group); } catch (err) { console.warn('Now chapter: no headset —', err); xr = null; } }
  if (!xr) words.noHeadset();
  mark('xray'); await pause(true);
  scene.add(wafer.group);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: studio.wall, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: `${WALL} void main() { gl_FragColor = vec4(wall(), 1.0); }` }));
  const first = new THREE.Group(); first.renderOrder = -10; first.add(wall); wall.frustumCulled = false; scene.add(first);
  mark('wall'); await pause();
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

  /* ---------------- where the wafer is, and its layers ---------------- */
  const turned = new THREE.Euler(0, 0, 0, 'YXZ'), pose = new THREE.Matrix4(), push = new THREE.Matrix4();
  const wrx = through([1.80, 2.32, 2.62, 3.00, 3.44, 4.24, 4.92, 5.28, LAST], [0, -0.20, -0.21, -0.66, -1.30, -1.34, -1.28, -0.94, -0.86]);
  const wry = through([1.80, 2.32, 2.62, 3.00, 3.48, 4.24, 4.92, 5.28, LAST], [0, 0.50, 0.60, 0.34, -0.12, 0.10, 0.06, -0.16, 0]);
  const wrz = through([1.80, 2.32, 2.62, 3.48, 4.92, LAST], [0, 0.10, 0.12, 0, 0, 0]);
  /* A layer on its way: it leaves at one edge and the rest follows, goes up fast, a little too far, and
     settles; coming down it rides on the air under it, touches at one edge, and lies down. */
  const states = Array.from({ length: FOILS }, () => ({ h: 0, way: 0, lean: 0, bend: 0, bow: 0 }));
  const WAY = [[2.5, 0.4], [0.7, 3.9], [-0.7, 2.2], [1.9, 5.3]], bump = (x) => (x <= 0 || x >= 1 ? 0 : Math.sin(x * Math.PI) ** 2);
  let gap = 0.05;
  function placeLayers(c, T) {
    for (let k = 0; k < FOILS; k++) {
      const o = states[k], full = gap * (k + 1), t = seg(c, LIFT[k], LIFT[k] + LIFTS), d = seg(c, LAND[k], LAND[k] + LANDS);
      const up = smooth(t ** 1.35) + 0.030 * bump(seg(t, 0.62, 1.38)), air = smooth(clamp(t * 3)) * (1 - smooth(seg(d, 0.55, 0.95)));
      const down = 1 - (1 - smooth(d ** 0.85)) ** 1.5;
      o.h = full * up * (1 - down) + 0.0011 * air * Math.sin(T * 0.8 + k * 1.7);
      o.way = d > 0 ? WAY[k][1] : WAY[k][0];
      o.lean = d > 0 ? 0.050 * bump(d ** 0.7) + 0.022 * bump(seg(d, 0.45, 1)) : 0.155 * bump(t ** 0.62 / 1.1) - 0.030 * bump(seg(t, 0.5, 1));
      o.lean += 0.0045 * air * Math.sin(T * 0.63 + k * 2.2);
      o.bend = d > 0 ? 0.10 * bump(d) : 0.42 * bump(t / 0.62);
      o.bow = d > 0 ? 0.30 * bump(d ** 0.8) : -0.30 * bump(seg(t, 0.15, 0.95));
    }
  }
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
    const live = ramp(c, 2.62, 3.0) * (1 - ramp(c, 5.5, LAST));
    turned.set(wrx(c) + live * 0.009 * Math.sin(T * 0.41 + 1), wry(c) + live * 0.014 * Math.sin(T * 0.29), wrz(c));
    pose.makeRotationFromEuler(turned);
    if (spin.x || spin.y) { turned.set(spin.x, spin.y, 0); pose.premultiply(push.makeRotationFromEuler(turned)); }
    pose.setPosition(S.x, S.y, S.z);
    placeLayers(c, T); wafer.place(pose, states);
  }

  /* ---------------- the camera ----------------
     [c, what it looks at, how far round it stands and how high, how much must fit beside the words
      (half its width and height), how far that sticks out towards it, how far aside it is put (0: the
      middle of the picture, 1: beside or under the words), a lean, and what of this is another on a tall
      screen: few words leave it more room, and there the layers hang further apart] */
  const KEYS = [
    [0, [0, -0.004, 0], -0.47, 0.07, [0.112, 0.092], 0.10, 1, 0],
    [0.95, [0, -0.004, 0], -0.40, 0.08, [0.110, 0.090], 0.10, 1, 0],
    [1.20, [0, -0.012, 0.02], -0.30, 0.10, [0.106, 0.078], 0.10, 1, 0, { put: 0.60 }],
    [DIVE[0], [0, -0.018, 0.04], -0.20, 0.10, [0.100, 0.070], 0.09, 1, 0.004, { put: 0.55 }],
    [DIVE[1], [S.x, S.y, S.z], 0, 0, null, 0, 0, 0],
    [2.31, [S.x, S.y, S.z], -0.06, 0.02, [0.144, 0.156], 0.02, 1, 0, { put: 0.56 }],
    [2.62, [S.x, S.y, S.z], -0.02, 0.03, [0.142, 0.153], 0.02, 1, 0, { put: 0.56 }],
    [3.00, [S.x, S.y - 0.002, S.z], -0.02, 0.12, [0.152, 0.146], 0.07, 1, 0, { put: 0.90 }],
    [3.30, [S.x, S.y + 0.004, S.z], -0.06, 0.32, [0.166, 0.130], 0.11, 1, 0],
    [3.54, [S.x, S.y + 0.030, S.z], -0.10, 0.42, [0.178, 0.130], 0.12, 1, 0],
    [3.84, [S.x, S.y + 0.080, S.z], -0.14, 0.41, [0.198, 0.172], 0.13, 1, 0, { up: 0.115, tall: 0.235 }],
    [4.12, [S.x, S.y + 0.106, S.z], 0.02, 0.24, [0.170, 0.160], 0.13, 1, 0, { up: 0.150, tall: 0.215 }],
    [4.38, [S.x, S.y + 0.106, S.z], 0.14, 0.17, [0.168, 0.158], 0.13, 1, 0, { up: 0.150, tall: 0.215 }],
    [4.68, [S.x, S.y + 0.078, S.z], 0.12, 0.30, [0.184, 0.172], 0.13, 1, 0, { up: 0.105, tall: 0.250 }],
    [4.96, [S.x, S.y + 0.010, S.z], 0.04, 0.38, [0.170, 0.136], 0.12, 1, 0],
    [5.30, [S.x, S.y, S.z], -0.02, 0.37, [0.158, 0.146], 0.09, 1, 0],
    [LAST, [S.x, S.y - 0.007, S.z], -0.04, 0.36, null, 0, 0, 0],
  ];
  if (!xr) KEYS[5][8].put = 0.9;   // (without the headset the wafer stands under the chapter's name, which reaches further down)
  let VW = 1, VH = 1, halfV = 0.3, halfH = 0.4, fov = 34, path = null;
  function layCamera() {
    const narrow = VW / VH < 1;
    fov = narrow ? 50 : 34; halfV = Math.tan(THREE.MathUtils.degToRad(fov) / 2); halfH = halfV * VW / VH;
    // the part of the picture the words leave free, and its middle: on a tall screen under them, wherever
    // they end there (the headset and the first wafer keep some air under them; the layers have only their own line over them)
    const w = narrow ? 0.96 : 0.60, under = (low, by, most) => (narrow ? clamp((1.93 - 2 * low) / by, 0.36, most) : 0.88);
    const [h1, h2, h3] = [under(words.low(':nth-child(5)') + 0.042, 2.21, 0.56), under(words.low(), 2, 0.60), under(words.low(':nth-child(4)'), 2, 0.66)];
    const high = (c) => (c < 2.9 ? h1 : c > 3.7 && c < 4.8 ? h3 : h2);
    const keys = narrow ? KEYS.map((k) => { const o = k[8] || {}; return [k[0], o.up ? [S.x, S.y + o.up, S.z] : k[1], k[2], k[3], o.tall ? [k[4][0], o.tall] : k[4], k[5], o.put ?? k[6], k[7]]; }) : KEYS;
    gap = narrow ? 0.080 : 0.060;
    const far = keys.map(([c, , , , fit, deep]) => (fit ? Math.max(fit[0] / (halfH * w), fit[1] / (halfV * high(c))) + deep
      // (at the end of the dive the chip reaches past every edge of the picture; at the end of all the whole wafer is in it, with some room round it)
      : c < 3 ? 0.455 * TILE / Math.max(halfV, halfH) : Math.max((narrow ? 0.152 : 0.196) / halfH, 0.124 / halfV) + 0.09));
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
     Between two keys they glide. Colours stay: the first warm, the second nearly white, the third cool.
     One that is there for the wafer's colours is given by what the middle of the disc shows of it instead
     (`off`): how far that is from its mirror image, across and up, and how it lies to the disc's rows.
     At 0.3 to 0.55 a thin light shows its colours there, violet to red: they run over the disc as that
     number says, however it is turned. */
  const from = (p, x, y, z) => [p.x + x, p.y + y, p.z + z], s = [S.x, S.y, S.z];
  // (the headset's: a tall one to its right, where the lamp went; one behind its left that draws its edge; a long one over its brow)
  const SLATE = [[from(S, -1.05, 0.40, -0.30), s, 0.45, 1.5, 5.0], [from(S, 0.90, 0.45, 0.80), s, 0.75, 1.5, 3.6], [from(S, 0.0, 1.0, 0.10), s, 1.5, 0.45, 2.8]];
  // (so near the chip the lights stand large and close round the camera, so it is full of colour from edge to edge)
  const HERO = [[from(S, -1.0, 0.9, 0.2), s, 0.4, 1.8, 2.2], [from(S, 0.9, 0.9, 0.9), s, 1.6, 0.12, 2.0], [from(S, 1.3, 0.2, -0.3), s, 0.2, 1.4, 2.0]];
  const CHIP = [HERO[0], [from(S, 0.35, 0.42, 1.0), s, 1.9, 0.9, 1.5], HERO[2]];
  // (as it leans back: a dark mirror, and one thin light whose colours run over it once)
  const LEAN = (across, up) => [[from(S, -1.2, 0.9, 0.4), s, 0.2, 1.6, 0.3], [{ off: [across, up, 0.75] }, s, 0.8, 0.08, 2.4], [from(S, 1.3, 0.2, -0.1), s, 0.3, 1.6, 0.3]];
  // (as it comes to lie flat: a band of light across it, and its colours beside that)
  const TURNED = [[from(S, -0.32, 1.50, -1.00), s, 0.5, 1.4, 1.6], [{ off: [0.10, -0.50, 0.75] }, s, 0.8, 0.08, 3.4], [from(S, 1.1, 0.5, -0.55), s, 0.3, 1.5, 2.0]];
  const LAID = [from(S, -1.15, -0.10, 0.45), s, 0.6, 1.5, 2.0];
  // (the layers: a wide one low behind them, that each mirrors, and the ones above it are seen against; one at the left for their edges)
  const LOW = [[from(S, -0.02, 0.95, -1.30), s, 1.35, 1.2, 1.35], [from(S, -1.15, -0.10, 0.45), s, 0.6, 1.5, 3.2], [from(S, 1.1, 0.5, -0.55), s, 0.3, 1.5, 3.0]];
  const SWEPT = [[from(S, -0.42, 0.92, -1.30), s, 1.25, 1.2, 1.4], LOW[1], LOW[2]];   // (and it goes across, from one side to the other)
  const HIGH = [[from(S, -0.18, 1.50, -1.00), s, 1.9, 1.5, 1.4], LOW[1], LOW[2]];   // (higher while the camera looks down on them)
  const DOWN = [[from(S, 0.05, 1.20, -1.20), s, 1.2, 1.4, 1.5], LAID, TURNED[2]];   // (as they come down)
  // (whole again: a dark mirror, and one long thin light at the left, whose colours come in over it once and stay)
  const BACK = (across, up) => [[from(S, 0.3, 1.4, -0.5), s, 1.6, 0.7, 0.5], [{ off: [across, up, 0.8] }, s, 0.10, 1.2, 2.8], [from(S, 1.3, 0.2, 0.2), s, 0.3, 1.6, 0.6]];
  const LIGHTS = [
    [0.90, SLATE], [1.20, SLATE], [1.42, [HERO[0], [from(S, 0.55, 0.35, 1.1), s, 0.5, 1.4, 2.2], HERO[2]]], [1.74, CHIP], [1.86, CHIP], [2.26, HERO], [2.62, HERO],
    [2.76, [LEAN(0, 0)[0], HERO[1], LEAN(0, 0)[2]]], [2.95, LEAN(0.42, -0.30)], [3.28, LEAN(0.22, -0.42)], [3.38, [[...TURNED[0].slice(0, 4), 0.2], LEAN(0.18, -0.45)[1], LEAN(0, 0)[2]]], [3.50, TURNED], [3.54, TURNED], [3.76, HIGH], [3.86, HIGH], [4.10, LOW], [4.44, SWEPT], [4.66, DOWN], [4.78, DOWN], [4.88, [[from(S, 0.05, 1.40, -0.90), s, 1.0, 1.4, 1.5], BACK(-0.92, -0.86)[1], TURNED[2]]], [4.96, BACK(-0.70, -0.68)], [5.20, BACK(-0.44, -0.44)], [LAST, BACK(-0.42, -0.42)],
  ];
  const n1 = V(0, 0, 0), n2 = V(0, 0, 0), n3 = V(0, 0, 0), eye = V(0, 0, 0);
  function hang(p, out) {
    if (!p.off) return out.set(p[0], p[1], p[2]);
    pose.extractBasis(n1, n2, n3); eye.copy(camera.position).sub(S).normalize();
    const x = p.off[0] - eye.dot(n1), y = p.off[1] - eye.dot(n2);
    return out.set(0, 0, 0).addScaledVector(n1, x).addScaledVector(n2, y).addScaledVector(n3, Math.sqrt(Math.max(0, 1 - x * x - y * y))).multiplyScalar(1.7).add(S);
  }
  // how far it has to be turned round itself for that (`studio.set` hangs it level)
  function level(at, to) {
    pose.extractBasis(n1, n2, n3); n3.copy(to).sub(at).normalize(); n2.copy(studio.above(n3)).cross(n3).normalize();
    return Math.atan(n1.dot(eye.crossVectors(n3, n2)) / n1.dot(n2));
  }
  const TINTS = [[1, 0.95, 0.88], [1, 0.97, 0.93], [0.92, 0.96, 1]], la = V(0, 0, 0), lb = V(0, 0, 0), lt = V(0, 0, 0);
  function placeLights(c, T, dt) {
    const k = 1 - Math.exp(-dt * 3.5);
    hand.sx += ((hand.on ? clamp((hand.x / VW) * 2 - 1, -1, 1) : 0) - hand.sx) * k; hand.sy += ((hand.on ? clamp(1 - (hand.y / VH) * 2, -1, 1) : 0) - hand.sy) * k;
    studio.U.uFade.value = ramp(c, 2.66, 3.00);
    let i = 0; while (i < LIGHTS.length - 2 && c > LIGHTS[i + 1][0]) i++;
    const a = LIGHTS[i], b = LIGHTS[i + 1], t = ramp(c, a[0], b[0]);
    for (let j = 0; j < 3; j++) {
      const p = a[1][j], r = b[1][j], A = p[0].off, B = r[0].off;
      hang(p[0], la).lerp(hang(r[0], lb), t); lt.set(lerp(p[1][0], r[1][0], t), lerp(p[1][1], r[1][1], t), lerp(p[1][2], r[1][2], t));
      // (a slow drift of their own, so the colours on the wafer are always just moving)
      la.x += Math.sin(T * 0.31 + j * 2.1) * 0.045 + hand.sx * 0.24; la.y += Math.sin(T * 0.23 + j * 1.3) * 0.035 + hand.sy * 0.16;
      studio.set(j, la, lt, lerp(p[2], r[2], t), lerp(p[3], r[3], t), TINTS[j], lerp(p[4], r[4], t), A || B ? level(la, lt) * lerp(A ? 1 : 0, B ? 1 : 0, t) + lerp(A ? A[2] : 0, B ? B[2] : 0, t) : 0);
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
  let dim = '1', turning = false, lastT = -1, drawn = -1, paused = 0, gone = -1, shone = 1;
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
    turning = turnBy(p, exit > 0 ? 0 : dt);
    placeWafer(p, T - paused); placeCamera(p); wafer.see(camera); placeLights(p, T - paused, exit > 0 ? 0 : dt);
    const inside = p < DIVE[1], on = c < LINE ? 0 : 1, wake = xr ? 1 : ramp(c, LINE, 0.45);
    const lamp = placeLamp(c);
    if (xr) {
      xr.group.visible = inside && on > 0;
      if (inside) xr.update(ramp(p, 0.94, 1.22), 1 - ramp(p, DIVE[0] + 0.02, DIVE[0] + 0.17), ramp(c, 0.18, 0.48), lamp);
    }
    wafer.group.visible = on > 0 && (!inside || !xr);
    wafer.U.uLit.value = wake;
    // (leaning back it is a dark mirror first, with colours only where the light meets its lines at the right angle)
    wafer.U.uPrism.value = 1.12 - 0.32 * ramp(p, 2.62, 2.90) - 0.50 * ramp(p, 3.30, 3.42) * (1 - ramp(p, 4.80, 4.96)); wafer.U.uGloss.value = 1 - 0.65 * ramp(p, 2.64, 2.76) - 0.29 * ramp(p, 3.24, 3.40);
    wafer.U.uRim.value = ramp(p, 2.60, 2.80);   // (its edge as one even line)
    studio.wall.uWall.value = on * ramp(c, 0.10, 0.60);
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
    placeWafer(4.2, 0); placeCamera(1); placeLights(1, 0, 1);
    scene.traverse((o) => { o.visible = true; });
  };
  showAll();
  const steps = [
    ...(xr ? [['xray', () => compileFor(xr.group, camera, false, scene)]] : []),
    ['wafer', () => compileFor(wafer.group, camera, false, scene)],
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
