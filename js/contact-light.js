/* Chapter 07 · Contact: the closing line, written in light.
 *
 * The site opens with gold dust gathering into the name (js/opening.js,
 * js/hero-flow.js). It closes the same way: as chapter 06's city goes dark
 * below, its light rises as gold dust and gathers into "Let's build something
 * immersive together.", then the type itself comes up out of it, crisp, and a
 * few motes keep drifting in a low gold glow behind the way to get in touch.
 *
 * A plain 2D canvas (a couple of thousand points): nothing to download, works
 * opened from disk. Everything follows the scroll, so it runs backwards when
 * the visitor scrolls back. Large screens: the chapter's own pinned timeline
 * (js/story.js hands it over as section._contactTl, already smoothed by its
 * scrub; it also brings the type up). Phones: how far the chapter has come
 * into view, smoothed here the same way, and the type's fade is set here. Drawn only
 * while the chapter is on screen; with reduced motion it does nothing and the
 * page is unchanged.
 */
(() => {
  const section = document.getElementById('chapter-contact');
  const stage = section && section.querySelector('.story-stage');
  const title = section && section.querySelector('.finale-title');
  if (!stage || !title || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const smooth = (t) => t * t * (3 - 2 * t);
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const rand = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const compactMQ = matchMedia('(max-width: 720px), (max-height: 600px)');
  // Pinned: on the chapter's timeline (the type comes up from 0.3, js/story.js).
  // Phones: on how far the chapter has come up into view (0 as its top enters, 1 at the page's
  // end: the last chapter is short there, so its title never gets near the top of the screen).
  const BEATS = {
    pinned: { show: [0.0, 0.06], gather: [0.04, 0.34], settle: [0.34, 0.46] },
    phone: { show: [0.0, 0.12], gather: [0.12, 0.6], settle: [0.6, 0.78] },
  };

  function start() {
    const canvas = document.createElement('canvas');
    canvas.className = 'finale-light';
    canvas.setAttribute('aria-hidden', 'true');
    stage.insertBefore(canvas, stage.querySelector('.finale'));
    const ctx = canvas.getContext('2d');
    const coarse = matchMedia('(pointer: coarse)').matches;

    // the title, a word to a span, so each word's own box is where its light goes
    const words = [];
    for (const n of [...title.childNodes]) {
      if (n.nodeType !== 3) continue;
      const f = document.createDocumentFragment();
      for (const part of n.textContent.split(/(\s+)/)) {
        if (!part) continue;
        if (/^\s+$/.test(part)) { f.append(part); continue; }
        const s = document.createElement('span'); s.className = 'finale-word'; s.textContent = part; f.append(s); words.push(s);
      }
      n.replaceWith(f);
    }

    const dot = document.createElement('canvas'); dot.width = dot.height = 32;
    {
      const g = dot.getContext('2d'), rg = g.createRadialGradient(16, 16, 0, 16, 16, 16);
      rg.addColorStop(0, 'rgba(255,238,205,1)'); rg.addColorStop(0.25, 'rgba(255,226,180,0.5)');
      rg.addColorStop(0.6, 'rgba(255,214,160,0.07)'); rg.addColorStop(1, 'rgba(255,214,160,0)');
      g.fillStyle = rg; g.fillRect(0, 0, 32, 32);
    }

    /* ---- the points: where each one goes in the title, and where it rises from ---- */
    let W = 1, H = 1, dpr = 1, P = [];
    const MAXN = coarse ? 1700 : 3000;
    function sample() {
      resized = 0;
      W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight);
      dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      const sb = stage.getBoundingClientRect();
      // the type's own lift (GSAP's y) is left out: the light goes where it will settle
      const lift = (window.gsap && +gsap.getProperty(title, 'y')) || 0;
      const cs = getComputedStyle(title);
      const off = document.createElement('canvas'); off.width = W; off.height = H;
      const g = off.getContext('2d', { willReadFrequently: true });
      g.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      if ('letterSpacing' in g) g.letterSpacing = cs.letterSpacing;
      g.fillStyle = '#fff'; g.textBaseline = 'alphabetic';
      const fs = parseFloat(cs.fontSize) || 48;
      for (const w of words) {
        const r = w.getBoundingClientRect();
        const m = g.measureText(w.textContent);
        const asc = m.fontBoundingBoxAscent ?? fs * 0.8, desc = m.fontBoundingBoxDescent ?? fs * 0.2;
        const base = r.top - sb.top - lift + (r.height - (asc + desc)) / 2 + asc;
        g.fillText(w.textContent, r.left - sb.left, base);
      }
      const step = Math.max(2, Math.round(fs / 26));
      // only the rows the title covers are read back: on an old phone the whole screen is a long wait
      const rows = [...words].map((w) => w.getBoundingClientRect());
      const y0 = Math.max(0, Math.floor((Math.min(...rows.map((r) => r.top)) - sb.top - lift - fs * 0.3) / step) * step);
      const y1 = Math.min(H, Math.ceil(Math.max(...rows.map((r) => r.bottom)) - sb.top - lift + fs * 0.3));
      const hits = [], data = y1 > y0 ? g.getImageData(0, y0, W, y1 - y0).data : null;
      if (data) for (let y = y0; y < y1; y += step) for (let x = 0; x < W; x += step) if (data[((y - y0) * W + x) * 4 + 3] > 120) hits.push(x, y);
      const n = hits.length / 2, keep = Math.min(MAXN, n);
      P = [];
      let minY = H, maxY = 0, minX = W, maxX = 0;
      for (let k = 0; k < keep; k++) {
        const j = Math.floor((k / keep) * n + rand(k * 3.7) * (n / keep)) % n;
        const tx = hits[j * 2] + (rand(k * 1.3) - 0.5) * step, ty = hits[j * 2 + 1] + (rand(k * 2.9) - 0.5) * step;
        minY = Math.min(minY, ty); maxY = Math.max(maxY, ty); minX = Math.min(minX, tx); maxX = Math.max(maxX, tx);
        P.push({
          tx, ty,
          // it rises from below the frame, a little to either side, like light lifting off the city
          sx: tx + (rand(k * 5.1) - 0.5) * W * 0.55, sy: H * (1.02 + rand(k * 7.7) * 0.45),
          d: rand(k * 9.3), sw: (rand(k * 11.1) - 0.5) * 2, ph: rand(k * 13.7) * 6.283,
        });
      }
      titleBox = { top: minY, bottom: maxY, cx: W / 2, left: minX, right: maxX };
      made = keyNow();
    }
    // (made once for each size of the page and place of the title, not each time it scrolls into view)
    let made = '';
    const keyNow = () => [stage.clientWidth, stage.clientHeight, devicePixelRatio, title.offsetTop, title.offsetHeight,
      Math.round(words.reduce((n, w) => n + w.offsetWidth, 0))].join();
    let titleBox = { top: 0, bottom: 0, cx: 0, left: 0, right: 0 };

    /* ---- the motes that stay, drifting up in the glow ---- */
    const ND = coarse ? 70 : 140;
    const motes = Array.from({ length: ND }, (_, k) => ({
      x: rand(k * 3.1), y: rand(k * 5.7), z: 0.25 + rand(k * 7.3) * 0.75,
      ph: rand(k * 9.1) * 6.283, sp: 0.4 + rand(k * 11.9) * 1.1, wx: rand(k * 13.3) * 6.283,
    }));

    /* ---- the frame ---- */
    let raf = 0, last = 0, t = 0, visible = false, vS = null, resized = 0;
    function frame(now) {
      raf = 0;
      if (!visible || document.hidden) return;
      raf = requestAnimationFrame(frame);
      // (a new size is taken once it has settled, right before a drawing: sizing the canvas clears it,
      // so following every step of a dragged window edge blacked the light out for the whole drag)
      if (resized && now - resized > 120) sample();
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0); last = now; t += dt;

      const pinned = section._contactTl && !compactMQ.matches;
      const B = pinned ? BEATS.pinned : BEATS.phone;
      let v;
      if (pinned) v = section._contactTl.progress();
      else {
        // how far the chapter has come into view, eased like the other chapters' scrub (about a
        // third of a second) so a flick of the finger still reads as one smooth move
        const r = section.getBoundingClientRect(), ih = innerHeight || 1;
        const vt = clamp((ih - r.top) / Math.max(1, Math.min(ih, r.height)));
        vS = vS === null ? vt : vS + (vt - vS) * (1 - Math.exp(-dt * 7));
        v = vS;
      }
      const show = smooth(seg(v, ...B.show)), k = seg(v, ...B.gather), settle = smooth(seg(v, ...B.settle));
      // phones: the type comes up out of the light here (large screens: the timeline does it)
      if (!pinned) {
        const a = smooth(seg(v, B.settle[0] - 0.04, B.settle[1]));
        title.style.opacity = a.toFixed(3);
        title.style.filter = a < 0.99 ? `blur(${((1 - a) * 6).toFixed(2)}px)` : '';
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';

      /* the motes: always, faint, in the low glow */
      if (show > 0.002) {
        for (let i = 0; i < ND; i++) {
          const d = motes[i];
          let yy = d.y - t * 0.012 * d.sp * d.z - v * 0.3 * d.z;
          yy -= Math.floor(yy);
          const x = (d.x + Math.sin(t * 0.13 * d.sp + d.wx) * 0.03) * W, y = H * (0.25 + 0.75 * yy);
          const glow = smooth(seg(y / H, 0.25, 0.95));            // brighter low, where the light comes from
          const turn = Math.max(0, Math.sin(t * d.sp + d.ph));
          const a = glow * (0.25 + 0.75 * turn * turn) * (0.35 + 0.65 * d.z) * show * 0.6;
          if (a < 0.01) continue;
          const s = 1 + 2 * d.z;
          ctx.globalAlpha = Math.min(1, a);
          ctx.drawImage(dot, x - s * 2, y - s * 2, s * 4, s * 4);
        }
      }

      /* the title's light */
      if (k > 0 && settle < 1) {
        const fade = 1 - settle;
        for (let i = 0; i < P.length; i++) {
          const q = P[i];
          const kk = easeInOut(clamp(k * 1.55 - q.d * 0.55));
          if (kk <= 0) continue;
          // a gentle curve on the way up, each to its own side, that straightens as it lands
          const bend = Math.sin(Math.PI * kk) * q.sw * W * 0.06;
          const x = q.sx + (q.tx - q.sx) * kk + bend + Math.sin(t * 0.7 + q.ph) * 1.2 * (1 - kk);
          const y = q.sy + (q.ty - q.sy) * kk;
          // in flight, a warm gold; landed, the type's own warm white, with a little shimmer
          const landed = smooth(seg(kk, 0.85, 1));
          const a = (0.35 + 0.55 * landed) * smooth(seg(kk, 0, 0.12)) * fade * (0.85 + 0.15 * Math.sin(t * 2.1 + q.ph));
          if (a < 0.02) continue;
          ctx.globalAlpha = Math.min(1, a);
          ctx.fillStyle = landed > 0.5 ? '#f6efe2' : '#f2c278';
          const s = (coarse ? 1.5 : 1.35) * (1 + 0.5 * (1 - landed));
          ctx.fillRect(x - s / 2, y - s / 2, s, s);
        }
      }
      /* once the type has landed it stays alive: every few seconds a slow band of
         gold glints travels along it, the light still in the letters */
      if (settle > 0 && P.length) {
        const period = 6.5, sweep = 0.55;
        const ph = (t % period) / period;
        if (ph < sweep) {
          // across the title itself, from just before its first letter to just past its last
          const u = smooth(ph / sweep);
          const band = Math.max(40, (titleBox.right - titleBox.left) * 0.12);
          const sx = titleBox.left - band + u * (titleBox.right - titleBox.left + 2 * band);
          // (this canvas is under the type, so each glint is a soft halo that
          // spills out around the letters' edges as the band passes)
          const r = coarse ? 8 : 10;
          for (let i = 0; i < P.length; i += 2) {
            const q = P[i];
            const d = (q.tx - sx) / band;
            if (d <= -1 || d >= 1) continue;
            const w = 1 - d * d;
            const a = w * w * 0.75 * settle * (0.65 + 0.35 * Math.sin(t * 9 + q.ph * 3));
            if (a < 0.02) continue;
            ctx.globalAlpha = Math.min(1, a);
            ctx.drawImage(dot, q.tx - r, q.ty - r, r * 2, r * 2);
          }
        }
      }
      ctx.globalAlpha = 1;
    }
    function wake() { if (!raf && visible) { last = 0; raf = requestAnimationFrame(frame); } }

    const go = () => { if (made !== keyNow()) sample(); wake(); };
    const later = () => { made = ''; if (window.SceneIdle) window.SceneIdle.run(go, 300, 2500); else go(); };
    (document.fonts?.ready || Promise.resolve()).then(later);
    // (on a slow line the letters can arrive long after that)
    document.fonts?.addEventListener?.('loadingdone', later);
    new ResizeObserver(() => {
      if (stage.clientWidth !== W || stage.clientHeight !== H || resized) resized = performance.now();
    }).observe(stage);
    new IntersectionObserver((es) => { visible = es.some((e) => e.isIntersecting); if (visible) go(); }, { rootMargin: '20% 0px' }).observe(stage);
    document.addEventListener('visibilitychange', wake);
    section.classList.add('has-finale-light');
  }

  // story.js builds the chapter's timeline a couple of frames after the page paints (large screens)
  let tries = 0;
  (function wait() {
    if (window.gsap && (section._contactTl || compactMQ.matches || tries > 240)) return start();
    tries++; requestAnimationFrame(wait);
  })();
})();
