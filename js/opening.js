/* The opening, once per visit (a classic script, so the page also works opened from disk).
 *
 * The page opens dark. Points of light drift in a ring and gather into chapter
 * 06's Meta Quest 3, which then materialises (js/opening/opening.js draws it).
 * Then you put it on: one scroll, swipe, tap or key plays a single smooth move
 * (always the same pace, it does not follow the scroll). The headset turns its
 * face to you, the camera goes in between the lenses and the light goes, as
 * when you put one on. In that moment of darkness the page comes up and the
 * visitor's name forms out of it (js/hero-intro.js starts it then). Then the opening is
 * gone and the page is the page.
 *
 * While it is on, the page itself does not scroll. Once it has formed it waits, swaying
 * a little, with a quiet "Tap to put it on" under it, until the visitor puts it on (a tap,
 * click, scroll, swipe or key; one given while it is still forming is kept, and plays
 * as soon as it has formed). Escape skips it. It plays once per visit (the head's script decides, with
 * sessionStorage, so a reload doesn't replay it), never with reduced motion,
 * and it gives up quietly (the page opens as it always did) if the 3D can't be
 * ready within a few seconds.
 */
(() => {
  const root = document.documentElement;
  const host = document.querySelector('.opening');
  if (!host || !root.classList.contains('has-opening')) { host?.remove(); return; }
  const canvas = host.querySelector('.opening-canvas');
  const base = document.currentScript.src;
  const asset = (name) => new URL(`../assets/now/${name}?v=2`, base).href;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const smooth = (t) => t * t * (3 - 2 * t);
  // the name (js/hero-intro.js) may warm up, unseen, while it is still dark here, and again
  // once the headset has formed, but not while it forms
  window.HeroWarmOK = true;
  const READY_BY = 5000;       // ms after the page starts: later than this, the page opens as it always did

  /* ---- the end: the page is the page ---- */
  let api = null, ended = false, released = false;
  function release() {
    // the name's own opening (js/hero-intro.js) may start: it forms out of the dark
    if (released) return;
    window.HeroWarmOK = true;
    released = true; window.HeroHold = false; window.HeroReleasedAt = performance.now();
    window.dispatchEvent(new Event('openingreveal'));
  }
  // The page is told the opening is over while it is still dark here, so whatever it draws
  // once it is (its background) is already there as the dark lifts, not switched on after.
  let handed = false;
  function handOver() {
    if (handed) return;
    handed = true;
    window.OpeningActive = false; window.dispatchEvent(new Event('openingdone'));
    // the dial comes in a moment later, once the name has formed (its first frame is costly)
    root.classList.add('opening-after');
    setTimeout(() => root.classList.remove('opening-after'), 4500);
  }
  function end(fade) {
    if (ended) return;
    ended = true; release();
    cancelAnimationFrame(frame);
    removeEventListener('wheel', onWheel, { passive: false });
    removeEventListener('keydown', onKey);
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', onResize);
    const gone = () => {
      // out of sight at once; taken out of the page later, with its graphics
      host.style.visibility = 'hidden'; host.style.pointerEvents = 'none';
      handOver();
      // its graphics are let go quietly, a little later (losing the context at once stalled a frame)
      const done = api; api = null;
      setTimeout(() => { try { done?.dispose(); } catch (e) { /* nothing to free */ } host.remove(); root.classList.remove('has-opening'); }, 4000);
    };
    if (fade) { host.style.transition = ''; host.style.opacity = ''; host.classList.add('is-leaving'); setTimeout(gone, 650); } else gone();
  }

  /* ---- loading (chapter 06's model and the shared 3D bundle) ---- */
  const script = (src) => new Promise((resolve, reject) => {
    const s = document.createElement('script'); s.src = src; s.async = true; s.onload = resolve;
    s.onerror = () => reject(new Error(`could not load ${src}`)); document.head.appendChild(s);
  });
  const nextGap = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
  async function model(name) {
    if (location.protocol !== 'file:') {
      try { const r = await fetch(asset(`${name}.glb`)); if (r.ok) return await r.arrayBuffer(); } catch (e) { /* the script copy */ }
    }
    if (!(window.NowAssets && window.NowAssets[name])) await script(asset(`${name}.js`));
    const b64 = window.NowAssets[name];
    try { return await (await fetch(`data:application/octet-stream;base64,${b64}`)).arrayBuffer(); } catch (e) {
      const bin = atob(b64), out = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return out.buffer;
    }
  }
  const bundle = () => (window.loadScene3D ? window.loadScene3D()
    : script(new URL('lab/lab.bundle.js?v=109', base).href).then(() => window.HiWiLabBundle));

  const late = setTimeout(() => end(true), Math.max(0, READY_BY - performance.now()));
  (async () => {
    try {
      const marks = window.OpeningState = { start: performance.now() };
      const [lib, quest] = await Promise.all([bundle().then((b) => { marks.bundle = performance.now(); return b; }), model('quest3').then((q) => { marks.model = performance.now(); return q; })]);
      if (ended) return;
      api = await lib.startOpening({ canvas, quest, pause: nextGap, mark: (k) => { marks[k] = performance.now(); } });
      if (ended) { api.dispose(); api = null; return; }
      marks.ready = performance.now(); clearTimeout(late);
      start();
    } catch (err) { console.warn('Opening unavailable —', err); end(true); }
  })();

  /* ---- the input: any scroll, swipe, tap or key puts it on ---- */
  let going = false, fast = false, lastInput = 0;
  // the prompt, once it has formed (a real button, so a keyboard or screen reader finds it too)
  const coarse = matchMedia('(pointer: coarse)').matches;
  const begin = document.createElement('button');
  begin.type = 'button'; begin.className = 'opening-begin';
  begin.innerHTML = `<span class="opening-begin__ring" aria-hidden="true"></span><span class="opening-begin__label">${coarse ? 'Tap to put it on' : 'Click to put it on'}</span>`;
  host.appendChild(begin);
  let waiting = false;
  const touch = { y0: 0, t0: 0 };
  const goIn = () => { going = true; fast = true; lastInput = performance.now(); };
  function onWheel(e) {
    e.preventDefault();
    if (e.deltaY > 0) goIn();
  }
  function onKey(e) {
    if (e.key === 'Escape') { end(true); return; }
    if (['ArrowDown', 'PageDown', ' ', 'Spacebar', 'Enter', 'End'].includes(e.key)) { e.preventDefault(); goIn(); }
    else if (['ArrowUp', 'PageUp', 'Home'].includes(e.key)) e.preventDefault();
  }
  // a scroll that happened anyway (the scrollbar, a find-in-page): straight to the page
  function onScroll() { if (scrollY > 2) end(true); }
  host.addEventListener('touchstart', (e) => {
    Object.assign(touch, { y0: e.touches[0].clientY, t0: performance.now() });
    lastInput = performance.now();
  }, { passive: true });
  host.addEventListener('touchmove', (e) => {
    e.preventDefault();
    if (touch.y0 - e.touches[0].clientY > 12) goIn();   // a swipe up
  }, { passive: false });
  host.addEventListener('touchend', (e) => {
    const y = e.changedTouches[0]?.clientY ?? touch.y0;
    if (Math.abs(y - touch.y0) < 10 && performance.now() - touch.t0 < 350) goIn();   // a tap
  }, { passive: true });
  host.addEventListener('click', (e) => { if (e.pointerType !== 'touch') goIn(); });

  /* ---- the clock ---- */
  const PACE = 1.5;     // the formation's clock runs this much faster than real time (about 3 s in all)
  let frame = 0, last = 0, clock = 0, shownAt = 0, time = 0, speed = PACE, p = 0, w = 0, run = 0;
  const FORMED = 5.0;
  const PUT_ON = 4.6;   // s: the move's pace, from the headset at rest, by its lenses, to the page
  // while the strap goes to dust and the dust runs along it into the lenses, the move goes at
  // half its pace, so you can follow it; it eases into that and back out of it (never a step,
  // never a slowing once it picks up again), and the push through the lens keeps its pace
  // (about 6.7 s in all)
  const pace = (q) => 1 - 0.5 * smooth(seg(q, 0, 0.14)) * (1 - smooth(seg(q, 0.46, 0.64)));
  // eased in and out with no sudden start or stop, and visibly under way from the moment it
  // is asked for (a quintic ease barely moved for its first half second: it read as a pause)
  const glide = (x) => x * x * (3 - 2 * x);
  const put = (() => { const memo = new Map(); return (el, prop, v) => {
    const k = prop; if (memo.get(el)?.[k] === v) return;
    memo.set(el, { ...(memo.get(el) || {}), [k]: v });
    if (prop.startsWith('--')) el.style.setProperty(prop, v); else el.style[prop] = v;
  }; })();
  // the size it is shown at (not the window: that counts the scrollbar, and a stretched picture is a soft one)
  const shown = () => [canvas.clientWidth || innerWidth, canvas.clientHeight || innerHeight];
  function onResize() { api?.resize(...shown()); }
  function start() {
    try { sessionStorage.setItem('rm-opening-seen', '1'); } catch (e) { /* private mode */ }
    addEventListener('wheel', onWheel, { passive: false });
    addEventListener('keydown', onKey);
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onResize, { passive: true });
    api.resize(...shown());
    host.classList.add('is-live'); window.HeroWarmOK = false;
    host.style.transition = 'none';   // its fade is drawn frame by frame below
    last = performance.now(); lastInput = 0;
    frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    frame = 0;
    if (ended || !api) return;
    // a late frame slows the picture for a moment rather than jumping it ahead
    const dt = Math.min(1 / 30, Math.max(0, (now - last) / 1000)); last = now;
    time += dt;
    // its own time runs faster once the visitor is moving, so the formation never holds them up
    const formed = clock >= FORMED;
    // once the visitor moves, the formation gently quickens (never a sudden change of pace)
    speed += ((fast && !formed ? 2 * PACE : PACE) - speed) * (1 - Math.exp(-dt * 2.5));
    clock += dt * speed;
    if (formed && !shownAt) { shownAt = now; window.HeroWarmOK = true; }
    const intro = smooth(seg(clock, 0, 1.3));
    const form = seg(clock, 0.4, 3.7);
    const reveal = seg(clock, 3.1, FORMED);
    // once it has formed it waits for the visitor (the prompt comes up under it); then the
    // move always plays at the same pace
    const wait = !going && reveal >= 1;
    if (wait !== waiting) {
      waiting = wait; host.classList.toggle('is-waiting', wait);   // (Enter or Space also begins)
    }
    if (going && reveal > 0.8) {
      p = Math.min(1, p + dt * pace(p) / PUT_ON);
    }
    const d = glide(p);
    if (window.OpeningState) window.OpeningState.d = d;
    // the stream's speed, in tunnel lengths a second: rising through the move, then (past the
    // lens) on and on, ever faster, never a step in it
    const v0 = (2.6 + 7.5 * p * p) / PUT_ON;
    run += dt * v0;
    try { api.render({ t: time, intro, form, reveal, d, p, run, w }); }
    catch (err) { console.warn('Opening stopped —', err); end(true); return; }
    // through the lens, in the stream (the dark round it full from about .96), the name starts
    // forming and the page comes up under it
    // (a little before the stream is all there is, so the name's dust is already on its way in,
    // in the stream's rhythm, as the stream fades through to it: one flow, not two)
    // through the lens the stream's dust (js/hero-flow.js takes over the same tunnel, its points
    // flowing on as these do) comes to rest as the name; this picture gives way to it meanwhile
    if (d > 0.88) handOver();
    if (p > 0.9) release();
    put(host, 'opacity', (0.996 * (1 - smooth(seg(p, 0.9, 1)))).toFixed(3));
    if (p >= 1) { end(false); return; }
    frame = requestAnimationFrame(tick);
  }
})();
