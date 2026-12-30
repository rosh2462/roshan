/* BMW -> Bosch: one camera move round the car and in to its display, in 3D (js/bmw/drive.js),
 * from the BMW chapter's picture to the Bosch chapter's, with the lines about the work on the way.
 * This decides when it is made ready and shown, sets the lines, and exchanges it for the chapters'
 * own pictures at either end, where they are the same. Without it (no WebGL 2, reduced motion,
 * opened from disk, a failed download) the chapters play on their own (js/chapters.js). */
(() => {
  const root = document.documentElement;
  const bmw = document.getElementById('bmw-chapter');
  const bosch = document.getElementById('chapter-bosch');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!bmw || !bosch || motion.matches || !window.BMWDriveLength) return;
  const carURL = new URL('../../assets/bmw-drive/car.glb?v=6', document.currentScript.src).href;
  const dummyURL = new URL('../../assets/bmw-drive/dummy.glb?v=1', document.currentScript.src).href;
  const displayURL = new URL('../../assets/bmw-drive/display.webp?v=1', document.currentScript.src).href;
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const state = window.BMWDriveState = {
    progress: 0, visible: false, ready: false, start: 0, end: 0,
    source: null, target: null, viewport: { width: innerWidth, height: innerHeight },
  };
  let experience, layer, source, target, canvas, loading = false, failed = false;
  // (the load under way; how often its download failed, and its graphics were taken away)
  let loads = 0, misses = 0, losses = 0;
  let sourceFrame, targetFrame, targetVeil;
  let layoutKey = '', deferEntry = false, fadeUntil = 0;
  // A late entry crossfades over the native scenes instead of being skipped,
  // as long as the camera is not on its way into the car already.
  const LATE_ENTRY_LIMIT = .8, LATE_FADE_MS = 450;
  // A little way into the BMW chapter, preparation stops waiting for scroll
  // pauses and takes the gaps between frames instead: a visitor scrolling
  // straight through would arrive first. (Not from the very first pixel: the
  // name is on its way to the headlamps then, and the smoke is starting.)
  const near = () => {
    const a = bmw._sceneRange;
    return Boolean(a && state.end > 0 && window.SceneKit
      && window.SceneKit.scrollPosition() > a.start + (state.start - a.start) * .18);
  };
  const style = (node, key, value) => {
    if (node.style[key] !== value) node.style[key] = value;
  };

  function ranges() {
    const a = bmw._sceneRange, b = bosch._sceneRange;
    if (!a || !b) return false;
    const from = window.BMWDriveFrom;
    state.start = a.start + (a.end - a.start) * (a._unmap ? a._unmap(from) : from);
    state.end = b.start + (b.end - b.start) * (b._unmap ? b._unmap(0.22) : 0.22);
    return state.end > state.start;
  }

  function clear() {
    state.visible = false;
    fadeUntil = 0;
    root.classList.remove('is-bmw-drive');
    layer?.classList.remove('is-active', 'is-late');
    experience?.setActive(false);
  }

  function fallback(error) {
    if (failed) return;
    failed = true;
    state.ready = false;
    clear();
    experience?.dispose();
    experience = null;
    layer?.remove();
    console.warn('BMW drive: keeping the pictures\' own transition.', error);
  }

  // The browser takes graphics back when memory is short, often while the visitor is away in
  // another app. That is no failure: the plain photo move plays meanwhile, and the drive is
  // made again in a quiet moment once the page is looked at. Twice at most, so that a phone
  // which really is short of memory is not asked for it over and over.
  function contextLost(event) {
    event.preventDefault();
    if (failed) return;
    if (++losses > 2) { fallback('WebGL context lost'); return; }
    loads++;   // (a load still under way was for the canvas that is gone)
    state.ready = false;
    clear();
    window.SoftStops?.refresh();
    experience?.dispose();
    layer?.remove();
    experience = layer = null;
    loading = deferEntry = false;
    layoutKey = '';
    again();
  }
  function again() {
    if (!losses || loading || failed || document.hidden) return;
    if (window.SceneIdle) window.SceneIdle.run(load, 300, 1500); else load();
  }

  const got = {};   // the downloads, once: the car, and the dummy head that sits in it
  const fetched = (url) => (got[url] ||= fetch(url).then((r) => { if (!r.ok) throw new Error(`${url}: ${r.status}`); return r.arrayBuffer(); })
    .catch((error) => { got[url] = null; throw error; }));
  const loadCar = () => Promise.all([fetched(carURL), fetched(dummyURL)]);
  // The picture on the display.
  const picture = async (url) => {
    const img = new Image();
    img.src = url;
    await img.decode();
    return img;
  };
  let display = null;
  async function loadDisplay() {
    if (display) return display;
    const img = await picture(displayURL), c = document.createElement('canvas');
    c.width = img.naturalWidth; c.height = img.naturalHeight;
    c.getContext('2d').drawImage(img, 0, 0);
    return (display = c);
  }

  function makeFrame(section, holder) {
    const frame = section.querySelector('.zoom-bg-image').cloneNode(true);
    frame.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
    const veil = section.querySelector('.reveal-veil').cloneNode(true);
    holder.replaceChildren(frame, veil);
    return [frame, veil];
  }

  function layout(force = false) {
    if (!layer || !bmw._photoBridgeLayout || !bosch._photoBridgeLayout) return;
    const a = bmw._photoBridgeLayout(), b = bosch._photoBridgeLayout();
    const key = JSON.stringify([a, b]);
    if (!force && key === layoutKey) return;
    layoutKey = key;
    state.source = a.rect;
    state.target = b.rect;
    state.sourceFrame = a.frame;
    state.targetFrame = b.frame;
    state.viewport = a.viewport;
    layer.style.width = `${a.viewport.width}px`;
    layer.style.height = `${a.viewport.height}px`;
    let sourceVeil;
    [sourceFrame, sourceVeil] = makeFrame(bmw, source);
    [targetFrame, targetVeil] = makeFrame(bosch, target);
    for (const [frame, pose] of [[sourceFrame, a], [targetFrame, b]]) {
      frame.style.transform = 'translate3d(0px, 0px, 0px) scale(0.84, 0.84)';
      frame.style.transformOrigin = pose.origin;
      frame.querySelector('.photo-plane').style.transform = 'translate3d(0px, 0px, 0px)';
    }
    // Always copy the settled endpoint, even when loading during a fast jump: the lamps on, and
    // nothing over the picture.
    sourceFrame.querySelectorAll('.lamp-spill,.lamp-lit').forEach((el) => el.remove());
    sourceVeil.remove();
    targetVeil.style.setProperty('--rr', '100%');
    targetFrame.querySelector('.cabin-near')?.remove();
    // the display is already on: it has been in sight through the windows
    targetFrame.querySelectorAll('.screen-on').forEach((el) => { el.style.opacity = '1'; el.style.visibility = 'inherit'; });
    if (experience) paint(experience.shown);
    experience?.resize();
  }

  // The lines about the work: each comes, stays and goes in its own stretch of the way
  // (`moments`, js/bmw/drive.js), its words a little after one another.
  let lines = null, dock = null, live = null;
  function makeWords(holder) {
    dock = bmw.querySelector('.slate-dock').cloneNode(true);
    const moments = bmw.querySelector('.moments').cloneNode(true);
    for (const el of [dock, ...moments.querySelectorAll('.moment > *')]) el.removeAttribute('style');
    dock.style.opacity = '1';
    holder.append(dock, moments);
    lines = [...moments.querySelectorAll('.moment')].map((el) => ({ el, words: [...el.children] }));
    const find = (name) => moments.querySelector(`[data-live="${name}"]`);
    live = { wind: find('wind'), layers: [...find('layers').children].reverse() };
  }
  const say = (node, words) => { if (node && node.textContent !== words) node.textContent = words; };
  function speak(u) {
    lines.forEach(({ el, words }, i) => {
      const [from, to] = experience.moments[i], long = to - from, shown = u > from && u < to;
      style(el, 'visibility', shown ? 'inherit' : 'hidden');
      if (!shown) return;
      words.forEach((word, k) => {
        const a = from + long * (.02 + .055 * k), come = smooth(a, a + long * .2, u), go = smooth(to - long * .2, to - long * .02, u);
        style(word, 'opacity', (come * (1 - go)).toFixed(3));
        style(word, 'transform', `translate3d(0, ${((1 - come) * 26 - go * 16).toFixed(2)}px, 0)`);
      });
    });
    // (each layer's name lights up as that layer comes over the car)
    if (u > .18 && u < .37) experience.laid(u).forEach((k, i) => style(live.layers[i], 'opacity', (.42 + .58 * k).toFixed(3)));
    // (how fast the wind is just now)
    if (u > .65 && u < .79) say(live.wind, String(Math.round(experience.wind(u))));
    // (on a low screen the dummy head passes where the chapter's name stands: it makes way)
    const past = innerHeight < 480 ? smooth(.950, .956, u) * (1 - smooth(.972, .977, u)) : 0;
    style(dock, 'opacity', ((1 - smooth(.985, .994, u)) * (1 - past)).toFixed(3));
  }
  // Where each line is fully up, in pixels of the page (js/stops.js).
  window.BMWDriveStops = () => {
    if (!state.ready || failed || !ranges()) return null;
    const y = (u) => state.start + (state.end - state.start) * experience.when(u);
    return { from: state.start, to: state.end, zones: experience.moments.map(([from, to, , rest]) => (rest || [from + (to - from) * .34, to - (to - from) * .24]).map(y)) };
  };

  // The chapters' own pictures, only at the very ends: they are of this same 3D car, seen from
  // the same place, so nothing is seen to change.
  function paint(t) {
    if (!experience?.moments) return;
    const u = experience.place;
    speak(u);
    const out = 1 - smooth(.002, .018, u), into = smooth(.9925, .998, u);
    style(source, 'opacity', out.toFixed(3));
    // (there a little ahead of time, as good as invisible, so that it is drawn when it is needed)
    style(target, 'opacity', Math.max(into, u > .9 ? .002 : 0).toFixed(3));
    // (the canvas lies under them and stays: faded as well, the picture would dip in between)
    style(canvas, 'opacity', out < 1 && into < 1 ? '1' : '0');
    style(source, 'visibility', out > 0 ? 'inherit' : 'hidden');
    style(target, 'visibility', u > .9 ? 'inherit' : 'hidden');
  }

  // The Bosch chapter's picture is large, and a browser unpacks a picture where it is first shown:
  // that was at the very moment it takes over from the 3D car. Shown here for a moment, as good as
  // invisible, while nothing moves.
  async function unpack() {
    const url = /url\(["']?(.*?)["']?\)/.exec(getComputedStyle(bosch.querySelector('.photo-plane')).backgroundImage)?.[1];
    try { await picture(url); } catch { return; }
    if (state.visible || !layer) return;
    const shown = layer;
    shown.classList.add('is-unpacking');
    await new Promise((done) => setTimeout(done, 300));
    shown.classList.remove('is-unpacking');
  }

  function sync() {
    if (!ranges()) { clear(); return; }
    const y = window.SceneKit.scrollPosition();
    const p = clamp((y - state.start) / (state.end - state.start));
    state.progress = p;
    if (!loading && !failed && !motion.matches && !document.hidden && near() && y < state.end + state.viewport.height) load();
    if (deferEntry && (p === 0 || p === 1)) deferEntry = false;
    const able = state.ready && !failed && !motion.matches && !deferEntry;
    // The camera follows the scroll with a little weight. Past either end it may still be on
    // its last stretch: it finishes that before the chapter takes over (unless the page jumped).
    const inside = y >= state.start && y <= state.end;
    const room = state.viewport.height * .6;
    const finishing = able && state.visible && !inside && Math.abs(experience.shown - p) > .0005
      && y > state.start - room && y < state.end + room;
    if (!able || !(inside || finishing)) {
      if (state.visible || experience?.shown !== p) experience?.snap(p);
      clear();
      return;
    }
    if (!state.visible) { window.SceneIdle?.claim('bmw'); paint(experience.shown); }
    state.visible = !document.hidden;
    layer.classList.add('is-active');
    // During a late entry the native scenes stay visible underneath until
    // the overlay has faded in over them.
    const fading = fadeUntil > performance.now();
    if (!fading) layer.classList.remove('is-late');
    root.classList.toggle('is-bmw-drive', !fading);
    experience.setActive(state.visible);
  }

  // The car's number plate is written once, in the page's own letters: they come
  // with the car. (A connection that doesn't bring them isn't waited for.)
  const letters = () => {
    const sheet = document.getElementById('portfolioFonts');
    const listed = sheet && sheet.media !== 'all' ? new Promise((done) => sheet.addEventListener('load', done, { once: true })) : null;
    const come = Promise.resolve(listed).then(() => Promise.all([500, 600].map((weight) => document.fonts.load(`${weight} 100px "Space Grotesk"`))));
    return Promise.race([come.catch(() => {}), new Promise((done) => setTimeout(done, 1500))]);
  };

  async function load() {
    if (loading || failed || motion.matches || !window.loadScene3D) return;
    loading = true;
    const mine = ++loads;
    try {
      if (!window.canScene3D()) throw new Error('WebGL 2 unavailable');
      const idle = window.SceneIdle;
      // Between the steps: a quiet moment while the visitor is far off; once they are near,
      // just the next gap between two frames, so no two steps ever share one.
      const pause = () => idle?.pauseUntil(near, 300, 1000);
      let bundle, model, dummy, shown;
      try { [bundle, [model, dummy], shown] = await Promise.all([window.loadScene3D(), loadCar(), loadDisplay(), letters()]); } catch (error) {
        // (a phone going through a tunnel: ask again in a moment)
        if (++misses > 2) throw error;
        setTimeout(() => { loading = false; load(); }, 3000);
        return;
      }
      await pause();
      layer = document.createElement('div'); layer.className = 'bmw-drive';
      layer.setAttribute('aria-hidden', 'true');
      source = document.createElement('div'); source.className = 'bmw-drive__source';
      target = document.createElement('div'); target.className = 'bmw-drive__target';
      canvas = document.createElement('canvas'); canvas.className = 'bmw-drive__canvas';
      const words = document.createElement('div'); words.className = 'bmw-drive__words scene-story scene-story--bmw';
      makeWords(words);
      layer.append(canvas, source, target, words); document.body.append(layer);
      layout(true);
      await pause();
      experience = bundle.startBMWDrive({ canvas, state, model, dummy, display: shown,
        low: matchMedia('(pointer: coarse)').matches || (navigator.deviceMemory || 8) <= 4,
        onFrame: (t) => { paint(t); if (Math.abs(t - state.progress) < .0005 && (t === 0 || t === 1)) sync(); },
        onError: (error) => { if (mine === loads) fallback(error); }, settle: pause });
      window.BMWDriveExperience = experience;
      canvas.addEventListener('webglcontextlost', (event) => { if (mine === loads) contextLost(event); });
      await experience.ready;
      if (failed || mine !== loads) return;
      // Early in the pass, fade in over the native scenes. Past that, do not
      // replace a partially played fallback; the next entry gets the effect.
      const p = state.progress;
      experience.snap(p);
      if (p > .02 && p < LATE_ENTRY_LIMIT) {
        fadeUntil = performance.now() + LATE_FADE_MS;
        layer.classList.add('is-late');
        setTimeout(sync, LATE_FADE_MS + 20);
      }
      deferEntry = p >= LATE_ENTRY_LIMIT && p < .98;
      state.ready = true;
      sync();
      window.SoftStops?.refresh();
      await pause();
      if (mine === loads) unpack();
    } catch (error) { if (mine === loads) fallback(error); }
  }

  // The car comes as soon as nothing more urgent is loading: downloading costs no frames, and
  // someone who swipes straight on is here within a few seconds. (The 3D bundle is only fetched,
  // not run: running it takes long enough to be seen in the name's formation.)
  window.SceneIdle?.fetchAhead(() => {
    if (motion.matches) return null;
    if (window.loadScene3D?.url && !window.HiWiLabBundle) {
      const link = document.createElement('link');
      link.rel = 'preload'; link.as = 'script'; link.href = window.loadScene3D.url;
      document.head.append(link);
    }
    return loadCar();
  });
  window.SceneIdle?.holds('bmw', () => { if (!state.visible) experience?.release(); });
  // First in story order: prepared during the first pause after the opening.
  window.SceneIdle?.prepare(1, () => { if (!motion.matches) return load(); });
  window.addEventListener('sceneclock', sync);
  // (the photos are only copied again if a refresh really moved them)
  window.ScrollTrigger?.addEventListener('refresh', () => { layout(); sync(); if (state.ready) window.SoftStops?.refresh(); });
  state.viewport.height = bmw.querySelector('.chapter-zoom-bg').clientHeight || innerHeight;
  sync();
  document.addEventListener('visibilitychange', () => { sync(); again(); });
  motion.addEventListener('change', sync);
})();
