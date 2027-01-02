/* Entry point for the star dust of chapters 04 to 06 (a plain classic script, as the others are).
 *
 * The dust itself is js/dust/dust.js, in the bundle with the 3D chapters (js/lab/lab.bundle.js). It is made ready
 * after the lab, in small steps, or as soon as the visitor comes near. It has one transparent canvas, over the stages
 * of these chapters; js/story.js has the clock and says where things stand (window.DustState), and calls draw() in
 * the same picture. Without it (`fail`) the games' pictures are plain pictures, and the chapters follow in the dark.
 */
(() => {
  const near = document.getElementById('chapter-work');
  if (!near || !document.documentElement.classList.contains('has-story')) return;
  const state = (window.DustState = window.DustState || { at: 0, shown: false, boxes: [], hover: [0, 0, 0], lifted: -1, mouth: null, beam: null, head: null });
  const canvas = document.createElement('canvas');
  canvas.className = 'dust'; canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;z-index:3;top:0;left:0;width:100%;height:var(--stage-h);pointer-events:none';
  canvas.width = canvas.height = 1;
  const me = window.Steps?.first('chapter-work');
  (me ? window.Steps.frame(me - 1, window.Steps.first('chapter-now'), 3) : near.parentElement || document.body).appendChild(canvas);

  let made = false, close = false, loading = null, tries = 0, scene = null, leaving = false, done;
  const step = () => window.SceneIdle.pauseUntil(() => close || state.shown, 120, 250);
  const pictures = [...near.querySelectorAll('.game__picture img')].map((image) => image.dataset.picture);   // (the page's own: one download)
  const dust = (window.Dust = {
    fail: false,
    ready: new Promise((resolve) => { done = resolve; }),
    resize: () => scene?.resize(),
    release: () => scene?.release(),
    draw(time) {
      if (!scene || dust.fail) return false;
      const drew = scene.draw(time);
      // (its canvas goes in the next pause, not in the very picture in which the next chapter takes over)
      if (!state.shown && !leaving) { leaving = true; window.SceneIdle.quiet(700).then(() => { leaving = false; if (!state.shown) scene.release(); }); }
      return drew;
    },
  });
  window.Stills?.scene('dust', () => made && !dust.fail);
  const fails = (yes) => { dust.fail = yes; state.changed?.(); };

  function load() {
    return (loading ||= (async () => {
      try {
        if (!window.canScene3D()) throw new Error('WebGL 2 unavailable');
        const bundle = await window.loadScene3D().catch((error) => { error.again = true; throw error; });
        scene = bundle.startDust({ canvas, state, pictures, pause: step, onLost: () => fails(true), onFound: () => fails(false) });
        window.SceneIdle.holds('dust', () => { if (!state.shown) scene.release(); });
        await scene.ready; made = true;   // (until then it draws nothing; if the graphics are lost meanwhile, it is made again when they are back)
      } catch (error) {
        // (a download that failed is tried once more)
        if (error.again && !tries++) { loading = null; setTimeout(load, 1500); return; }
        console.warn('The star dust is unavailable,', error);
        fails(true);
      }
      done();
      state.changed?.();
    })());
  }

  window.SceneIdle.prepare(3.2, load, 300, 700);
  if (!('IntersectionObserver' in window)) { load(); return; }
  const io = new IntersectionObserver((entries) => {
    close = entries.some((entry) => entry.isIntersecting);
    if (close) load();
  }, { rootMargin: '250% 0px 250% 0px' });
  io.observe(near);
})();
