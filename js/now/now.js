/* Chapter 06 · Now — OVGU, XR Researcher.
 *
 * Chapter 05's light rises out of its frame; here it comes down out of the dark
 * and becomes a city at night (js/now/city.js), a story anyone can follow: the
 * camera pulls up and the city sits on a fingernail, it is a microchip; one
 * block lands crooked and the lights go out; a rewind, and they come back. Then
 * the camera rises over the whole lit city: a flight simulator, for chips.
 *
 * The whole scene is a pure function of `state.progress` (0..1, written by
 * js/story.js from the chapter's scroll), so scrolling back runs it backwards.
 * The words are split into single words that rise out of a soft blur and
 * settle, following the scroll with a little smoothing, so they never flicker
 * however fast it moves.
 *
 * Everything is made here (nothing to download besides the shared bundle).
 */
import * as THREE from 'three';
import { buildCity, LINES } from './city.js';
import { createNowPost } from './post.js';
import { buildXray } from './xray.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

// the city's own clock runs past 1 a little at the end: the camera rises over the relit city
export const Q_END = 1.14;

/* Monotone cubic (Fritsch–Carlson): smooth speed through every key, no overshoot. */
export function pchip(xs, ys, endSlope = 1, startSlope = 0) {
  const n = xs.length, h = [], d = [], m = new Array(n).fill(0);
  for (let k = 0; k < n - 1; k++) { h[k] = xs[k + 1] - xs[k]; d[k] = (ys[k + 1] - ys[k]) / h[k]; }
  for (let k = 1; k < n - 1; k++) {
    if (d[k - 1] * d[k] <= 0) continue;
    const w1 = 2 * h[k] + h[k - 1], w2 = h[k] + 2 * h[k - 1];
    m[k] = (w1 + w2) / (w1 / d[k - 1] + w2 / d[k]);
  }
  m[0] = d[0] * startSlope; m[n - 1] = d[n - 2] * endSlope;
  return (x) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1] + m[n - 1] * (x - xs[n - 1]);
    let k = 0; while (x > xs[k + 1]) k++;
    const t = (x - xs[k]) / h[k], t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[k] + (t3 - 2 * t2 + t) * h[k] * m[k] + (-2 * t3 + 3 * t2) * ys[k + 1] + (t3 - t2) * h[k] * m[k + 1];
  };
}
/* A camera path through keyframes [time, position, look, fov] that moves at an even
   pace along its length: the timing decides where it slows, never the keyframes. */
export function makePath(keys, endSlope, startSlope) {
  const P = {};
  P.pos = new THREE.CatmullRomCurve3(keys.map((k) => k[1]), false, 'centripetal');
  P.look = new THREE.CatmullRomCurve3(keys.map((k) => k[2]), false, 'centripetal');
  const DIV = 240, lens = P.pos.getLengths((keys.length - 1) * DIV), total = lens[lens.length - 1];
  P.pos.arcLengthDivisions = (keys.length - 1) * DIV; P.pos.updateArcLengths();
  const ts = keys.map((k) => k[0]);
  P.uOf = pchip(ts, keys.map((k, i) => lens[i * DIV] / total), endSlope, startSlope);
  P.fovOf = pchip(ts, keys.map((k) => k[3]));
  P.at = (t, outPos, outLook) => {
    const u = clamp(P.uOf(t));
    outPos.copy(P.pos.getPointAt(u)); outLook.copy(P.look.getPoint(P.pos.getUtoTmapping(u)));
    return P.fovOf(t);
  };
  return P;
}
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));

