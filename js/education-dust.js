/* Chapter 05 · Education: written in light.
 *
 * The degree isn't printed, it is signed. A point of gold light writes
 * "MSc, Computer Science for Digital Media" line by line, the way a pen signs a
 * diploma: the letters are left behind as glowing gold, which then settles into
 * the solid type. "Bauhaus-Universität Weimar" lands after it like a seal being
 * pressed, with a soft ring of gold dust. Around it, fine dust turns in the
 * spotlight; at the end, as the floor light opens into dawn, the dust warms to
 * gold and rises towards chapter 06.
 *
 * Like the rest of the site, the thing is made of light, and everything is a
 * function of the scroll, so it runs backwards when the visitor scrolls back.
 * Large screens: the chapter's own pinned timeline (js/story.js hands it over as
 * section._eduTl). Phones: the same beats follow the section's way up the
 * screen. Two plain 2D canvases (nothing to download; works opened from disk),
 * drawn only while the chapter is on screen; with reduced motion it does
 * nothing and the page is unchanged.
 */
(() => {
  const section = document.getElementById('chapter-education');
  const hall = section && section.querySelector('.grad-hall');
  if (!hall || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const smooth = (t) => t * t * (3 - 2 * t);
  const easeOut = (t) => 1 - (1 - t) * (1 - t) * (1 - t);
  const rand = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  // phones and short screens: the story leaves this chapter unpinned (js/story.js, compact)
  const compactMQ = matchMedia('(max-width: 720px), (max-height: 600px)');

  // Where each beat sits. Pinned: on the chapter's timeline (story.js places the type to match).
  // Phones: on the section's way up the screen (0 as its top enters, 1 as its bottom leaves).
  const BEATS = {
    pinned: { write: [0.19, 0.34], settle: [0.335, 0.38], seal: [0.375, 0.45], dawn: [0.76, 0.97], out: [0.92, 1] },
    phone: { write: [0.27, 0.46], settle: [0.45, 0.5], seal: [0.48, 0.58], dawn: [0.72, 0.95], out: [0.9, 1] },
  };

  function start() {
    const back = document.createElement('canvas');      // the dust in the beam, behind the type
    back.className = 'grad-particles';
    back.setAttribute('aria-hidden', 'true');
    hall.insertBefore(back, hall.querySelector('.grad-vignette'));
    const front = document.createElement('canvas');     // the writing and the seal, in front of it
    front.className = 'grad-particles grad-writing';
    front.setAttribute('aria-hidden', 'true');
    const block = section.querySelector('.degree-block');
    block.parentNode.insertBefore(front, block.nextSibling);
    section.classList.add('has-grad-particles');
    const bctx = back.getContext('2d'), fctx = front.getContext('2d');
    const beamEl = hall.querySelector('.grad-beam');
    const dustEl = hall.querySelector('.grad-dust');
    const foil = section.querySelector('.foil');
    const inst = section.querySelector('.degree-institution');
    const coarse = matchMedia('(pointer: coarse)').matches;

    // a soft round spot, drawn once and stamped for every mote
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 32;
    {
      const g = sprite.getContext('2d'), r = g.createRadialGradient(16, 16, 0, 16, 16, 16);
      r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,0.55)');
      r.addColorStop(0.6, 'rgba(255,255,255,0.08)'); r.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = r; g.fillRect(0, 0, 32, 32);
    }
    const tint = (rgb) => {
      const c = document.createElement('canvas'); c.width = c.height = 32;
      const g = c.getContext('2d'); g.drawImage(sprite, 0, 0);
      g.globalCompositeOperation = 'source-in'; g.fillStyle = `rgb(${rgb})`; g.fillRect(0, 0, 32, 32);
      return c;
    };
    const WHITE = tint('255,246,228'), WARM = tint('255,214,150'), GOLD = tint('255,200,110'), HOT = tint('255,240,200');

    /* ---- dust in the beam ---- */
    const N = coarse ? 170 : 340;
    const motes = Array.from({ length: N }, (_, i) => ({
      x: rand(i * 3.1) * 2 - 1, y: rand(i * 5.7), z: 0.25 + rand(i * 7.3) * 0.75,
      ph: rand(i * 9.1) * 6.283, sp: 0.4 + rand(i * 11.9) * 1.1, wx: rand(i * 13.3) * 6.283, wy: rand(i * 17.7) * 6.283,
    }));

    /* ---- the title, as points of light in writing order ---- */
    let ink = [], lines = [], titleBox = null;
    function buildInk() {
      // Each word drawn where the page lays it out (read from the markup: the stage may still be
      // hidden), then sampled into points; each point knows its line and how far along it is.
      const hb = hall.getBoundingClientRect(), box = foil.getBoundingClientRect();
      if (box.width < 2 || box.height < 2) { ink = []; return; }
      const cs = getComputedStyle(foil);
      const c = document.createElement('canvas');
      c.width = Math.round(box.width); c.height = Math.round(box.height);
      const g = c.getContext('2d');
      g.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff';
      const range = document.createRange(), walk = document.createTreeWalker(foil, NodeFilter.SHOW_TEXT);
      const rows = new Map();
      for (let n = walk.nextNode(); n; n = walk.nextNode()) {
        const re = /\S+/g; let m;
        while ((m = re.exec(n.data))) {
          range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length);
          const r = range.getBoundingClientRect();
          if (!r.width) continue;
          const x = r.left - box.left, y = r.top - box.top;
          g.fillText(m[0], x, y + r.height * 0.78);
          const key = Math.round(y);
          const row = rows.get(key) || { top: y, h: r.height, l: x, r: x + r.width };
          row.l = Math.min(row.l, x); row.r = Math.max(row.r, x + r.width); rows.set(key, row);
        }
      }
      lines = [...rows.values()].sort((a, b) => a.top - b.top);
      const data = g.getImageData(0, 0, c.width, c.height).data;
      const step = coarse ? 2.4 : 2.2;
      ink = [];
      let k = 0;
      for (let y = 0; y < c.height; y += step) for (let x = 0; x < c.width; x += step) {
        const jx = x + (rand(k * 1.7) - 0.5) * step, jy = y + (rand(k * 2.9) - 0.5) * step; k++;
        const xi = Math.round(jx), yi = Math.round(jy);
        if (xi < 0 || yi < 0 || xi >= c.width || yi >= c.height || data[(yi * c.width + xi) * 4 + 3] < 140) continue;
        const li = Math.max(0, lines.findIndex((L) => jy >= L.top && jy < L.top + L.h));
        const L = lines[li];
        ink.push({ x: jx, y: jy, li, r: li + clamp((jx - L.l) / Math.max(1, L.r - L.l)), tw: rand(k * 5.3) });
      }
      titleBox = { x: box.left - hb.left, y: box.top - hb.top, w: c.width, h: c.height };
    }
    // the pen's height on its line at a point along it: it rises and falls as it moves, like a hand writing
    const penY = (L, f) => L.top + L.h * (0.52 + 0.34 * Math.sin(f * (L.r - L.l) * 0.11) * Math.cos(f * (L.r - L.l) * 0.023));

    /* ---- size and the beam's footprint ---- */
    let W = 1, H = 1, dpr = 1, beam = { cx: 0, top: 0, w: 1, h: 1 };
    function resize() {
      W = Math.max(1, hall.clientWidth); H = Math.max(1, hall.clientHeight);
      dpr = Math.min(devicePixelRatio || 1, 2);
      back.width = front.width = Math.round(W * dpr); back.height = front.height = Math.round(H * dpr);
      const hb = hall.getBoundingClientRect(), bb = beamEl.getBoundingClientRect();
      beam = { cx: bb.left - hb.left + bb.width / 2, top: bb.top - hb.top, w: bb.width, h: bb.height };
      buildInk();
    }
    const lightAt = (x, y) => {   // the beam's light at a point: the ellipse its CSS gradient draws
      const u = (x - beam.cx) / (beam.w * 0.6), v = (y - beam.top) / (beam.h * 1.1);
      const r = Math.sqrt(u * u + v * v) / 0.74;
      return r >= 1 ? 0 : smooth(1 - r);
    };

    /* ---- sparks the pen throws off as it writes (they live in time, not scroll) ---- */
    const sparks = [];
    let lastPen = null;

    /* ---- the frame ---- */
    let raf = 0, last = 0, t = 0, visible = false;
    function frame(now) {
      raf = 0;
      if (!visible || document.hidden) return;
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0); last = now; t += dt;

      const pinned = section._eduTl && !compactMQ.matches;
      const B = pinned ? BEATS.pinned : BEATS.phone;
      let p, show;
      if (pinned) {
        p = section._eduTl.progress();
        show = +gsap.getProperty(dustEl, 'opacity') || 0;
      } else {
        const r = section.getBoundingClientRect(), ih = innerHeight || 1;
        p = clamp((ih - r.top) / (r.height + ih));
        show = smooth(seg(p, 0.04, 0.22));
      }
      const w = seg(p, ...B.write);                       // how much of the title is written
      const settle = smooth(seg(p, ...B.settle));          // the gold settles into the type
      const seal = seg(p, ...B.seal);
      const dawn = smooth(seg(p, ...B.dawn));
      const gone = 1 - smooth(seg(p, ...B.out));
      if (!pinned) {
        // on phones the type is ours to reveal: the title once it is written, the seal as it lands
        foil.style.opacity = settle.toFixed(3);
        inst.style.opacity = smooth(seg(seal, 0.1, 0.4)).toFixed(3);
        inst.style.transform = `scale(${(1.12 - 0.12 * easeOut(seg(seal, 0.1, 0.45))).toFixed(4)})`;
      }

      /* the dust */
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bctx.clearRect(0, 0, W, H);
      bctx.globalCompositeOperation = 'lighter';
      if (show > 0.002 || dawn > 0) {
        const span = beam.w * 0.7;
        for (let i = 0; i < N; i++) {
          const m = motes[i];
          const wx = Math.sin(t * 0.13 * m.sp + m.wx) * 0.05 + Math.sin(t * 0.07 + m.wy) * 0.03;
          const wy = Math.sin(t * 0.11 * m.sp + m.wy) * 0.02;
          let yy = m.y + wy - p * (0.25 + 0.55 * m.z) - t * 0.004 * m.z - dawn * dawn * (0.35 + 0.5 * m.z);
          yy -= Math.floor(yy);
          const x = beam.cx + (m.x + wx) * span, y = beam.top + yy * (H - beam.top + beam.h * 0.08);
          const turn = Math.max(0, Math.sin(t * m.sp + m.ph));
          const glint = 0.4 + 0.6 * turn * turn * turn;
          const L = Math.max(lightAt(x, y), dawn * 0.55);
          const near = m.z > 0.93;
          const a = L * glint * (0.45 + 0.75 * m.z) * Math.max(show, dawn) * gone * (near ? 0.3 : 1.05);
          if (a < 0.01) continue;
          const s = (1.1 + 2.2 * m.z) * (1 + 0.25 * dawn) * (near ? 3.2 : 1);
          bctx.globalAlpha = Math.min(1, a);
          bctx.drawImage(dawn > 0.5 ? GOLD : dawn > 0.15 ? WARM : WHITE, x - s * 2, y - s * 2, s * 4, s * 4);
        }
      }
      bctx.globalAlpha = 1;

      /* the writing */
      fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fctx.clearRect(0, 0, W, H);
      fctx.globalCompositeOperation = 'lighter';
      const nL = lines.length;
      if (titleBox && nL && w > 0 && settle < 1) {
        const u = w * nL;                                   // the pen: line index + how far along it
        const inkA = 1 - settle;
        // settled ink: warm gold, a faint shimmer; fresh ink flares where the pen has just been
        for (let i = 0; i < ink.length; i++) {
          const d = ink[i], age = u - d.r;
          if (age < 0) continue;
          const L = lines[d.li], fresh = Math.exp(-age * 14);
          const pull = Math.exp(-age * 30);                  // it was laid down by the pen: it starts at the pen's height
          const y = d.y + (penY(L, d.r - d.li) - d.y) * pull;
          const a = (0.82 + 0.18 * Math.sin(t * 2.2 + d.tw * 40) + 1.6 * fresh) * inkA;
          if (a < 0.02) continue;
          fctx.globalAlpha = Math.min(1, a);
          fctx.fillStyle = fresh > 0.35 ? '#fff4d8' : '#f8d08a';
          const s = 1.8 + 1.2 * fresh;
          fctx.fillRect(titleBox.x + d.x - s / 2, titleBox.y + y - s / 2, s, s);
        }
        // the pen itself, while it writes, and the sparks it throws off
        if (w < 1) {
          const li = Math.min(nL - 1, Math.floor(u)), L = lines[li], f = u - li;
          const px = titleBox.x + L.l + f * (L.r - L.l), py = titleBox.y + penY(L, f);
          fctx.globalAlpha = 0.9 * inkA;
          fctx.drawImage(HOT, px - 9, py - 9, 18, 18);
          fctx.globalAlpha = 0.35 * inkA;
          fctx.drawImage(WARM, px - 26, py - 26, 52, 52);
          if (lastPen && Math.hypot(px - lastPen.x, py - lastPen.y) > 1) {
            for (let k = 0; k < 3; k++) sparks.push({ x: px, y: py, vx: (Math.random() - 0.3) * 60, vy: -20 - Math.random() * 50, age: 0, life: 0.5 + Math.random() * 0.6 });
          }
          lastPen = { x: px, y: py };
        } else lastPen = null;
      } else lastPen = null;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.age += dt;
        if (s.age >= s.life) { sparks.splice(i, 1); continue; }
        s.vy += 90 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
        fctx.globalAlpha = (1 - s.age / s.life) * 0.8;
        fctx.drawImage(GOLD, s.x - 3, s.y - 3, 6, 6);
      }
      if (sparks.length > 200) sparks.splice(0, sparks.length - 200);

      /* the seal: the university's name is pressed on, and a ring of gold dust spreads from it */
      if (seal > 0 && seal < 1) {
        const hb = hall.getBoundingClientRect(), ib = inst.getBoundingClientRect();
        const cx = ib.left - hb.left + ib.width / 2, cy = ib.top - hb.top + ib.height / 2;
        const k = easeOut(seg(seal, 0.15, 1)), fade = smooth(seg(seal, 0.12, 0.25)) * (1 - smooth(seg(seal, 0.45, 1)));
        const R = ib.width * 0.32 + k * ib.width * 0.55;
        const glow = Math.exp(-((seal - 0.2) ** 2) / 0.006);
        fctx.globalAlpha = 0.5 * glow;
        fctx.drawImage(WARM, cx - ib.width * 0.7, cy - ib.height * 2.2, ib.width * 1.4, ib.height * 4.4);
        const n = coarse ? 70 : 120;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * 6.283 + rand(i) * 0.08, rr = R * (0.92 + 0.16 * rand(i * 3.7));
          const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr * 0.32;
          fctx.globalAlpha = fade * (0.35 + 0.65 * rand(i * 5.1));
          const s = 1.2 + 1.6 * rand(i * 7.9);
          fctx.drawImage(GOLD, x - s * 2, y - s * 2, s * 4, s * 4);
        }
      }
      fctx.globalAlpha = 1;
    }
    function wake() { if (!raf && visible) { last = 0; raf = requestAnimationFrame(frame); } }

    resize();
    new ResizeObserver(() => resize()).observe(hall);
    document.fonts && document.fonts.ready.then(buildInk);
    new IntersectionObserver((es) => { visible = es.some((e) => e.isIntersecting); if (visible) { resize(); wake(); } }).observe(hall);
    document.addEventListener('visibilitychange', wake);
    // leaving the phone layout (a rotation, a wider window): give the type back to the story
    compactMQ.addEventListener?.('change', () => { foil.style.opacity = ''; inst.style.opacity = ''; inst.style.transform = ''; });
  }

  // story.js builds the chapter's timeline a couple of frames after the page paints (on large
  // screens); on phones the section is drawn from its scroll position from the start
  let tries = 0;
  (function wait() {
    if (window.gsap && (section._eduTl || compactMQ.matches || tries > 240)) return start();
    tries++; requestAnimationFrame(wait);
  })();
})();
