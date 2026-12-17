/* Shared by the 3D scenes (js/lab/, js/now/): the quiet-time scheduler that
 * prepares heavy work while the visitor pauses, and the one loader for the
 * three.js bundle. (Chapter 03 no longer has a particle portrait: the photo
 * lights up out of the dark, in js/story.js.) */
(() => {
  const bundleUrl = new URL('../lab/lab.bundle.js?v=100', document.currentScript.src).href;
  let bundlePromise;

  // Background preparation (downloads, GPU programs, texture uploads) waits
  // for the visitor to pause. Scroll, wheel and touch reset the quiet clock,
  // and one task runs at a time, so the work never lands mid-gesture.
  const SceneIdle = window.SceneIdle = window.SceneIdle || (() => {
    let lastInput = performance.now();
    const note = () => { lastInput = performance.now(); };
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
      drain();
    }
    return { quiet, run, prepare, start, note, idleFor: () => performance.now() - lastInput };
  })();
  const beginPreparation = () => {
    // The timed opening owns the first seconds; preparation follows it.
    const intro = window.HeroIntroState;
    let t0 = performance.now();
    const wait = () => {
      // the opening (js/opening.js) owns the first moments too: nothing heavy is prepared under it
      if (window.OpeningActive) { t0 = performance.now(); setTimeout(wait, 150); return; }
      if (!intro || intro.completed || intro.fallback || performance.now() - t0 > 4000) SceneIdle.start();
      else setTimeout(wait, 150);
    };
    wait();
  };
  if (document.readyState === 'complete') beginPreparation();
  else window.addEventListener('load', beginPreparation, { once: true });
  window.loadScene3D = () => {
    if (window.HiWiLabBundle?.startPortrait) return Promise.resolve(window.HiWiLabBundle);
    if (bundlePromise) return bundlePromise;
    bundlePromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = bundleUrl;
      script.onload = () => resolve(window.HiWiLabBundle);
      script.onerror = () => { bundlePromise = null; reject(new Error('3D scenes could not load')); };
      document.head.appendChild(script);
    });
    return bundlePromise;
  };
})();
