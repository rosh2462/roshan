/* The words on the wall: painted once in the page's own letters, then turned into distances. Every
 * point knows how far it is from the nearest edge of a letter (less than 0: inside it), and from that
 * one number the picture gets the letters' faces, sides, bevels and shadows, sharp at any size.
 */
const FAMILY = '"Space Grotesk", "Inter", system-ui, sans-serif';

/* Wide: two lines, the university under them. Upright: a word or two to a line, as large as they go. */
const WIDE = [['MSc Computer Science', 1], ['for Digital Media', 1]];
const TALL = [['MSc', 1], ['Computer', 1], ['Science', 1], ['for Digital', 1], ['Media', 1]];
const SCHOOL = 'Bauhaus-Universität Weimar';

const measureWith = document.createElement('canvas').getContext('2d');
const font = (weight, size) => `${weight} ${size}px ${FAMILY}`;
const wide = (text, weight) => { measureWith.font = font(weight, 100); return measureWith.measureText(text).width / 100; };

/* Where everything stands, in units of the page, from the middle of the stage (up is up). */
export function arrange(W, H, lip = 0) {
  const tall = W / H < 0.9, low = H < 560 && !tall;
  const see = H - lip;                                   // (what the browser's bar leaves of it)
  const lines = (tall ? TALL : WIDE).map(([text]) => ({ text, w: wide(text, 600) }));
  const widest = Math.max(...lines.map((l) => l.w)), school = wide(SCHOOL, 500);
  const step = tall ? 0.98 : 1.06;
  let size, left, top;
  if (tall) {
    size = Math.min(W * (see < 560 ? 0.78 : 0.82) / widest, (see * (H < 900 ? 0.5 : 0.56)) / (step * lines.length));
    left = (W - size * widest) / 2;
    top = Math.max(see < 560 ? 48 : 62, see * (H < 900 ? 0.118 : 0.15));
  } else {
    size = Math.min(W * 0.83 / widest, low ? see * 0.18 : H * 0.175);
    left = Math.max(W * 0.075, (W - size * widest) / 2 - W * 0.01);
    top = see * (low ? 0.115 : 0.2);
  }
  const small = tall ? Math.min(size * widest / school, size * 0.42) : size * (low ? 0.42 : 0.4);
  const put = [];
  const cap = 0.7;                                       // (a capital's height)
  let y = top + size * cap;
  for (const l of lines) { put.push({ text: l.text, size, weight: 600, x: left - W / 2 - size * 0.035, y: H / 2 - y }); y += size * step; }
  y += -size * step + size * (tall ? 0.36 : 0.44) + small * cap;
  put.push({ text: SCHOOL, size: small, weight: 500, x: left - W / 2, y: H / 2 - y });
  const wideAll = Math.max(size * widest, small * school);
  const box = { x0: left - W / 2, x1: left - W / 2 + wideAll, y1: H / 2 - top, y0: H / 2 - y - small * 0.24 };
  const rim = size * 0.34;                               // (the words stand on one panel of the wall)
  return {
    lines: put, size, small, tall, low, box,
    split: H / 2 - (y - small * cap - size * 0.12),      // (under this height: the small, thinner letters)
    panel: { x: box.x0 - 3 * rim, y: box.y0 - rim, w: (box.x1 - box.x0) * 1.13 + 3 * rim, h: box.y1 - box.y0 + 2 * rim },
  };
}

/* Felzenszwalb and Huttenlocher's exact distances, a row or a column at a time. */
function edge(f, offset, stride, n, d, v, z) {
  let k = 0; v[0] = 0; z[0] = -1e20; z[1] = 1e20;
  for (let q = 0; q < n; q++) d[q] = f[offset + q * stride];
  for (let q = 1; q < n; q++) {
    let s;
    do { const r = v[k]; s = (d[q] - d[r] + q * q - r * r) / (q - r) / 2; } while (s <= z[k] && --k > -1);
    k++; v[k] = q; z[k] = s; z[k + 1] = 1e20;
  }
  k = 0;
  for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; const r = v[k]; f[offset + q * stride] = d[r] + (q - r) * (q - r); }
}

/* The letters as distances: { data, w, h, scale, x, y }. `gap` lets the page have its frames: phones
 * need some tens of milliseconds for this in all. */
export async function distances(plan, density, gap) {
  const pad = Math.ceil(plan.size * 0.42), { x0, x1, y0, y1 } = plan.box;
  const W = x1 - x0 + pad * 2, H = y1 - y0 + pad * 2;
  const scale = Math.min(density, 2300 / W, Math.sqrt(1.9e6 / (W * H)));
  const w = Math.ceil(W * scale), h = Math.ceil(H * scale);
  const sheet = document.createElement('canvas'); sheet.width = w; sheet.height = h;
  const g = sheet.getContext('2d', { willReadFrequently: true });
  g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff'; g.textBaseline = 'alphabetic'; g.fontKerning = 'normal';
  g.setTransform(scale, 0, 0, scale, 0, 0);
  for (const l of plan.lines) { g.font = font(l.weight, l.size); g.fillText(l.text, l.x - (x0 - pad), (y1 + pad) - l.y); }
  const ink = g.getImageData(0, 0, w, h).data;
  sheet.width = sheet.height = 1;
  await gap();
  const out = new Float32Array(w * h), inn = new Float32Array(w * h), FAR = 1e9;
  for (let i = 0; i < out.length; i++) {
    const a = ink[i * 4] / 255;
    if (a <= 0) out[i] = FAR; else if (a < 1) { const o = Math.max(0, 0.5 - a), n = Math.max(0, a - 0.5); out[i] = o * o; inn[i] = n * n; } else inn[i] = FAR;
  }
  const most = Math.max(w, h), d = new Float64Array(most), z = new Float64Array(most + 1), v = new Uint32Array(most);
  let since = performance.now();
  const rest = async () => { if (performance.now() - since > 7) { await gap(); since = performance.now(); } };
  for (const f of [out, inn]) {
    for (let x = 0; x < w; x++) { edge(f, x, w, h, d, v, z); if (!(x & 31)) await rest(); }
    for (let y = 0; y < h; y++) { edge(f, y * w, 1, w, d, v, z); if (!(y & 15)) await rest(); }
  }
  // (in units of the page; and evened out by a hair, or the pixels' own steps show in the metal's bevel)
  for (let i = 0; i < out.length; i++) out[i] = (Math.sqrt(out[i]) - Math.sqrt(inn[i])) / scale;
  await rest();
  for (let pass = 0; pass < 2; pass++) {
    for (let y = 0; y < h; y++) {
      let was = out[y * w];
      for (let x = 1, i = y * w + 1; x < w - 1; x++, i++) { const here = out[i]; out[i] = (was + here * 2 + out[i + 1]) / 4; was = here; }
      if (!(y & 63)) await rest();
    }
    for (let y = 1; y < h - 1; y++) for (let x = 0, i = y * w; x < w; x++, i++) inn[i] = (out[i - w] + out[i] * 2 + out[i + w]) / 4;
    await rest();
    for (let i = w; i < w * (h - 1); i++) out[i] = inn[i];
    await rest();
  }
  return { data: out, w, h, x: x0 - pad, y: y1 + pad, W: w / scale, H: h / scale };
}
