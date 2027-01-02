(() => {
  /* ---------- One swipe, one step ----------
   * The page is a row of steps. Each is a finished picture with its words, and has one place on the
   * page; the browser's own scroll snapping brings every swipe to rest on the next one, soft or hard
   * (css/style.css, "Steps"). Nothing here ever holds a finger up: the page is scrolled by the browser.
   *
   *   Touch     the browser scrolls and comes to rest by itself. This only takes the marks away that are
   *             behind a swipe (the one it began on, and the one a swipe before it was still on its way to),
   *             so that a swipe with hardly any speed gets there too, and every quick one counts.
   *   Wheel     one turn of a wheel, one push on a trackpad: the next step. Its run-out is ignored.
   *   Keys      arrows, space, page up and down: the next step. Home and End: the first, the last.
   *   The rest  (the dial, a link, find in page, a focused link): the page ends on a step, always.
   *
   * What is on the screen depends on one number, the page's place, and it is the same for every chapter.
   *
   * What a chapter's scene agrees to (Steps.scene(id, { near, show, draw }), or Steps.follow for an old one):
   *   1  A chapter with N steps (CHAPTERS, below) gets one number, x: 0 at its first step, 1 at its second ..
   *      N - 1 at its last. From -1 to 0 it comes, while the chapter before it goes; from N - 1 to N it goes.
   *   2  draw(x) draws that moment, whole, whatever was drawn before: from any x to any other in the next picture.
   *      No clock of its own for anything the page's place decides, no longest speed, no waiting. (What moves by
   *      itself at rest may: dust, a light. It must look right from any moment on.)
   *   3  At every whole x there is a finished picture with its words, all of them readable, nothing half-way.
   *      Words are up by 0.25 before their step and gone by 0.3 after it, so that two are never up at once.
   *   4  At x <= -1 and x >= N nothing of it is seen: show(false) has hidden it. Nothing of it may hang on the
   *      body, or on another chapter's stage.
   *   5  Between two chapters both stages stand on the screen, the later one on top. On x from -1 to 0 the later
   *      one decides what is seen of the earlier one; at 0 it covers the whole screen with a ground of its own
   *      (the stage below it leaves from there on).
   *   6  Not ready? Then the words and a quiet ground, and the picture comes up when it is there; x never waits.
   *   7  near(true) is some three steps before: make it, in pieces, in pauses. near(false): let go of what is large.
   */
  const root = document.documentElement;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || (!window.STEPS_BARE && (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined'))) return;

  /* far: how long the way to it is, in screens. The ways on which much happens are a little longer.
     words: what can be read there (for the keyboard, and for find in page). */
  const CHAPTERS = [
    { id: 'hero', steps: [{ name: 'Name', words: '.hero-inner, .scroll-hint' }] },
    { id: 'bmw-chapter', steps: [
      { name: 'BMW', far: 1.35, words: '.slate' },
      { name: 'Shaders', words: '.moment:nth-child(1)' },
      { name: 'Assets', words: '.moment:nth-child(2)' },
      { name: 'Sound', words: '.moment:nth-child(3)' }] },
    { id: 'chapter-bosch', steps: [
      { name: 'Bosch', far: 1.15, words: '.slate' },
      { name: 'Frontend', words: '.contrib-list li:nth-child(1)' },
      { name: 'APIs', far: 0.75, words: '.contrib-list li:nth-child(2)' },
      { name: 'Integration', far: 0.75, words: '.contrib-list li:nth-child(3)' }] },
    { id: 'chapter-beyond', steps: [
      { name: 'Portrait', far: 1.15, words: '.reveal, .toolkit-marquee' },
      { name: 'Lab: Blender', words: '.console-beat:nth-child(1), .console-kicker, .console-role' },
      { name: 'Lab: Unity', words: '.console-beat:nth-child(2)' },
      { name: 'Lab: XR', words: '.console-beat:nth-child(3)' }] },
    { id: 'chapter-work', steps: [
      { name: 'NeuroMaze', far: 1.15, words: '.slate, .game:nth-child(1)' },
      { name: 'Escape Quest', words: '.game:nth-child(2)' },
      { name: 'LoopShoot VR', words: '.game:nth-child(3)' }] },
    { id: 'chapter-education', steps: [{ name: 'Education', far: 1, words: '.story-stage' }] },
    { id: 'chapter-now', steps: [
      { name: 'OVGU', far: 1, words: '.slate' },
      { name: 'What it is', words: '.moment' },
      { name: 'Printed with light', far: 1, words: '.now-light' },
      { name: 'You do it', far: 0.75, words: '.now-self' },
      { name: 'Why VR', far: 1, words: '.now-why, .now-last' }] },
    { id: 'chapter-contact', steps: [{ name: 'Contact', far: 1, words: '.story-stage' }] },
  ];
  const FAR = 0.85;            // screens from one step to the next, where nothing else is said
  const STIFF = 30;            // the picture follows the page on a spring that never swings: some 0.07 s behind it
  const HAND = 14;             // px a finger must go before it is a swipe
  const GLIDE = 640;           // ms for a way that is moved by the wheel or a key; a longer one takes longer:
  const LONGER = 260;          // so much more for each screen more
  const REST_MS = 130;         // no scrolling for so long: the page stands

  /* ---- the row ---- */
  const list = [], chapters = new Map();
  let long = 0;
  for (const c of CHAPTERS) {
    const section = document.getElementById(c.id);
    if (!section) continue;
    const first = list.length;
    c.steps.forEach((step, i) => {
      if (list.length) long += step.far ?? FAR;
      list.push({ ...step, k: list.length, chapter: c.id, i, at: long, section });
    });
    chapters.set(c.id, { id: c.id, section, first, n: c.steps.length, x: -Infinity, near: false, seen: false, scene: null });
  }
  const LAST = list.length - 1;
  const at = (k) => list[Math.max(0, Math.min(LAST, k))].at;   // (in screens)
  root.classList.add('has-steps');
  const main = document.querySelector('main');
  main.style.setProperty('--steps', (long + 1).toFixed(4));
  for (const c of chapters.values()) {
    // (its stage stands from the last step of the chapter before to the first of the one after)
    c.section.style.setProperty('--in', at(c.first - 1).toFixed(4));
    c.section.style.setProperty('--out', at(c.first + c.n).toFixed(4));
    const link = c.section.querySelector('.scene-anchor');
    if (link) { link.style.top = `calc(${(at(c.first) - at(c.first - 1)).toFixed(4)} * var(--stage-h))`; link.style.margin = '0'; }
  }
  /* Frames: nothing of a chapter is fixed to the screen. What isn't in a chapter's own section stands in a frame, a
     piece of the page that reaches from the step where it is first seen to the step where it is last seen, with a stage
     in it that stands still all that way. The page itself brings it and takes it away, in the browser's own scrolling:
     however fast the page is thrown, whatever a clock still shows, and when no script runs for a second. */
  function pageFrame(from, to, z) {
    const box = document.createElement('div'), stage = document.createElement('div');
    box.className = 'step-frame'; stage.className = 'step-frame__stage'; stage.style.zIndex = z;
    box.setAttribute('aria-hidden', 'true');
    const spot = (r) => { const k = Math.min(LAST - 1, Math.floor(r)); return (at(k) + (at(k + 1) - at(k)) * (r - k)).toFixed(4); };
    box.style.setProperty('--in', spot(from)); box.style.setProperty('--out', spot(to));
    box.append(stage); main.append(box);
    return stage;
  }
  /* Under everything lies the page as it would be without any script: a column with the finished picture of each step at
     its place. A live chapter lies over it only where it belongs. So when the page is thrown somewhere faster than
     anything can be drawn there (or the script stands still, or the 3D isn't loaded yet), the right picture is there. */
  const column = document.createElement('div'); column.className = 'step-stills'; column.setAttribute('aria-hidden', 'true');
  const stills = list.map((step) => { const el = document.createElement('img'); el.alt = ''; el.decoding = 'async'; el.loading = step.k < 3 ? 'eager' : 'lazy'; el.src = `assets/stills/${String(step.k).padStart(2, '0')}.webp`; el.style.setProperty('--at', step.at.toFixed(4)); column.append(el); return el; });
  main.prepend(column);
  const row = document.createElement('div');
  row.className = 'step-marks'; row.setAttribute('aria-hidden', 'true');
  const marks = list.map((step) => { const el = document.createElement('i'); el.style.setProperty('--at', step.at.toFixed(4)); row.append(el); return el; });
  main.append(row);

  let S = 1;                   // a stage's height in px: the same with the browser's bar shown or folded
  let top = 0;                 // (and where the row begins on the page: at its top)
  const measure = () => { S = row.offsetHeight || innerHeight; top = Math.round(row.getBoundingClientRect().top + scrollY); };
  measure();
  const spotOf = (k) => top + list[k].at * S;
  // a place of the page, px, as a place in the row (3.5: half-way from step 3 to step 4), and back
  function rowAt(y) {
    const s = (y - top) / S;
    if (s <= 0) return 0;
    let k = 0;
    while (k < LAST && s >= list[k + 1].at) k++;
    return k >= LAST ? LAST : k + (s - list[k].at) / (list[k + 1].at - list[k].at);
  }
  function placeAt(r) {
    const k = Math.max(0, Math.min(LAST - 1, Math.floor(r)));
    return top + (list[k].at + (list[k + 1].at - list[k].at) * (Math.max(0, Math.min(LAST, r)) - k)) * S;
  }
  const nearest = (y) => Math.round(rowAt(y));

  /* ---- the one clock: where the page is ---- */
  let y = Math.max(0, scrollY), shown = y, pace = 0, stamp = -1, last = 0, raf = 0, movedAt = -1e9, sudden = false;
  let way = null;              // (a way on which the page is moved from here: wheel, keys)
  const followers = [];        // called once for each picture while anything moves: (place in px, time)
  const frameTime = () => document.timeline?.currentTime ?? performance.now();   // (the same for all that is drawn in one picture)
  function place(now = frameTime()) {
    if (now === stamp) return shown;
    stamp = now;
    const dt = Math.min(0.1, Math.max(0, (now - last) / 1000)); last = Math.max(last, now);
    if (way) travel(now);
    else y = Math.max(0, scrollY);
    const far = Math.abs(y - shown);
    if (sudden || far > 2.2 * S) { shown = y; pace = 0; sudden = false; } else if (dt) {
      const gap = shown - y, e = Math.exp(-STIFF * dt), c = (pace + STIFF * gap) * dt;
      shown = y + (gap + c) * e; pace = (pace - STIFF * c) * e;
      // (and never in another passage than the page itself: between the same two steps, so no chapter is drawn that the page has left)
      const k = Math.min(LAST - 1, Math.floor(rowAt(y))), lo = spotOf(k), hi = spotOf(k + 1);
      if (shown < lo || shown > hi) { shown = Math.max(lo, Math.min(hi, shown)); pace = 0; }
      if (Math.abs(shown - y) < 0.3 && Math.abs(pace) < 12) { shown = y; pace = 0; }
    }
    return shown;
  }
  function tell(now) {
    const r = rowAt(shown);
    for (const fn of followers) fn(shown, now);
    // (what is live now: the chapters of the two steps the page is between. All others are off, and there the stills show)
    const k = Math.min(LAST - 1, Math.floor(r)), on = r === k ? k : k + 1;
    for (const c of chapters.values()) c.section.classList.toggle('is-off', c.first > on || c.first + c.n <= k - (c.id === 'chapter-now' ? 1 : 0));
    stills.forEach((el, i) => { el.style.visibility = i === k || i === k + 1 ? 'hidden' : ''; });
    for (const c of chapters.values()) {
      const x = r - c.first, near = x > -3 && x < c.n + 1.5, seen = x > -1 && x < c.n, was = c.x;
      c.x = x;
      if (!c.scene) continue;
      if (near !== c.near) { c.near = near; c.scene.near?.(near); }
      if (seen !== c.seen) { c.seen = seen; c.scene.show?.(seen); }
      if (seen && (x !== was || c.again)) { c.again = false; c.scene.draw?.(x, now); }
    }
  }
  function frame(now) {
    raf = 0;
    place(now);
    note(now);
    tell(now);
    calm++;
    if (way || finger || timer || shown !== y || now - movedAt < 200) wake();
  }
  function wake() { if (!raf) raf = requestAnimationFrame(frame); }
  // at once, where the page is (after a jump, or when it was measured anew)
  function settle() { sudden = true; stamp = -1; y = Math.max(0, scrollY); place(); tell(stamp); }

  /* ---- moved from here: a wheel, a key, a page that stands between two steps ---- */
  const hands = matchMedia('(hover: none) and (pointer: coarse)');
  const busy = () => document.hidden || /\bis-(player|quick|court)-open\b/.test(root.className);
  const dialled = () => window.SiteDial && window.SiteDial.state.owner !== 'page';
  let goal = null;             // the step the page is on its way to (by hand, or from here)
  const steer = (on) => root.classList.toggle('is-steered', on);
  function travel(now) {
    way.t0 ??= now;
    const t = Math.min(1, (now - way.t0) / way.ms), g = way.to - way.from, u = way.speed * way.ms;
    // (a cubic from its place and speed to the step, at rest: it sets off at once and lands softly)
    y = way.from + g * (t * t * (3 - 2 * t)) + u * (t * (1 - t) * (1 - t));
    way.now = (g * 6 * t * (1 - t) + u * (1 - t) * (1 - 3 * t)) / way.ms;
    scrollTo(0, y);
    if (t >= 1) { y = way.to; way = null; goal = null; steer(false); }
  }
  function stop() { if (!way) return; way = null; steer(false); }
  function go(k, how = 'glide') {
    k = Math.max(0, Math.min(LAST, k));
    const to = spotOf(k);
    if (how === 'jump') {
      way = null; goal = null; steer(false);
      scrollTo({ top: to, behavior: 'instant' });
      window.SceneKit?.settle ? window.SceneKit.settle() : settle();
      return;
    }
    goal = k;
    // (on a phone the browser does it, with its marks on: nothing is switched under a finger there)
    if (hands.matches) { allow(0); scrollTo({ top: to, behavior: 'smooth' }); return; }
    const from = way ? y : Math.max(0, scrollY), gap = to - from;
    if (Math.abs(gap) < 1) { goal = null; return; }
    const ms = Math.min(1100, GLIDE + LONGER * Math.max(0, Math.abs(gap) / S - FAR));
    // (it never stands still first: a wheel that is turned moves the page in the very next picture)
    const least = gap / ms, speed = way && Math.sign(way.now) === Math.sign(gap) ? Math.sign(gap) * Math.min(Math.abs(3 * gap / ms), Math.max(Math.abs(way.now), Math.abs(least))) : least;
    way = { from, to, ms, speed, now: speed, t0: null };
    steer(true);
    movedAt = performance.now();
    wake();
  }
  const next = (dir) => go((goal ?? (Math.abs(rowAt(scrollY) - nearest(scrollY)) < 0.02 ? nearest(scrollY) : dir > 0 ? Math.floor(rowAt(scrollY)) : Math.ceil(rowAt(scrollY)))) + dir);

  /* ---- touch ---- */
  let finger = null, off = 0;
  // the marks a swipe in this direction may come to rest on: those ahead of the step it began on
  // (only once the page moves under the finger: before that the browser would jump to the nearest mark that is left)
  let begun = 0;
  // (a busy page is told late of a finger. So the step a swipe begins on is the one the page was on, or on its way
  // to, when the finger came down, not when this hears of it)
  const trail = [];
  function note(t) { trail.push([t, goal, scrollY]); if (trail.length > 90) trail.splice(0, 30); }
  function stepAt(t) {
    let i = trail.length - 1;
    while (i > 0 && trail[i][0] > t + 1) i--;
    return i < 0 || performance.now() - t < 40 ? goal ?? nearest(scrollY) : trail[i][1] ?? nearest(trail[i][2]);
  }
  function allow(dir) {
    if (dir === off && allow.from === begun) return;
    off = dir; allow.from = begun;
    marks.forEach((el, k) => el.classList.toggle('is-off', dir > 0 ? k <= begun && k < LAST : dir < 0 ? k >= begun && k > 0 : false));
  }
  addEventListener('touchstart', (event) => {
    if (event.touches.length !== 1 || event.target.closest?.('.dial')) { finger = null; return; }
    const p = event.touches[0].clientY;
    // (touched while it is still on its way: it is on that step already, as far as the next swipe goes)
    begun = stepAt(event.timeStamp);
    finger = { start: p, far: p };
    touched = true;
    stop();
    wake();
  }, { passive: true });
  addEventListener('touchmove', (event) => {
    if (!finger || event.touches.length !== 1) return;
    const p = event.touches[0].clientY, gone = finger.start - p, dir = Math.sign(gone);
    // (the farthest it has been, and has it turned back since?)
    if (!dir || (finger.far - p) * dir > 0 || Math.sign(finger.start - finger.far) !== dir) finger.far = p;
    const back = Math.abs(finger.far - p) > HAND;
    finger.dir = Math.abs(gone) > HAND && !back ? dir : 0;
    if (finger.moves) allow(finger.dir);
  }, { passive: true });
  function lift(event) {
    if (!finger) return;
    const { dir } = finger;
    finger = null;
    if (dir !== undefined) goal = dir ? Math.max(0, Math.min(LAST, begun + dir)) : null;   // (dir undefined: only touched, it goes on to where it was going)
    note(event.timeStamp);
    watch();
  }
  addEventListener('touchend', (event) => { if (!event.touches.length) lift(event); }, { passive: true });
  addEventListener('touchcancel', (event) => { if (!event.touches.length) lift(event); }, { passive: true });

  /* ---- standing? then on a step, and all marks are back ---- */
  let timer = 0, tried = 0, calm = 0, touched = false;   // (calm: pictures shown since the page last moved)
  function watch() { clearTimeout(timer); timer = setTimeout(rested, REST_MS); wake(); }
  function rested() {
    timer = 0;
    if (finger || way) return;
    // (still moving; or the page was busy, and what happened meanwhile is only told after this)
    const stood = performance.now() - movedAt, now = scrollY, k = goal ?? nearest(now);
    if (stood < REST_MS - 10 || calm < 4) { watch(); return; }
    // (after a swipe the browser brings the page to the step by itself. If it isn't there yet, it was only held up)
    if (touched && Math.abs(now - spotOf(k)) >= 3 && (stood < 600 || calm < 12)) { watch(); return; }
    touched = false;
    if (window.Steps.hold || dialled() || busy() || (window.visualViewport?.scale || 1) > 1.02) { setTimeout(() => { if (!timer) rested(); }, 400); return; }
    steer(false);
    allow(0);
    if (Math.abs(now - spotOf(k)) < 3 || (k === LAST && now > spotOf(k)) || tried > 1) { goal = null; tried = 0; note(performance.now()); keep(k); return; }   // (never twice in vain)
    tried++;
    // (a browser that doesn't snap, or a jump from elsewhere)
    go(found() ?? k);
  }
  // (loaded again, the page goes on at this step: index.html)
  function keep(k) { try { sessionStorage.setItem('rm-step', k); } catch (e) { /* refused: it begins at the top */ } }
  addEventListener('pagehide', () => keep(goal ?? nearest(scrollY)));
  document.addEventListener('visibilitychange', () => { if (document.hidden) keep(goal ?? nearest(scrollY)); });
  // (find in page shows a chapter, not the line in it: the step that has the words it marked)
  function found() {
    const sel = getSelection?.(), node = sel && !sel.isCollapsed && sel.anchorNode, k = node ? stepOf(node.parentElement) : -1;
    return k >= 0 ? k : null;
  }
  // (the same for a find that leaves its words marked, as it does when its field is closed; what a hand marks stays where it is)
  let pressed = -1e9;
  for (const type of ['pointerdown', 'pointerup']) addEventListener(type, () => { pressed = performance.now(); }, { passive: true, capture: true });
  document.addEventListener('selectionchange', () => {
    const k = performance.now() - pressed > 1000 && String(getSelection()).length < 120 && !busy() ? found() : null;
    if (k !== null && k !== (goal ?? nearest(scrollY))) go(k, Math.abs(k - nearest(scrollY)) < 2 ? 'glide' : 'jump');
  });
  addEventListener('scroll', () => { movedAt = performance.now(); calm = 0; if (finger && !finger.moves) { finger.moves = true; allow(finger.dir || 0); } if (!way) { wake(); watch(); } }, { passive: true });

  /* ---- the wheel ----
   * A trackpad sends a push and then its run-out, a second and more of ever smaller moves; a wheel sends a few
   * equal notches. One push is one step. Another begins after a pause, when it gets stronger again in its
   * run-out, the other way round, or when somebody simply goes on turning. */
  const PAUSE = 150, AGAIN = 470;
  const push = { last: -1e9, at: -1e9, dir: 0, sum: 0, size: 0, top: 0, low: Infinity, out: false, done: false };
  function scrollsItself(el) {
    for (; el && el !== document.body && el.nodeType === 1; el = el.parentElement) {
      if (el.scrollHeight > el.clientHeight + 1 && /(auto|scroll)/.test(getComputedStyle(el).overflowY)) return true;
    }
    return false;
  }
  function onWheel(event) {
    if (event.defaultPrevented || event.ctrlKey || busy() || scrollsItself(event.target)) return;
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY) * 1.2) return;
    if (event.cancelable) event.preventDefault();
    const size = Math.abs(event.deltaY) * (event.deltaMode === 1 ? 20 : event.deltaMode === 2 ? innerHeight : 1), dir = Math.sign(event.deltaY), now = event.timeStamp;
    if (!size || dialled()) return;
    const pause = now - push.last > PAUSE;
    push.last = now;
    if (pause || (dir !== push.dir && size > 3)) Object.assign(push, { dir, sum: 0, size, top: 0, low: Infinity, out: false, done: false });
    push.sum += size;
    push.size += (size - push.size) * 0.5;
    push.top = Math.max(push.top, push.size);
    if (push.done && push.size < push.top * 0.55) push.out = true;
    if (push.out) push.low = Math.min(push.low, push.size);
    const since = now - push.at;
    const again = push.done && ((push.out && since > 200 && push.size > push.low * 1.9 + 3) || (!push.out && since > AGAIN));
    if (!again && (push.done || push.sum < 4)) return;
    Object.assign(push, { at: now, done: true, out: false, top: push.size, low: Infinity });
    next(dir);
  }
  addEventListener('wheel', onWheel, { passive: false });

  /* ---- keys ---- */
  const KEYS = { ArrowDown: 1, PageDown: 1, ' ': 1, Spacebar: 1, ArrowUp: -1, PageUp: -1 };
  addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || busy()) return;
    const el = event.target, tag = el?.tagName;
    if (el?.closest?.('.dial') || /^(INPUT|TEXTAREA|SELECT|VIDEO)$/.test(tag) || el?.isContentEditable) return;
    const space = event.key === ' ' || event.key === 'Spacebar';
    if (space && /^(BUTTON|A|SUMMARY)$/.test(tag)) return;
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      const k = event.key === 'Home' ? 0 : LAST;
      if (Math.abs(nearest(scrollY) - k) <= 1) go(k); else if (!window.SiteDial?.goToHash(k ? '#contact' : '#top', { source: 'keyboard' })) go(k, 'jump');
      return;
    }
    const dir = space && event.shiftKey ? -1 : KEYS[event.key];
    if (!dir || (event.shiftKey && !space)) return;
    event.preventDefault();
    // (held down: one after the other, each as the one before is nearly there)
    if (event.repeat && goal !== null && Math.abs(spotOf(goal) - y) > 0.3 * S) return;
    next(dir);
  });
  // Tab: to the step where what it has reached can be seen
  function stepOf(el) {
    const c = el && [...chapters.values()].find(({ section }) => section.contains(el));
    if (!c) return -1;
    for (let k = c.first; k < c.first + c.n; k++) if (list[k].words && [...c.section.querySelectorAll(list[k].words)].some((w) => w.contains(el))) return k;
    return -1;
  }
  addEventListener('focusin', (event) => {
    if (busy() || dialled() || !event.target.matches?.(':focus-visible')) return;
    const k = stepOf(event.target);
    if (k < 0 || k === (goal ?? nearest(scrollY))) return;
    go(k, Math.abs(k - nearest(scrollY)) < 2 ? 'glide' : 'jump');
  });

  /* ---- the screen turned, or a window made another shape: the same step again ----
   * (Where the visitor is is known as a place in the row, so it only has to be measured anew.) */
  let kept = null, unkeep = 0;
  function reshape() {
    const was = S, r = kept ?? rowAt(shown);
    measure();
    if (S === was) return;
    kept = r;
    clearTimeout(unkeep); unkeep = setTimeout(() => { kept = null; }, 1200);
    scrollTo({ top: placeAt(Math.round(r)), behavior: 'instant' });
    settle();
  }
  addEventListener('resize', reshape, { passive: true });
  if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.addEventListener('refresh', () => { reshape(); settle(); });
  window.visualViewport?.addEventListener('resize', () => steer(window.visualViewport.scale > 1.02 || Boolean(way)), { passive: true });   // (looked at through a magnifying glass: it goes where it is pushed)

  window.Steps = {
    list, last: LAST, frame: pageFrame, first: (id) => chapters.get(id).first, time: frameTime, place, rowAt, placeAt, go, next, settle, measure,
    get y() { return shown; },
    get at() { return rowAt(shown); },
    get screen() { return S; },
    chapter: (id) => chapters.get(id),
    /* A chapter's scene: { near(on), show(on), draw(x, now) }. near: it is worth making (or letting go); show: may
       anything of it be seen; draw: exactly this moment, whatever was drawn before. */
    scene(id, scene) { const c = chapters.get(id); c.scene = scene; c.near = c.seen = false; c.again = true; wake(); return () => { if (c.scene === scene) c.scene = null; }; },
    hold: false,               // (for films and pictures: it may stand between two steps)
    follow(fn) { followers.push(fn); return () => followers.splice(followers.indexOf(fn), 1); },
    // the dial moves the page itself, and lets go of it on a step
    pause() { way = null; goal = null; steer(true); watch(); },
    /* A scene's own clock, made from the row: [[x, moment], ..], straight from one to the next. */
    table(points) {
      const through = (v, a, b) => { let i = 1; while (i < points.length - 1 && v > points[i][a]) i++; const p = points[i - 1], q = points[i], d = q[a] - p[a]; return d ? p[b] + (q[b] - p[b]) * Math.min(1, Math.max(0, (v - p[a]) / d)) : q[b]; };
      return { at: (x) => through(x, 0, 1), when: (t) => through(t, 1, 0) };
    },
  };
  if (window.StepsBack) { go(window.StepsBack, 'jump'); root.classList.remove('is-coming-back'); }
  wake();
})();
