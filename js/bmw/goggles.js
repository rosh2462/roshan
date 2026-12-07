/* Chapter 01 · BMW: putting the headset on, as your eyes would see it.
 *
 *   1. the real car, sharp: your eyes are on it;
 *   2. the headset comes down over them (chapter 06's Quest, js/bmw/wear.js),
 *      a little out of focus because your eyes stay on the car, more so as it
 *      nears your face, and the light drops as it seals the room out;
 *   3. a reflex blink as it reaches your face: the cut;
 *   4. the eyes open inside it, onto passthrough: the same car, seen through the
 *      headset's cameras (a touch flatter and cooler), framed by the soft
 *      rounded edge of its field of view, and coming into focus;
 *   5. the headset maps the room, as a Quest 3 does: a wave of scan mesh sweeps
 *      out from the car, and right behind it the virtual car resolves over the
 *      real one;
 *   6. you stop noticing the headset: the edge of the view relaxes outward, and
 *      the chapter's VR viewport takes its place.
 *
 * All of it is one number (section._gogglesProgress, 0..1, over a stretch of the
 * chapter that js/chapters.js gives extra scroll), so scrolling back runs it in
 * reverse: you blink, the light floods back, the headset lifts away. Everything
 * is drawn at full resolution. Without the 3D (not loaded in time) the headset's
 * shadow is still felt (the dimming and the blink).
 */
