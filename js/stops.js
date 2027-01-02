(() => {
  /* ---------- Soft stops ----------
   * The chapters play on the scroll, and people scrolled past the words without meaning to.
   * Each scene says where its words are all up (`stops`, js/chapters.js and js/story.js); this
   * helps the page come to rest there, and never holds it:
   *
   *   Touch: while a finger is swiping, its speed says how far the page will coast. If that
   *   would carry it past the next text, one invisible mark is put there and the browser's
   *   own scroll snapping brings the coasting to rest on it; the next swipe goes on as usual.
   *   Slow scrolling never meets a mark: snapping is off except during such a swipe.
   *
   *   Mouse and trackpad: scrolling is left entirely alone. Once it has stopped between two
   *   texts, close before the next one, the page glides the rest of the way, in the direction
   *   it was going. Any input ends the glide at once. Longer passages without words (the
   *   headset, the stars) are left where they are.
   *
   *   Between the rests of chapters 04 to 06 the star dust glides (js/dust): a swipe or a scroll that has
   *   left one of them is carried on all the way to the next; half-way there is nothing to look at.
   */
  const root = document.documentElement;
  if (!root.classList.contains('has-story') || typeof ScrollTrigger === 'undefined') return;
  const touch = matchMedia('(hover: none) and (pointer: coarse)');
  const PINNED = ['bmw-chapter', 'chapter-bosch', 'chapter-beyond', 'chapter-work', 'chapter-education', 'chapter-now'];
  const REACH = 0.6;        // how far before a text the page may still glide on to it, in screens
  const ONWARD = 0.2;       // and of a way on which the star dust glides: once this part of it is behind, all of it
  const REST_MS = 200;      // no scrolling for this long: it has stopped
  const MIN_MOVE = 60;      // px; less than this wasn't going anywhere

  const maxScroll = () => ScrollTrigger.maxScroll(window);
  const pageTop = (el) => { let y = 0; for (let n = el; n; n = n.offsetParent) y += n.offsetTop; return y; };

  let zones = null;
  function measure() {
    const H = innerHeight, max = maxScroll(), out = [];
    for (const id of PINNED) {
      const section = document.getElementById(id), range = section?._sceneRange;
      if (!section?._stops || !range || !(range.end > range.start)) continue;
      const list = id === 'chapter-now' ? [...section._stops, ...(window.NowStops?.() || [])] : section._stops;
      const y = (t) => range.start + (range._unmap ? range._unmap(t) : t) * (range.end - range.start);
      // (dust: between these the star dust glides, js/dust: half of such a way is no place to stand)
      list.forEach(([a, b], i) => out.push([y(a), y(b), id === 'chapter-work' || id === 'chapter-education' || (id === 'chapter-now' && !i)]));
    }
    const contact = document.getElementById('chapter-contact'), said = contact && window.NowLastStop?.();
    if (said) { const y = pageTop(contact); out.push(said.map((u) => y + u * (max - y))); }
    // (round the car the lines have places of their own: js/bmw/boot.js)
    const drive = window.BMWDriveStops?.();
    if (drive) out.splice(0, out.length, ...out.filter(([a]) => a < drive.from || a > drive.to), ...drive.zones);
    out.push([max - H * 0.12, max]);
    return out.map(([a, b, dust]) => [Math.max(0, a), Math.min(max, b), dust]).filter(([a, b]) => b > a).sort((p, q) => p[0] - q[0]);
  }
  // where in its zone a text is stopped on: a little way in, so everything has settled
  const spot = ([a, b]) => Math.round(b >= maxScroll() - 1 ? b : a + Math.min((b - a) * 0.4, innerHeight * 0.3));
  // how far a page must get to be carried on to z, if it is the dust that leads there from the rest before
  const edge = (z, dir) => {
    const before = zones[zones.indexOf(z) - dir], [from, to] = dir > 0 ? [before?.[1], z[0]] : [before?.[0], z[1]];
    return z[2] && before?.[2] ? from + (to - from) * ONWARD : null;
  };

  /* ---- touch: a mark for a hard swipe to come to rest on ---- */
  const COAST_MS = 480;     // a swipe let go at v px/ms coasts about v * this (Chrome and Safari alike)
  const mark = document.createElement('div');
  mark.className = 'soft-stop';
  mark.setAttribute('aria-hidden', 'true');
  document.body.appendChild(mark);
  let marked = null, samples = [], movedAt = 0, free = 0, begun = null, hold = null;
  function setMark(y) {
    if (y === marked) return;
    marked = y;
    if (y !== null) mark.style.top = `${y}px`;
    root.classList.toggle('has-soft-stop', y !== null);
  }
  function aim(event) {
    if (event.touches.length !== 1 || !zones || busy()) { setMark(null); return; }
    const now = event.timeStamp;
    samples.push([now, event.touches[0].clientY]);
    while (samples.length > 2 && now - samples[0][0] > 90) samples.shift();
    movedAt = now;
    const [t0, y0] = samples[0], v = now > t0 ? (y0 - event.touches[0].clientY) / (now - t0) : 0;   // > 0: down the page
    const y = scrollY, end = y + v * COAST_MS;
    if (Math.abs(v) < 0.5) { setMark(null); return; }
    // the first text on the way, not counting the one the swipe began on. (One the finger itself has
    // just drawn in still counts while its place lies well ahead, out of the reach of the fast finger
    // before the mark is there: it used to be coasted past.)
    const ahead = Math.max(innerHeight * 0.12, Math.abs(v) * 50);
    const after = (y) => v > 0 ? zones.find((z) => z[0] > y + 4 || (z !== begun && spot(z) > y + ahead))
      : zones.filter((z) => z[1] < y - 4 || (z !== begun && spot(z) < y - ahead)).pop();
    let next = after(y);
    // (a busy page says late where it is: when the finger has already taken it past that text, it is
    // the one after, or the page was drawn back a little on letting go. A finger moves some 15 px
    // before the page goes with it.)
    const there = hold ? hold[0] + hold[1] - event.touches[0].clientY - Math.sign(v) * 15 : y;
    if (next && (there - spot(next)) * Math.sign(v) > 0) next = after(there);
    const at = next ? spot(next) : null;
    // (or one it would fall just short of)
    const passes = at !== null && (end - (edge(next, Math.sign(v)) ?? at - Math.sign(v) * innerHeight * 0.15)) * Math.sign(v) > 0;
    setMark(passes ? at : null);
  }
  addEventListener('touchstart', (event) => {
    samples = [];
    const y = scrollY;
    hold = event.touches.length === 1 ? [y, event.touches[0].clientY] : null;
    begun = zones?.find(([a, b]) => y >= a - 4 && y <= b + 4) || null;
    clearTimeout(free);
    setMark(null);
  }, { passive: true });
  addEventListener('touchmove', aim, { passive: true });
  addEventListener('touchend', (event) => {
    if (event.timeStamp - movedAt > 60) setMark(null);   // it was held still before letting go
  }, { passive: true });
  addEventListener('touchcancel', () => setMark(null), { passive: true });
  function pause() { cancel(); setMark(null); }          // (the dial moves the page itself)
  function refresh() { zones = measure(); }

  /* ---- mouse and trackpad: the last stretch of a scroll ---- */
  const busy = () => document.hidden || /\bis-(player|quick|court)-open\b/.test(root.className)
    || (window.SiteDial && window.SiteDial.state.owner !== 'page');
  let from = null, last = 0, dir = 0, byHand = false, timer = 0, frame = 0, look = 0;
  function cancel() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    clearTimeout(timer);
    cancelAnimationFrame(look);
    from = null;
  }
  function glide(to) {
    // (from where the page is when it sets off, which on a busy one is a moment later)
    let start = null, gap, ms, t0;
    const step = (now) => {
      if (start === null) { start = scrollY; gap = to - start; ms = Math.min(1100, 450 + Math.abs(gap) * 0.9); t0 = now; }
      const t = Math.min(1, Math.max(0, (now - t0) / ms));
      scrollTo(0, start + gap * (t * t * (3 - 2 * t)));
      frame = t < 1 ? requestAnimationFrame(step) : 0;
      if (!frame) byHand = false;
    };
    frame = requestAnimationFrame(step);
  }
  // (a busy page hears late that it is still being scrolled: two pictures on, it must be where it was)
  function check() {
    look = requestAnimationFrame(() => { look = requestAnimationFrame(rested); });
  }
  function rested() {
    const y = scrollY, moved = from === null ? 0 : Math.abs(y - from);
    from = null;
    if (!byHand || moved < MIN_MOVE || !dir || !zones || touch.matches || busy()) return;
    byHand = false;
    if (zones.some(([a, b]) => y >= a - 2 && y <= b + 2)) return;
    const next = dir > 0 ? zones.find(([a]) => a > y) : zones.filter(([, b]) => b < y).pop();
    if (!next) return;
    const on = edge(next, dir);
    if (Math.abs((dir > 0 ? next[0] : next[1]) - y) > innerHeight * REACH && (on === null || (y - on) * dir < 0)) return;
    glide(dir > 0 ? spot(next) : Math.round(Math.max(spot(next), next[1] - innerHeight * 0.3)));
  }
  addEventListener('scroll', () => {
    const y = scrollY;
    if (frame) { last = y; return; }
    if (from === null) from = last;
    if (y !== last) dir = Math.sign(y - last);
    last = y;
    if (marked !== null) { clearTimeout(free); free = setTimeout(() => setMark(null), 400); }   // arrived
    clearTimeout(timer);
    cancelAnimationFrame(look);
    timer = setTimeout(check, REST_MS);
  }, { passive: true });
  addEventListener('wheel', (event) => { if (event.ctrlKey) return; if (frame) cancel(); byHand = true; }, { passive: true });
  for (const type of ['pointerdown', 'touchstart', 'keydown']) {
    addEventListener(type, () => { if (frame) cancel(); byHand = false; }, { passive: true });
  }

  /* ---- the screen turned, or a window made another shape ----
   * Every chapter is so many screens long, so the same pixel of the page is another place then (a
   * phone turned in the lab stood at Contact). Where the visitor is, as a chapter and how far
   * through it, is noted before the page is measured again, and found again after. */
  const CHAPTERS = [...PINNED, 'chapter-contact'];
  const stage = document.querySelector('.chapter-zoom-bg');
  const shape = () => `${root.clientWidth} ${stage.clientHeight}`;
  let parts = [], shaped = '', seenY = 0, place = null, forget = 0;
  const bounds = ({ section, top, height }) => {
    const r = section._sceneRange;
    return r && r.end > r.start ? [r.start, r.end, r] : [top, top + height, null];
  };
  function note() {
    if (place || !parts.length || shape() === shaped) return;
    // (if nothing is measured again after all, the place is only good for now)
    forget = setTimeout(() => { place = null; shaped = shape(); seenY = scrollY; }, 2500);
    const part = parts.filter((p) => bounds(p)[0] <= seenY).pop();
    if (!part) { place = {}; return; }
    const [a, b, r] = bounds(part), p = Math.min(1, (seenY - a) / (b - a));
    place = { section: part.section, t: r?._remap ? r._remap(p) : p };
  }
  function find() {
    parts = CHAPTERS.map((id) => document.getElementById(id)).filter(Boolean)
      .map((section) => ({ section, top: pageTop(section), height: section.offsetHeight }));
    shaped = shape();
    const was = place;
    place = null;
    clearTimeout(forget);
    if (was?.section) {
      const [a, b, r] = bounds(parts.find((p) => p.section === was.section));
      scrollTo({ top: Math.round(a + (r?._unmap ? r._unmap(was.t) : was.t) * (b - a)), behavior: 'instant' });
      window.SceneKit?.settle();
    }
    seenY = scrollY;
  }
  // (turned back, a shorter page can say it has moved before it says it has turned)
  addEventListener('resize', note, { passive: true });
  addEventListener('scroll', () => { note(); if (!place) seenY = scrollY; }, { passive: true });
  // (a moment later: chapters 04 and 05 measure themselves on the same event, js/story.js)
  ScrollTrigger.addEventListener('refresh', () => queueMicrotask(() => { find(); refresh(); }));
  touch.addEventListener('change', refresh);
  if (ScrollTrigger.getAll().length) { refresh(); find(); }
  window.SoftStops = { pause, refresh, get zones() { return zones; }, spot };
})();
