/* Chapter 05 · Education: the light in the hall.
 *
 * 1. Dust in the beam: a few hundred fine motes that show only where the
 *    spotlight falls. Each turns slowly as it drifts, so it glints now and
 *    then, and nearer ones drift faster with the scroll than far ones, which
 *    gives the hall its depth.
 * 2. Gold off the foil: as the foil shine sweeps across the degree title, a
 *    few flecks lift off the letters just behind it, float up and fade.
 * 3. Dawn: as the floor light opens into dawn at the end of the chapter, the
 *    motes warm to gold and rise out of the frame, into chapter 06's dark.
 *
 * A plain 2D canvas (nothing to download; works opened from disk), driven by
 * the chapter's own timeline (js/story.js hands it over as section._eduTl),
 * so it runs backwards when the visitor scrolls back. It draws only while the
 * chapter is on screen. Without the story (reduced motion, small screens) it
 * does nothing and the page is unchanged.
 */
(() => {
  const section = document.getElementById('chapter-education');
  const hall = section && section.querySelector('.grad-hall');
  if (!hall || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const smooth = (t) => t * t * (3 - 2 * t);
  const rand = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  function start(tl) {
    const canvas = document.createElement('canvas');
    canvas.className = 'grad-particles';
    canvas.setAttribute('aria-hidden', 'true');
    hall.insertBefore(canvas, hall.querySelector('.grad-vignette'));
    section.classList.add('has-grad-particles');
    const ctx = canvas.getContext('2d');
    // the gold flecks get a layer of their own in front of the title, so they lift off its letters
    const front = document.createElement('canvas');
    front.className = 'grad-particles grad-flecks';
    front.setAttribute('aria-hidden', 'true');
    const block = section.querySelector('.degree-block');
    block.parentNode.insertBefore(front, block.nextSibling);
    const fctx = front.getContext('2d');
    const beamEl = hall.querySelector('.grad-beam');
    const dustEl = hall.querySelector('.grad-dust');
    const glowEl = hall.querySelector('.grad-floor-glow');
    const foil = section.querySelector('.foil');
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
    // the same spot tinted, one per colour we need (canvas can't tint a drawImage)
    const tint = (rgb) => {
      const c = document.createElement('canvas'); c.width = c.height = 32;
      const g = c.getContext('2d'); g.drawImage(sprite, 0, 0);
      g.globalCompositeOperation = 'source-in'; g.fillStyle = `rgb(${rgb})`; g.fillRect(0, 0, 32, 32);
      return c;
    };
    const WHITE = tint('255,246,228'), WARM = tint('255,214,150'), GOLD = tint('255,200,110');

    /* ---- the motes ---- */
    const N = coarse ? 220 : 460;
    const motes = Array.from({ length: N }, (_, i) => ({
      x: rand(i * 3.1) * 2 - 1,                 // across the beam, -1..1 of its half-width (a little beyond)
      y: rand(i * 5.7),                         // down the hall, 0..1
      z: 0.25 + rand(i * 7.3) * 0.75,           // depth: near ones are bigger, brighter, quicker
      ph: rand(i * 9.1) * 6.283, sp: 0.4 + rand(i * 11.9) * 1.1,   // how it turns (glints)
      wx: rand(i * 13.3) * 6.283, wy: rand(i * 17.7) * 6.283,      // its wander
    }));

    /* ---- the gold flecks ---- */
    const flecks = [];
    let mask = null, maskBox = null, lastBand = null;
    function buildMask() {
      // The title's letters, drawn into an offscreen canvas so flecks start on the glyphs: word by
      // word, each where the page lays it out (the stage is still hidden when this first runs, so
      // the text is read from the markup, not from what is rendered).
      const hb = hall.getBoundingClientRect(), box = foil.getBoundingClientRect();
      if (box.width < 2 || box.height < 2) { mask = null; return; }
      const cs = getComputedStyle(foil);
      const c = document.createElement('canvas');
      c.width = Math.round(box.width); c.height = Math.round(box.height);
      const g = c.getContext('2d');
      g.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff';
      const range = document.createRange(), walk = document.createTreeWalker(foil, NodeFilter.SHOW_TEXT);
      for (let n = walk.nextNode(); n; n = walk.nextNode()) {
        const re = /\S+/g; let m;
        while ((m = re.exec(n.data))) {
          range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length);
          const r = range.getBoundingClientRect();
          if (r.width) g.fillText(m[0], r.left - box.left, r.top - box.top + r.height * 0.78);
        }
      }
      mask = g.getImageData(0, 0, c.width, c.height);
      maskBox = { x: box.left - hb.left, y: box.top - hb.top, w: c.width, h: c.height };
    }
    const onGlyph = (x, y) => {
      const xi = Math.round(x), yi = Math.round(y);
      if (!mask || xi < 0 || yi < 0 || xi >= mask.width || yi >= mask.height) return false;
      return mask.data[(yi * mask.width + xi) * 4 + 3] > 120;
    };
    function spawnFlecks(a, b) {
      // the shine moved from a to b (element pixels): a few flecks lift off the letters it crossed
      if (!mask) return;
      const lo = Math.max(0, Math.min(a, b)), hi = Math.min(maskBox.w, Math.max(a, b));
      if (hi <= lo) return;
      const want = Math.min(22, (hi - lo) * 0.18);
      for (let k = 0, tries = 0; k < want && tries < want * 30; tries++) {
        const x = lo + Math.random() * (hi - lo), y = Math.random() * maskBox.h;
        if (!onGlyph(x, y)) continue;
        k++;
        flecks.push({ x: maskBox.x + x, y: maskBox.y + y, vx: (Math.random() - 0.5) * 12, vy: -(22 + Math.random() * 34),
          age: 0, life: 1.4 + Math.random() * 1.2, s: 1.3 + Math.random() * 1.4, ph: Math.random() * 6.283 });
      }
      if (flecks.length > 260) flecks.splice(0, flecks.length - 260);
    }

    /* ---- size and the beam's footprint ---- */
    let W = 1, H = 1, dpr = 1, beam = { cx: 0, top: 0, w: 1, h: 1 };
    function resize() {
      W = Math.max(1, hall.clientWidth); H = Math.max(1, hall.clientHeight);
      dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = front.width = Math.round(W * dpr); canvas.height = front.height = Math.round(H * dpr);
      const hb = hall.getBoundingClientRect(), bb = beamEl.getBoundingClientRect();
      beam = { cx: bb.left - hb.left + bb.width / 2, top: bb.top - hb.top, w: bb.width, h: bb.height };
      buildMask();
    }
    // the beam's light at a point: the same ellipse its CSS gradient draws (60% x 110%, fading out by 74%)
    const lightAt = (x, y) => {
      const u = (x - beam.cx) / (beam.w * 0.6), v = (y - beam.top) / (beam.h * 1.1);
      const r = Math.sqrt(u * u + v * v) / 0.74;
      return r >= 1 ? 0 : smooth(1 - r);
    };

    /* ---- the frame ---- */
    let raf = 0, last = 0, t = 0, visible = false, fdirty = false;
    function frame(now) {
      raf = 0;
      if (!visible || document.hidden) return;
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0); last = now; t += dt;
      const p = tl.progress();
      const show = +gsap.getProperty(dustEl, 'opacity') || 0;        // the chapter's own fade for the dust
      const dawn = smooth(seg(p, 0.76, 0.97));
      const gone = 1 - smooth(seg(p, 0.92, 1));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';

      if (show > 0.002 || dawn > 0) {
        const span = beam.w * 0.7;
        for (let i = 0; i < N; i++) {
          const m = motes[i];
          // wander slowly; drift with the scroll by depth (near ones further); rise at dawn
          const wx = Math.sin(t * 0.13 * m.sp + m.wx) * 0.05 + Math.sin(t * 0.07 + m.wy) * 0.03;
          const wy = Math.sin(t * 0.11 * m.sp + m.wy) * 0.02;
          let yy = m.y + wy - p * (0.25 + 0.55 * m.z) - t * 0.004 * m.z - dawn * dawn * (0.35 + 0.5 * m.z);
          yy -= Math.floor(yy);                                       // wraps round the hall
          const x = beam.cx + (m.x + wx) * span, y = beam.top + yy * (H - beam.top + beam.h * 0.08);
          // it turns as it drifts: a glint now and then, faint the rest of the time
          const turn = Math.max(0, Math.sin(t * m.sp + m.ph));
          const glint = 0.4 + 0.6 * turn * turn * turn;
          // seen only in the beam; at dawn the whole hall's light warms and they show everywhere
          const L = Math.max(lightAt(x, y), dawn * 0.55);
          const near = m.z > 0.93;                                   // a few close to the camera: big, soft, faint
          const a = L * glint * (0.45 + 0.75 * m.z) * Math.max(show, dawn) * gone * (near ? 0.3 : 1.15);
          if (a < 0.01) continue;
          const s = (1.2 + 2.4 * m.z) * (1 + 0.25 * dawn) * (near ? 3.2 : 1);
          ctx.globalAlpha = Math.min(1, a);
          ctx.drawImage(dawn > 0.5 ? GOLD : dawn > 0.15 ? WARM : WHITE, x - s * 2, y - s * 2, s * 4, s * 4);
        }
      }

      // the foil's shine: where its bright band is across the title, in the title's own pixels
      // (story.js moves --foil-x; the band's centre sits at foil-x + 47.5% of a background 2.2x the width)
      if (mask) {
        const fx = parseFloat(gsap.getProperty(foil, '--foil-x')) || -40;
        const band = ((fx + 47.5) / 100) * 2.2 * maskBox.w - 0.12 * maskBox.w;
        if (lastBand !== null && Math.abs(band - lastBand) > 0.5) spawnFlecks(lastBand, band);
        lastBand = band;
      }
      ctx.globalAlpha = 1;
      fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (flecks.length || fdirty) fctx.clearRect(0, 0, W, H);
      fdirty = flecks.length > 0;
      fctx.globalCompositeOperation = 'lighter';
      for (let i = flecks.length - 1; i >= 0; i--) {
        const f = flecks[i];
        f.age += dt;
        if (f.age >= f.life) { flecks.splice(i, 1); continue; }
        f.vy *= 1 - dt * 0.6; f.x += f.vx * dt; f.y += f.vy * dt;
        const k = f.age / f.life, glint = 0.5 + 0.5 * Math.max(0, Math.sin(f.age * 9 + f.ph));
        fctx.globalAlpha = Math.min(1, smooth(seg(k, 0, 0.1)) * (1 - smooth(seg(k, 0.35, 1))) * glint * gone);
        const s = f.s * (1.3 - 0.4 * k);
        fctx.drawImage(GOLD, f.x - s * 2, f.y - s * 2, s * 4, s * 4);
      }
      ctx.globalAlpha = 1;
    }
    function wake() { if (!raf && visible) { last = 0; raf = requestAnimationFrame(frame); } }

    resize();
    new ResizeObserver(() => resize()).observe(hall);
    document.fonts && document.fonts.ready.then(buildMask);
    new IntersectionObserver((es) => { visible = es.some((e) => e.isIntersecting); if (visible) { resize(); wake(); } }).observe(hall);
    document.addEventListener('visibilitychange', wake);
  }

  // story.js builds the chapter's timeline a couple of frames after the page paints
  let tries = 0;
  (function wait() {
    if (section._eduTl && window.gsap) return start(section._eduTl);
    if (++tries < 600) requestAnimationFrame(wait);
  })();
})();
