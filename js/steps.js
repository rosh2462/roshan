(() => {
  /* ---------- The page as a row of steps ----------
   * Each step is a finished picture with its words; it stands for a while as the page is scrolled on, and then the way to
   * the next one is scrolled through. The visitor scrolls as far and as fast as they like: the browser does it, with a
   * little help to come to rest where there is something to read ("Soft stops", below).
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
   *   6  Not ready? It says so (Stills.scene(name, () => ready), js/stills.js), and the page moves over its stills there
   *      meanwhile, under the words; x never waits.
   *   7  near(true) is some three steps before: make it, in pieces, in pauses. near(false): let go of what is large.
   */
  const root = document.documentElement;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || (!window.STEPS_BARE && (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined'))) return;

  /* far: how long the way to it is, in screens; rest: for how long it then stands, finished and readable, while the page
     is scrolled on. words: what can be read there (for the keyboard, and for find in page). land: which of its steps the
     dial and a link lead to, where that isn't the first. dust: half-way to it there is nothing to look at but star dust.
     (A rest and the way after it are never less than one screen together: the stills lie one under the other.) */
  const CHAPTERS = [
    { id: 'hero', steps: [{ name: 'Name', rest: 0.1, words: '.hero-inner, .scroll-hint' }] },
    { id: 'bmw-chapter', steps: [
      { name: 'BMW', far: 1.6, rest: 0.9, words: '.slate' },
      { name: 'Shaders', far: 1.1, rest: 0.7, words: '.moment:nth-child(1)' },
      { name: 'Assets', far: 0.7, rest: 0.5, words: '.moment:nth-child(2)' },
      { name: 'Sound', far: 0.95, rest: 0.4, words: '.moment:nth-child(3)' }] },
    { id: 'chapter-bosch', steps: [
      { name: 'Bosch', far: 1.5, rest: 0.75, words: '.slate' },
      { name: 'Frontend', far: 0.7, rest: 0.5, words: '.contrib-list li:nth-child(1)' },
      { name: 'APIs', far: 0.5, rest: 0.5, words: '.contrib-list li:nth-child(2)' },
      { name: 'Integration', far: 0.5, rest: 0.5, words: '.contrib-list li:nth-child(3)' }] },
    { id: 'chapter-beyond', land: 1, steps: [
      { name: 'Stars', far: 1.8, rest: 0.5 },
      { name: 'Portrait', far: 1.7, rest: 0.9, words: '.reveal, .toolkit-marquee' },
      { name: 'Lab: Blender', far: 0.6, rest: 0.6, words: '.console-beat:nth-child(1), .console-kicker, .console-role' },
      { name: 'Lab: Unity', far: 0.45, rest: 0.65, words: '.console-beat:nth-child(2)' },
      { name: 'Lab: XR', far: 0.45, rest: 0.6, words: '.console-beat:nth-child(3)' }] },
    { id: 'chapter-work', steps: [
      { name: 'NeuroMaze', far: 2.1, rest: 0.4, words: '.slate, .game:nth-child(1)' },
      { name: 'Escape Quest', far: 0.7, rest: 0.4, dust: true, words: '.game:nth-child(2)' },
      { name: 'LoopShoot VR', far: 0.7, rest: 0.4, dust: true, words: '.game:nth-child(3)' }] },
    { id: 'chapter-education', steps: [{ name: 'Education', far: 0.85, rest: 0.7, dust: true, words: '.story-stage' }] },
    { id: 'chapter-now', steps: [
      { name: 'OVGU', far: 1.15, rest: 0.4, dust: true, words: '.slate' },
      { name: 'What it is', far: 0.7, rest: 0.4, words: '.moment' },
      { name: 'Printed with light', far: 0.7, rest: 0.3, words: '.now-light' },
      { name: 'You do it', far: 0.7, rest: 0.35, words: '.now-self' },
      { name: 'Why VR', far: 0.9, rest: 0.45, words: '.now-why, .now-last' }] },
    { id: 'chapter-contact', steps: [{ name: 'Contact', far: 1, rest: 0.12, words: '.story-stage' }] },
  ];
  const STIFF = 30;            // the picture follows the page on a spring that never swings: some 0.07 s behind it
  const GLIDE = 640;           // ms for a way on which the page is moved from here; a longer one takes longer:
  const LONGER = 260;          // so much more for each screen more

  /* ---- the row ---- */
  const list = [], chapters = new Map();
  let long = 0;
  for (const c of CHAPTERS) {
    const section = document.getElementById(c.id);
    if (!section) continue;
    const first = list.length;
    c.steps.forEach((step, i) => {
      if (list.length) long += step.far;
      // (from, to: where it stands; at: where in this the page comes to rest, a little way in, so that everything has settled)
      const from = long, to = (long += step.rest);
      list.push({ ...step, k: list.length, chapter: c.id, i, from, to, at: list.length ? from + Math.min(step.rest * 0.4, 0.3) : 0, section });
    });
    chapters.set(c.id, { id: c.id, section, first, land: first + (c.land || 0), n: c.steps.length, x: -Infinity, near: false, seen: false, scene: null });
  }
  const LAST = list.length - 1;
  const soft = (t) => t * (0.5 + 0.5 * t * (3 - 2 * t));
  const one = (k) => list[Math.max(0, Math.min(LAST, k))];     // (its places are in screens)
  list[LAST].at = list[LAST].to;
  root.classList.add('has-steps');
  const main = document.querySelector('main');
  main.style.setProperty('--steps', (long + 1).toFixed(4));
  for (const c of chapters.values()) {
    // (its stage stands from the last step of the chapter before to the first of the one after)
    c.section.style.setProperty('--in', one(c.first - 1).from.toFixed(4));
    c.section.style.setProperty('--out', one(c.first + c.n).to.toFixed(4));
    const link = c.section.querySelector('.scene-anchor');
    if (link) { link.style.top = `calc(${(one(c.land).at - one(c.first - 1).from).toFixed(4)} * var(--stage-h))`; link.style.margin = '0'; }
  }
  /* Frames: nothing of a chapter is fixed to the screen. What isn't in a chapter's own section stands in a frame, a
     piece of the page that reaches from the step where it is first seen to the step where it is last seen, with a stage
     in it that stands still all that way. The page itself brings it and takes it away, in the browser's own scrolling:
     however fast the page is thrown, whatever a clock still shows, and when no script runs for a second. */
  function pageFrame(from, to, z) {
    const box = document.createElement('div'), stage = document.createElement('div');
    box.className = 'step-frame'; stage.className = 'step-frame__stage'; stage.style.zIndex = z;
    box.setAttribute('aria-hidden', 'true');
    box.style.setProperty('--in', (Number.isInteger(from) ? one(from).from : along(from)).toFixed(4));
    box.style.setProperty('--out', (Number.isInteger(to) ? one(to).to : along(to)).toFixed(4));
    box.append(stage); main.append(box);
    return stage;
  }
  const row = document.createElement('div');
  row.className = 'step-row'; row.setAttribute('aria-hidden', 'true');
  main.append(row);

  let S = 1;                   // a stage's height in px: the same with the browser's bar shown or folded
  let top = 0;                 // (and where the row begins on the page: at its top)
  const measure = () => { S = row.offsetHeight || innerHeight; top = Math.round(row.getBoundingClientRect().top + scrollY); };
  measure();
  const spotOf = (k) => top + list[k].at * S;
  // a place of the page, px, as a place in the row (3: step 3 stands; 3.5: half-way from it to step 4), and back.
  // (A way begins and ends a little slower than its middle.)
  function rowAt(y) {
    const s = (y - top) / S;
    let k = 0;
    while (k < LAST && s >= list[k + 1].from) k++;
    if (k >= LAST || s <= list[k].to) return k;
    return k + soft((s - list[k].to) / (list[k + 1].from - list[k].to));
  }
  function along(r) {          // (in screens; only for places on a way)
    const k = Math.min(LAST - 1, Math.floor(r));
    let lo = 0, hi = 1;
    for (let i = 0; i < 22; i++) { const m = (lo + hi) / 2; if (soft(m) < r - k) lo = m; else hi = m; }
    return list[k].to + (list[k + 1].from - list[k].to) * lo;
  }
  function placeAt(r) {
    r = Math.max(0, Math.min(LAST, r));
    return top + (Number.isInteger(r) ? list[r].at : along(r)) * S;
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
      const k = Math.min(LAST - 1, Math.floor(rowAt(y))), lo = top + list[k].from * S, hi = top + list[k + 1].from * S;
      if (shown < lo || shown > hi) { shown = Math.max(lo, Math.min(hi, shown)); pace = 0; }
      if (Math.abs(shown - y) < 0.3 && Math.abs(pace) < 12) { shown = y; pace = 0; }
    }
    return shown;
  }
  function tell(now) {
    const r = rowAt(shown);
    for (const fn of followers) fn(shown, now);
    // (what is live now: the chapters of the two steps the page is between. All others are off; js/stills.js)
    const k = Math.min(LAST - 1, Math.floor(r)), on = r === k ? k : k + 1;
    for (const c of chapters.values()) c.section.classList.toggle('is-off', c.first > on || c.first + c.n <= k - (c.id === 'chapter-now' ? 1 : 0));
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
    tell(now);
    if (way || shown !== y || now - movedAt < 200) wake();
  }
  function wake() { if (!raf) raf = requestAnimationFrame(frame); }
  // at once, where the page is (after a jump, or when it was measured anew)
  function settle() { sudden = true; stamp = -1; y = Math.max(0, scrollY); place(); tell(stamp); }

  /* ---- moved from here: to a step, for a link, the keyboard's focus, a page that stopped just before one ---- */
  const hands = matchMedia('(hover: none) and (pointer: coarse)');
  const busy = () => document.hidden || /\bis-(player|quick|court)-open\b/.test(root.className);
  const dialled = () => window.SiteDial && window.SiteDial.state.owner !== 'page';
  let goal = null;             // the step the page is on its way to, if it is moved from here
  function travel(now) {
    way.t0 ??= now;
    const t = Math.min(1, (now - way.t0) / way.ms);
    y = way.from + (way.to - way.from) * (t * t * (3 - 2 * t));
    scrollTo(0, y);
    if (t >= 1) { y = way.to; stop(); }
  }
  function stop() { way = null; goal = null; }
  function go(k, how = 'glide', to = null) {
    k = Math.max(0, Math.min(LAST, k)); to ??= spotOf(k);
    stop(); setMark(null);
    if (how === 'jump') {
      scrollTo({ top: to, behavior: 'instant' });
      window.SceneKit?.settle ? window.SceneKit.settle() : settle();
      return;
    }
    const from = Math.max(0, scrollY), gap = Math.abs(to - from);
    if (gap < 1) return;
    goal = k;
    if (hands.matches) { scrollTo({ top: to, behavior: 'smooth' }); return; }
    way = { from, to, ms: Math.min(1300, GLIDE + LONGER * Math.max(0, gap / S - 1)), t0: null };
    movedAt = performance.now();
    wake();
  }

  /* ---- Soft stops ----
   * The page is scrolled by the visitor, as far and as fast as they like. People used to fly past the words without
   * meaning to; this helps the page come to rest where they are, and never holds it:
   *
   *   Touch: while a finger is swiping, its speed says how far the page will coast. If that would carry it past the next
   *   text, one invisible mark is put there and the browser's own scroll snapping brings the coasting to rest on it; the
   *   next swipe goes on as usual. Slow scrolling never meets a mark: snapping is off except during such a swipe.
   *
   *   Mouse and trackpad: scrolling is left entirely alone. Once it has stopped between two texts, close before the next
   *   one, the page glides the rest of the way, in the direction it was going. Any input ends the glide at once.
   *
   *   On a way of star dust (dust: true) a page that has stopped is carried on to the picture: half-way there is none. */
  const REACH = 0.6;           // how far before a text the page may still glide on to it, in screens
  const ONWARD = 0.2;          // and of a way of dust: once this part of it is behind, all of it
  const REST_MS = 200;         // no scrolling for this long: it has stopped
  const MIN_MOVE = 60;         // px; less than this wasn't going anywhere
  const COAST_MS = 480;        // a swipe let go at v px/ms coasts about v * this (Chrome and Safari alike)
  const first = (z) => top + z.from * S, end = (z) => top + z.to * S, spot = (z) => Math.round(top + z.at * S);
  // the text after (or before) a place, and how far a page must get to be carried on to it, if it is dust that leads there
  const onwards = (from, dir) => (dir > 0 ? list.find((z) => first(z) > from) : list.filter((z) => end(z) < from).pop());
  const edge = (z, dir) => {
    const before = list[z.k - dir];
    if (!before || !(dir > 0 ? z : before).dust) return null;
    const [a, b] = dir > 0 ? [end(before), first(z)] : [first(before), end(z)];
    return a + (b - a) * ONWARD;
  };

  const mark = document.createElement('div');
  mark.className = 'soft-stop'; mark.setAttribute('aria-hidden', 'true');
  document.body.append(mark);
  let marked = null, samples = [], swiped = 0, free = 0, begun = null, hold = null, finger = false;
  function setMark(to) {
    if (to === marked) return;
    marked = to;
    if (to !== null) mark.style.top = `${to}px`;
    root.classList.toggle('has-soft-stop', to !== null);
  }
  function aim(event) {
    if (event.touches.length !== 1 || busy() || dialled()) { setMark(null); return; }
    const now = event.timeStamp, hand = event.touches[0].clientY;
    samples.push([now, hand]);
    while (samples.length > 2 && now - samples[0][0] > 90) samples.shift();
    swiped = now;
    const [t0, y0] = samples[0], v = now > t0 ? (y0 - hand) / (now - t0) : 0, dir = Math.sign(v);   // > 0: down the page
    if (Math.abs(v) < 0.5) { setMark(null); return; }
    const from = scrollY, coast = from + v * COAST_MS;
    // the first text on the way, not counting the one the swipe began on. (One the finger itself has just drawn in still
    // counts while its place lies well ahead, out of the reach of the fast finger before the mark is there.)
    const ahead = Math.max(innerHeight * 0.12, Math.abs(v) * 50);
    const after = (y) => dir > 0 ? list.find((z) => first(z) > y + 4 || (z !== begun && spot(z) > y + ahead))
      : list.filter((z) => end(z) < y - 4 || (z !== begun && spot(z) < y - ahead)).pop();
    let next = after(from);
    // (a busy page says late where it is: when the finger has already taken it past that text, it is the one after, or the
    // page was drawn back a little on letting go. A finger moves some 15 px before the page goes with it.)
    const there = hold ? hold[0] + hold[1] - hand - dir * 15 : from;
    if (next && (there - spot(next)) * dir > 0) next = after(there);
    const to = next ? spot(next) : null;
    // (or one it would fall just short of)
    setMark(to !== null && (coast - (edge(next, dir) ?? to - dir * innerHeight * 0.15)) * dir > 0 ? to : null);
  }
  addEventListener('touchstart', (event) => {
    finger = true; samples = [];
    const from = scrollY;
    hold = event.touches.length === 1 ? [from, event.touches[0].clientY] : null;
    begun = list.find((z) => from >= first(z) - 4 && from <= end(z) + 4) || null;
    clearTimeout(free); setMark(null);
    stop(); wake();
  }, { passive: true });
  addEventListener('touchmove', aim, { passive: true });
  for (const type of ['touchend', 'touchcancel']) {
    addEventListener(type, (event) => {
      finger = event.touches.length > 0;
      if (type === 'touchcancel' || event.timeStamp - swiped > 60) setMark(null);   // (it was held still before letting go)
      watch();
    }, { passive: true });
  }

  let began = null, before = scrollY, heading = 0, byHand = false, timer = 0;
  function watch() { clearTimeout(timer); timer = setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(rested)), REST_MS); }
  function rested() {
    if (finger || way || performance.now() - movedAt < REST_MS - 20) return;   // (a busy page hears late that it is still being scrolled)
    const now = scrollY, moved = began === null ? 0 : Math.abs(now - began), wheel = byHand;
    began = null; goal = null; byHand = false;
    setMark(null);
    keep(nearest(now));
    if (window.Steps.hold || busy() || dialled() || !heading || (window.visualViewport?.scale || 1) > 1.02) return;
    if (list.some((z) => now >= first(z) - 2 && now <= end(z) + 2)) return;
    const k = Math.floor(rowAt(now)), ahead = list[heading > 0 ? k + 1 : k], on = ahead && edge(ahead, heading);
    if (on !== null && ahead) {
      const to = (now - on) * heading >= 0 ? ahead : list[ahead.k - heading];
      if (hands.matches || wheel) go(to.k);
      return;
    }
    if (hands.matches || !wheel || moved < MIN_MOVE || !ahead) return;
    if (Math.abs((heading > 0 ? first(ahead) : end(ahead)) - now) > innerHeight * REACH) return;
    go(ahead.k, 'glide', heading > 0 ? spot(ahead) : Math.round(Math.max(spot(ahead), end(ahead) - innerHeight * 0.3)));
  }
  addEventListener('scroll', () => {
    movedAt = performance.now();
    const now = scrollY;
    if (way) { before = now; return; }
    began ??= before;
    if (now !== before) heading = Math.sign(now - before);
    before = now;
    if (marked !== null) { clearTimeout(free); free = setTimeout(() => setMark(null), 400); }   // (arrived)
    wake(); watch();
  }, { passive: true });
  addEventListener('wheel', (event) => { if (event.ctrlKey) return; stop(); byHand = true; }, { passive: true });
  for (const type of ['pointerdown', 'keydown']) addEventListener(type, () => { if (way) stop(); byHand = false; }, { passive: true });

  // (loaded again, the page goes on at this step: index.html)
  function keep(k) { try { sessionStorage.setItem('rm-step', k); } catch (e) { /* refused: it begins at the top */ } }
  addEventListener('pagehide', () => keep(nearest(scrollY)));
  document.addEventListener('visibilitychange', () => { if (document.hidden) keep(nearest(scrollY)); });
  // (find in page shows a chapter, not the line in it: the step that has the words it marked. What a hand marks stays where it is)
  let pressed = -1e9;
  for (const type of ['pointerdown', 'pointerup']) addEventListener(type, () => { pressed = performance.now(); }, { passive: true, capture: true });
  document.addEventListener('selectionchange', () => {
    const sel = getSelection(), node = !sel.isCollapsed && sel.anchorNode;
    const k = node && performance.now() - pressed > 1000 && String(sel).length < 120 && !busy() ? stepOf(node.parentElement) : -1;
    if (k >= 0 && k !== (goal ?? nearest(scrollY))) go(k, Math.abs(k - nearest(scrollY)) < 2 ? 'glide' : 'jump');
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
    scrollTo({ top: placeAt(r), behavior: 'instant' });
    settle();
  }
  addEventListener('resize', reshape, { passive: true });
  if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.addEventListener('refresh', () => { reshape(); settle(); });

  window.Steps = {
    list, last: LAST, frame: pageFrame, first: (id) => chapters.get(id).first, time: frameTime, place, rowAt, placeAt, go, settle, measure,
    get y() { return shown; },
    get at() { return rowAt(shown); },
    get goal() { return goal ?? nearest(y); },   // (the step the page is on its way to, or is nearest to)
    get screen() { return S; },
    chapter: (id) => chapters.get(id),
    /* A chapter's scene: { near(on), show(on), draw(x, now) }. near: it is worth making (or letting go); show: may
       anything of it be seen; draw: exactly this moment, whatever was drawn before. */
    scene(id, scene) { const c = chapters.get(id); c.scene = scene; c.near = c.seen = false; c.again = true; wake(); return () => { if (c.scene === scene) c.scene = null; }; },
    hold: false,               // (for films and pictures: it may stand between two steps)
    follow(fn) { followers.push(fn); return () => followers.splice(followers.indexOf(fn), 1); },
    pause() { stop(); setMark(null); },   // (the dial moves the page itself)
    /* A scene's own clock, made from the row: [[x, moment], ..], straight from one to the next. */
    table(points) {
      const through = (v, a, b) => { let i = 1; while (i < points.length - 1 && v > points[i][a]) i++; const p = points[i - 1], q = points[i], d = q[a] - p[a]; return d ? p[b] + (q[b] - p[b]) * Math.min(1, Math.max(0, (v - p[a]) / d)) : q[b]; };
      return { at: (x) => through(x, 0, 1), when: (t) => through(t, 1, 0) };
    },
  };
  if (window.StepsBack) { go(window.StepsBack, 'jump'); root.classList.remove('is-coming-back'); }
  wake();
})();