export async function startNow({ canvas, stage, state, ui, quest, pause = nextFrame }) {
  // Loading is done in small steps, one per frame (or per pause in the
  // scrolling), so a scrolling visitor never meets a long freeze.
  const mark = (n) => performance.mark(`now:${n}`);
  let sliceAt = performance.now();
  const yieldNow = () => (window.scheduler?.yield ? window.scheduler.yield() : new Promise((r) => setTimeout(r, 0)));
  const tick = async () => { if (performance.now() - sliceAt > 8) { await yieldNow(); sliceAt = performance.now(); } };
  // No multisampling on the canvas itself: the post pass has its own (and FXAA).
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, stencil: false, powerPreference: 'high-performance' });
  const coarse = matchMedia('(pointer: coarse)').matches;
  const baseDpr = Math.min(devicePixelRatio || 1, coarse ? 3 : 2);
  renderer.setPixelRatio(baseDpr);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  mark('renderer'); await pause();

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x030304);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.02, 60);

  /* the city (at the origin) */
  const cw = await buildCity({ pause, coarse });
  const CWG = cw.group; CWG.visible = true; scene.add(CWG);
  mark('city'); await pause();

  /* the way in: the headset, its X-ray, the dive into its chip (js/now/xray.js). The first XS of the
     chapter is the X-ray's, the rest the city's (whose clock then starts inside that chip). */
  let xr = null;
  if (quest) { try { xr = await buildXray({ quest, renderer, pause, coarse }); scene.add(xr.group); } catch (err) { console.warn('Now chapter: no X-ray —', err); xr = null; } }
  cw.setFromDie(!!xr);
  mark('xray'); await pause();

  /* post: a light glow, the grade, tone mapping, FXAA (js/now/post.js) */
  const post = createNowPost(renderer);
  post.setGlow(0.55, 0.5, 0.5);
  post.uniforms.uVig.value = 1;

  let VW = 1, VH = 1;

  /* ---------------- the words: one short line at a time ---------------- */
  /* One clock for the whole chapter: c = s through the X-ray (0..1), then 1 + q through the
     city. PACE says where it is after so many screens of scrolling (of PACE_LEN), so the
     story can linger on what matters (the job, the reveal, the mistake and its undoing) and
     pass quickly over the travel between. The picture and the words both run on c: they
     slow down and speed up together, and can't drift apart. */
  const PACE_LEN = 9.5;
  const PACE = [
    [0.45, 0], [1.75, 0.34],                  // out of the lens; round to the front as the title goes
    [2.3, 0.6], [3.1, 0.935], [3.23, 1.03],   // the scan; the dive into its chip, and straight on through (both sides ease to a stop there)
    [3.65, 1.135], [4.25, 1.27],              // the city wakes; low between the towers
    [5.05, 1.4], [5.45, 1.47],                // up to a fingertip, and a moment there
    [5.9, 1.55], [6.3, 1.64], [6.65, 1.71],   // the chip; back down over the city
    [7.07, 1.765], [7.5, 1.843], [8.0, 1.857],// the mistake, the dark, held
    [8.32, 1.905], [8.7, 2], [9.5, 1 + Q_END],// the rewind; rising over the lit city
  ];
  const pace = xr ? pchip(PACE.map((k) => k[0] / PACE_LEN), PACE.map((k) => k[1]), 0.4, 0)
    : (() => {   // without the headset the city has the chapter to itself
      const keys = [[3.23, 1], ...PACE.filter((k) => k[1] > 1.1)], a = keys[0][0], b = PACE_LEN - a;
      return pchip(keys.map((k) => 0.1 + 0.9 * (k[0] - a) / b), keys.map((k) => k[1]), 0.4, 0);
    })();
  // the X-ray's lines, on s
  const XL = [[0.33, 0.37, 0.48, 0.52], [0.58, 0.62, 0.73, 0.76], [0.77, 0.8, 0.91, 0.95]];
  // the last line comes up as the camera rises, and stays to the end of the chapter
  const CARDS = [...(xr ? XL : []), ...LINES.map((w) => w.map((q) => 1 + q)), [2, 2.03, 9, 10]];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const split = (el) => {
    for (const n of [...el.childNodes]) {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        for (const part of n.textContent.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { f.append(part); continue; }
          const sp = document.createElement('span'); sp.className = 'w'; sp.textContent = part; f.append(sp);
        }
        n.replaceWith(f);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') split(n);
    }
  };
  if (!xr) (ui?.cards || []).filter((c) => c.classList.contains('now-card--x')).forEach((c) => c.remove());
  const lines = (ui?.cards || []).filter((c) => xr || !c.classList.contains('now-card--x')).map((card) => { split(card); return { card, words: [...card.querySelectorAll('.w')], sIn: 0, sOut: 0, last: '' }; });
  let lastT = -1;

  /* Where the visitor is on the picture: a finger while it is down (it is, to scroll), or the
     mouse. In the blackout the city answers it, and a touch (or a finger held, or the mouse
     moved a little way) brings the lights back from there (js/now/city.js, wake). Listened to on the
     window and never captured, so scrolling is untouched. */
  const hand = { on: false, x: 0, y: 0, touch: false, go: 0 }, handAt = new THREE.Vector2();
  const point = (x, y, touch) => { if (!touch && hand.on) hand.go += Math.hypot(x - hand.x, y - hand.y) / 220; hand.on = true; hand.x = x; hand.y = y; hand.touch = touch; };
  const onTouch = (e) => { const f = e.touches[0]; if (e.type === 'touchstart') hand.go = 1; if (f) point(f.clientX, f.clientY, true); else hand.on = false; };
  for (const n of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) window.addEventListener(n, onTouch, { passive: true });
  window.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') point(e.clientX, e.clientY, false); }, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => { if (!hand.touch) hand.on = false; });
  let wokeT = 0;

  /* ---------------- render ---------------- */
  const view = { t: 0 };
  function render() {
    const p = clamp(state.progress || 0), T = view.t;
    const c0 = pace(p), inX = !!xr && c0 < 1, s = clamp(c0), q = clamp(c0 - 1, 0, Q_END);
    const fov = VW / VH < 1 ? 50 : 34;
    CWG.visible = !inX;
    if (xr) xr.group.visible = !!inX;
    if (inX) {
      xr.update(s, T);
      xr.cameraAt(s, camera, fov, VW / VH);
      post.setGlow(...xr.glowAt(s));
    } else {
      cw.update(Math.min(q, 1), T);
      cw.cameraAt(q, camera, fov, VW / VH);
      // (the glow settles from the X-ray's to the city's while the die becomes the city)
      const g = xr ? 1 - smooth(seg(q, 0, 0.1)) : 0;
      post.setGlow(lerp(0.55, 0.7, g), lerp(0.5, 0.55, g), lerp(0.5, 0.42, g));
    }
    camera.fov = fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    if (!inX) {
      // (a finger hides what is under it: its light sits a little above, and reaches past it)
      const go = hand.go >= 1, b = hand.on || go ? canvas.getBoundingClientRect() : null;
      if (b) handAt.set(((hand.x - b.left) / b.width) * 2 - 1, 1 - ((hand.y - (hand.touch ? 34 : 0) - b.top) / b.height) * 2);
      const dt = Math.min(0.1, Math.max(0, T - wokeT));
      if (!cw.canUndo(q)) hand.go = 0; else if (hand.on && hand.touch) hand.go += dt / 0.4;
      // (a quick tap can be over before this frame: where it was still counts)
      cw.wake(q, camera, b ? handAt : null, (hand.touch ? 185 : 200) / VH, go, dt);
    }
    wokeT = T;
    post.uniforms.uRew.value = inX ? 0 : cw.tintAt(q); post.uniforms.uT.value = T;

    if (ui) {
      // The words follow the scroll a moment behind it (about 80 ms), so a jerky
      // or fast scroll still reads as one smooth movement, and a still page is
      // perfectly still. Each word rises out of a soft blur, a little after the
      // one before it, and drifts up and away as the line leaves.
      const dt = lastT < 0 ? 1 : Math.min(0.1, Math.max(0, T - lastT)); lastT = T;
      const k = 1 - Math.exp(-dt * 12);
      let any = 0;
      const c = inX ? c0 : 1 + cw.wordsAt(q);
      lines.forEach((ln, i) => {
        const w = CARDS[i]; if (!w) return;
        const tIn = seg(c, w[0], w[1]), tOut = seg(c, w[2], w[3]);
        ln.sIn += (tIn - ln.sIn) * k; ln.sOut += (tOut - ln.sOut) * k;
        if (Math.abs(tIn - ln.sIn) < 1e-3) ln.sIn = tIn;
        if (Math.abs(tOut - ln.sOut) < 1e-3) ln.sOut = tOut;
        const v = smooth(ln.sIn) * (1 - smooth(ln.sOut));
        if (v > any) any = v;
        const key = `${ln.sIn.toFixed(3)}|${ln.sOut.toFixed(3)}|${(v > 0 ? seg(c, w[1], Math.min(1 + Q_END, w[2])) : 0).toFixed(3)}`;
        if (key === ln.last) return;
        ln.last = key;
        ln.card.style.opacity = v > 0.001 ? '1' : '0';
        if (v <= 0.001) return;
        ln.card.style.transform = reduce ? '' : `translate3d(0, ${((0.5 - seg(c, w[1], Math.min(1 + Q_END, w[2]))) * 10).toFixed(1)}px, 0)`;
        const n = ln.words.length;
        ln.words.forEach((el, j) => {
          const st = (j / Math.max(1, n)) * 0.45;
          const a = smooth(seg(ln.sIn, st, st + 0.55)), b = smooth(seg(ln.sOut, st * 0.6, st * 0.6 + 0.6));
          el.style.opacity = (a * (1 - b)).toFixed(3);
          if (reduce) return;
          const blur = (1 - a) * 6 + b * 4;
          el.style.transform = `translate3d(0, ${((1 - a) * 12 - b * 10).toFixed(1)}px, 0)`;
          el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : 'none';
        });
      });
      // darker under the words only when the picture behind them is bright
      if (ui.scrim) ui.scrim.style.opacity = (any * lerp(0.45, 0.95, inX ? xr.brightAt(s) : cw.brightAt(Math.min(c - 1, 1)))).toFixed(3);
      if (ui.rew) ui.rew.style.opacity = (inX ? 0 : cw.iconAt(q)).toFixed(3);
    }
    post.render(scene, camera);
  }

  /* Quality levels. It starts at full quality: the full screen resolution and
     4x multisampled edges. Only if frames really drop (well under 60 a second,
     for a couple of seconds) does it go down a level (2x, then FXAA smoothing the
     edges; the resolution itself is never lowered); when there is time to spare it
     comes back up. */
  const gpu = (() => {
    try {
      const gl = renderer.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info');
      return String(e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    } catch (err) { return ''; }
  })();
  const LEVELS = [{ samples: 4 }, { samples: 2 }, { samples: 0 }];
  // A phone's 3x screen is already finer than the eye: 2x multisampling is the most it takes there.
  // (4x on a 1206x2622 half-float target is ~100 MB of graphics memory on its own.)
  const TOP = coarse && baseDpr >= 2.5 ? 1 : 0;
  const Z = { level: TOP, top: TOP, good: 0, blocked: new Map(), fails: new Map() };
  const lv = () => LEVELS[Z.level];
  let sized = '';
  function resize() {
    VW = Math.max(1, stage.clientWidth); VH = Math.max(1, stage.clientHeight);
    post.setSamples(lv().samples);
    const sizeKey = `${VW}x${VH}@${baseDpr}`;
    if (sizeKey === sized) return;
    sized = sizeKey;
    renderer.setDrawingBufferSize(VW, VH, baseDpr); post.setSize(VW, VH, baseDpr);
    cw.setSize(VH * baseDpr * 0.5);
    camera.aspect = VW / VH;
  }
  resize();
  const ro = new ResizeObserver(resize); ro.observe(stage);
  const gov = { best: 1000, n: 0, buf: new Array(40).fill(0) };
  function govern(ms, now) {
    if (!(ms > 0) || ms > 250) return;              // a stall from elsewhere says nothing about the scene
    gov.best = Math.min(gov.best, Math.max(ms, 4));
    gov.buf[gov.n++] = ms;
    if (gov.n < gov.buf.length) return;
    gov.n = 0;
    // Aim for 60 a second: the average, leaving out the three slowest, so a one-off stall doesn't count.
    const kept = gov.buf.slice().sort((x, y) => x - y).slice(0, -3);
    const target = Math.max(gov.best, 16.4), m = kept.reduce((x, y) => x + y, 0) / kept.length;
    gov.m = m;
    // A step down is a trial: if the next couple of seconds aren't clearly quicker, the
    // graphics card wasn't what held it back, so the quality goes straight back and stays.
    if (Z.trial) {
      const t = Z.trial; Z.trial = null;
      if (m > t.m * 0.85) { Z.level = t.from; Z.hold = now + 60000; Z.good = 0; resize(); return; }
    }
    if (m > target * 1.2 && Z.level < LEVELS.length - 1 && now > (Z.hold || 0)) {
      const f = (Z.fails.get(Z.level) || 0) + 1; Z.fails.set(Z.level, f);
      Z.blocked.set(Z.level, now + 30000 * 2 ** (f - 1));
      Z.trial = { from: Z.level, m };
      Z.level++; Z.good = 0; resize();
    } else if (m < target * 1.05 && Z.level > Z.top) {
      if (++Z.good >= 3 && now > (Z.blocked.get(Z.level - 1) || 0)) { Z.level--; Z.good = 0; resize(); }
    } else Z.good = 0;
  }

  /* ---------------- the frame loop: only while the chapter is on screen ---------------- */
  let raf = 0, last = 0, live = false;
  function frame(now) {
    raf = 0;
    if (!state.visible) return;
    raf = requestAnimationFrame(frame);           // first, so one bad frame can never stop the loop
    const ms = last ? now - last : 0;
    const dt = Math.min(0.05, ms / 1000); last = now;
    view.t += dt;
    render();
    if (live && !document.hidden) govern(ms, now);
  }
  function wake() { if (!raf && state.visible) { last = 0; raf = requestAnimationFrame(frame); } }

  /* Compile and upload everything before it is needed, one piece per pause, so no
     single step holds the page (some drivers, and Firefox, stall 100-400 ms on a
     program's first draw). */
  const keyTarget = new THREE.WebGLRenderTarget(1, 1);
  const parallel = !!renderer.extensions.get('KHR_parallel_shader_compile');
  const compileFor = (objects, cam, toScreen = false) => {
    renderer.setRenderTarget(toScreen ? null : keyTarget);
    try {
      if (parallel) return renderer.compileAsync(objects, cam, scene);
      renderer.compile(objects, cam, scene); return Promise.resolve();
    } finally { renderer.setRenderTarget(null); }
  };
  const quadGeo = new THREE.PlaneGeometry(2, 2);
  const postGroup = (toScreen) => {
    const g = new THREE.Group();
    for (const [m, scr] of post.programs()) if (scr === toScreen) g.add(new THREE.Mesh(quadGeo, m));
    return g;
  };
  cw.showAll(); cw.update(0.45, 0); cw.showAll(); cw.cameraAt(0.45, camera, 34, VW / VH);
  camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  if (xr) xr.showAll();
  const steps = [
    ['city', () => compileFor(CWG, camera)],
    ...(xr ? [['xray', () => compileFor(xr.group, camera)]] : []),
    ['post', () => compileFor(postGroup(false), camera).then(() => compileFor(postGroup(true), camera, true))],
  ];
  for (const [name, step] of steps) { await step(); mark(`compiled-${name}`); await pause(); }
  if (!parallel) await pause();
  for (const prog of renderer.info.programs.slice()) { prog.getUniforms(); await tick(); }
  mark('first-use');
  const texs = new Set();
  scene.traverse((o) => {
    for (const m of (!o.material ? [] : Array.isArray(o.material) ? o.material : [o.material])) {
      for (const v of [...Object.values(m), ...Object.values(m.uniforms || {}).map((x) => x && x.value)]) if (v && v.isTexture && !v.isRenderTargetTexture) texs.add(v);
    }
  });
  for (const t of texs) { renderer.initTexture(t); await tick(); }
  mark('textures');
  // draw it once off screen at each quality's target, so nothing is first made as it is seen
  for (const n of new Set(LEVELS.slice(Z.top, Z.top + 1).map((l) => l.samples))) { post.setSamples(n); post.render(scene, camera); await pause(); }
  post.setSamples(lv().samples);
  render(); mark('ready');
  live = true;
  return { wake, render, renderer, view, stats: () => ({ frameMs: gov.m, dpr: baseDpr, level: Z.level, samples: lv().samples, gpu, programs: renderer.info.programs.length }) };
}
