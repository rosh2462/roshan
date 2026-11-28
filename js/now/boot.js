/* Entry point for chapter 06 · Now (a plain classic script, like every other
 * script on this site, so the page works opened straight from disk too).
 *
 * The scene itself is js/now/now.js, bundled with the other 3D chapters into
 * js/lab/lab.bundle.js (shared three.js). Its two models and the photomask
 * texture are base64 script files in assets/now/, loaded only when the
 * visitor gets near the chapter (or during a pause after the scenes before
 * it). It fails soft: without WebGL the chapter's words still read over its
 * dark stage.
 *
 * The visitor's pinch is turned into scrolling here, so a pinch and a scroll
 * are the same thing to the page: spreading two fingers carries the page on
 * through the dive, and letting go either finishes the dive (past a third
 * of it) or settles back.
 */
(() => {
  const section = document.getElementById('chapter-now');
  const stage = section && section.querySelector('.now-scene');
  const canvas = section && section.querySelector('.now-canvas');
  if (!section || !stage || !canvas) return;

  const state = (window.NowState = window.NowState || { progress: 0, visible: false });
  const base = document.currentScript.src;
  const assetUrl = (name) => new URL(`../../assets/now/${name}?v=1`, base).href;
  const SW = 0.5;   // js/now/now.js: the dive ends, the room begins

  /* ---- a pinch is a scroll ---- */
  // js/story.js maps the scene's clock onto the chapter: NOW_FROM..NOW_TO of its range.
  const scrollFor = (p) => {
    const r = section._sceneRange;
    if (!r) return null;
    const s = state.from + p * (state.to - state.from);
    return r.start + s * (r.end - r.start);
  };
  let target = null, glide = 0;
  function glideTo(p) {
    cancelAnimationFrame(glide);
    const y1 = scrollFor(p);
    if (y1 == null) return;
    const y0 = window.scrollY, t0 = performance.now(), ms = 900;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3);
      window.scrollTo({ top: y0 + (y1 - y0) * e, behavior: 'instant' });
      if (k < 1) glide = requestAnimationFrame(step);
    };
    glide = requestAnimationFrame(step);
  }
  state.pinch = (grow) => {
    cancelAnimationFrame(glide);
    if (target === null) target = Math.min(state.progress || 0, SW);
    target = Math.max(0, Math.min(SW, target + grow * SW));
    const y = scrollFor(target);
    if (y != null) window.scrollTo({ top: y, behavior: 'instant' });
  };
  state.pinchEnd = () => {
    if (target === null) return;
    const p = target; target = null;
    if (p > 0 && p < SW) glideTo(p / SW > 0.3 ? SW : 0);
  };

  /* ---- loading ---- */
  function fail(err) {
    console.warn('Now chapter: 3D scene unavailable —', err);
    stage.classList.remove('is-loading');
    stage.classList.add('is-failed');
  }
  const script = (src) => new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src; s.async = true; s.onload = resolve;
    s.onerror = () => reject(new Error(`could not load ${src}`));
    document.head.appendChild(s);
  });
  const bytes = (b64) => {
    const bin = atob(b64), out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out.buffer;
  };

  let loading = null;
  function load() {
    if (loading) return loading;
    stage.classList.add('is-loading');
    loading = (async () => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2');
        if (!gl) throw new Error('WebGL 2 unavailable');
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        const [bundle] = await Promise.all([
          window.loadScene3D ? window.loadScene3D() : script(new URL('../lab/lab.bundle.js?v=42', base).href).then(() => window.HiWiLabBundle),
          script(assetUrl('quest3.js')), script(assetUrl('station.js')), script(assetUrl('textures.js')),
        ]);
        const A = window.NowAssets;
        const ui = {
          hint: section.querySelector('.now-hint'),
          scrim: section.querySelector('.now-scrim'),
          cards: [...section.querySelectorAll('.now-card')],
          dots: [...section.querySelectorAll('.now-dots i')],
        };
        const api = await bundle.startNow({
          canvas, stage, state, ui,
          assets: { quest3: bytes(A.quest3), station: bytes(A.station), mask: A.mask, pattern: A.pattern },
        });
        // the base64 copies are no longer needed
        delete A.quest3; delete A.station;
        window.NowScene = api;
        state.wake = api.wake;
        stage.classList.remove('is-loading');
        stage.classList.add('is-ready');
        api.wake();
      } catch (err) {
        fail(err);
      }
    })();
    return loading;
  }
  // After the BMW bridge, the portrait and the lab.
  window.SceneIdle?.prepare(4, load);
  if (!('IntersectionObserver' in window)) { load(); return; }
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    load();
  }, { rootMargin: '300% 0px 300% 0px' });
  io.observe(section);
})();
