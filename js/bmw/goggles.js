/* Chapter 01 · BMW: putting the headset on, in first person, in the empty dark.
 *
 * Your name's light has traced two headlamp outlines in the dark, and there is
 * no car. The chapter holds there (js/chapters.js gives it extra scroll) while:
 *
 *   1. you bring chapter 06's Quest up from below and look at it: its visor
 *      towards you, lit and in focus; your head tips down to it, so the scene
 *      rises in the frame (js/bmw/wear.js draws it);
 *   2. you turn it round and bring it to your eyes, where it goes out of focus;
 *      your head comes back up level;
 *   3. the light seal closes: the dark comes in from the edges, the foam's inner
 *      edge catches a little light, the nose cut-out low in the middle, and the
 *      outlines stay in a soft, rounded window; the strap settles it.
 *
 * Then the chapter runs on: inside the headset the lamps ignite and the car is
 * revealed, and the window opens out as it is (by 0.40 of the chapter). So the
 * car only exists in VR.
 *
 * All of it is two numbers, section._gogglesProgress (0..1 over the hold) and
 * the chapter's own progress, so scrolling back runs it in reverse: the window
 * closes as the car goes dark, the seal lifts, the headset comes off.
 */
(() => {
  const root = document.documentElement;
  const section = document.getElementById('bmw-chapter');
  if (!section || !root.classList.contains('has-goggles')) return;
  const host = section.querySelector('.goggles');
  const view = section.querySelector('.zoom-bg-image');      // the photo's frame (its transforms are GSAP's)
  if (!host || !view) return;
  const base = document.currentScript.src;
  const asset = (name) => new URL(`../../assets/now/${name}?v=2`, base).href;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const smooth = (t) => t * t * (3 - 2 * t);
  const OPEN_FROM = 0.29, OPEN_TO = 0.4, GONE = 0.405;   // the chapter's own clock

  /* ---- the layers ---- */
  const el = (cls, tag = 'div') => { const e = document.createElement(tag); e.className = cls; host.appendChild(e); return e; };
  const headset = el('wear-headset', 'canvas');
  const seal = el('wear-seal');

  /* ---- loading the 3D headset (chapter 06's model): early, it is needed soon after the opening ---- */
  const script = (src) => new Promise((resolve, reject) => {
    const s = document.createElement('script'); s.src = src; s.async = true; s.onload = resolve;
    s.onerror = () => reject(new Error(`could not load ${src}`)); document.head.appendChild(s);
  });
  const nextGap = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
  async function model(name) {
    if (location.protocol !== 'file:') {
      try { const r = await fetch(asset(`${name}.glb`)); if (r.ok) return await r.arrayBuffer(); } catch (e) { /* the script copy */ }
    }
    if (!(window.NowAssets && window.NowAssets[name])) await script(asset(`${name}.js`));
    await nextGap();
    const b64 = window.NowAssets[name];
    try { return await (await fetch(`data:application/octet-stream;base64,${b64}`)).arrayBuffer(); } catch (e) {
      const bin = atob(b64), out = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return out.buffer;
    }
  }
  let api = null, loading = null;
  function load() {
    if (loading) return loading;
    loading = (async () => {
      try {
        const [bundle, quest] = await Promise.all([window.loadScene3D(), model('quest3')]);
        api = await bundle.startWear({ canvas: headset, quest, pause: nextGap });
        // drawn once at each side of its turn while still hidden, so nothing is first drawn mid-scroll
        sized = ''; size(host.clientWidth || innerWidth, host.clientHeight || innerHeight);
        for (const t of [0.3, 0.7, 0.9]) { api.render(t); await nextGap(); }
        draw();
      } catch (err) { console.warn('BMW headset unavailable —', err); }
    })();
    return loading;
  }
  if (window.SceneIdle) window.SceneIdle.prepare(0.5, load, 200, 1500);
  else setTimeout(load, 2500);

  /* ---- helpers ---- */
  const last = new Map();
  const put = (node, prop, value) => {
    const key = node.className + prop;
    if (last.get(key) === value) return;
    last.set(key, value);
    if (prop.startsWith('--')) node.style.setProperty(prop, value); else node.style[prop] = value;
  };
  let sized = '';
  function size(W, H) {
    const key = `${W}x${H}`;
    if (key === sized || !api) return;
    sized = key;
    api.resize(W, H, devicePixelRatio || 1);
  }

  // the window you see through once it is on: both lenses' views merged, rounded, the nose
  // cut-out low in the middle, the foam's inner edge catching a little light. open: 0 sealed .. 1 gone
  function sealLook(open, tall) {
    if (open >= 0.999) return 'none';
    const k = 1 - open, e = smooth(open);
    const rx = (tall ? 60 : 42) + e * 70, ry = (tall ? 40 : 47) + e * 70, soft = 22 + 8 * e;
    return [
      `radial-gradient(${tall ? 13 : 8}% ${tall ? 9 : 15}% at 50% 97%, rgba(3,4,6,${(0.95 * k).toFixed(3)}) 45%, rgba(3,4,6,0) 100%)`,
      `radial-gradient(${rx.toFixed(2)}% ${ry.toFixed(2)}% at 50% 47%, rgba(120,135,160,0) ${(96 - soft).toFixed(2)}%, rgba(120,135,160,${(0.06 * k).toFixed(3)}) ${(99 - soft * 0.6).toFixed(2)}%, rgba(120,135,160,0) ${(100 - soft * 0.25).toFixed(2)}%)`,
      `radial-gradient(${rx.toFixed(2)}% ${ry.toFixed(2)}% at 50% 47%, rgba(2,3,5,0) ${(100 - soft).toFixed(2)}%, rgba(2,3,5,${(0.97 * k).toFixed(3)}) 100%)`,
    ].join(',');
  }

  // the photo moves with your head through GSAP (which owns its transform; the timeline never
  // moves it vertically), the layers over it through their own translate (css/style.css)
  let headNow = 0;
  function headTo(y) {
    if (y === headNow || !window.gsap) return;
    headNow = y;
    window.gsap.set(view, { y });
  }

  /* ---- the move ---- */
  let shown = false;
  function draw() {
    const vp = section._gogglesProgress || 0;
    const tp = section._sceneProgress || 0;
    const inside = vp > 0 && tp < GONE;
    if (inside !== shown) {
      shown = inside;
      host.style.visibility = inside ? 'visible' : 'hidden';
      if (!inside) { section.style.removeProperty('--head-y'); headTo(0); last.clear(); return; }
    }
    if (!inside) return;
    if (!loading) load();
    const W = host.clientWidth, H = host.clientHeight, tall = H > W;
    const px = Math.min(W, H) / 720;     // blur in the same share of the view on any screen

    // your head: tips down to meet the headset (the scene rises), comes back level as it
    // reaches your eyes, and a small settle as the strap takes it
    const tip = smooth(seg(vp, 0.05, 0.35)) * (1 - smooth(seg(vp, 0.6, 0.9)));
    const settle = Math.sin(Math.PI * seg(vp, 0.86, 1)) * (1 - seg(vp, 0.86, 1));
    const headY = Math.round(-H * (0.055 * tip + 0.006 * settle) * 10) / 10;
    put(section, '--head-y', `${headY}px`);
    headTo(headY);

    // the headset: in focus while you look at it and turn it round; out of focus and into
    // shadow as it comes to your eyes; gone into the seal once it is on
    const near = smooth(seg(vp, 0.56, 0.93));
    const fade = 1 - smooth(seg(vp, 0.82, 0.95));
    if (api && fade > 0.002) {
      size(W, H);
      api.render(vp);
      // sharp (no filter at all) while you look at it
      const b = 30 * near * near * px;
      put(headset, 'filter', b >= 0.3 ? `blur(${b.toFixed(1)}px) brightness(${(1 - 0.7 * near).toFixed(3)})` : 'none');
    }
    put(headset, 'opacity', api ? fade.toFixed(3) : '0');

    // the seal: closing as it reaches your eyes; then, in VR, opening out as the car is revealed
    const open = vp < 1 ? 1 - smooth(seg(vp, 0.7, 0.95)) : smooth(seg(tp, OPEN_FROM, OPEN_TO));
    put(seal, 'background', sealLook(open, tall));
  }
  // the chapter's timeline stands still during the hold, so the scroll clock drives it too
  section.addEventListener('sceneprogress', () => draw());
  addEventListener('sceneclock', () => draw());
  addEventListener('resize', () => { sized = ''; });
})();
