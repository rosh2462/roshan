/* The beginning of the page and the way into chapter 01.
 *
 * At rest: the name, and under it the headset, a picture (css/intro.css): nobody waits for this file. The first swipe
 * plays one passage: the headset turns its inside to you, its strap and the letters of the name go to dust, the dust
 * gathers in the glass of the two lenses, we go through one of them into its stars, and out of these come the two
 * headlights of the car (js/chapters.js lights the real ones in the same place).
 *
 * Everything is one number: draw(x), 0 the name at rest, 1 the car with its title (js/steps.js); any x gives its own
 * picture at once, however one got there. It is drawn in one 2D canvas: the headset out of some sixty small pictures
 * of its turn (assets/intro, made of the page's own model), each moved and scaled as the real one would be and mixed
 * with the next, so it goes smoothly at any speed; the dust over it. Every fourth picture comes first, so a quick
 * visitor has the whole passage, only a little rougher; until they are there the still goes its way alone. */
(() => {
  const root = document.documentElement, hero = document.getElementById('hero'), bmw = document.getElementById('bmw-chapter');
  const box = hero?.querySelector('.intro'), flight = window.IntroFlight;
  // (who waits for the beginning to be over: js/scene-idle.js, js/dial.js, js/face/boot.js)
  const state = window.HeroIntroState = { completed: false, fallback: null };
  if (!box || !flight || matchMedia('(prefers-reduced-motion: reduce)').matches) { state.completed = true; return; }
  const still = box.querySelector('img'), pool = box.querySelector('.intro__pool'), canvas = box.querySelector('canvas'), pen = canvas.getContext('2d');
  const title = hero.querySelector('.hero-title'), veil = bmw.querySelector('.reveal-veil'), lamps = [...bmw.querySelectorAll('.lamp-lit')];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, seg = (v, a, b) => clamp((v - a) / (b - a));
  const ease = (t) => t * t * (3 - 2 * t), smooth = (a, b, v) => ease(seg(v, a, b)), fract = (v) => v - Math.floor(v);
  const put = (el, k, v) => { const m = (el._put ||= {}); if (m[k] === v) return; m[k] = v; if (k[0] === '-') el.style.setProperty(k, v); else el.style[k] = v; };
  const chance = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

  /* When what happens, in x. */
  const FAR = 1.35;                                   // screens from the name to the car (js/steps.js has the same)
  const THERE = 0.56;                                 // right in front of the lenses: the last of the pictures
  const IN = [0.575, 0.655];                          // through the glass
  const CAR = [0.60, 0.755];                          // the two headlights come nearer out of the stars
  const LENS = { x: 0.032, y: -0.022, z: 0.0165, r: 0.02 };   // the lenses in the headset (m), as it has turned

  /* ---- the pictures ---- */
  const { u: US, pose: POSE, move: MOVE, packs: PACKS, sets } = flight, LAST = US.length - 1;
  const hand = matchMedia('(pointer: coarse)').matches, small = hand && Math.min(screen.width, screen.height) < 600;
  // (two sets: as much as an upright phone shows, and wide ones)
  const fits = () => (small && innerHeight > innerWidth ? 's' : 'l');
  let kind = fits(), set = sets[kind], files = [];
  const bits = new Map(), asked = new Set();
  let wanted = false, rough = false, motes = null;     // (rough: the first set is there, the turn can be shown)
  async function decode(i) {
    if (asked.has(i) || !files[i]) return;
    asked.add(i);
    try {
      const blob = new Blob([files[i]], { type: 'image/webp' });
      let pic;
      if (window.createImageBitmap) pic = await createImageBitmap(blob);
      else { pic = new Image(); pic.src = URL.createObjectURL(blob); await pic.decode(); URL.revokeObjectURL(pic.src); }
      if (!asked.has(i)) { pic.close?.(); return; }   // (let go of meanwhile)
      bits.get(i)?.close?.(); bits.set(i, pic);
      if (at > 0 && at < THERE) again();
    } catch (e) { /* this one not: its neighbours do */ }
  }
  const drop = (i) => { asked.delete(i); bits.get(i)?.close?.(); bits.delete(i); };
  const base = document.currentScript.src.replace(/js\/intro\.js.*$/, 'assets/intro/');
  let loads = [];
  const load = (n) => (loads[n] ||= (async (mine) => {
    const r = await fetch(`${base}flight-${kind}-${n}.bin?v=1`, { priority: n ? 'low' : 'high' });
    if (!r.ok) throw new Error(r.status);
    const all = await r.arrayBuffer(); let from = 0;
    if (mine !== files) return;                       // (turned on its side meanwhile)
    for (const i of PACKS[n]) { files[i] = new Uint8Array(all, from, set.size[i]); from += set.size[i]; }
    if (!n) motes = new Int16Array(all.slice(from));
  })(files).catch((e) => { loads[n] = null; throw e; }));
  // (a phone, an iPad keep every second one unpacked; those between only when the finger goes slowly, where it is)
  const spare = (i) => hand && i > 16 && US[i] < flight.turn && i % (small && kind === 'l' ? 4 : 2) > 0;
  async function ready() {
    const mine = files;
    for (let n = 0; n < 3 && wanted && mine === files; n++) {
      try { await load(n); } catch (e) { setTimeout(() => wanted && ready(), 4000); return; }
      for (const i of PACKS[n]) { if (!wanted || mine !== files || (n && at >= 1)) return; if (!spare(i)) await decode(i); }
      if (mine === files) rough = true;
    }
  }
  function between(u) {     // those between, near u
    if (!hand) return;
    let i = US.findIndex((v) => v > u); if (i < 0) i = LAST;
    for (const k of [i - 1, i, i + 1]) if (spare(k) && !bits.has(k)) decode(k);
    for (const k of bits.keys()) if (spare(k) && Math.abs(k - i) > 5) drop(k);
  }

  /* ---- where the headset is ---- */
  let W = 1, H = 1, dpr = 1, F0 = 1, X0 = 0, Y0 = 0, titleAt = null, letters = null;
  const o = { yaw: 0, y: 0, z: 0, sy: 0, sz: 0, c: 0, s: 0 }, view = { x: 0, y: 0, f: 1 }, spot = { x: 0, y: 0, d: 0 };
  function pose(u) {
    let i = 0; while (i < LAST - 1 && u >= US[i + 1]) i++;
    const t = seg(u, US[i], US[i + 1]), a = POSE[i], b = POSE[i + 1], g = (k) => lerp(a[k], b[k], t);
    o.yaw = g(0); o.y = g(1); o.z = g(2); const dy = g(3) - o.y, dz = g(4) - o.z, l = Math.hypot(dy, dz);
    o.sy = dy / l; o.sz = dz / l; o.c = Math.cos(o.yaw); o.s = Math.sin(o.yaw);
    return i + t;
  }
  // a place on the headset, on the screen, and its depth
  function project(x, y, z) {
    const X = o.c * x + o.s * z, Z = -o.s * x + o.c * z, ry = y - o.y, rz = Z - o.z, d = ry * o.sy + rz * o.sz, up = rz * o.sy - ry * o.sz;
    spot.d = d; spot.x = view.x + view.f * X / d; spot.y = view.y - view.f * up / d;
    return spot;
  }
  // is the body of the headset between it and the eye? (a cushion as large as the visor)
  function hidden(x, y, z) {
    const ex = -o.s * o.z / 0.09, ey = o.y / 0.06, ez = o.c * o.z / 0.032, rx = x / 0.09 - ex, ry = y / 0.06 - ey, rz = z / 0.032 - ez;
    const a = rx * rx + ry * ry + rz * rz, b = ex * rx + ey * ry + ez * rz, c = ex * ex + ey * ey + ez * ez - 1, q = b * b - a * c;
    return q > 0 && (-b - Math.sqrt(q)) / a < 0.93;
  }

  // the straight maps from picture to picture, one after the other
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const inv = (m) => { const d = m[0] * m[3] - m[1] * m[2]; return [m[3] / d, -m[1] / d, -m[2] / d, m[0] / d, (m[2] * m[5] - m[3] * m[4]) / d, (m[1] * m[4] - m[0] * m[5]) / d]; };
  const BACK = MOVE.map(inv), ONE = [1, 0, 0, 1, 0, 0], part = (m, t) => m.map((v, i) => lerp(ONE[i], v, t));
  function carry(from, to) {     // picture `from`, as it would look at `to` (both counted in pictures)
    let m = ONE, k = from;
    if (to >= from) { while (k + 1 <= to) m = mul(MOVE[k++], m); return to > k ? mul(part(MOVE[k], to - k), m) : m; }
    while (k - 1 >= to) m = mul(BACK[--k], m);
    return to < k ? mul(part(MOVE[k - 1], to - k + 1), mul(BACK[k - 1], m)) : m;
  }
  // (the first of them is the still itself: no step between rest and movement)
  const whole = () => still.complete && still.naturalWidth > 0;
  function paint(i, where, light) {
    const own = i === 0 && whole(), pic = own ? still : bits.get(i), m = carry(i, where), r = own ? flight.still[kind] : set.rect[i], f = view.f;
    pen.setTransform(f * m[0], f * m[1], f * m[2], f * m[3], view.x + f * m[4], view.y + f * m[5]);
    pen.globalAlpha = light;
    pen.drawImage(pic, r[0], r[1], r[2] - r[0], r[3] - r[1]);
  }
  function drawHeadset(where, u, light) {
    if (light < 0.004) return;
    let a = -1, b = -1;
    if (rough) for (const k of bits.keys()) { if (k <= where && k > a) a = k; if (k > where && (b < 0 || k < b)) b = k; }
    if (a < 0 && whole()) a = 0;
    pen.globalCompositeOperation = 'lighter';
    if (b < 0 && a === 0) {
      // nothing but the still: it comes nearer and goes into the dark
      if (!whole()) return;
      const k = POSE[0][2] / o.z, r = flight.still[kind], dim = light * (1 - smooth(0.3, 0.8, u));
      pen.setTransform(view.f * k, 0, 0, view.f * k, view.x, view.y); pen.globalAlpha = dim;
      if (dim > 0.004) pen.drawImage(still, r[0], r[1], r[2] - r[0], r[3] - r[1]);
    } else if (a < 0) { if (b >= 0) paint(b, where, light); }
    else if (b < 0) paint(a, where, light);
    else {
      // (they change over in the middle of the way, quickly; where the page stands it is always one of them alone)
      const gap = b - a, t = (where - a) / gap - 0.5, w = calm ? Number(t > 0) : ease(clamp(t * (2 + 2 * gap) + 0.5));
      if (w < 1) paint(a, where, light * (1 - w));
      if (w > 0) paint(b, where, light * w);
    }
    pen.setTransform(1, 0, 0, 1, 0, 0);
  }

  /* ---- the dust ---- */
  const grain = (inner, outer) => {
    const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 24;
    const r = g.createRadialGradient(12, 12, 0, 12, 12, 12); r.addColorStop(0, inner); r.addColorStop(0.42, inner); r.addColorStop(0.62, outer); r.addColorStop(1, outer.replace(/[\d.]+\)$/, '0)'));
    g.fillStyle = r; g.fillRect(0, 0, 24, 24); return c;
  };
  const GOLD = grain('rgb(255,203,134)', 'rgba(255,196,124,.42)'), PALE = grain('rgb(255,232,196)', 'rgba(255,226,186,.42)'), GLINT = grain('rgb(255,248,236)', 'rgba(255,240,220,.5)'), COOL = grain('rgb(222,236,255)', 'rgba(150,190,255,.34)');
  // (x, y and r, its radius, in px of the screen)
  function dot(pic, x, y, r, a) {
    if (a < 0.012 || x < -4 || y < -4 || x > W + 4 || y > H + 4) return;
    const R = Math.max(r * dpr, 0.62) * 1.5; if (r * dpr < 0.62) a *= r * dpr / 0.62;
    pen.globalAlpha = a > 1 ? 1 : a; pen.drawImage(pic, x * dpr - R, y * dpr - R, R * 2, R * 2);
  }
  // a flake turns as it goes, and flashes when its face is towards the light: 0.2 .. 1, and up to 3 for a moment
  const shine = (seed, t) => { const a = Math.sin(seed * 37.7 + t * (5 + 6 * fract(seed * 9.1))), b = Math.sin(seed * 91.3 + t * 7.3 * (0.6 + fract(seed * 5.3))), n = Math.abs(a * b); return 0.25 + 0.75 * n + 2.2 * Math.pow(n, 14); };
  const DUST = small ? 2000 : 2800, STARS = small ? 1500 : 2200, LAMP = small ? 280 : 420, NAME = small ? 950 : 1500;
  const seeds = (() => { const r = chance(4711), a = new Float32Array(2800 * 4); for (let i = 0; i < a.length; i++) a[i] = r(); return a; })();

  /* the strap's: each flake lies still where it is until the strap lets go there, runs forward along it, just inside
     its loop, turns in over the foam and comes to rest in the glass of the lens on its side */
  const STRAP = { z: -0.1, a: 0.0972, b: 0.1222, end: 1.66 }, over = (z) => 0.098 - 5.5 * (z + 0.125) * (z + 0.125);
  const band = (a) => 0.016 * smooth(1.31, 2.36, Math.abs(a));
  function drawStrap(u) {
    if (!motes || u >= 1) return;
    const n = Math.min(DUST, flight.dust), t = u * 3;
    for (let i = 0; i < n; i++) {
      const born = motes[i * 4 + 3] / 1e4; if (u <= born) continue;
      const r1 = seeds[i * 4], r2 = seeds[i * 4 + 1], r3 = seeds[i * 4 + 2], r4 = seeds[i * 4 + 3], come = Math.max(born + 0.26, 0.76 + 0.22 * r1);
      if (u >= come) continue;
      const tau = (u - born) / (come - born), g = lerp(tau, ease(tau), 0.75);
      const sx = motes[i * 4] / 1e5, sy = motes[i * 4 + 1] / 1e5, sz = motes[i * 4 + 2] / 1e5, side = sx < 0 ? -1 : 1;
      const ex = sx / STRAP.a, ez = (sz - STRAP.z) / STRAP.b, rho = Math.hypot(ex, ez), arch = rho < 0.86 && sy > 0.03;
      const rr = LENS.r * 0.78 * Math.sqrt(r3), lx = side * LENS.x + Math.cos(r2 * 6.2832) * rr, ly = LENS.y + Math.sin(r2 * 6.2832) * rr, lz = -LENS.z - 0.005;
      let px, py, pz, ax, ay, az, tx, ty, tz, u1;
      if (!arch) {
        const psi = Math.atan2(ex, ez), end = side * Math.min(STRAP.end, Math.abs(psi)), l1 = Math.abs(psi - end) * 0.105; u1 = l1 / (l1 + 0.1);
        const rE = lerp(rho, rho - 0.06, clamp(l1 / 0.03)), yE = sy + band(end) - band(psi);
        ax = STRAP.a * rE * Math.sin(end); ay = yE; az = STRAP.z + STRAP.b * rE * Math.cos(end);
        tx = -side * STRAP.a * Math.cos(end); ty = 0; tz = STRAP.b * Math.sin(Math.abs(end)); const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l;
        if (g < u1) { const w = g / u1, a = lerp(psi, end, w), r = lerp(rho, rE, smooth(0, 0.3, w)); px = STRAP.a * r * Math.sin(a); py = sy + band(a) - band(psi); pz = STRAP.z + STRAP.b * r * Math.cos(a); }
      } else {
        const zJ = -0.075, l1 = Math.max(zJ - sz, 0) * 1.1; u1 = l1 / (l1 + 0.13);
        ax = sx * 0.3; ay = over(zJ) + sy - over(sz) - 0.006; az = zJ; tx = 0; ty = -11 * (zJ + 0.125); tz = 1; const l = Math.hypot(ty, tz); ty /= l; tz /= l;
        if (g < u1) { const w = g / u1, z = lerp(sz, zJ, w); px = sx * lerp(1, 0.3, w); py = over(z) + sy - over(sz) - 0.006 * smooth(0, 0.3, w); pz = z; }
      }
      if (g >= u1) {
        const w = (g - u1) / (1 - u1), v = 1 - w, a = v * v * v, b = 3 * v * v * w, c = 3 * v * w * w, d = w * w * w;
        px = a * ax + b * (ax + tx * 0.03) + c * lx + d * lx; py = a * ay + b * (ay + ty * 0.03) + c * ly + d * ly; pz = a * az + b * (az + tz * 0.03) + c * (lz - 0.055) + d * lz;
      }
      // (air in it: neighbours drift together, each a little by itself; settled at both ends)
      const air = Math.sin(3.1416 * g), qx = px * 70 + t * 0.5, qy = py * 70 + t * 0.4, qz = pz * 70 - t * 0.4, k = r4 * 40;
      px += (Math.sin(qy + 1.7 * Math.sin(qz)) * 0.0048 + Math.sin(k + g * 9) * 0.0019) * air; py += (Math.sin(qz + 1.3 * Math.sin(qx)) * 0.0048 + Math.sin(k * 1.7 + g * 7) * 0.0012) * air; pz += (Math.sin(qx + 1.9 * Math.sin(qy)) * 0.0048 + Math.cos(k * 2.3 + g * 8) * 0.0019) * air;
      const s = project(px, py, pz); if (s.d < 0.02) continue;
      if (hidden(px, py, pz)) continue;
      const land = Math.exp(-(((tau - 0.93) / 0.035) ** 2)), life = smooth(0, 0.03, tau) * (1 - smooth(0.95, 1, tau)) * (1 + 1.2 * Math.exp(-tau * 14) + 2 * land);
      const f = shine(r4, t + 2 * g), size = clamp((0.00022 + 0.0002 * r3) * view.f / s.d, 0.3, 0.95);
      dot(f > 1.4 ? GLINT : r1 > 0.8 ? PALE : GOLD, s.x, s.y, size, 0.72 * life * f);
    }
  }

  /* the name's: let go of from left to right, up a little, and down to the glass as the headset turns it to them */
  const GONE = [0.015, 0.135];                        // (the letters go between these)
  const letGo = (v) => GONE[0] + (GONE[1] - GONE[0]) * v;
  function readLetters() {
    const r = title.getBoundingClientRect(), b = box.getBoundingClientRect(); if (!r.width) return;
    const range = document.createRange(); range.selectNodeContents(title); const q = range.getBoundingClientRect();
    titleAt = { x: q.x - b.x, y: q.y - b.y, w: q.width, h: q.height, from: r.x - b.x, wide: r.width };
    const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }), css = getComputedStyle(title), rnd = chance(99);
    c.width = Math.ceil(q.width); c.height = Math.ceil(q.height); g.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`; if ('letterSpacing' in g) g.letterSpacing = css.letterSpacing; g.textBaseline = 'middle'; g.fillText(title.textContent, 0, c.height * 0.52);
    const d = g.getImageData(0, 0, c.width, c.height).data, on = []; for (let i = 3; i < d.length; i += 4) if (d[i] > 120) on.push((i - 3) / 4);
    letters = new Float32Array(NAME * 2); for (let i = 0; i < NAME && on.length; i++) { const k = on[Math.floor(rnd() * on.length)]; letters[i * 2] = titleAt.x + k % c.width; letters[i * 2 + 1] = titleAt.y + Math.floor(k / c.width); }
  }
  const glass = [[0, 0, 0], [0, 0, 0]];               // the two lenses on the screen: middle, radius (the first is the one we go through)
  function drawName(x) {
    if (!letters || x <= GONE[0] || x > 0.55) return;
    for (let i = 0; i < NAME; i++) {
      const r1 = seeds[i * 4 + 1], r2 = seeds[i * 4 + 2], r3 = seeds[i * 4 + 3], r4 = seeds[i * 4], x0 = letters[i * 2], y0 = letters[i * 2 + 1];
      const go = letGo((x0 - titleAt.x) / titleAt.w * 0.93 + 0.07 * r1), stays = r2 > 0.62;   // (some only rise and go out)
      if (x <= go) continue;
      const end = stays ? go + 0.1 + 0.08 * r3 : Math.max(go + 0.24, 0.38 + 0.13 * r3); if (x >= end) continue;
      const t = (x - go) / (end - go), g = stays ? t * 0.35 : lerp(t, ease(t), 0.8), up = smooth(0, 0.3, t) * (8 + 22 * r4) * (stays ? 1.7 : 1), l = glass[x0 < titleAt.x + titleAt.w * 0.5 ? 0 : 1];
      const a = r1 * 6.2832, lx = l[0] + Math.cos(a) * l[2] * 0.7 * r3, ly = l[1] + Math.sin(a) * l[2] * 0.7 * r3, out = (x0 < titleAt.x + titleAt.w * 0.5 ? -1 : 1) * W * 0.07 * (0.4 + r4);
      const v = 1 - g, k = stays ? 0 : 1, mx = lerp(x0, lx, 0.35) + out, my = lerp(y0, ly, 0.3);
      const px = k ? v * v * x0 + 2 * v * g * mx + g * g * lx : x0 + out * 0.35 * t, py = (k ? v * v * y0 + 2 * v * g * my + g * g * ly : y0) - up * v;
      const sway = Math.sin(3.1416 * t) * 7, f = shine(r4, x * 9 + r1);
      dot(f > 1.4 ? GLINT : t < 0.35 ? PALE : GOLD, px + Math.sin(py * 0.021 + r1 * 2 + x * 9) * sway, py + Math.cos(px * 0.018 + r2 * 2) * sway * 0.6, 0.55 + 0.4 * r3, smooth(0, 0.04, t) * (1 - smooth(stays ? 0.3 : 0.93, 1, t)) * (1 + 1.2 * Math.exp(-t * 16)) * 0.72 * f);
    }
  }

  /* the stars: a tunnel of them comes towards us, first small in the glass of both lenses, then all round */
  const DEEP = 2.4;
  function drawStars(x, u) {
    const on = smooth(0.62, 0.82, u); if (on <= 0) return;
    const gone = smooth(0.66, 0.86, x), open = smooth(IN[0], IN[1], x), wide = Math.max(1, W / H), foc = H / 2 / Math.tan(W < H ? 0.5411 : 0.3491);
    const run = 0.9 * (x - 0.37) + 5.5 * Math.max(0, x - 0.37) ** 2, t = x * 6;
    for (let i = 0; i < STARS; i++) {
      const r1 = seeds[i * 4], r2 = seeds[i * 4 + 1], r3 = seeds[i * 4 + 2], r4 = seeds[i * 4 + 3], first = r4 < 0.66;
      const z = 0.1 + DEEP * Math.pow(1 - fract(r3 + run * (0.6 + 0.5 * r4)), 1.55), life = smooth(DEEP, DEEP * 0.55, z) * smooth(0.08, 0.35, z); if (life <= 0) continue;
      const R = (0.06 + 0.13 * Math.sqrt(r2)) * lerp(1, wide, 0.35) * foc / z, a = r1 * 6.2832, dx = Math.cos(a) * R, dy = Math.sin(a) * R * 0.78;
      const l = glass[first ? 0 : 1], k = Math.min(1, l[2] / (H * 0.45)), q = first ? open : 0;
      const gx = l[0] + dx * k, gy = l[1] + dy * k, inside = 1 - smooth(l[2] * 0.84, l[2] * 0.97, Math.hypot(gx - l[0], gy - l[1]));
      const px = lerp(gx, W / 2 + dx, q), py = lerp(gy, H / 2 + dy, q);
      const f = shine(r4 + r2, t + r1), size = clamp((0.0028 + 0.0028 * r4) * 0.3 * foc / z * lerp(clamp(k, 0.4, 1), 1, q), 0.34, 1.05);
      dot(f > 1.5 ? GLINT : r4 > 0.85 || (first && r1 > 0.8) ? PALE : GOLD, px, py, size, on * (1 - gone) * life * lerp(inside, 1, q) * (first ? 1 : 1 - open) * 0.8 * f);
    }
  }

  /* the car's headlights, far off in the stars first, then where the real ones are: drawn in dust until these are lit.
     (Their shape in the pixels of assets/m4-front.webp: to each its brow and its two rings.) */
  const LAMPS = [[[[178,1912],[262,1927],[348,1942],[420,1955]],[[322,1942],[330,1962],[331,1983],[326,2004],[314,2021],[298,2035],[271,2036],[233,2031],[214,2021],[203,2004],[197,1983],[198,1962],[206,1942],[219,1926]],[[444,1963],[454,1981],[457,2001],[454,2021],[445,2039],[431,2053],[405,2056],[362,2056],[346,2044],[335,2027],[329,2001],[332,1981],[341,1963],[355,1949]]],
    [[[1648,1955],[1743,1939],[1836,1924],[1909,1911]],[[1628,1964],[1618,1982],[1615,2002],[1618,2022],[1627,2040],[1642,2054],[1668,2057],[1712,2058],[1728,2045],[1739,2028],[1745,2002],[1742,1982],[1733,1964],[1718,1949]],[[1760,1942],[1752,1962],[1751,1984],[1756,2004],[1768,2022],[1784,2036],[1812,2037],[1851,2032],[1870,2022],[1881,2005],[1887,1984],[1886,1962],[1879,1943],[1865,1926]]]];
  const outline = LAMPS.map((lines) => {
    const all = []; let long = 0;
    for (const line of lines) for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); all.push([a, b, l]); long += l; }
    const pts = new Float32Array(LAMP * 2); let k = 0, sum = 0;
    for (let i = 0; i < LAMP; i++) { const s = (i + 0.5) / LAMP * long; while (s > sum + all[k][2] && k < all.length - 1) sum += all[k++][2]; const [a, b, l] = all[k], t = (s - sum) / l; pts[i * 2] = lerp(a[0], b[0], t) / 2160; pts[i * 2 + 1] = lerp(a[1], b[1], t) / 3840; }
    return pts;
  });
  function drawLamps(x) {
    if (x <= CAR[0]) return;
    const r = bmw._photoRect; if (!r?.width) return;
    const lit = Number(veil?.style.getPropertyValue('--li')) || 0, t = seg(x, CAR[0], CAR[1]), near = lerp(0.03, 1, 1 - Math.pow(1 - t, 2.6)), loose = Math.pow(1 - t, 1.6), up = smooth(0, 0.18, t);
    for (let side = 0; side < 2; side++) {
      const real = smooth(0.28, 0.94, clamp(lit * lerp(1, 1.55, Number(lamps[side]?.style.opacity) || 0))), a = up * (1 - real); if (a <= 0) continue;
      const pts = outline[side], flare = Math.sin(real * 3.1416) * 0.5;
      for (let i = 0; i < LAMP; i++) {
        const j = (i + side * LAMP) * 4, a1 = seeds[j] * 6.2832, far = loose * (0.25 + seeds[j + 1] ** 2) * W * 0.16, tx = r.x + pts[i * 2] * r.width, ty = r.y + pts[i * 2 + 1] * r.height;
        const k = near * (1 - loose * 0.25 * seeds[j + 2]);
        const px = W / 2 + (tx - W / 2) * k + Math.cos(a1) * far * near, py = H / 2 + (ty - H / 2) * k + Math.sin(a1) * far * near;
        const f = lerp(shine(seeds[j + 3], x * 8), 1, t * t);
        dot(t > 0.55 + 0.3 * seeds[j + 2] ? COOL : seeds[j + 3] > 0.5 ? PALE : GOLD, px, py, lerp(0.5, 0.8, t) + flare * 0.5, a * lerp(0.7, 0.62 + flare, t) * f);
      }
    }
  }

  /* ---- the picture at x ---- */
  let at = -1, queued = 0, late = 0, calm = false, before = -1;
  function stands() {      // (looked at some 20 times a second while it moves: does it stand?)
    late = 0;
    if (at <= 0 || at >= THERE) return;
    between(at / THERE);
    if (at === before) { calm = true; again(); } else { before = at; late = setTimeout(stands, 50); }
  }
  let moving = false;
  function draw(x) {
    x = x > 0.998 ? 1 : x < 0.001 ? 0 : x;             // (a place on the page is a whole number of px)
    const from = at; at = x; if (x !== from) calm = false;
    const on = x > 0 && x < 1;
    if (on !== moving) { moving = on; box.classList.toggle('is-moving', on); }
    if ((x === 1) !== (from === 1)) leave(x === 1);
    put(canvas, 'visibility', on ? 'visible' : 'hidden'); put(still, 'visibility', on ? 'hidden' : '');
    const words = 1 - smooth(0.01, 0.13, x), v = (x - GONE[0]) / (GONE[1] - GONE[0]);
    put(hero, '--words', words.toFixed(3));
    put(hero, '--cover', (1 - smooth(0.6, 0.72, x)).toFixed(3));
    put(pool, 'opacity', (1 - smooth(0.25, 0.7, x / THERE)).toFixed(3));
    if (titleAt) {
      // (the letters let go from left to right, each where its dust does)
      const edge = (titleAt.x - titleAt.from + titleAt.w * v) / titleAt.wide * 100, soft = titleAt.w * 0.05 / titleAt.wide * 100;
      const mask = v <= 0 ? 'none' : v >= 1.06 ? 'linear-gradient(transparent,transparent)' : `linear-gradient(to right, transparent ${(edge - soft).toFixed(2)}%, #000 ${(edge + soft).toFixed(2)}%)`;
      put(title, 'webkitMaskImage', mask); put(title, 'maskImage', mask);
    } else put(title, 'opacity', words.toFixed(3));
    if (!on) return;
    const u = Math.min(1, x / THERE), where = pose(u), past = Math.max(0, x - THERE), zoom = Math.exp(6 * past + 95 * past * past);
    const pan = smooth(0.72, 1, u), tan = LENS.x / (o.z - LENS.z), rise = smooth(0, 0.62, u);
    view.f = F0 * zoom; view.x = lerp(X0, W / 2, rise) + pan * tan * view.f; view.y = lerp(Y0, H / 2, rise);
    for (const k of [0, 1]) { const s = project(k ? -LENS.x : LENS.x, LENS.y, -LENS.z); glass[k][0] = s.x; glass[k][1] = s.y; glass[k][2] = LENS.r * view.f / s.d; }
    pen.setTransform(1, 0, 0, 1, 0, 0); pen.globalCompositeOperation = 'copy'; pen.globalAlpha = 0; pen.fillRect(0, 0, 1, 1);
    // (the headset is drawn in px of the screen, the dust in px of the canvas)
    const keep = { f: view.f, x: view.x, y: view.y }; view.f *= dpr; view.x *= dpr; view.y *= dpr;
    drawHeadset(where, u, 1 - smooth(IN[0], IN[1], x));
    Object.assign(view, keep);
    pen.globalCompositeOperation = 'lighter';
    if (x < THERE) drawStrap(u);
    drawName(x); drawStars(x, u); drawLamps(x);
    pen.globalAlpha = 1;
    if (x !== from && x < THERE) { if (!late) late = setTimeout(stands, 50); }
  }
  function again() { if (!queued) queued = requestAnimationFrame(() => { queued = 0; draw(at); }); }

  /* ---- sizes ---- */
  let measured = '';
  const size = () => { const w = Math.round(W * dpr), h = Math.round(H * dpr); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } };
  function measure(anew) {
    const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
    // (a phone tells of a new size each time its bar folds away: nothing of this changes then)
    const key = `${w} ${h} ${devicePixelRatio}`; if (key === measured && !anew) return;
    measured = key;
    if (fits() !== kind) { kind = fits(); set = sets[kind]; files = []; loads = []; rough = false; for (const i of [...asked]) drop(i); if (wanted) ready(); }
    W = w; H = h; dpr = Math.min(devicePixelRatio || 1, small ? 2.5 : 2);
    if (canvas.width > 1) size();
    // where the still stands says how large the headset is, and where the eye looks
    const b = box.getBoundingClientRect(), r = still.getBoundingClientRect(), s = flight.still[kind];
    F0 = r.width / (s[2] - s[0]); X0 = r.x - b.x - s[0] * F0; Y0 = r.y - b.y - s[1] * F0;
    readLetters();
  }
  function near(on) {
    if (on === wanted) return;
    wanted = on;
    if (on) { measure(); if (at < 1) size(); ready(); } else { rough = false; for (const i of [...asked]) drop(i); canvas.width = canvas.height = 1; }
  }
  // the car stands: of the turn only the first set is kept, and the rest again once the page comes back
  let gone = 0;
  const show = (on) => { if (!on) draw(1); };
  function leave(on) {
    clearTimeout(gone);
    if (!on) { if (wanted) { size(); ready(); } return; }
    gone = setTimeout(() => { for (const i of [...asked]) if (!PACKS[0].includes(i)) drop(i); canvas.width = canvas.height = 1; }, 1500);
  }

  /* ---- who says where the page is: js/steps.js, once it is there; until then the page's own place ---- */
  const byHand = () => { if (!window.Steps) draw(scrollY / (FAR * H)); };
  function begin() {
    if (!window.StepsBack) near(true);                // (loaded again in the middle of the page: that comes first)
    draw(0);
    requestAnimationFrame(() => requestAnimationFrame(() => { state.completed = true; }));
    addEventListener('scroll', byHand, { passive: true }); byHand();
  }
  function follow() {
    if (!window.Steps) return;
    removeEventListener('scroll', byHand);
    window.Steps.scene('hero', { near, show, draw });
  }
  window.Intro = { draw, near, measure, get x() { return at; }, get pictures() { return bits.size; } };
  addEventListener('resize', () => { measure(); draw(at); }, { passive: true });
  document.fonts?.ready.then(() => { measure(true); draw(at); });
  document.addEventListener('DOMContentLoaded', follow, { once: true });
  begin();
})();
