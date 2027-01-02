/* ---------- The stills: a picture of every step, under everything ----------
 * Below the whole page lies the page as it would be without any graphics: a column with the finished picture of each step
 * at its place (one screen each, taken of the page itself: js/shoot-stills.mjs). There are no words in them: those are the
 * page's own, over the picture. Three sets, for upright phones, upright tablets and wide screens; only the one that fits is
 * loaded, the pictures nearest to the visitor first.
 *
 * They are seen
 *   1  when the live scenes aren't there: not loaded yet, lost, or never to come. A way from one step to the next is
 *      either LIVE (all that it needs is ready: NEEDS) or it is the page moving over its stills, the words coming and
 *      going as ever. That is settled when the page leaves a step, never on the way; at a step the live picture and its
 *      still are the same, so the change from one to the other can't be seen.
 *   2  when the page is thrown on while its scripts stand still: whatever a chapter shows then, the pictures farther on lie
 *      above it, and the browser's own scrolling brings them.
 *
 * A scene says whether it could draw right now: Stills.scene('car', () => ready). Without a word of it, it can't.
 */
(() => {
  const Steps = window.Steps, root = document.documentElement;
  if (!Steps?.list || window.STEPS_BARE) return;

  // what each step's picture is made by, and, where it is more than that of the two steps, what the way to it needs
  const NEEDS = {
    Name: '', BMW: 'front', Shaders: 'car', Assets: 'car', Sound: 'car', Bosch: 'cabin', Frontend: 'cabin', APIs: 'cabin', Integration: 'cabin',
    Stars: 'face', Portrait: 'photo', 'Lab: Blender': 'lab', 'Lab: Unity': 'lab', 'Lab: XR': 'lab',
    NeuroMaze: 'dust', 'Escape Quest': 'dust', 'LoopShoot VR': 'dust', Education: 'wall dust',
    OVGU: 'now', 'What it is': 'now', 'Printed with light': 'now', 'You do it': 'now', 'Why VR': 'now', Contact: 'now',
  };
  // where the letters of chapter 05's wall stand in its picture, from its middle, in its widths (written by js/shoot-stills.mjs)
  const LETTERS = {
    phone: { left: 0.1045, low: 0.2559, tall: true },
    tablet: { left: 0.1456, low: 0.4091, tall: true },
    wide: { left: 0.0936, low: 0.0284, tall: false },
  };
  const VERSION = 2;

  // the photographs in the page's own markup (js/line.js puts them there when they are whole)
  const painted = (sel) => { const el = document.querySelector(sel); return () => Boolean(el?.tagName === 'IMG' ? el.naturalWidth : el?.style.backgroundImage); };

  const list = Steps.list, LAST = list.length - 1, chapters = [...new Set(list.map((s) => s.chapter))];
  const needs = list.map((s) => (NEEDS[s.name] || '').split(' ').filter(Boolean));
  const scenes = new Map([['front', painted('#bmw-chapter .photo-plane')], ['cabin', painted('#chapter-bosch .photo-plane')], ['photo', painted('.reveal-photo--after')]]);
  /* A phone may take a scene's graphics away at any moment, and would show a white or a black square: its still is there in
     the very next picture, until the scene is whole again. */
  const CANVAS = { car: '.bmw-drive__canvas', face: '.face-portrait canvas', lab: '.lab-canvas', dust: 'canvas.dust', wall: '.degree-wall', now: '.now-canvas' };
  const lost = new WeakSet();
  const has = (name) => { const canvas = CANVAS[name] && document.querySelector(CANVAS[name]); return !(canvas && lost.has(canvas)) && Boolean(scenes.get(name)?.()); };
  const can = (names) => names.every(has);
  addEventListener('webglcontextlost', (event) => { lost.add(event.target); look(); }, true);
  addEventListener('webglcontextrestored', (event) => setTimeout(() => lost.delete(event.target), 600), true);   // (and has been drawn)
  const kind = () => (innerWidth > innerHeight ? 'wide' : innerWidth <= 720 ? 'phone' : 'tablet');

  const column = document.createElement('div');
  column.className = 'step-stills'; column.setAttribute('aria-hidden', 'true');
  const cells = list.map((step, k) => {
    const el = document.createElement('img'), box = document.createElement('div');
    el.alt = ''; el.decoding = 'sync'; el.hidden = true;
    box.style.setProperty('--from', step.from.toFixed(4)); box.style.setProperty('--to', (list[k + 1]?.from ?? step.to + 1).toFixed(4));
    box.append(el); column.append(box);
    return { el, src: '', z: '' };
  });
  document.querySelector('main').prepend(column);

  /* ---- loading: one after the other, from where the visitor is ---- */
  let set = '', busy = 0;
  function load() {
    const now = kind(), here = Math.round(Steps.at);
    if (now !== set) { set = now; for (const cell of cells) { cell.src = ''; cell.asked = ''; } }
    if (busy >= 2) return;
    // (what comes next, before what lies behind)
    const order = cells.map((cell, k) => [cell, k]).filter(([cell]) => cell.asked !== set).sort(([, a], [, b]) => away(a - here) - away(b - here));
    if (!order.length) return;
    const [cell, k] = order[0], url = `assets/stills/${set}/${String(k).padStart(2, '0')}.webp?v=${VERSION}`, mine = (cell.asked = set);
    busy++;
    fetched(url, k).then((src) => { if (set === mine) { cell.el.src = cell.src = src; lay(Steps.at); } }, () => {}).then(() => { busy--; load(); });
    load();
  }
  const away = (d) => (d < 0 ? 0.5 - 1.6 * d : d);
  const fetched = (url, k) => (window.Line
    ? window.Line.picture(url, { at: chapters.indexOf(list[k].chapter) + 0.1 * list[k].i, ahead: 1.6, size: 40e3 }).then((image) => image.src)
    : new Promise((yes, no) => { const image = new Image(); image.onload = () => yes(url); image.onerror = no; image.src = url; }));

  /* ---- live, or the stills: for the step the page stands on, or the way it is on ---- */
  let live = true, before = false, on = NaN, late = 0, watch = 0;
  const still = (r) => Math.abs(r - Math.round(r)) < 0.004;
  // (a scene may have given its pictures back while the visitor was elsewhere: js/keeper.js)
  const whole = (from, to) => window.SceneIdle?.whole?.(from, to) ?? true;
  const way = (k) => can([...needs[k], ...needs[k + 1]]) && whole(k, k + 1);
  const ready = (r) => (window.STILLS_ONLY ? false : still(r) ? can(needs[Math.round(r)]) && whole(Math.round(r)) : way(Math.floor(r)));
  function choose(r) {
    const place = still(r) ? Math.round(r) : Math.floor(r) + 0.5, was = live;
    // (on the way a scene may only be lost; where the page stands it comes once it has been ready for a moment, and so has drawn)
    const now = ready(r);
    if (place !== on) { on = place; live = now; } else if (!now || !live) live = now && before && still(r);
    before = now;
    if (live !== was) {
      root.classList.toggle('is-stills', !live);
      // (the live picture comes up over its still, which stays under it for a moment)
      clearTimeout(late); late = 0;
      if (live && still(r)) late = setTimeout(() => { late = 0; lay(Steps.at); }, 300);
    }
    clearTimeout(watch);
    if (!live) watch = setTimeout(look, 120);
  }
  /* Where each still lies: those round the visitor are under the page (or off, where all about is live and covers them);
     the ones farther on, above it. */
  function lay(r) {
    const k = Math.min(LAST - 1, Math.floor(r)), sure = live && !late && [k - 1, k, k + 1].every((i) => i < 0 || i >= LAST || way(i));
    cells.forEach((cell, i) => {
      const d = Math.abs(i - r), z = d > (set === 'phone' ? 3.5 : 2.5) || !cell.src ? 'off' : d > 1.3 ? 'over' : sure || !i ? 'off' : 'under';   // (the name is its own words)
      if (z === cell.z) return;
      cell.z = z; cell.el.hidden = z === 'off'; cell.el.classList.toggle('is-over', z === 'over');
    });
  }
  const look = () => { choose(Steps.at); lay(Steps.at); };
  let here = -1;
  Steps.follow(() => {
    const r = Steps.at;
    choose(r); lay(r);
    if (Math.round(r) !== here) { here = Math.round(r); load(); }
  });
  addEventListener('resize', load, { passive: true });
  window.Stills = {
    get live() { return live; },
    scene(name, can) { scenes.set(name, can); },
    // where chapter 05's letters are while its wall is a picture
    letters() { const at = LETTERS[kind()], S = Steps.screen; return at.low === undefined ? null : { left: at.left * innerWidth, low: S / 2 + at.low * innerWidth, tall: at.tall }; },
    // look: something has just been lost, or is there again (js/keeper.js)
    has, way, needs, cells, kind, look,
  };
  choose(Steps.at);
  if (!/[?&]stills=none/.test(location.search)) load();   // (js/shoot-stills.mjs takes them)
})();
