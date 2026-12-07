/* Entry point for chapter 06 · Now (a plain classic script, like every other
 * script on this site, so the page works opened straight from disk too).
 *
 * The scene itself is js/now/now.js (with js/now/city.js and js/now/post.js), bundled
 * with the other 3D chapters into js/lab/lab.bundle.js (shared three.js). Its model
 * loads once the scenes before it are ready, or when the visitor is within a few
 * screens of the chapter: as a binary .glb file from a server, or from its base64
 * script copy when the page is opened from disk (where fetch isn't allowed). The
 * scene is then built and its shaders compiled in small slices, so a visitor
 * scrolling past never meets a long freeze. It fails soft: without WebGL the
 * chapter's words still read over its dark stage.
 *
 */
(() => {
  const section = document.getElementById('chapter-now');
  const stage = section && section.querySelector('.now-scene');
  const canvas = section && section.querySelector('.now-canvas');
  if (!section || !stage || !canvas) return;

  const state = (window.NowState = window.NowState || { progress: 0, reveal: 0, visible: false });
  const base = document.currentScript.src;
  const asset = (name) => new URL(`../../assets/now/${name}?v=2`, base).href;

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
  const nextGap = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
  // base64 → bytes without a long loop on the main thread
  const decode = async (b64) => {
    try { return await (await fetch(`data:application/octet-stream;base64,${b64}`)).arrayBuffer(); } catch (e) {
      const bin = atob(b64), out = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return out.buffer;
    }
  };
  // a model: the binary file when there's a server, else its script copy (opened from disk)
  async function model(name) {
    if (location.protocol !== 'file:') {
      try {
        const r = await fetch(asset(`${name}.glb`));
        if (r.ok) return await r.arrayBuffer();
      } catch (e) { /* fall back to the script copy */ }
    }
    await script(asset(`${name}.js`));
    await nextGap();
    const buf = await decode(window.NowAssets[name]);
    delete window.NowAssets[name];
    return buf;
  }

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
        const [bundle, quest3] = await Promise.all([
          window.loadScene3D ? window.loadScene3D() : script(new URL('../lab/lab.bundle.js?v=54', base).href).then(() => window.HiWiLabBundle),
          model('quest3'),
        ]);
        const ui = {
          hint: section.querySelector('.now-hint'),
          scrim: section.querySelector('.now-scrim'),
          cards: [...section.querySelectorAll('.now-card')],
          rew: section.querySelector('.now-rew'),
        };
        // one step per frame; far from the chapter, steps also wait for a pause in the scrolling
        const idle = window.SceneIdle;
        const pause = () => (idle && !state.visible && !state.soon ? Promise.race([idle.quiet(120, 600), nextGap().then(nextGap)]) : nextGap());
        const api = await bundle.startNow({
          canvas, stage, state, ui, pause,
          assets: { quest3 },
        });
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
  // After the BMW bridge, the portrait and the lab, without waiting long for a pause in the
  // scrolling: someone scrolling straight on should find it ready when they arrive.
  window.SceneIdle?.prepare(4, load, 300, 700);
  if (!('IntersectionObserver' in window)) { load(); return; }
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    load();
  }, { rootMargin: '600% 0px 600% 0px' });
  io.observe(section);
})();
