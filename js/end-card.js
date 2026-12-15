/* The end card: the last thing on the page, like the end of a film.
 *
 * After the way to get in touch, the screen goes on to black. Gold dust
 * drifts up out of the dark and gathers into the name, the name comes up
 * crisp in gold and holds, then lifts away as dust, and on the black the
 * "RM." mark comes up last, alone, the way a film ends on its title card.
 *
 * A plain 2D canvas on a sticky frame; everything follows the scroll, so it
 * runs backwards too. Classic script (the site opens from disk). With
 * reduced motion nothing moves: the name and the mark are simply there.
 */
(() => {
  const section = document.getElementById('end-card');
  const frame = section && section.querySelector('.end-card__frame');
  const nameEl = section && section.querySelector('.end-card__name');
  const markEl = section && section.querySelector('.end-card__mark');
  const subEl = section && section.querySelector('.end-card__sub');
  if (!frame || !nameEl || !markEl) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    section.classList.add('is-static');
    return;
  }
  section.classList.add('is-live');

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const smooth = (t) => t * t * (3 - 2 * t);
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const rand = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  const canvas = document.createElement('canvas');
  canvas.className = 'end-card__dust';
  canvas.setAttribute('aria-hidden', 'true');
  frame.insertBefore(canvas, frame.firstChild);
  const ctx = canvas.getContext('2d');
  const coarse = matchMedia('(pointer: coarse)').matches;

  // a soft gold mote, drawn once
  const dot = document.createElement('canvas'); dot.width = dot.height = 32;
  {
    const g = dot.getContext('2d');
    const r = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    r.addColorStop(0, 'rgba(255, 236, 196, 1)');
    r.addColorStop(0.25, 'rgba(250, 196, 120, 0.85)');
    r.addColorStop(0.6, 'rgba(214, 140, 64, 0.22)');
    r.addColorStop(1, 'rgba(160, 90, 30, 0)');
    g.fillStyle = r; g.fillRect(0, 0, 32, 32);
  }

  let W = 0, H = 0, dpr = 1, points = [], laidOut = '';
  function layout() {
    dpr = Math.min(2, devicePixelRatio || 1);
    W = frame.clientWidth; H = frame.clientHeight;
    const key = `${W}x${H}@${dpr}`;
    if (key === laidOut || !W || !H) return;
    laidOut = key;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    // sample the name exactly where the type sits
    const fr = frame.getBoundingClientRect();
    const r = nameEl.getBoundingClientRect();
    const cs = getComputedStyle(nameEl);
    const off = document.createElement('canvas');
    off.width = Math.max(1, Math.round(W)); off.height = Math.max(1, Math.round(H));
    const o = off.getContext('2d');
    o.fillStyle = '#fff';
    o.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    o.textBaseline = 'middle'; o.textAlign = 'center';
    if ('letterSpacing' in o) o.letterSpacing = cs.letterSpacing;
    const lines = nameEl.innerText.split('\n').filter(Boolean);
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.05;
    const cx = r.left - fr.left + r.width / 2;
    const cy0 = r.top - fr.top + r.height / 2 - (lines.length - 1) * lh / 2;
    lines.forEach((line, i) => o.fillText(line.trim(), cx, cy0 + i * lh));
    const img = o.getImageData(0, 0, off.width, off.height).data;
    const step = coarse ? 3 : 4;
    const found = [];
    for (let y = 0; y < off.height; y += step) {
      for (let x = 0; x < off.width; x += step) {
        if (img[(y * off.width + x) * 4 + 3] > 140) found.push(x, y);
      }
    }
    const max = coarse ? 1800 : 2600;
    const keep = Math.min(1, max / (found.length / 2));
    points = [];
    for (let i = 0, n = 0; i < found.length; i += 2, n++) {
      if (rand(n * 3.1) > keep) continue;
      const k = points.length;
      points.push({
        tx: found[i], ty: found[i + 1],
        // the dust starts low and wide, and rises into the letters
        ox: W * (0.5 + (rand(k + 1) - 0.5) * 1.3),
        oy: H * (0.78 + rand(k + 2) * 0.5),
        d: rand(k + 3) * 0.32,       // when it sets off
        s: 0.55 + rand(k + 4) * 0.8, // size
        ph: rand(k + 5) * 6.283,
        drift: (rand(k + 6) - 0.5),
      });
    }
  }

  let p = 0, pS = null, last = performance.now(), visible = false, raf = 0;
  function progress() {
    const r = section.getBoundingClientRect();
    const run = Math.max(1, r.height - innerHeight);
    return clamp(-r.top / run);
  }

  function draw(now) {
    raf = 0;
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    const target = progress();
    pS = pS === null ? target : pS + (target - pS) * (1 - Math.exp(-dt * 7));
    p = pS;
    layout();
    const t = now / 1000;

    // beats over the section's scroll
    const dark = smooth(seg(p, 0.0, 0.12));
    const gather = seg(p, 0.06, 0.46);
    const crisp = smooth(seg(p, 0.4, 0.5));
    const lift = seg(p, 0.6, 0.78);
    const mark = smooth(seg(p, 0.76, 0.9));

    frame.style.setProperty('--dark', dark.toFixed(3));
    nameEl.style.opacity = (crisp * (1 - smooth(seg(p, 0.6, 0.7)))).toFixed(3);
    nameEl.style.filter = crisp < 0.99 ? `blur(${((1 - crisp) * 8).toFixed(2)}px)` : '';
    nameEl.style.transform = `translateY(${(-24 * smooth(lift)).toFixed(2)}px) scale(${(1 + 0.04 * p).toFixed(4)})`;
    markEl.style.opacity = mark.toFixed(3);
    markEl.style.transform = `scale(${(1.14 - 0.14 * ease(mark)).toFixed(4)})`;
    markEl.style.letterSpacing = `${(0.3 - 0.28 * ease(mark)).toFixed(3)}em`;
    if (subEl) subEl.style.opacity = smooth(seg(p, 0.86, 0.96)).toFixed(3);
    // a soft halo comes up behind the mark
    frame.style.setProperty('--halo', mark.toFixed(3));

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (gather > 0 && lift < 1) {
      ctx.globalCompositeOperation = 'lighter';
      const motesFade = 1 - crisp * 0.75;   // once the type is crisp, the dust only lingers in it
      for (let i = 0; i < points.length; i++) {
        const q = points[i];
        const k = ease(clamp((gather - q.d) / 0.68));
        const sway = Math.sin(k * Math.PI);
        let x = q.ox + (q.tx - q.ox) * k + Math.sin(t * 0.7 + q.ph) * 14 * sway + q.drift * 60 * sway;
        let y = q.oy + (q.ty - q.oy) * k;
        let a = clamp(gather * 3 - q.d * 2) * (0.35 + 0.65 * k) * motesFade;
        if (lift > 0) {
          // the name lets go: its dust lifts away and fades
          const l = ease(clamp((lift - q.d * 0.5) / 0.7));
          x += q.drift * 120 * l + Math.sin(t + q.ph) * 6 * l;
          y -= H * 0.28 * l * (0.6 + q.s * 0.5);
          a = Math.max(a, 0.5 * (1 - crisp * 0.5)) * (1 - l);
        }
        if (a < 0.02) continue;
        // a slow shimmer on each mote
        a *= 0.75 + 0.25 * Math.sin(t * 2.2 + q.ph * 3);
        const r = (coarse ? 3.2 : 3.6) * q.s * (1.5 - 0.5 * k);
        ctx.globalAlpha = Math.min(1, a);
        ctx.drawImage(dot, x - r, y - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }
    if (visible) raf = requestAnimationFrame(draw);
  }

  const wake = () => { if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(draw); } };
  new IntersectionObserver((entries) => {
    visible = entries.some((e) => e.isIntersecting);
    if (visible) wake();
  }, { rootMargin: '20% 0px' }).observe(section);
  addEventListener('resize', () => { laidOut = ''; wake(); }, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { laidOut = ''; wake(); });
})();
