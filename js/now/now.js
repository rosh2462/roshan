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
 * The words, and the clock they share with the picture, are js/now/boot.js's: they
 * can't wait for all this to load.
 *
 * Everything is made here (nothing to download besides the shared bundle).
 */
import * as THREE from 'three';
import { buildCity } from './city.js';
import { createNowPost } from './post.js';
import { compileInTurn, cardDone } from '../lab/compile.js';
import { buildXray } from './xray.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));

export async function startNow({ canvas, stage, state, ui, words, quest, pause = nextFrame }) {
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
  mark('city'); await pause(true);

  /* the way in: the headset, its X-ray, the dive into its chip (js/now/xray.js). The first XS of the
     chapter is the X-ray's, the rest the city's (whose clock then starts inside that chip). */
  let xr = null;
  if (quest) { try { xr = await buildXray({ quest, renderer, pause, coarse }); scene.add(xr.group); } catch (err) { console.warn('Now chapter: no X-ray —', err); xr = null; } }
  cw.setFromDie(!!xr);
  if (!xr) words.noHeadset();
  mark('xray'); await pause();

  /* post: a light glow, the grade, tone mapping, FXAA (js/now/post.js) */
  const post = createNowPost(renderer);
  post.setGlow(0.55, 0.5, 0.5);
  post.uniforms.uVig.value = 1;

  let VW = 1, VH = 1;

  const Q_END = words.Q_END;
  let lastT = -1, live = false;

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
  function render(paint = true) {
    const T = view.t;
    const c0 = words.clock(), inX = !!xr && c0 < 1, s = clamp(c0), q = clamp(c0 - 1, 0, Q_END);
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
      const dt = lastT < 0 ? 1 : Math.min(0.1, Math.max(0, T - lastT)); lastT = T;
      const c = inX ? c0 : 1 + cw.wordsAt(q), any = words.draw(c, dt);
      // darker under the words only when the picture behind them is bright
      if (ui.scrim) ui.scrim.style.opacity = (any * lerp(0.45, 0.95, inX ? xr.brightAt(s) : cw.brightAt(Math.min(c - 1, 1)))).toFixed(3);
      if (ui.rew) ui.rew.style.opacity = (inX ? 0 : cw.iconAt(q)).toFixed(3);
    }
    if (paint) post.render(scene, camera);
  }

  /* Quality levels. It starts at full quality: the full screen resolution and
     4x multisampled edges. Only if frames really drop (well under 60 a second,
     for a couple of seconds) does it go down a level (2x, then FXAA smoothing the
     edges; the resolution itself is never lowered); when there is time to spare it
     comes back up.
     A phone or a tablet starts at 2x (as the site's opening does): its screen is already finer than
     the eye, and at 4x this one target took 170 MB of an iPad's graphics memory. There the edges are
     not what costs, so its steps are others: the fingertip leaves out what is finer than a pixel,
     then the picture comes at a steady 30 a second (the words stay at the screen's own pace), which
     looks smoother than frames that now make it and now don't. One way only, and nothing to rebuild. */
  // (asked only when wanted: the question makes the page wait for the graphics card, up to 0.3 s)
  const gpuName = () => {
    try {
      const gl = renderer.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info');
      return String(e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    } catch (err) { return ''; }
  };
  const LEVELS = coarse ? [{ samples: 2, lite: 0 }, { samples: 2, lite: 1 }, { samples: 2, lite: 2 }]
    : [{ samples: 4 }, { samples: 2 }, { samples: 0 }];
  const TOP = coarse && window.SceneWeak ? 1 : 0;   // (an earlier scene already found this phone slow)
  const Z = { level: TOP, top: TOP, good: 0, slow: 0, blocked: new Map(), fails: new Map() };
  const lv = () => LEVELS[Z.level];
  // The buffers the size of the screen (about 170 MB on an iPad) are held only while the visitor is
  // within a few screens of the chapter; further away they are parked at next to nothing.
  let sized = '', parked = true, parking = 0;
  function resize() {
    VW = Math.max(1, stage.clientWidth); VH = Math.max(1, stage.clientHeight);
    camera.aspect = VW / VH;
    cw.setSize(VH * baseDpr * 0.5);
    post.setSamples(lv().samples);
    const [w, h, d] = parked ? [4, 4, 1] : [VW, VH, baseDpr];
    const sizeKey = `${w}x${h}@${d}`;
    if (sizeKey === sized) return;
    sized = sizeKey;
    renderer.setDrawingBufferSize(w, h, d); post.setSize(w, h, d);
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
  let settling = 0;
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
    const target = Math.max(gov.best, 16.4), m = kept.reduce((x, y) => x + y, 0) / kept.length;
    gov.m = m;
    if (coarse) {
      // (a screen that never goes faster than 30 a second, as in a phone's low power mode, isn't slow)
      if (!(m > 20 && gov.best < 28 && Z.level < LEVELS.length - 1)) { Z.slow = 0; return; }
      if (++Z.slow < 2) return;
      Z.slow = 0; Z.level++; cw.setLite(lv().lite);
      window.SceneWeak = 1;
      return;
    }
    // A step down is a trial: if the next couple of seconds aren't clearly quicker, the
    // graphics card wasn't what held it back, so the quality goes straight back and stays.
    if (Z.trial) {
      const t = Z.trial; Z.trial = null;
      if (m > t.m * 0.85) {
        // (tried again after a minute, then after four, and then no more)
        Z.miss = (Z.miss || 0) + 1; Z.hold = Z.miss >= 3 ? Infinity : now + 60000 * 4 ** (Z.miss - 1);
        Z.level = t.from; Z.good = 0; resize(); return;
      }
    }
    if (m > 20 && Z.level < LEVELS.length - 1 && now > (Z.hold || 0)) {
      const f = (Z.fails.get(Z.level) || 0) + 1; Z.fails.set(Z.level, f);
      Z.blocked.set(Z.level, now + 30000 * 2 ** (f - 1));
      Z.trial = { from: Z.level, m };
      Z.level++; Z.good = 0; resize();
    } else if (m < target * 1.05 && Z.level > Z.top) {
      if (++Z.good >= 3 && now > (Z.blocked.get(Z.level - 1) || 0)) { Z.level--; Z.good = 0; resize(); }
    } else Z.good = 0;
  }

  /* ---------------- the frame loop: only while the chapter is on screen ---------------- */
  let raf = 0, last = 0, painted = 0;
  function frame(now) {
    raf = 0;
    if (!state.visible) return;
    raf = requestAnimationFrame(frame);           // first, so one bad frame can never stop the loop
    const ms = last ? now - last : 0;
    const dt = Math.min(0.05, ms / 1000); last = now;
    view.t += dt;
    if (live && !document.hidden) govern(ms, now);   // before the drawing: a change of size clears the canvas
    const paint = lv().lite !== 2 || now - painted > 30;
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
  // for the city the whole scene, for the headset its own (not counted twice), for the post none.
  const compileFor = (objects, cam, toScreen = false, lit = null) => {
    const target = toScreen ? null : keyTarget;
    if (!parallel) {
      return compileInTurn(renderer, { objects, camera: cam, lights: lit, target,
        gap: () => (window.SceneIdle?.pauseUntil ? window.SceneIdle.pauseUntil(() => state.visible, 80, 160) : nextFrame()) });
    }
    renderer.setRenderTarget(target);
    try { return renderer.compileAsync(objects, cam, lit); } finally { renderer.setRenderTarget(null); }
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
    ['city', () => compileFor(CWG, camera, false, scene)],
    ...(xr ? [['xray', () => compileFor(xr.group, camera)]] : []),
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
    for (const m of (!o.material ? [] : Array.isArray(o.material) ? o.material : [o.material])) {
      for (const v of [...Object.values(m), ...Object.values(m.uniforms || {}).map((x) => x && x.value)]) if (v && v.isTexture && !v.isRenderTargetTexture) texs.add(v);
    }
  });
  for (const t of texs) { renderer.initTexture(t); await tick(); }
  mark('textures'); await pause(true);
  // draw it once off screen at each quality's target, so nothing is first made as it is seen
  for (const n of new Set(LEVELS.slice(Z.top, Z.top + 1).map((l) => l.samples))) { post.setSamples(n); post.render(scene, camera); await cardDone(renderer); await pause(); }
  post.setSamples(lv().samples);
  cw.setLite(lv().lite || 0);
  fit(); ro.observe(stage);
  render(); mark('ready');
  live = true;
  return { wake, fit, render, renderer, view, stats: () => ({ frameMs: gov.m, dpr: baseDpr, level: Z.level, samples: lv().samples, gpu: gpuName(), programs: renderer.info.programs.length }) };
}
