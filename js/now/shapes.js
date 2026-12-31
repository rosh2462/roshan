/* The shapes the inside of chapter 06's headset is put together from: turned ones, from a profile
 * (points of [radius, height, and which way it faces there]), and slabs with round corners, whose
 * profile says how far each ring is drawn in. All of one thing's shapes end up in one mesh; each corner
 * carries what it is made of (aKind), which that thing's own shader knows how to draw.
 */
import * as THREE from 'three';

export const TAU = Math.PI * 2;
export const Q = Math.PI / 2;

export const flat = (a, b) => { const x = b[1] - a[1], y = -(b[0] - a[0]), l = Math.hypot(x, y) || 1; return [[a[0], a[1], x / l, y / l], [b[0], b[1], x / l, y / l]]; };
export const round = (cx, cy, r, from, to, n = 5) => Array.from({ length: n + 1 }, (_, i) => { const a = from + (to - from) * (i / n); return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, Math.cos(a), Math.sin(a)]; });
export const wall = (ya, yb, inset = 0) => [[inset, ya, 1, 0], [inset, yb, 1, 0]];
export const over = (r, y) => [0.2, 0.4, 0.6, 0.8, 1].map((t) => { const a = t * Q; return [r * (1 - Math.cos(a)), y - r + r * Math.sin(a), Math.cos(a), Math.sin(a)]; });
export function shapes() {
  const P = [], N = [], K = [], I = [];
  const put = (x, y, z, nx, ny, nz, k) => { P.push(x, y, z); N.push(nx, ny, nz); K.push(k); return P.length / 3 - 1; };
  // (a profile runs upwards along the outside and in over the top)
  const lathe = (rows, k, ox = 0, oz = 0, n = 96) => {
    const from = P.length / 3;
    for (const [r, y, nr, ny] of rows) for (let i = 0; i <= n; i++) { const a = (i / n) * TAU, c = Math.cos(a), s = Math.sin(a); put(ox + c * r, y, oz + s * r, c * nr, ny, s * nr, k); }
    for (let j = 0; j < rows.length - 1; j++) {
      if (Math.abs(rows[j][0] - rows[j + 1][0]) + Math.abs(rows[j][1] - rows[j + 1][1]) < 1e-7) continue;
      for (let i = 0; i < n; i++) { const a = from + j * (n + 1) + i, b = a + n + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
    }
  };
  // any flat outline, given as points of [x, z, and which way it faces there], pulled up through a profile
  const pull = (ring, rows, k) => {
    const from = P.length / 3, m = ring.length;
    for (const [inset, y, nr, ny] of rows) for (const [x, z, c, s] of ring) put(x - c * inset, y, z - s * inset, c * nr, ny, s * nr, k);
    for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < m; i++) { const i2 = (i + 1) % m, a = from + j * m + i, b = from + j * m + i2, c = a + m, e = b + m; I.push(a, c, b, b, c, e); }
    let cx = 0, cz = 0; for (const [x, z] of ring) { cx += x / m; cz += z / m; }
    for (const [o, y, up] of [[from + (rows.length - 1) * m, rows[rows.length - 1][1], 1], [from, rows[0][1], -1]]) {
      const cap = []; for (let i = 0; i < m; i++) cap.push(put(P[(o + i) * 3], y, P[(o + i) * 3 + 2], 0, up, 0, k));
      const mid = put(cx, y, cz, 0, up, 0, k);
      for (let i = 0; i < m; i++) I.push(mid, cap[(i + 1) % m], cap[i]);
    }
  };
  // a slab with round corners, w by d
  const slab = (w, d, corner, rows, k, cx = 0, cz = 0, n = 8) => {
    const ring = [];
    for (const [sx, sz, a0] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let i = 0; i <= n; i++) {
      const a = (a0 + i / n) * Q, c = Math.cos(a), s = Math.sin(a); ring.push([cx + sx * (w / 2 - corner) + c * corner, cz + sz * (d / 2 - corner) + s * corner, c, s]);
    }
    pull(ring, rows, k);
  };
  // a flat ring: between two outlines with as many points, from y0 up to y1, its upper edges rounded a little
  const band = (outer, inner, y0, y1, r, k) => {
    const m = outer.length, rows = [...wall(y0, y1 - r), ...over(r, y1)].map(([i, y, nr, ny]) => [outer, i, y, nr, ny]).concat([...wall(y0, y1 - r), ...over(r, y1)].reverse().map(([i, y, nr, ny]) => [inner, -i, y, -nr, ny])), from = P.length / 3;
    for (const [ring, inset, y, nr, ny] of rows) for (const [x, z, c, s] of ring) put(x - c * inset, y, z - s * inset, c * nr, ny, s * nr, k);
    for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < m; i++) { const i2 = (i + 1) % m, a = from + j * m + i, b = from + j * m + i2, c = a + m, e = b + m; I.push(a, c, b, b, c, e); }
  };
  // a ribbon along a path of [x, y] points, from z0 to z1
  const ribbon = (path, z0, z1, k) => {
    const from = P.length / 3;
    path.forEach(([x, y], i) => { const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; put(x, y, z0, nx, ny, 0, k); put(x, y, z1, nx, ny, 0, k); });
    for (let i = 0; i < path.length - 1; i++) { const a = from + i * 2; I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  };
  const done = () => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('aKind', new THREE.Float32BufferAttribute(K, 1)); g.setIndex(I);
    return g;
  };
  return { lathe, pull, slab, band, ribbon, done };
}
