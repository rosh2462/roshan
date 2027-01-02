/* Chapter 06 · Now: OVGU, XR Researcher. One headset, the chip in it, one camera, one move:
 *
 *   it stands in the dark that chapter 05's sun has left; the star dust lands on it (js/dust), and the studio's light
 *   comes over it from one side to the other (`state.light`, 0..1: js/story.js)        (js/now/xray.js, outline.js)
 *   its shell clears to glass, with one thing lit in it: the main chip                 (js/now/xray.js, chip.js)
 *   the camera goes to that chip, until there is only its silicon, nearly bare, and as the visitor scrolls on, a
 *   light goes up over it and leaves its pattern there                                 (js/now/chip.js)
 *   then the camera goes backwards: out through the headset's lens, on whose far side the chip was all the time
 *                                                                                      (js/now/rest.js)
 *
 * All of it is worked out from one number, c: how many screens (an iPad's) the visitor is into the
 * chapter. So scrolling back runs it backwards, through the very same pictures. The words, and that
 * number, are js/now/boot.js's: they can't wait for all this to load.
 *
 * Everything but the headset is made here.
 */
import * as THREE from 'three';
import { createNowPost } from './post.js';
import { compileInTurn, cardDone } from '../lab/compile.js';
import { bringBack, picturesOf, steady } from '../lab/give-back.js';
import { buildXray } from './xray.js';
import { through } from './through.js';
import { WALL, makeStudio } from './studio.js';
import { PACK, PRINT_LAMPS, buildChip } from './chip.js';
import { buildRest } from './rest.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const ramp = (c, a, b) => smooth(seg(c, a, b));
const V = (x, y, z) => new THREE.Vector3(x, y, z);

const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
/* ---------------- when things happen, in screens ---------------- */
const GLASS = [0.56, 0.92];              // the shell clears
const LIT = [0.84, 1.10];                // the chip in it lights up
const DIVE = [1.36, 1.80];               // to the chip
const PRINTED = [2.205, 2.36];           // its last row is printed, and the light has gone on over the frame (PRINT, js/now/boot.js)
const LAST = 2.48;                       // the last picture (END, js/now/boot.js)

