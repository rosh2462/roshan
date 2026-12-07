/* Chapter 05 · Education: a graduation cap, made of light.
 *
 * Every chapter of the site has its object, and the site moves between them
 * as points of light (the car breaks into points and becomes the dashboard;
 * the portrait does; chapter 06's headset is drawn from them). Here the
 * object is the one everyone knows means a degree: a mortarboard. Points of
 * light gather in the spotlight and become the cap, which turns slowly in the
 * beam with its tassel swinging, beside the degree. At the end of the chapter
 * it comes apart again and its light rises out of the frame, towards the
 * headset that forms from points in chapter 06. Fine dust turns in the beam
 * throughout.
 *
 * Its own 3D in a plain 2D canvas (a few thousand points, projected here):
 * nothing to download, works opened from disk. Everything follows the scroll,
 * so it runs backwards when the visitor scrolls back. Large screens: the
 * chapter's own pinned timeline (js/story.js hands it over as
 * section._eduTl, already smoothed by its scrub). Phones: the section's way up
 * the screen, smoothed here the same way. Drawn only while the chapter is on
 * screen; with reduced motion it does nothing and the page is unchanged.
 */
(() => {
  const section = document.getElementById('chapter-education');
  const hall = section && section.querySelector('.grad-hall');
  const spot = section && section.querySelector('.grad-cap');
  if (!hall || !spot || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const smooth = (t) => t * t * (3 - 2 * t);
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const rand = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const compactMQ = matchMedia('(max-width: 720px), (max-height: 600px)');
  // Pinned: on the chapter's timeline (the slate is up 0.03-0.18; the degree comes in from 0.3).
  // Phones: on where the cap's own spot is on the screen (0 at the bottom edge, 1 at the top), so
  // it gathers while you can see it: from when it is well into view until it is above the middle.
  const BEATS = {
    pinned: { form: [0.05, 0.34], go: [0.8, 0.97] },
    phone: { form: [0.12, 0.6], go: [0.86, 1.08] },
  };

  function start() {
    const canvas = document.createElement('canvas');
    canvas.className = 'grad-particles';
    canvas.setAttribute('aria-hidden', 'true');
    hall.insertBefore(canvas, hall.querySelector('.grad-vignette'));
    section.classList.add('has-grad-particles');
    const ctx = canvas.getContext('2d');
    const beamEl = hall.querySelector('.grad-beam');
    const dustEl = hall.querySelector('.grad-dust');
    const coarse = matchMedia('(pointer: coarse)').matches;

    /* ---- the cap, as points on its surfaces (object space: the board is 2 wide) ---- */
    // [x, y, z, nx, ny, nz, kind]  kind 0 cap, 1 cord, 2 tassel strand (s along it, strand id)
    const P = [];
    const NB = coarse ? 3400 : 6800;
    let i = 0;
    const r = () => rand(++i * 1.618);
    const add = (x, y, z, nx, ny, nz, kind = 0, a = 0, b = 0) => P.push({ x, y, z, nx, ny, nz, kind, a, b, d: r(), sx: r(), sy: r(), sz: r() });
    const T = 0.035;                                                   // half the board's thickness
    for (let k = 0; k < NB * 0.2; k++) add(r() * 2 - 1, T, r() * 2 - 1, 0, 1, 0);                // the board, top
    for (let k = 0; k < NB * 0.04; k++) add(r() * 2 - 1, -T, r() * 2 - 1, 0, -1, 0);             // and underneath
    for (let k = 0; k < NB * 0.2; k++) {                                // its four edges
      const s = Math.floor(r() * 4), u = r() * 2 - 1, h = (r() * 2 - 1) * T;
      const [x, z, nx, nz] = s === 0 ? [1, u, 1, 0] : s === 1 ? [-1, u, -1, 0] : s === 2 ? [u, 1, 0, 1] : [u, -1, 0, -1];
      add(x, h, z, nx, 0, nz);
    }
    for (let k = 0; k < NB * 0.3; k++) {                                // the skull cap under it
      const a = r() * 6.283, v = r(), rr = 0.56 + 0.06 * v;
      add(Math.cos(a) * rr, -T - v * 0.5, Math.sin(a) * rr, Math.cos(a), -0.12, Math.sin(a));
    }
    for (let k = 0; k < NB * 0.08; k++) {                               // its rim
      const a = r() * 6.283;
      add(Math.cos(a) * 0.62, -T - 0.5, Math.sin(a) * 0.62, Math.cos(a), -0.4, Math.sin(a));
    }
    for (let k = 0; k < NB * 0.02; k++) {                               // the button on top
      const a = r() * 6.283, rr = Math.sqrt(r()) * 0.075;
      add(Math.cos(a) * rr, T + 0.012, Math.sin(a) * rr, 0, 1, 0);
    }
    for (let k = 0; k < NB * 0.03; k++) add(r(), T + 0.01, 0, 0, 1, 0, 1, r());                   // the cord, over to the edge
    const STRANDS = coarse ? 22 : 34;
    for (let k = 0; k < NB * 0.08; k++) add(0, 0, 0, 0, 0, 1, 2, r(), Math.floor(r() * STRANDS)); // the tassel
    const N = P.length;

    /* ---- the dust in the beam ---- */
    const ND = coarse ? 140 : 280;
    const motes = Array.from({ length: ND }, (_, k) => ({
      x: rand(k * 3.1) * 2 - 1, y: rand(k * 5.7), z: 0.25 + rand(k * 7.3) * 0.75,
      ph: rand(k * 9.1) * 6.283, sp: 0.4 + rand(k * 11.9) * 1.1, wx: rand(k * 13.3) * 6.283, wy: rand(k * 17.7) * 6.283,
    }));
    const dot = document.createElement('canvas'); dot.width = dot.height = 32;
    {
      const g = dot.getContext('2d'), rg = g.createRadialGradient(16, 16, 0, 16, 16, 16);
      rg.addColorStop(0, 'rgba(255,246,228,1)'); rg.addColorStop(0.25, 'rgba(255,246,228,0.55)');
      rg.addColorStop(0.6, 'rgba(255,246,228,0.08)'); rg.addColorStop(1, 'rgba(255,246,228,0)');
      g.fillStyle = rg; g.fillRect(0, 0, 32, 32);
    }

    /* ---- size: where the cap stands, and the beam ---- */
    let W = 1, H = 1, dpr = 1, cap = { x: 0, y: 0, s: 1 }, beam = { cx: 0, top: 0, w: 1, h: 1 };
    function resize() {
      W = Math.max(1, hall.clientWidth); H = Math.max(1, hall.clientHeight);
      dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      const hb = hall.getBoundingClientRect(), sb = spot.getBoundingClientRect(), bb = beamEl.getBoundingClientRect();
      cap = { x: sb.left - hb.left + sb.width / 2, y: sb.top - hb.top + sb.height * 0.52, s: Math.min(sb.width * 0.3, sb.height * 0.42) };
      beam = { cx: bb.left - hb.left + bb.width / 2, top: bb.top - hb.top, w: bb.width, h: bb.height };
    }
    const lightAt = (x, y) => {
      const u = (x - beam.cx) / (beam.w * 0.6), v = (y - beam.top) / (beam.h * 1.1);
      const rr = Math.sqrt(u * u + v * v) / 0.74;
      return rr >= 1 ? 0 : smooth(1 - rr);
    };

    /* ---- the frame ---- */
    let raf = 0, last = 0, t = 0, visible = false, pS = null, vS = null;
    const m = new Float32Array(9);
    function frame(now) {
      raf = 0;
      if (!visible || document.hidden) return;
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0); last = now; t += dt;

      const pinned = section._eduTl && !compactMQ.matches;
      const B = pinned ? BEATS.pinned : BEATS.phone;
      let p, show, v;
      if (pinned) {
        p = section._eduTl.progress(); pS = p; v = p;
        show = +gsap.getProperty(dustEl, 'opacity') || 0;
      } else {
        // the section's way up the screen, and the cap's spot on it, eased like the other chapters'
        // scrub (about a third of a second) so a flick of the finger still reads as one smooth move
        const rb = section.getBoundingClientRect(), sb = spot.getBoundingClientRect(), ih = innerHeight || 1;
        const target = clamp((ih - rb.top) / (rb.height + ih));
        const vt = (ih - (sb.top + sb.height / 2)) / ih;
        const e = 1 - Math.exp(-dt * 7);
        pS = pS === null ? target : pS + (target - pS) * e;
        vS = vS === null ? vt : vS + (vt - vS) * e;
        p = pS; v = vS;
        show = smooth(seg(p, 0.04, 0.22)) * (1 - smooth(seg(p, 0.85, 1)));
      }
      const form = seg(v, ...B.form), go = seg(v, ...B.go);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';

      /* dust in the beam */
      if (show > 0.002) {
        const span = beam.w * 0.7;
        for (let k = 0; k < ND; k++) {
          const d = motes[k];
          const wx = Math.sin(t * 0.13 * d.sp + d.wx) * 0.05 + Math.sin(t * 0.07 + d.wy) * 0.03;
          let yy = d.y + Math.sin(t * 0.11 * d.sp + d.wy) * 0.02 - p * (0.25 + 0.55 * d.z) - t * 0.004 * d.z;
          yy -= Math.floor(yy);
          const x = beam.cx + (d.x + wx) * span, y = beam.top + yy * (H - beam.top + beam.h * 0.08);
          const turn = Math.max(0, Math.sin(t * d.sp + d.ph));
          const a = lightAt(x, y) * (0.4 + 0.6 * turn * turn * turn) * (0.4 + 0.7 * d.z) * show;
          if (a < 0.01) continue;
          const s = (1 + 2 * d.z) * (d.z > 0.93 ? 3 : 1);
          ctx.globalAlpha = Math.min(1, a * (d.z > 0.93 ? 0.3 : 1));
          ctx.drawImage(dot, x - s * 2, y - s * 2, s * 4, s * 4);
        }
      }

      /* the cap */
      if (form > 0 && go < 1) {
        // it turns slowly, a little more as you scroll; seen a little from above, with a gentle float
        const yaw = 0.7 + t * 0.16 + p * 2.4, pitch = 0.42 + 0.04 * Math.sin(t * 0.5), roll = 0.05 * Math.sin(t * 0.37);
        const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), cr = Math.cos(roll), sr = Math.sin(roll);
        // R = Rz(roll) * Rx(pitch) * Ry(yaw)
        m[0] = cr * cy - sr * sp * sy; m[1] = -sr * cp; m[2] = cr * sy + sr * sp * cy;
        m[3] = sr * cy + cr * sp * sy; m[4] = cr * cp;  m[5] = sr * sy - cr * sp * cy;
        m[6] = -cp * sy;               m[7] = sp;       m[8] = cp * cy;
        // the tassel hangs straight down in the world: down, in the cap's own frame, is R's transpose of (0, -1, 0)
        const swing = 0.22 * Math.sin(t * 1.6) + 0.1 * (p - 0.5);
        let dx = -m[3], dy = -m[4], dz = -m[5];               // R's transpose of (0, -1, 0)
        dx += swing * m[0]; dy += swing * m[1]; dz += swing * m[2];   // and of a little sideways, for the swing
        const dl = Math.hypot(dx, dy, dz) || 1; dx /= dl; dy /= dl; dz /= dl;
        const float = Math.sin(t * 0.8) * 0.04;
        const S = cap.s, D = 7;
        const k = form, lift = go * go;                      // even across the scroll: each point then eases on its own
        for (let n = 0; n < N; n++) {
          const q = P[n];
          let x = q.x, y = q.y, z = q.z, nx = q.nx, ny = q.ny, nz = q.nz;
          if (q.kind === 1) { x = q.a; y = T + 0.012; z = 0; }
          else if (q.kind === 2) {
            // a strand of the tassel: from the edge of the board, down, fanning a little at its end
            const s = q.a, ang = (q.b / STRANDS) * 6.283, fan = Math.max(0, s - 0.68) * 0.32;
            const len = 0.62 * s;
            x = 1 + dx * len + Math.cos(ang) * fan; y = T + dy * len; z = dz * len + Math.sin(ang) * fan;
            nx = 0; ny = 0; nz = 1;
          }
          // into the world, and the turn
          const wx = m[0] * x + m[1] * y + m[2] * z, wy = m[3] * x + m[4] * y + m[5] * z + float, wz = m[6] * x + m[7] * y + m[8] * z;
          const vz = m[6] * nx + m[7] * ny + m[8] * nz;          // how much it faces us
          // gathering: each point comes in from the light above, in its own time
          const kk = easeInOut(clamp(k * 1.7 - q.d * 0.7));
          // a soft round cloud, denser at its heart, drifting a little
          const cr = Math.cbrt(q.sx) * (0.6 + 0.4 * q.d), th = q.sy * 6.283, cph = q.sz * 2 - 1, sph = Math.sqrt(1 - cph * cph);
          const sx0 = cr * sph * Math.cos(th) * 1.5 + Math.sin(t * 0.5 + q.d * 30) * 0.06;
          const sy0 = cr * cph * 0.8 + 0.05 + Math.sin(t * 0.43 + q.sx * 30) * 0.06;
          const sz0 = cr * sph * Math.sin(th) * 1.1;
          let X = sx0 + (wx - sx0) * kk, Y = sy0 + (wy - sy0) * kk, Z = sz0 + (wz - sz0) * kk;
          // coming apart: it rises and spreads, towards the next chapter
          if (lift > 0) {
            const g = clamp(lift * 1.5 - q.d * 0.5);
            X += (q.sx - 0.5) * 2.2 * g; Y += (1.5 + q.sy * 3.5) * g * g; Z += (q.sz - 0.5) * 1.4 * g;
          }
          const f = D / (D - Z);
          const px = cap.x + X * S * f, py = cap.y - Y * S * f;
          // like the site's other point-drawn objects: brightest where the surface turns away (its outline)
          const edge = 1 - Math.abs(vz), rimLine = q.kind === 0 && (Math.abs(q.ny) < 0.01 && Math.abs(q.y) < T + 0.001 || q.ny < -0.3) ? 0.45 : 0;
          let a = (0.14 + 0.8 * edge * edge + rimLine) * (0.45 + 0.55 * kk) * (1 - smooth(seg(go, 0.4, 1)));
          if (q.kind) a = 0.75 * (0.35 + 0.65 * kk) * (1 - smooth(seg(go, 0.4, 1)));
          a = (0.45 + (a - 0.45) * kk) * smooth(seg(form, 0, 0.1));   // in the cloud, every point glows alike
          a *= 0.85 + 0.15 * Math.sin(t * 1.3 + q.d * 40);
          if (a < 0.02) continue;
          ctx.globalAlpha = Math.min(1, a);
          ctx.fillStyle = q.kind ? '#f2c278' : '#f3ece0';
          const sz = (q.kind === 2 ? 1.1 : 1.3) * f * (coarse ? 1.1 : 1);
          ctx.fillRect(px - sz / 2, py - sz / 2, sz, sz);
        }
      }
      ctx.globalAlpha = 1;
    }
    function wake() { if (!raf && visible) { last = 0; raf = requestAnimationFrame(frame); } }

    resize();
    new ResizeObserver(() => resize()).observe(hall);
    new IntersectionObserver((es) => { visible = es.some((e) => e.isIntersecting); if (visible) { resize(); wake(); } }).observe(hall);
    document.addEventListener('visibilitychange', wake);
  }

  // story.js builds the chapter's timeline a couple of frames after the page paints (large screens)
  let tries = 0;
  (function wait() {
    if (window.gsap && (section._eduTl || compactMQ.matches || tries > 240)) return start();
    tries++; requestAnimationFrame(wait);
  })();
})();
