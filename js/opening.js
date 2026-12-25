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
 * sessionStorage, so a reload doesn't replay it), never with reduced motion.
 *
 * Until it can start, a fine ring in the middle of the dark fills as its files arrive. It waits
 * as long as they are plainly on their way; on a line too slow for that, or if the visitor asks
 * to go on and it isn't there a moment later, the page opens without it (and the next visit
 * tries again: only one that has been watched counts as seen).
 */
(() => {
  const root = document.documentElement;
  const host = document.querySelector('.opening');
  if (!host || !root.classList.contains('has-opening')) { host?.remove(); return; }
  const canvas = host.querySelector('.opening-canvas');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const smooth = (t) => t * t * (3 - 2 * t);
  // the name (js/hero-intro.js) may warm up, unseen, while it is still dark here, and again
  // once the headset has formed, but not while it forms
  window.HeroWarmOK = true;
  const seen = window.SeenMs || (() => performance.now());   // ms this page has been looked at

  const TRIES = 'rm-opening-try';   // (read by the head script)

  /* ---- the end: the page is the page ---- */
  let api = null, ended = false, released = false;
  function release() {
    // the name's own opening (js/hero-intro.js) may start: it forms out of the dark
    if (released) return;
    window.HeroWarmOK = true;
    released = true; window.HeroHold = false; window.HeroReleasedAt = seen();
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
    ended = true; clearInterval(watch); loaded(); release();
    try { sessionStorage.removeItem(TRIES); } catch (e) { /* private mode */ }
    cancelAnimationFrame(frame);
    removeEventListener('wheel', onWheel, { passive: false });
    removeEventListener('keydown', onKey);
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', onResize);
    const gone = () => {
      // out of sight at once; taken out of the page later, with its graphics
      host.style.visibility = 'hidden'; host.style.pointerEvents = 'none';
      handOver();
      // its graphics are let go quietly, once the name has formed (losing the context at once
      // stalled a frame), and before the scenes after it start taking memory of their own
      const done = api, from = seen(); api = null;
      const free = setInterval(() => {
        if (seen() - from < 4000 && !window.HeroIntroState?.completed) return;
        clearInterval(free);
        try { done?.dispose(); } catch (e) { /* nothing to free */ }
        host.remove(); root.classList.remove('has-opening');
      }, 200);
    };
    if (fade) { host.style.transition = ''; host.style.opacity = ''; host.classList.add('is-leaving'); setTimeout(gone, 650); } else gone();
  }

  /* ---- loading: the headset and the 3D bundle (js/scene-idle.js) ----
     Everything here is in time the page has been looked at. The ring says it is on its way. */
  const ring = document.createElement('span');
  ring.className = 'opening-load'; ring.setAttribute('aria-hidden', 'true'); host.appendChild(ring);
  // (a phone short of memory can take the graphics away: never a prompt over nothing)
  canvas.addEventListener('webglcontextlost', () => end(true), { once: true });
  const marks = window.OpeningState = { start: performance.now() };
  const quest = window.QuestState || { loaded: 0, total: 1 };
  let filesAt = 0, asked = 0, told = false, fill = 0;
  // its files are here: the pictures further down the page may load now (css/style.css), and
  // the scenes after it may start their own downloads
  function loaded() {
    if (told) return;
    told = true; root.classList.add('opening-loaded'); window.dispatchEvent(new Event('openingloaded'));
  }
  const PATIENCE = 9000;    // the longest the files may look like taking, in all
  const watch = setInterval(() => {
    if (ended || api) { clearInterval(watch); return; }
    const t = seen();
    // the ring: most of it is the download, the last of it the building
    const part = quest.loaded / quest.total;
    fill = Math.max(fill, filesAt ? 0.8 + 0.2 * (1 - Math.exp(-(t - filesAt) / 900)) : 0.8 * part);
    ring.style.setProperty('--load', fill.toFixed(3));
    if (t > 700) ring.classList.add('is-on');
    // someone who wants to go on isn't held: it plays if it is there within a moment
    const took = performance.now() - (quest.began || 0), left = filesAt || quest.done ? 0 : quest.began && part > 0 ? took * (1 / part - 1) : Infinity;
    if (asked && (t - asked > 5000 || (t - asked > 1600 && left > 2500))) { end(true); return; }
    if (filesAt) { if (t - filesAt > 7000) end(true); return; }
    if (t > 3500 && t + left > PATIENCE) end(true);
  }, 100);
  const nextGap = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
  // (the pause it takes between its steps also stops it, if it is no longer wanted: it used to go
  // on compiling and drawing behind the page, just as the visitor began to scroll)
  const pause = async () => { await nextGap(); if (ended) throw new Error('no longer wanted'); };
  (async () => {
    try {
      await null; // (end() needs everything declared below, should a script be missing here)
      const model = window.loadQuestModel().then((q) => { marks.model = performance.now(); return q; });
      const bundle = window.loadScene3D().then((b) => { marks.bundle = performance.now(); return b; });
      Promise.all([model, bundle]).then(() => { filesAt = seen(); loaded(); }, () => {});
      const lib = await bundle;
      if (ended) return;
      // A page that dies while it is being made or shown (a phone out of memory) is loaded again by
      // the browser: the head script counts the tries, and after two the page opens without it.
      try { sessionStorage.setItem(TRIES, `${(parseInt(sessionStorage.getItem(TRIES), 10) || 0) + 1}:${Date.now()}`); } catch (e) { /* private mode */ }
      const made = await lib.startOpening({ canvas, quest: model, pause, mark: (k) => { marks[k] = performance.now(); } });
      if (ended) { made.dispose(); return; }
      api = made; marks.ready = performance.now();
      start();
    } catch (err) { if (!ended) { console.warn('Opening unavailable \u2014', err); end(true); } }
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
  const goIn = () => { going = true; fast = true; lastInput = performance.now(); if (!asked) asked = Math.max(1, seen()); };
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
  // (but not the tail of a swipe or a wheel's glide from before it could be stopped)
  const heldFrom = performance.now();
  function onScroll() {
    if (scrollY <= 2) return;
    if (performance.now() - heldFrom < 600) scrollTo(0, 0); else end(true);
  }
  // Held from the first moment, not from when the headset can start: a wheel used to move the
  // page behind the dark, and then end the opening on its first frame.
  if (scrollY) scrollTo(0, 0);
  addEventListener('wheel', onWheel, { passive: false });
  addEventListener('keydown', onKey);
  addEventListener('scroll', onScroll, { passive: true });
  let watched = false;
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
  /* A phone that cannot keep up: measured while there is only dust to see (the headset is not solid
     yet), and answered once, there, with a lighter picture (js/opening/opening.js, lighten()). A
     screen that only shows 30 a second (an iPhone saving its battery) is not slow: the gaps between
     frames while the ring fills say how often this one draws. If it is only the move itself that is
     too much, every second frame is left out: an even 30 a second is smoother than an uneven 40. */
  const gaps = [];
  (function beat(was) {
    requestAnimationFrame((t) => { if (api || ended) return; if (was) gaps.push(t - was); beat(t); });
  })(0);
  let slowMs = 21, avg = 1 / 60, took = [], tookMs = 0, light = false, late = 0, even = false;
  const tooSlow = () => {   // (the few slowest left out: a stall from elsewhere says nothing)
    const kept = took.sort((a, b) => a - b).slice(0, Math.ceil(took.length * 0.85));
    return kept.reduce((a, b) => a + b, 0) / kept.length > slowMs;
  };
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
    addEventListener('resize', onResize, { passive: true });
    api.resize(...shown());
    host.classList.add('is-live'); window.HeroWarmOK = false;
    host.style.transition = 'none';   // its fade is drawn frame by frame below
    last = performance.now(); lastInput = 0;
    const own = gaps.sort((a, b) => a - b)[Math.floor(gaps.length * 0.1)] || 16.7;   // ms: the screen's own gap
    slowMs = Math.max(21, Math.min(own, 34) * 1.28); light = !!window.SceneWeak;
    frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    frame = 0;
    if (ended || !api) return;
    // (on a slow phone, every second frame for the move, and while it only sways and waits for you)
    if ((even || (light && waiting && !going)) && now - last < 27) { frame = requestAnimationFrame(tick); return; }
    // One late frame slows the picture for a moment rather than jumping it ahead; a phone that is
    // always late keeps real time in fewer, longer steps (down to 12 a second), never slow motion.
    const raw = Math.max(0, (now - last) / 1000); last = now;
    avg += (Math.min(raw, 0.1) - avg) * 0.12;
    const dt = Math.min(raw, clamp(avg * 1.2, 1 / 30, 1 / 12));
    if (!light && clock > 0.1 && clock < 2.9) {   // (solid from 3.1)
      took.push(raw * 1000); tookMs += raw * 1000;
      if (tookMs > 850 && took.length > 7) {
        if (tooSlow()) { light = true; window.SceneWeak = 1; api.lighten?.(); }
        took = []; tookMs = 0;
      }
    }
    if (p > 0 && p < 0.85 && !even) {   // (later the name is starting too: that says nothing about this)
      late = avg * 1000 > slowMs ? late + 1 : 0;
      if (late > 30) { even = true; window.SceneWeak = 1; }
    }
    time += dt;
    // its own time runs faster once the visitor is moving, so the formation never holds them up
    const formed = clock >= FORMED;
    // once the visitor moves, the formation gently quickens (never a sudden change of pace)
    speed += ((fast && !formed ? 2 * PACE : PACE) - speed) * (1 - Math.exp(-dt * 2.5));
    clock += dt * speed;
    if (formed && !shownAt) { shownAt = now; window.HeroWarmOK = true; }
    if (!watched && (formed || p > 0)) {
      watched = true;
      try { sessionStorage.setItem('rm-opening-seen', String(Date.now())); sessionStorage.removeItem(TRIES); } catch (e) { /* private mode */ }
    }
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
