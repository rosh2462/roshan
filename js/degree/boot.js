/* Entry point for chapter 05 · Education (a plain classic script, as the others are).
 *
 * The wall itself is js/degree/degree.js, in the bundle with the other 3D chapters
 * (js/lab/lab.bundle.js); it downloads nothing of its own. It is made ready after the lab and before
 * chapter 06, in small steps, or as soon as the visitor comes near. js/story.js (setupWall) has the
 * chapter's clock and asks for each picture; without the wall it shows the same words as an ordinary
 * page does (css/style.css).
 */
(() => {
  const section = document.getElementById('chapter-education');
  const canvas = section?.querySelector('.degree-wall');
  if (!canvas || !document.documentElement.classList.contains('has-story')) return;
  const state = (window.DegreeState = window.DegreeState || { shown: false });

  window.Stills?.scene('wall', () => Boolean(state.scene) && !state.failed && !state.lost);

  let near = false, tries = 0, loading = null;
  const step = () => window.SceneIdle.pauseUntil(() => near || state.shown, 120, 250);
  const fonts = async () => {
    const sheet = document.getElementById('portfolioFonts');
    if (sheet && !sheet.sheet) await new Promise((done) => { sheet.addEventListener('load', done, { once: true }); sheet.addEventListener('error', done, { once: true }); });
    await Promise.all([500, 600].map((weight) => document.fonts.load(`${weight} 100px "Space Grotesk"`)));
  };
  // (the page's own letters; if they don't come, the ones the page shows instead)
  const letters = () => Promise.race([fonts(), new Promise((done) => setTimeout(done, 2500))]).catch(() => {});

  function load() {
    return (loading ||= (async () => {
      try {
        if (!window.canScene3D()) throw new Error('WebGL 2 unavailable');
        const [bundle] = await Promise.all([window.loadScene3D().catch((error) => { error.again = true; throw error; }), letters()]);
        const scene = bundle.startDegree({ canvas, state, pause: step, onLost: () => state.changed?.(), onFound: () => { state.changed?.(); window.SceneIdle.changed?.(); } });
        await scene.ready;
        state.scene = scene;
        window.SceneIdle.holds('wall', { full: () => scene.whole || state.failed, give: scene.give, bring: async (gap) => { await scene.pour(gap); state.changed?.(); } });
        window.SceneIdle.holds('degree', { full: () => scene.full, give: scene.release, bring: async () => scene.bring() });
      } catch (error) {
        // (a download that failed is tried once more)
        if (error.again && !tries++) { loading = null; setTimeout(load, 1500); return; }
        console.warn('Education: the wall is unavailable,', error);
        state.failed = true;
      }
      state.changed?.();
    })());
  }

  window.SceneIdle.prepare(3.5, load, 300, 700);
  if (!('IntersectionObserver' in window)) { load(); return; }
  const io = new IntersectionObserver((entries) => {
    near = entries.some((entry) => entry.isIntersecting);
    if (near) load();
  }, { rootMargin: '250% 0px 250% 0px' });
  io.observe(section);
})();