export async function startNow({ canvas, stage, state, words, quest, pause = nextFrame }) {
  // Loading is done in small steps, one per frame (or per pause in the
  // scrolling), so a scrolling visitor never meets a long freeze.
  const mark = (n) => performance.mark(`now:${n}`);
  let sliceAt = performance.now();
  const yieldNow = () => (window.scheduler?.yield ? window.scheduler.yield() : new Promise((r) => setTimeout(r, 0)));
  const tick = async () => { if (performance.now() - sliceAt > 8) { await yieldNow(); sliceAt = performance.now(); } };
  // No multisampling on the canvas itself: the post pass has its own (and FXAA).
  const renderer = new THREE.WebGLRenderer({ canvas: steady(canvas), antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  renderer.debug.checkShaderErrors = false; // (reading each program's log holds the page)
  const coarse = matchMedia('(pointer: coarse)').matches;
  // (a tablet's pixels all at once were 230 MB here alone, and half as many again on a large one: it draws a few fewer)
  const baseDpr = Math.min(devicePixelRatio || 1, 2, coarse ? Math.max(1.7, Math.sqrt(3e6 / (innerWidth * innerHeight))) : 2);
  renderer.setPixelRatio(baseDpr);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  mark('renderer'); await pause();

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x000000);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.02, 60);

  /* ---------------- what stands in it ---------------- */
  const studio = makeStudio();
  const chip = await buildChip({ studio, coarse, pause });
  mark('chip'); await pause(true);
  let xr = null;
  if (quest) { try { xr = await buildXray({ quest, renderer, pause, coarse, studio, chip }); scene.add(xr.group); } catch (err) { console.warn('Now chapter: no headset —', err); xr = null; } }
  if (!xr) scene.add(chip.mesh);
  mark('xray'); await pause(true);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: studio.wall, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: `${WALL} void main() { gl_FragColor = vec4(wall(), 1.0); }` }));
  const first = new THREE.Group(); first.renderOrder = -10; first.add(wall); wall.frustumCulled = false; scene.add(first);
  mark('wall'); await pause();
  // what comes after this chapter's last picture: out of the headset's lens, and it is put down (chapter 07)
  const rest = xr ? await buildRest({ xr, renderer, pause, coarse, studio, through }) : null;
  mark('rest'); await pause();

  // S: the chip in the headset
  const S = xr ? xr.SOCW.clone() : V(0, 0, 0);

  /* Where the visitor points: a finger while it is down (it is, to scroll), or the mouse. The lights
     lean after it a little. Listened to on the window and never captured, so scrolling is untouched. */
  const hand = { on: false, x: 0, y: 0, sx: 0, sy: 0 };
  const onTouch = (e) => { const f = e.touches[0]; if (f) { hand.x = f.clientX; hand.y = f.clientY; } hand.on = !!f; };
  for (const n of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) window.addEventListener(n, onTouch, { passive: true });
  window.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { hand.on = true; hand.x = e.clientX; hand.y = e.clientY; } }, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => { hand.on = false; });

  /* ---------------- the camera ----------------
     [c, what it looks at, how far round it stands and how high, how much must fit beside the words
      (half its width and height), how far that sticks out towards it, how far aside it is put (0: the
      middle of the picture, 1: beside or under the words), a lean, and how far aside on a tall screen,
      where few words leave it more room]
     For the chip alone: how much of the picture's width it takes on a tall screen, and of its height on a wide
     one (the third number: of an upright tablet's width, where the lens it is then seen in is smaller); and last, how
     far under the middle it is put. */
  const FACE = 0.47;
  const KEYS = [
    [0, [0, -0.004, 0], -FACE, 0.07, [0.112, 0.092], 0.10, 1, 0],
    [0.60, [0, -0.004, 0], -FACE + 0.02, 0.075, [0.111, 0.091], 0.10, 1, 0],
    [0.96, [0, -0.010, 0.02], -0.40, 0.09, [0.107, 0.080], 0.10, 1, 0, 0.8],
    [DIVE[0], [0, -0.014, 0.03], -0.34, 0.10, [0.104, 0.074], 0.09, 1, 0, 0.7],
    [DIVE[1], [S.x, S.y, S.z], -0.36, 0.30, null, [1.32, 1.10], 0, 0, 0, 0.11],
    [PRINTED[0] - 0.055, [S.x, S.y, S.z], -0.36, 0.30, null, [1.32, 1.10], 0, 0, 0, 0.11],   // (it sets off as the last rows are printed)
    [PRINTED[1], [S.x, S.y, S.z], -0.315, 0.262, null, [0.80, 0.66, 0.66], 0, 0, 0, 0.02],
    [LAST, [S.x, S.y, S.z], -0.30, 0.25, null, [0.73, 0.61, 0.60], 0, 0],
  ];
  // (without the headset the chip stands there alone from the beginning)
  if (!xr) for (const k of KEYS.slice(0, 4)) { k[1] = [0, 0, 0]; k[4] = [0.030, 0.030]; }
  let VW = 1, VH = 1, halfV = 0.3, halfH = 0.4, fov = 34, path = null;
  function layCamera() {
    const narrow = VW / VH < 1;
    fov = narrow ? 50 : 34; halfV = Math.tan(THREE.MathUtils.degToRad(fov) / 2); halfH = halfV * VW / VH;
    // the part of the picture the words leave free, and its middle: on a tall screen under them, wherever they end there
    const w = narrow ? 0.96 : 0.60, high = narrow ? clamp((1.93 - 2 * (words.low() + (VW < 600 ? 86 : 67.5) / VH + 0.042)) / 2.21, 0.36, 0.56) : 0.88;
    // (on a phone held sideways the words stand to the left of the chip alone, and it goes aside a little)
    const low = VW / VH > 1.9 && VH < 500, aside = (k) => (low && !k[4] && k[0] < LAST ? 0.2 : k[6]);
    const keys = KEYS.map((k) => [...k.slice(0, 6), narrow ? k[8] ?? k[6] : aside(k), k[7]]);
    const far = keys.map(([, , , , fit, deep]) => (fit ? Math.max(fit[0] / (halfH * w), fit[1] / (halfV * high)) + deep
      // (the chip alone: so much of the picture's width or, on a wide screen, of its height)
      : PACK / 2 / (narrow ? halfH * (VW > 600 && deep[2] || deep[0]) : halfV * deep[1] * (VW / VH > 1.9 ? 0.74 : 0.86))));
    rest?.shows(PACK / 2 / far[far.length - 1]);
    const cs = keys.map((k) => k[0]), one = (f) => through(cs, keys.map(f));
    path = { x: one((k) => k[1][0]), y: one((k) => k[1][1]), z: one((k) => k[1][2]), az: one((k) => k[2]), el: one((k) => k[3]), d: one((k, i) => Math.log(far[i])), putX: one((k) => (narrow ? 0 : 0.37 * k[6])), putY: one((k, i) => (narrow ? high - 0.96 : -0.01) * k[6] - (KEYS[i][9] || 0)), lean: one((k) => k[7]), far };
  }
  const look = V(0, 0, 0);
  function placeCamera(c) {
    const d = Math.exp(path.d(c)), az = path.az(c), el = path.el(c);
    look.set(path.x(c), path.y(c), path.z(c));
    // (diving in, what it looks at comes to the chip as fast as the chip grows, so that never leaves the picture)
    if (c > DIVE[0] && c < DIVE[1]) { const a = path.far[3], b = path.far[4], k = (d - b) / (a - b), q = KEYS[3][1]; look.set(lerp(S.x, q[0], k), lerp(S.y, q[1], k), lerp(S.z, q[2], k)); }
    camera.fov = fov; camera.aspect = VW / VH; camera.near = Math.max(0.0003, d * 0.05); camera.far = d * 12 + 3;
    camera.position.set(look.x + Math.sin(az) * Math.cos(el) * d, look.y + Math.sin(el) * d, look.z + Math.cos(az) * Math.cos(el) * d);
    camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(path.lean(c));
    const y = path.putY(c), x = path.putX(c), wide = Math.min(1, VW / VH);
    aim(x, y);
    studio.wall.uMid.value.set(x, y + 0.12, 1.15 * Math.max(1, wide), 1.0 / Math.max(0.62, wide));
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
  // (the headset's: a tall one to its right; one behind its left that draws its edge; a long one over its brow)
  const SLATE = [[from(S, -1.05, 0.40, -0.30), s, 0.45, 1.5, 5.0], [from(S, 0.90, 0.45, 0.80), s, 0.75, 1.5, 3.6], [from(S, 0.0, 1.0, 0.10), s, 1.5, 0.45, 2.8]];
  // (the chip's: a large soft one up on the left, that runs out over its face; a thin one that draws the frame; one low on the right)
  const CHIP = [[from(S, -0.80, 0.85, 0.75), s, 1.0, 1.0, 4.6], [from(S, 0.60, -0.10, 0.90), s, 0.60, 0.75, 2.2], [from(S, 0.15, 1.15, 0.30), s, 1.6, 0.35, 3.0]];
  // (inside the glass the second one stands where the chip's face mirrors it)
  const GLASSY = [SLATE[0], [from(S, 0.50, 0.02, 0.95), s, 0.62, 0.8, 1.9], SLATE[2]];
  const PRINT = PRINT_LAMPS.map(([at, w, h, power]) => [from(S, ...at), s, w, h, power]);
  const LIGHTS = [[0.74, SLATE], [1.10, GLASSY], [DIVE[0], GLASSY], [DIVE[1] - 0.06, PRINT], [PRINTED[0], PRINT], [PRINTED[1], CHIP], [LAST + 1, CHIP]];
  const TINTS = [[1, 0.95, 0.88], [1, 0.97, 0.93], [0.92, 0.96, 1]], la = V(0, 0, 0), lt = V(0, 0, 0);
  function placeLights(c, T, dt) {
    const k = 1 - Math.exp(-dt * 3.5);
    hand.sx += ((hand.on ? clamp((hand.x / VW) * 2 - 1, -1, 1) : 0) - hand.sx) * k; hand.sy += ((hand.on ? clamp(1 - (hand.y / VH) * 2, -1, 1) : 0) - hand.sy) * k;
    studio.U.uFade.value = 0;
    let i = 0; while (i < LIGHTS.length - 2 && c > LIGHTS[i + 1][0]) i++;
    const a = LIGHTS[i], b = LIGHTS[i + 1], t = ramp(c, a[0], b[0]);
    for (let j = 0; j < 3; j++) {
      const p = a[1][j], r = b[1][j];
      la.set(lerp(p[0][0], r[0][0], t), lerp(p[0][1], r[0][1], t), lerp(p[0][2], r[0][2], t)); lt.set(lerp(p[1][0], r[1][0], t), lerp(p[1][1], r[1][1], t), lerp(p[1][2], r[1][2], t));
      // (a slow drift of their own, so what the chip mirrors is always just moving)
      la.x += Math.sin(T * 0.31 + j * 2.1) * 0.045 + hand.sx * 0.24; la.y += Math.sin(T * 0.23 + j * 1.3) * 0.035 + hand.sy * 0.16;
      studio.set(j, la, lt, lerp(p[2], r[2], t), lerp(p[3], r[3], t), TINTS[j], lerp(p[4], r[4], t));
    }
  }

  /* post: a light glow, the grade, tone mapping, FXAA (js/now/post.js) */
  // (phones and tablets: FXAA goes over the samples as well; `fine` leaves out the printed face, whose grid lines it would break)
  const post = createNowPost(renderer, { smooth: coarse ? 4 : 1, fine: true }), pu = post.uniforms;
  post.setGlow(0.30, 0.45, 0.9);
  pu.uBlack.value.set(5.2 / 255, 5.2 / 255, 7.2 / 255);   // (#050507, the stage's own: css/style.css)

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
  let dim = '1', turning = false, lastT = -1, drawn = -1, paused = 0, gone = -1, shone = 1, came = -1;
  function render(paint = true) {
    const T = view.t, dt = lastT < 0 ? 1 : Math.max(0, T - lastT); lastT = T;
    const c = words.clock(dt), exit = rest ? state.exit || 0 : 0;
    words.draw(c);
    // (without the headset there is no way out of it: the last picture goes down behind chapter 07's words)
    if (!rest) { const d = (1 - 0.9 * ramp(state.exit || 0, 0.40, 0.62)).toFixed(3); if (d !== dim) canvas.style.opacity = dim = d; }
    const light = state.light ?? 1; turning = light !== came;
    if (!paint && !turning) return;
    if (late()) return;
    if (state.unseen && drawn > 0 && !turning) return;   // (not on the screen: then it only keeps the picture ready with which it comes)
    came = light;
    pixels(dt);
    // (put down, it lies there: nothing is drawn again until something changes)
    const to = state.reached ? 2.4 : 1; glow.now += (to - glow.now) * (1 - Math.exp(-dt * (state.reached ? 7 : 2.2))); if (Math.abs(glow.now - to) < 0.004) glow.now = to;
    if (exit > 0) { paused += dt; if (exit === gone && glow.now === shone) return; if (!(gone > 0)) rest.place(words.room()); }
    gone = exit; shone = glow.now;
    placeCamera(c); placeLights(c, T - paused, exit > 0 ? 0 : dt);
    if (xr) {
      if (!xr.shine.texture && c < GLASS[1]) xr.relight();   // (somebody has jumped here)
      xr.light(light);
      const near = ramp(c, DIVE[0] + 0.05, DIVE[1] - 0.04);
      // (inside the headset it is lit a little brighter than in the end, when it is all there is)
      xr.update(seg(c, GLASS[0], GLASS[1]), 1 - ramp(c, DIVE[0] + 0.02, DIVE[0] + 0.26), 0.028 * (1 - ramp(c, DIVE[0] + 0.08, DIVE[1] - 0.12)), lerp(lerp(0.12, 2.1, ramp(c, LIT[0], LIT[1])), 1, near), lerp(0.45, 1, near));
    }
    // the light that prints it (js/now/boot.js says how far it is). Its frame goes out of the light as the camera comes,
    // and is in it again when that light has run on over it and all of it is in the picture
    const front = state.front ?? 2, U = chip.U;
    U.uFront.value = front; U.uFresh.value = state.fresh || 0; U.uTouch.value = hand.sx;
    U.uPack.value = lerp(1 - 0.97 * ramp(c, DIVE[0] + 0.10, DIVE[1] - 0.06), 1, ramp(c, PRINTED[0] + 0.055, PRINTED[1] + 0.01));
    // (it leans a little to where the finger is, as long as there is only its silicon in the picture)
    const only = ramp(c, DIVE[1] - 0.2, DIVE[1]) * (1 - ramp(c, PRINTED[0], PRINTED[1])); chip.lean(hand.sx * only, hand.sy * only);
    // (a long soft light follows it up the chip; finished, it goes over all of it, and comes to rest there; it never stands quite still)
    const over = ramp(c, PRINTED[0], PRINTED[1] + 0.02);
    U.uSweep.value = lerp(lerp(lerp(-1.9, -1.2, ramp(c, DIVE[0], DIVE[1])), -0.7, seg(front, 0.2, 1.0)), 0.10, over) + 0.10 * Math.sin((T - paused) * 0.45) * over;
    // (no light behind it while it is printed, or its dark frame would stand there as a black square)
    studio.wall.uWall.value = (1 - 0.8 * only) * smooth(light); pu.uVig.value = 1; pu.uGrain.value = 1;
    drawn = 1;
    if (exit > 0) leave(exit, () => placeLights(c, T - paused, 0), c > LAST - 0.002); else { kept = false; post.render(scene, camera); }
    worked = true;
  }

  /* Quality levels. It starts at full quality: 4x multisampled edges. Only if frames really drop (well
     under 60 a second, for a couple of seconds) does it go down a level (2x, then FXAA smoothing the
     edges); when there is time to spare it comes back up.
     A phone or a tablet starts at 2x (as the site's opening does): its screen is already finer than
     the eye, and at 4x this one target took 170 MB of an iPad's graphics memory. There the edges are
     not what costs, so its steps are others: a little fewer pixels, then the picture comes at a
     steady 30 a second (the words stay at the screen's own pace), which looks smoother than frames
     that now make it and now don't. One way only. The fewer pixels are only for what moves: a picture that
     stands has them all. (They are a part of the same buffers: making new ones in the middle of a scroll
     held the page.) */
  // (asked only when wanted: the question makes the page wait for the graphics card, up to 0.3 s)
  const gpuName = () => {
    try {
      const gl = renderer.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info');
      return String(e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    } catch (err) { return ''; }
  };
  const FEWER = Math.min(1, 1.6 / baseDpr);
  const LEVELS = coarse ? [{ samples: 2, part: 1 }, { samples: 2, part: FEWER }, { samples: 2, part: FEWER, half: true }]
    : [{ samples: 4 }, { samples: 2 }, { samples: 0 }];
  const TOP = coarse && window.SceneWeak ? 1 : 0;   // (an earlier scene already found this phone slow)
  const Z = { level: TOP, top: TOP, good: 0, slow: 0, blocked: new Map(), fails: new Map() };
  const lv = () => LEVELS[Z.level];
  let part = 1, stood = 0;             // (part: of the buffers' width and height; stood: for how many seconds)
  function pixels(dt) {
    stood = words.still() && !turning ? stood + dt : 0;
    const k = stood > 0.2 ? 1 : lv().part || 1;
    if (k === part) return;
    part = k; gone = -1; studio.wall.uPx.value.set(...post.setPart(part));
  }
  // The buffers the size of the screen (about 170 MB on an iPad) are held only while the visitor is a
  // step away or here; elsewhere they are parked at next to nothing.
  let sized = '', parked = true;
  function resize() {
    VW = Math.max(1, stage.clientWidth); VH = Math.max(1, stage.clientHeight);
    layCamera();
    post.setSamples(lv().samples);
    const [w, h, d] = parked ? [VW, 1, baseDpr] : [VW, VH, baseDpr];
    const sizeKey = `${w}x${h}@${d}`;
    if (sizeKey === sized) return;
    sized = sizeKey; drawn = gone = -1; kept = false;
    renderer.setDrawingBufferSize(w, h, d); post.setSize(w, h, d); studio.wall.uPx.value.set(...post.setPart(part));
  }
  /* What it holds on the graphics card, in parts, each there only as long as it is seen here or on the next swipe
     (js/keeper.js): the headset, which the chapter opens with and ends with; the board in it; the chip; the table with what
     is drawn for it each time; and the buffers as large as the screen. */
  const shapesOf = (...scenes) => { const all = new Set(); for (const s of scenes) s.traverse((o) => o.geometry && all.add(o.geometry)); return all; };
  const less = (all, ...others) => new Set([...all].filter((x) => !others.some((o) => o.has(x))));
  const holds = {};
  function share() {
    const chips = { pictures: picturesOf(chip.mesh), shapes: shapesOf(chip.mesh) };
    holds.chip = { ...chips, seen: () => (state.exit || 0) < 0.2 };
    if (!xr) return;
    const board = new Set([xr.board]), worn = { pictures: less(picturesOf(scene), chips.pictures, board), shapes: less(shapesOf(scene), chips.shapes) };
    holds.board = { pictures: board, shapes: new Set(), seen: () => words.at() < DIVE[1] && !(state.exit > 0) };
    holds.headset = { ...worn, seen: () => words.at() < GLASS[1] || state.exit > 0, before: () => { if (!xr.shine.texture) xr.relight(); }, after: () => xr.shine.drop() };
    holds.table = { pictures: less(picturesOf(...rest.scenes), worn.pictures, chips.pictures), shapes: less(shapesOf(...rest.scenes), worn.shapes, chips.shapes), seen: () => state.exit > 0,
      // (what the card draws for it beforehand: the shadows, the mirror image, the lenses' picture)
      ready: () => { rest.update(0.3, fov, VW / VH, 1); rest.before(); renderer.initRenderTarget(rest.picture); renderer.setRenderTarget(null); }, after: () => { rest.letGo(); kept = false; } };
  }
  // (somebody has come here faster than it: its still is seen until it is whole, js/keeper.js)
  const late = () => Boolean(offered && window.Stills?.scene) && ((parked && !window.SceneIdle.justInTime?.('now')) || Object.values(holds).some((part) => !part.full && onShow(part)));
  let offered = false;
  const onShow = (part) => state.visible && !state.unseen && part.seen();
  function give(part) { part.full = false; for (const t of part.pictures) t.dispose(); for (const g of part.shapes) g.dispose(); part.after?.(); }
  function offer() {
    for (const [name, part] of Object.entries(holds)) window.SceneIdle?.holds(name, {
      full: () => part.full, parts: true,
      give: () => { if (!onShow(part)) give(part); },
      async bring(gap) { part.before?.(); await gap(); if (!await bringBack(renderer, part.pictures, gap)) return; if (!onShow(part) || late()) part.ready?.(); part.full = true; drawn = gone = -1; },
    });
    offered = Boolean(window.SceneIdle);
    window.SceneIdle?.holds('now', {
      full: () => !parked,
      give() { if (!parked) { parked = true; resize(); } },
      // (its buffers one after another, and then the first picture itself: when it is seen there is nothing left to set up)
      async bring(gap) {
        parked = false; resize();
        for (const make of post.pieces()) { if ((state.visible && !window.Stills?.scene) || parked) break; make(); await gap(); }
        if (!parked && !state.visible) render(); else drawn = gone = -1;
      },
    });
  }
  // (somebody who jumps here finds it without its buffers: then it makes them with its first picture)
  function fit() { if (state.visible && parked && live && !late()) { parked = false; resize(); } }
  /* A new size clears the canvas, and this is told of one after the frame has been drawn: following
     every step of a dragged window edge (or of an iPad's split view) painted the chapter black for the
     whole drag, and made every buffer again each time. So the page stretches the old picture until
     the size has settled, and then the new one is made and drawn in one go. */
  let settling = 0, live = false;
  const ro = new ResizeObserver(() => {
    clearTimeout(settling);
    settling = setTimeout(() => { resize(); land(); if (live && !parked) render(); }, 120);
  });
  // where the star dust lands that comes from chapter 05 (js/dust)
  let landed = '';
  function land() {
    if (!xr) return;
    const view = `${VW}x${VH} ${path.far[0].toFixed(4)}`; if (view === landed) return;
    landed = view; placeCamera(0);
    const on = xr.points(camera, VW, VH), dust = window.DustState || {}; dust.head = on && on.at; dust.headWhen = on && on.when;
  }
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
      // (slower than the screen itself is: a phone that saves its battery only shows 30 a second)
      if (!(mean > Math.max(20, window.SceneIdle.pace() * 1.28) && Z.level < LEVELS.length - 1)) { Z.slow = 0; return; }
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
  let raf = 0, last = 0, painted = 0, long = 0, worked = false;
  function frame(now) {
    raf = 0;
    if (!state.visible) return;
    raf = requestAnimationFrame(frame);           // first, so one bad frame can never stop the loop
    const ms = last ? now - last : 0;
    // (one long frame is a hitch, and the move waits for it; if they are all long, it keeps to the time)
    const dt = Math.min(ms / 1000, Math.max(0.05, long)); long = Math.min(0.5, ms / 1000); last = now;
    view.t += dt;
    // before the drawing: a change of size clears the canvas (the time after a picture that wasn't drawn says nothing about this scene)
    if (live && !document.hidden && (worked || !coarse)) govern(ms, now);
    // (while nobody scrolls only the light drifts: on battery half as many pictures do for that)
    const paint = !(lv().half || (coarse && !turning && words.still())) || now - painted > 30;
    if (paint) painted = now;
    worked = false; render(paint);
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
    placeCamera(1); placeLights(1, 0, 1);
    scene.traverse((o) => { o.visible = true; });
  };
  showAll();
  const steps = [
    ...(xr ? [['xray', () => compileFor(xr.group, camera, false, scene)]] : []),
    ...(xr ? [] : [['chip', () => compileFor(chip.mesh, camera, false, scene)]]),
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
  land(); await pause();
  ro.observe(stage);
  live = true; drawn = -1;
  share();
  for (const part of Object.values(holds)) if (onShow(part)) part.full = true; else give(part);   // (everything but its programs: three.js sends the rest again when it is drawn)
  if (state.visible) { fit(); render(); }
  mark('ready');
  offer();
  // the graphics were taken away and are back: three makes everything again by itself but what the card had drawn
  async function again() {
    kept = false; drawn = gone = -1; sized = '';
    for (const part of Object.values(holds)) give(part);
    resize(); if (!parked) render();
    wake(); window.SceneIdle?.changed?.();
  }
  return { again, wake, fit, render, renderer, view, scene, camera, stats: () => ({ frameMs: gov.m, dpr: baseDpr * part, level: Z.level, samples: lv().samples, gpu: gpuName(), programs: renderer.info.programs.length }) };
}