(() => {
  const root = document.documentElement;
  const section = document.getElementById('bmw-chapter');
  if (!section || !root.classList.contains('has-goggles')) return;
  const host = section.querySelector('.goggles');
  const veil = section.querySelector('.reveal-veil');
  const view = section.querySelector('.zoom-bg-image');      // the car's own frame
  const twin = section.querySelector('.twin');               // the virtual car
  const plane = section.querySelector('.photo-plane');
  if (!host || !veil || !view || !twin || !plane) return;
  const base = document.currentScript.src;
  const asset = (name) => new URL(`../../assets/now/${name}?v=2`, base).href;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const smooth = (t) => t * t * (3 - 2 * t);
  const coarse = matchMedia('(pointer: coarse)').matches;

  /* ---- the layers ---- */
  const el = (cls, tag = 'div') => { const e = document.createElement(tag); e.className = cls; host.appendChild(e); return e; };
  const dim = el('wear-dim');                                  // the room's light, falling
  const headset = el('wear-headset', 'canvas');                // the headset
  const mesh = el('wear-mesh', 'canvas');                      // the headset mapping the room
  const fov = el('wear-fov'); const win = el('wear-fov__win'); fov.appendChild(win);
  const lidTop = el('wear-lid wear-lid--top'), lidBottom = el('wear-lid wear-lid--bottom');

  /* ---- loading the 3D headset (chapter 06's model): early, right after the opening ---- */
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
        api = await bundle.startWear({ canvas: headset, quest, coarse, pause: nextGap });
        sized = ''; draw();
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
    if (prop.startsWith('--') || prop.includes('-')) node.style.setProperty(prop, value); else node.style[prop] = value;
  };
  const px = (name) => parseFloat(veil.style.getPropertyValue(name)) || 0;
  let sized = '';
  function size(W, H) {
    const key = `${W}x${H}`;
    if (key === sized || !api) return;
    sized = key;
    api.resize(W, H, devicePixelRatio || 1);
  }
  // the scan mesh: a triangulated net over the view, drawn once per size at full resolution
  let meshed = '';
  function drawMesh(W, H) {
    const key = `${W}x${H}`;
    if (key === meshed) return;
    meshed = key;
    const d = Math.min(devicePixelRatio || 1, 2);
    mesh.width = Math.round(W * d); mesh.height = Math.round(H * d);
    const g = mesh.getContext('2d');
    g.setTransform(d, 0, 0, d, 0, 0);
    const step = coarse ? 30 : 42, cols = Math.ceil(W / step) + 3, rows = Math.ceil(H / (step * 0.87)) + 3;
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) - 0.5;
    const P = [];
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++)
      P.push([(i - 1 + (j % 2) * 0.5) * step + rnd() * step * 0.45, (j - 1) * step * 0.87 + rnd() * step * 0.4]);
    const at = (i, j) => P[j * cols + i];
    g.strokeStyle = 'rgba(150, 205, 255, 0.55)'; g.lineWidth = 0.75; g.beginPath();
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
      const a = at(i, j), b = at(i + 1, j), c = at(i + (j % 2), j + 1);
      g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.lineTo(a[0], a[1]);
      const e = j % 2 ? at(i + 1, j + 1) : at(i, j + 1), f = j % 2 ? b : a;
      g.moveTo(f[0], f[1]); g.lineTo(e[0], e[1]);
    }
    g.stroke();
    g.fillStyle = 'rgba(205, 232, 255, 0.9)';
    for (const p of P) { g.beginPath(); g.arc(p[0], p[1], 1.1, 0, 6.2832); g.fill(); }
  }

  /* ---- the moment ---- */
  let shown = false;
  function draw() {
    const vp = section._gogglesProgress || 0;
    const inside = vp > 0 && vp < 0.995;
    if (inside !== shown) {
      shown = inside;
      host.style.visibility = inside ? 'visible' : 'hidden';
      if (!inside) {
        // outside the moment the chapter's own looks apply: the real car before, the virtual after
        view.style.filter = ''; twin.style.webkitMaskImage = twin.style.maskImage = ''; last.clear();
        return;
      }
    }
    if (!inside) return;
    const W = host.clientWidth, H = host.clientHeight;
    const lx = (px('--l1x') + px('--l2x')) / 2, ly = (px('--l1y') + px('--l2y')) / 2;   // the car's centre on screen

    // 2. the headset comes down; the room dims
    const approach = seg(vp, 0.0, 0.34);
    const near = smooth(approach);
    put(dim, 'opacity', (0.62 * near * (1 - smooth(seg(vp, 0.36, 0.4)))).toFixed(3));
    if (api && vp < 0.36) {
      size(W, H);
      api.render(Math.min(0.46, approach * 0.46), [[px('--l1x'), px('--l1y')], [px('--l2x'), px('--l2y')]]);
    }
    put(headset, 'opacity', (vp < 0.36 ? smooth(seg(vp, 0.0, 0.08)) : 0).toFixed(3));
    // a little out of focus (your eyes are on the car), more so as it nears your face
    put(headset, 'filter', `blur(${(1.5 + 7 * Math.pow(near, 1.6)).toFixed(1)}px) brightness(${(0.95 - 0.7 * near).toFixed(2)})`);

    // 3. the blink: lids close as it reaches your face, and open inside it
    // (each starts 100px beyond its edge, behind its soft shadow; shut, they overlap well past the middle)
    const shut = smooth(seg(vp, 0.27, 0.345)) * (1 - smooth(seg(vp, 0.375, 0.46)));
    put(lidTop, 'transform', `translate3d(0, ${(shut * (0.62 * H + 100)).toFixed(1)}px, 0)`);
    put(lidBottom, 'transform', `translate3d(0, ${(-shut * (0.56 * H + 100)).toFixed(1)}px, 0)`);

    // 4. passthrough: the field of view, the eyes focusing
    const pt = vp >= 0.355 ? 1 : 0;                       // switched while the eyes are closed
    const virtual = smooth(seg(vp, 0.58, 0.8));          // 5. the room is mapped
    const relax = smooth(seg(vp, 0.8, 0.97));            // 6. you stop noticing the edge
    put(fov, 'opacity', (pt * (1 - relax)).toFixed(3));
    put(win, 'transform', `translate(-50%, -50%) scale(${(1 + 0.9 * relax).toFixed(4)})`);
    const focus = pt * 6 * (1 - smooth(seg(vp, 0.41, 0.53)));
    const look = pt * (1 - virtual);
    put(view, 'filter', pt
      ? `blur(${focus.toFixed(2)}px) saturate(${(1 - 0.3 * look).toFixed(3)}) contrast(${(1 - 0.06 * look).toFixed(3)})`
      : '');

    // 5. the headset maps the room: a wave of scan mesh from the car out, the virtual car right behind it
    const r = section._photoRect, w = plane.offsetWidth;
    const reach = Math.hypot(Math.max(lx, W - lx), Math.max(ly, H - ly)) + 320;
    const rad = virtual * reach;
    const scanning = vp > 0.58 && vp < 0.8;
    if (scanning) {
      drawMesh(W, H);
      const f = (n) => Math.max(0, n).toFixed(1);
      const m = `radial-gradient(circle at ${lx.toFixed(1)}px ${ly.toFixed(1)}px, transparent ${f(rad - 300)}px, rgba(0,0,0,.28) ${f(rad - 110)}px, #000 ${f(rad - 3)}px, transparent ${f(rad + 3)}px)`;
      put(mesh, '-webkit-mask-image', m); put(mesh, 'mask-image', m);
    }
    put(mesh, 'opacity', scanning ? '1' : '0');
    if (r && r.width && w) {
      const k = w / r.width, cx = (lx - r.x) * k, cy = (ly - r.y) * k, R = Math.max(0, rad - 70) * k, F = 120 * k;
      const m = vp < 0.58 ? 'linear-gradient(transparent, transparent)'
        : `radial-gradient(circle at ${cx.toFixed(1)}px ${cy.toFixed(1)}px, #000 ${Math.max(0, R - F).toFixed(1)}px, transparent ${(R + 0.5).toFixed(1)}px)`;
      put(twin, '-webkit-mask-image', m); put(twin, 'mask-image', m);
    }
  }
  section.addEventListener('sceneprogress', () => draw());
  addEventListener('resize', () => { sized = ''; meshed = ''; });
})();
