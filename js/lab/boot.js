/* Entry point for the HiWi laboratory (a plain classic script, like every
 * other script on this site — so the page works opened straight from disk as
 * well as from a server).
 *
 * The lab itself is js/lab/lab.bundle.js: the ES modules in this folder plus
 * three.js, bundled into one classic script (see README.md for how to
 * rebuild it). Two things about how it loads:
 *
 *  - It waits. The lab sits well down a long page and the shared bundle is ~580 KB,
 *    so it is built during a pause after the opening (js/scene-idle.js's
 *    SceneIdle), after the scenes before it — or, at the latest, when the
 *    visitor is within a couple of screens of the chapter.
 *
 *  - It fails soft. If WebGL is unavailable or the bundle can't load, the
 *    chapter carries on with its captions over the dark stage.
 */
(() => {
  const canvas = document.querySelector('.lab-canvas');
  const stage = document.querySelector('.labspace');
  const section = document.getElementById('chapter-beyond');
  if (!canvas || !stage || !section) return;

  const state = (window.HiWiLabState = window.HiWiLabState || { progress: 0 });

  window.Stills?.scene('lab', () => stage.classList.contains('is-live') && !stage.classList.contains('is-failed'));

  function fail(err) {
    console.warn('HiWi lab: 3D scene unavailable —', err);
    stage.classList.remove('is-loading');
    stage.classList.add('is-failed');
  }

  let loading = null;
  let near = false;
  let retried = false;
  function load() {
    if (loading) return loading;
    let done;
    loading = new Promise((resolve) => { done = resolve; });
    performance.mark('hiwi:load-begin');
    stage.classList.add('is-loading'); // shows the spinner until the first frame
    try {
      // A cheap capability check before paying for the download.
      if (!window.canScene3D()) throw new Error('WebGL 2 unavailable');
    } catch (err) {
      fail(err);
      done();
      return loading;
    }

    const start = async () => {
      performance.mark('hiwi:bundle-loaded');
      // The room is built in pieces, each in a pause — or at once when the
      // visitor is already in the chapter.
      const idle = window.SceneIdle;
      // Far from the chapter, work waits for real pauses. Once the visitor is
      // near (within two screens, or in the chapter: state.soon from
      // js/story.js) it stops waiting for scrolling to stop: each piece takes
      // the next gap between frames. Waiting for a pause there only ever
      // ran out its 250 ms limit, ~20 times over, for someone scrolling on,
      // and the lab then compiled on arrival behind a spinner.
      // One piece per frame, run just after it is painted. (An idle callback
      // never comes while the page scrolls, so each one ran out its timeout.)
      const nextGap = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
      // A piece that can't be made smaller asks to wait for the scrolling to
      // stop (`still`): it waits for that, for the visitor to reach the
      // chapter, or for `limit`, whichever comes first.
      const stillOr = (ms, limit) => new Promise((resolve) => {
        let poll = 0;
        const done = () => { clearInterval(poll); resolve(); };
        poll = setInterval(() => { if (state.visible || state.soon) done(); }, 100);
        idle.quiet(ms, limit).then(done);
      });
      const pause = (ms = 200, limit = 900, still = false) => (!idle || state.visible ? Promise.resolve()
        : still && !state.soon ? stillOr(ms, limit)
          : near || state.soon ? nextGap() : idle.quiet(ms, limit));
      // (chapter 06 keeps its own heavy drawing out of this one's way until it is over: js/now/boot.js)
      const settled = () => setTimeout(() => { state.drawing = false; }, 200);
      try {
        state.drawing = true;
        window.HiWiLab = await window.HiWiLabBundle.startLab({ canvas, stage, state, pause });
        // Hold the background queue until its shaders are prepared.
        await window.HiWiLab.warm;
        state.warmed = true;
      } catch (err) {
        fail(err);
      }
      settled();
      done();
    };
    window.loadScene3D().then(start).catch((err) => {
      done();
      if (retried) { fail(err); return; }
      // A connection that drops for a moment shouldn't cost the visitor the lab: once more.
      retried = true;
      setTimeout(() => { loading = null; load(); }, 3000);
    });
    return loading;
  }
  // Third in story order, after the BMW bridge and the portrait.
  window.SceneIdle?.prepare(3, load);

  if (!('IntersectionObserver' in window)) {
    load();
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      near = true;
      load();
    },
    { rootMargin: '200% 0px 200% 0px' },
  );
  io.observe(section);
})();
