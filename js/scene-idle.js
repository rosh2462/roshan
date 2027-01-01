/* What every 3D scene on the page shares: one download each of the 3D bundle and the headset
 * model, and a queue that prepares the scenes in quiet moments. Loaded first, so nothing here
 * waits for any other script. */
(() => {
  const base = document.currentScript.src;
  const inject = (url) => new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = url; script.async = true; script.onload = resolve;
    script.onerror = () => { script.remove(); reject(new Error(`could not load ${url}`)); };
    document.head.appendChild(script);
  });

  /* Set (for the rest of the visit) by the first scene that has measured this device to be too slow
     for it; the scenes built after it then start with their lighter settings. */
  window.SceneWeak = window.SceneWeak || 0;

  /* Can this browser do WebGL 2? Asked once, for all the scenes: each asked for itself, and every
     answer cost a graphics context (up to 0.2 s, often in the middle of a scroll). A no is asked
     again, as it can be a passing one. */
  let can = false;
  window.canScene3D = () => {
    if (can) return true;
    const gl = window.WebGL2RenderingContext && document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return (can = !!gl);
  };
  // (a scene that already has its own context knows the answer: js/bmw-smoke.js)
  window.canScene3D.yes = () => { can = true; };

  /* ---- the 3D bundle (three.js and every scene), once ---- */
  const bundleUrl = new URL('lab/lab.bundle.js?v=164', base).href;
  let bundle;
  window.loadScene3D = () => {
    if (window.HiWiLabBundle?.startPortrait) return Promise.resolve(window.HiWiLabBundle);
    // (a failed download is forgotten, so the next scene to ask tries again)
    return (bundle ||= inject(bundleUrl).then(() => window.HiWiLabBundle, (error) => { bundle = null; throw error; }));
  };
  window.loadScene3D.url = bundleUrl; // (js/bmw/boot.js fetches it ahead)

  /* ---- the headset, once: the opening and chapter 06 share it ----
     The page's head has already started this download when the opening is going to play
     (window.QuestFetch). Its progress is kept in window.QuestState for the opening's ring.
     Pages opened from disk can't fetch, and take the copy that is a script. */
  const questUrl = (type) => new URL(`../assets/now/quest3-packed.${type}?v=1`, base).href;
  const quest = window.QuestState = { loaded: 0, total: 1284268, began: 0, done: false };
  let questModel;
  async function download() {
    const first = window.QuestFetch; window.QuestFetch = null;
    let response = first ? await first : null;
    if (!response) response = await fetch(questUrl('glb'));
    if (!response.ok) throw new Error(`the headset: ${response.status}`);
    quest.began = performance.now();
    const reader = response.body?.getReader?.();
    if (!reader) return response.arrayBuffer();
    const parts = [];
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      parts.push(value); quest.loaded += value.byteLength;
    }
    const all = new Uint8Array(parts.reduce((n, p) => n + p.byteLength, 0));
    let at = 0;
    for (const p of parts) { all.set(p, at); at += p.byteLength; }
    return all.buffer;
  }
  async function fromScript() {
    if (!window.NowAssets?.['quest3-packed']) await inject(questUrl('js'));
    const text = atob(window.NowAssets['quest3-packed']), out = new Uint8Array(text.length);
    for (let i = 0; i < text.length; i++) out[i] = text.charCodeAt(i);
    delete window.NowAssets['quest3-packed'];
    return out.buffer;
  }
  window.loadQuestModel = () => (questModel ||= (location.protocol === 'file:' ? fromScript() : download().catch(fromScript))
    .then((buffer) => { quest.loaded = quest.total; quest.done = true; return buffer; },
      (error) => { questModel = null; quest.loaded = 0; throw error; }));

  /* ---- the queue ----
     Background preparation (downloads, GPU programs, texture uploads) waits
     for the visitor to pause. Scroll, wheel and touch reset the quiet clock,
     and one task runs at a time, so the work never lands mid-gesture. */
  const SceneIdle = window.SceneIdle = (() => {
    let lastInput = performance.now();
    const note = () => { lastInput = performance.now(); timeScreen(); };
    for (const type of ['scroll', 'wheel', 'touchmove', 'keydown']) {
      window.addEventListener(type, note, { passive: true, capture: true });
    }
    const idle = (callback) => (window.requestIdleCallback
      ? requestIdleCallback(callback, { timeout: 600 }) : setTimeout(callback, 32));
    // Resolves after `ms` without input (inside an idle callback), or once
    // `limit` has passed so a visitor scrolling straight on is not starved.
    function quiet(ms = 400, limit = Infinity) {
      const deadline = performance.now() + limit;
      return new Promise((resolve) => {
        const check = () => {
          const wait = ms - (performance.now() - lastInput);
          if (performance.now() >= deadline) { resolve(); return; }
          if (document.hidden || wait > 0) { setTimeout(check, Math.max(40, Math.min(250, wait + 16))); return; }
          idle(() => (performance.now() - lastInput >= ms && !document.hidden ? resolve() : check()));
        };
        check();
      });
    }
    /* The screen's own time between two pictures, in ms: 17, or 33 on a phone that saves its battery, and that is
       not a slow phone: a scene that judges the device asks here first. Timed at every rest over a few pictures, of
       which the quickest count. */
    let own = 17, timing = false;
    function timeScreen() {
      if (timing) return;
      timing = true;
      quiet(200).then(() => {
        const gaps = []; let was = 0;
        const beat = (now) => {
          if (was) gaps.push(now - was);
          was = now;
          if (performance.now() - lastInput < 150) { timing = false; timeScreen(); return; }   // (moving again: at the next rest)
          if (gaps.length < 8) { requestAnimationFrame(beat); return; }
          own = Math.min(34, gaps.sort((a, b) => a - b)[2]); timing = false;   // (slower than 30 a second no screen is)
        };
        requestAnimationFrame(beat);
      });
    }
    timeScreen();
    let chain = Promise.resolve();
    function run(task, ms = 400, limit = Infinity) {
      const result = chain.then(() => quiet(ms, limit)).then(task);
      chain = result.catch(() => {});
      return result;
    }
    // Scenes register their preparation in story order; it starts once the
    // opening has settled. Each scene's own approach trigger still applies.
    const pending = [];
    let started = false;
    // A visitor who scrolls straight on never pauses; then each task waits at
    // most a couple of seconds, so the scenes are ready before the reveals
    // that need them rather than built in the middle of one.
    function drain() {
      pending.sort((a, b) => a.order - b.order);
      while (pending.length) {
        const { task, ms, limit } = pending.shift();
        run(task, ms, limit);
      }
    }
    function prepare(order, task, ms = 300, limit = 2500) {
      pending.push({ order, task, ms, limit });
      if (started) drain();
    }
    function start() {
      if (started) return;
      started = true;
      quiet(120, 600).then(() => window.canScene3D());
      drain();
    }
    /* Downloads cost no frames, so they don't wait for a pause: they begin as soon as nothing
       more urgent is loading (the opening's own files first), and are there when the scene's
       own turn, or the visitor, comes. */
    let open; const lineFree = new Promise((resolve) => { open = resolve; });
    const fetchAhead = (task) => lineFree.then(task).catch(() => {});
    /* One step after the next frame is painted: work in pieces, a frame each. */
    const nextGap = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
    /* A pause for a scene's heavy steps: a quiet moment while the visitor is far from it, and
       from the moment they are close (which `close()` says) just the next gap between frames. */
    function pauseUntil(close, ms = 300, limit = 1000) {
      if (close()) return nextGap();
      return new Promise((resolve) => {
        let over = false, poll = 0;
        const done = () => { if (over) return; over = true; clearInterval(poll); resolve(); };
        poll = setInterval(() => { if (close()) done(); }, 100);
        quiet(ms, limit).then(done);
      });
    }
    /* Phones and tablets: the scene the visitor is coming to makes the ones they have left give
       their screen-size buffers back at once. Left to the next pause, a quick turn of the dial to
       the end and back held every scene's together (335 MB on an iPad), and iOS closes the page. */
    const holders = new Map();
    const touch = matchMedia('(pointer: coarse)').matches;
    const holds = (name, letGo) => holders.set(name, letGo);
    let current = '';
    const leaving = (name) => touch && current !== '' && current !== name; // (someone else needs the room)
    function claim(name) {
      current = name;
      if (touch) for (const [other, letGo] of holders) if (other !== name) letGo();
    }
    return { holds, claim, leaving, pace: () => own, quiet, run, prepare, start, note, nextGap, pauseUntil, fetchAhead, openLine: () => open(), idleFor: () => performance.now() - lastInput };
  })();

  /* The opening, then the name's own three seconds, come first; preparation follows them.
     (It used to wait for the page's `load` event too, which a slow picture or font could hold
     back for many seconds: someone swiping straight on then met scenes nobody had begun.) */
  addEventListener('openingloaded', SceneIdle.openLine, { once: true });
  addEventListener('openingdone', SceneIdle.openLine, { once: true });
  const begin = () => {
    let t0 = performance.now();
    if (!window.OpeningActive) setTimeout(SceneIdle.openLine, 800);
    const wait = () => {
      const intro = window.HeroIntroState;
      if (window.OpeningActive) { t0 = performance.now(); setTimeout(wait, 150); return; }
      if (!intro || intro.completed || intro.fallback || performance.now() - t0 > 4000) SceneIdle.start();
      else setTimeout(wait, 150);
    };
    wait();
  };
  if (document.readyState === 'loading' || document.readyState === 'interactive') document.addEventListener('DOMContentLoaded', begin, { once: true });
  else begin();
})();
