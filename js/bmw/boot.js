/* BMW -> Bosch: one camera move round the car and in to its display, in 3D (js/bmw/drive.js),
 * between the two photographs. This decides when it is made ready and shown, and fades the
 * photographs out and in over it. Without it (no WebGL 2, reduced motion, opened from disk, a
 * failed download) the chapters' own photo move plays. */
(() => {
  const root = document.documentElement;
  const bmw = document.getElementById('bmw-chapter');
  const bosch = document.getElementById('chapter-bosch');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!bmw || !bosch || motion.matches || !window.BMWDriveLength) return;
  const carURL = new URL('../../assets/bmw-drive/car.glb?v=2', document.currentScript.src).href;
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const state = window.BMWDriveState = {
    progress: 0, visible: false, ready: false, start: 0, end: 0,
    source: null, target: null, viewport: { width: innerWidth, height: innerHeight },
  };
  let experience, layer, source, target, canvas, loading = false, failed = false;
  // (the load under way; how often its download failed, and its graphics were taken away)
  let loads = 0, misses = 0, losses = 0;
  let sourceFrame, targetFrame, sourceVeil, targetVeil;
  let layoutKey = '', deferEntry = false, fadeUntil = 0;
  // A late entry crossfades over the native scenes instead of being skipped,
  // as long as the camera has not gone far round the car.
  const LATE_ENTRY_LIMIT = .4, LATE_FADE_MS = 350;
  // A little way into the BMW chapter, preparation stops waiting for scroll
  // pauses and takes the gaps between frames instead: a visitor scrolling
  // straight through would arrive first. (Not from the very first pixel: the
  // name is on its way to the headlamps then, and the smoke is starting.)
  const near = () => {
    const a = bmw._sceneRange;
    return Boolean(a && state.end > 0 && window.SceneKit
      && window.SceneKit.scrollPosition() > a.start + (state.start - a.start) * .15);
  };
  const style = (node, key, value) => {
    if (node.style[key] !== value) node.style[key] = value;
  };

  function ranges() {
    const a = bmw._sceneRange, b = bosch._sceneRange;
    if (!a || !b) return false;
    state.start = a.start + (a.end - a.start) * (a._unmap ? a._unmap(0.87) : 0.87);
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
    console.warn('BMW drive: keeping the photographs\' own transition.', error);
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

  let car = null;   // the download, once
  function loadCar() {
    return (car ||= fetch(carURL).then((r) => { if (!r.ok) throw new Error(`the car: ${r.status}`); return r.arrayBuffer(); })
      .catch((error) => { car = null; throw error; }));
  }
  // The two photographs as the chapters show them (the lamps lit, the display on), for the 3D car
  // to carry: only the parts with anything in them. Each says which part it is, in widths of the
  // photograph. And the display alone, for the model's own.
  const picture = async (node) => {
    const img = new Image();
    img.src = /url\(["']?(.*?)["']?\)/.exec(getComputedStyle(node).backgroundImage)[1];
    await img.decode();
    return img;
  };
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  let photos = null;
  async function loadPhotos() {
    if (photos) return photos;
    const [car, off, on] = await Promise.all([bmw.querySelector('.photo-plane'), bosch.querySelector('.photo-plane'), bosch.querySelector('.screen-on')].map(picture));
    const small = matchMedia('(pointer: coarse)').matches;
    // the BMW, 2160 x 3840: rows 1640 to 2580
    const [front, f] = sheet(small ? 1280 : 1920, Math.round((small ? 1280 : 1920) * 940 / 2160));
    const k = front.width / 2160;
    f.drawImage(car, 0, 1640, 2160, 940, 0, 0, front.width, front.height);
    // (as .lamp-lit and .badge-lit do: the picture's own light, more of it)
    f.globalCompositeOperation = 'lighter';
    for (const [x, y, w, h, more, solid] of [[327, 1973, 407, 208, .62, .7], [1768, 1978, 446, 212, .62, .7], [1027, 1902, 80, 49, .95, .6]]) {
      const [c, g] = sheet(Math.ceil(w * k), Math.ceil(h * k));
      g.drawImage(car, x - w / 2, y - h / 2, w, h, 0, 0, c.width, c.height);
      g.globalCompositeOperation = 'destination-in';
      g.setTransform(c.width / 2, 0, 0, c.height / 2, c.width / 2, c.height / 2);
      const r = g.createRadialGradient(0, 0, 0, 0, 0, 1);
      r.addColorStop(solid, `rgba(0,0,0,${more})`); r.addColorStop(1, 'transparent');
      g.fillStyle = r; g.fillRect(-1, -1, 2, 2);
      f.drawImage(c, (x - w / 2) * k, (y - h / 2 - 1640) * k);
    }
    // the cockpit, 941 x 1672: rows 560 to 1540
    const [cockpit, c] = sheet(small ? 1180 : 1882, Math.round((small ? 1180 : 1882) * 980 / 941));
    const n = off.naturalWidth / 941, m = cockpit.width / 941;
    c.drawImage(off, 0, 560 * n, 941 * n, 980 * n, 0, 0, cockpit.width, cockpit.height);
    // (.screen-spill: the display's light on the dashboard, under the glass)
    c.save(); c.globalCompositeOperation = 'lighter'; c.setTransform(425 * m, 0, 0, 236 * m, 522 * m, (806 - 560) * m);
    const red = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    for (const [at, a] of [[0, .11], [.25, .095], [.41, .068], [.51, .055], [.64, .037], [.75, .022], [.83, .011], [.92, .004], [1, 0]]) red.addColorStop(at, `rgba(255,92,76,${a})`);
    c.fillStyle = red; c.fillRect(-1, -1, 2, 2); c.restore();
    c.save(); c.beginPath();
    for (const [x, y] of [[371, 722], [668, 722], [683, 889], [359, 889]]) c.lineTo(x * m, (y - 560) * m);
    c.clip(); c.drawImage(on, 0, 560 * n, 941 * n, 980 * n, 0, 0, cockpit.width, cockpit.height); c.restore();
    const [display, d] = sheet(648, 334);
    d.drawImage(on, 359 * n, 722 * n, 324 * n, 167 * n, 0, 0, 648, 334);
    return (photos = { display, front: { canvas: front, part: [0, 1640 / 2160, 1, 940 / 2160] },
      cockpit: { canvas: cockpit, part: [0, 560 / 941, 1, 980 / 941] } });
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
    [sourceFrame, sourceVeil] = makeFrame(bmw, source);
    [targetFrame, targetVeil] = makeFrame(bosch, target);
    for (const [frame, pose] of [[sourceFrame, a], [targetFrame, b]]) {
      frame.style.transform = 'translate3d(0px, 0px, 0px) scale(0.84, 0.84)';
      frame.style.transformOrigin = pose.origin;
      frame.querySelector('.photo-plane').style.transform = 'translate3d(0px, 0px, 0px)';
    }
    // Always copy the settled endpoint, even when loading during a fast jump.
    sourceFrame.querySelectorAll('.lamp-lit,.badge-lit').forEach((el) => el.style.opacity = '1');
    sourceFrame.querySelectorAll('.lamp-spill').forEach((el) => { el.style.opacity = '.75'; el.style.transform = 'scale(1)'; });
    sourceVeil.style.setProperty('--li', '1');
    sourceVeil.style.setProperty('--lr', '140');
    for (const [i, uv] of [[1, [327 / 2160, 1973 / 3840]], [2, [1768 / 2160, 1978 / 3840]]]) {
      sourceVeil.style.setProperty(`--l${i}x`, `${a.rect.x + uv[0] * a.rect.width}px`);
      sourceVeil.style.setProperty(`--l${i}y`, `${a.rect.y + uv[1] * a.rect.height}px`);
    }
    targetVeil.style.setProperty('--rr', '58%');
    // the display is already on: it has been in sight through the windows
    targetFrame.querySelectorAll('.screen-on,.screen-spill').forEach((el) => { el.style.opacity = '1'; el.style.visibility = 'inherit'; });
    if (experience) paint(experience.shown);
    experience?.resize();
  }

  // The photographs themselves, only at the very ends: there the 3D car carries the same
  // picture, seen from the same place, so nothing is seen to change.
  function paint(t) {
    const out = 1 - smooth(.004, .03, t), into = smooth(.972, .996, t);
    style(source, 'opacity', out.toFixed(3));
    style(target, 'opacity', into.toFixed(3));
    // (the canvas lies under them and stays: faded as well, the picture would dip in between)
    style(canvas, 'opacity', out < 1 && into < 1 ? '1' : '0');
    style(source, 'visibility', out > 0 ? 'inherit' : 'hidden');
    style(target, 'visibility', into > 0 ? 'inherit' : 'hidden');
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
      let bundle, model, pictures;
      try { [bundle, model, pictures] = await Promise.all([window.loadScene3D(), loadCar(), loadPhotos()]); } catch (error) {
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
      layer.append(canvas, source, target); document.body.append(layer);
      layout(true);
      await pause();
      experience = bundle.startBMWDrive({ canvas, state, model, display: pictures.display, photos: pictures,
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
  window.ScrollTrigger?.addEventListener('refresh', () => { layout(); sync(); });
  state.viewport.height = bmw.querySelector('.chapter-zoom-bg').clientHeight || innerHeight;
  sync();
  document.addEventListener('visibilitychange', () => { sync(); again(); });
  motion.addEventListener('change', sync);
})();
