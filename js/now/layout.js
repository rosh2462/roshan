/* What is inside the chip, bottom to top, as a real one is built: silicon fins, gates across them, contacts
 * down to them, then eleven storeys of copper, each at right angles to the one below and joined to it by
 * posts, finer below, thicker above. Made by chance, but always the same (every number comes from `rnd`).
 *
 * One unit is the distance between two fins. x runs along the cut, y into the block (the cut is y = 0), z up.
 */
export const U = 0.012 / 2400;                  // one unit, in metres of the chip in the headset
export const SLAB = 1200;                       // half the chip's width
export const FACE = 213, BASE = -170;            // the coloured face (a hair of clear oxide above the thickest copper); the chip's back
export const CPP = 4.0, GATE0 = 2.35, ROWS = 16, FINE = 5;  // from gate to gate; the first one's middle; how many are made, one behind the other; how many of them have light of their own
// a fin, from the block up: its foot, its sides, and a round top
export const FIN = (() => { const R = 0.165, half = [[0.44, -2.4], [0.33, -2.1], [0.235, 0], [R, 1.0]], top = []; for (let i = 1; i < 10; i++) { const a = i / 10 * Math.PI; top.push([-Math.cos(a) * R, 1.0 + Math.sin(a) * R]); } return [...half.map(([x, z]) => [-x, z]), ...top, ...half.slice().reverse()]; })();
export const ROOT = FIN.slice(2, -2);   // (what of it stands above the oxide)
export const EPI = [[-0.19, 0.42], [-0.42, 0.84], [-0.40, 0.98], [-0.17, 1.34], [0.17, 1.34], [0.40, 0.98], [0.42, 0.84], [0.19, 0.42]];
export const GH = 1.72, GW = 0.52;              // a gate's height, and half its width with the walls beside it
export const CU = 0, CO = 1, GATE = 2;          // copper, cobalt, gate

// storeys: distance between two wires, which way they run
const P = [2.0, 2.6, 3.0, 3.8, 5.2, 7.2, 10, 14.4, 21, 31, 46], Z0 = 7.6;
export const STOREYS = [];
{ let z = Z0; P.forEach((p, k) => { const t = p * (k < 1 ? 0.7 : 0.82), via = P[k + 1] ? (p * 0.35 + P[k + 1] * 0.32) : 0; STOREYS.push({ p, along: k % 2 ? 'x' : 'y', z0: z, z1: z + t, deep: k ? Math.max(7 * p, 22) : 66, at: [0, 1.0 / 2.6, 0, 0.55, 0, 0.12, 0, 0.5, 0, 0.62][k] || 0 }); z += t + via; }); }

/* Over the transistors one ends at, the two lowest storeys stand open: only a few short wires there, each joining two contacts. x: where each piece of it runs, from, to */
const CLEAR = [-12, 34], SHORT = { '-11': [[1.6, 66]], '-9': [[0, 11.5], [33, 66]], '-7': [[0.9, 66]], '-5': [[3.1, 9.6], [36, 66]], '-3': [[15.4, 21.4], [37, 66]], '-1': [[1.3, 7.4], [40, 66]], 1: [[3.4, 9.3], [43, 66]], 3: [[11.4, 17.3], [46, 66]], 9: [[18.6, 27], [49, 66]], 15: [[26.4, 32], [50, 66]] };

const mul = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

/* the piece of the bottom whose light is worked out (what is further out borrows it) */
export const NEAR = [-26, 30];

// (`pause`: it is worked out in slices, or it would hold the page)
export async function layout(pause) {
  const boxes = [], fins = [], epis = [], groups = [];   // groups: [from, to] in boxes, one a storey, then the parts at the bottom
  const box = (x0, x1, y0, y1, z0, z1, mat, rnd, dens, shared = -1, tx = 0, ty = tx, round = false, deep = false) => {   // (tx, ty: how much narrower it is below, in x and in y)
    const n = [x1 - x0, y1 - y0, z1 - z0].map((l) => Math.max(2, Math.min(200, Math.round(l * dens))));
    if (deep) n[1] = 18;   // (a wire that goes into the block: its patches lie closer together at the cut, where one looks)
    boxes.push({ deep, c: [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], h: [(x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2], mat, rnd, n, tx, ty, round: round && y0 > 0, shared }); return boxes.length - 1;
  };
  const wires = [];   // per storey: { x0, x1, y0, y1 } with their middle and width
  STOREYS.forEach((s, k) => {
    const r = mul(911 + k * 77), p = s.p, list = [], L = -Math.min(SLAB - 14, 300 * p), R = Math.min(SLAB - 14, 150 * p), from = boxes.length;
    // (light is worked out for the part that is ever seen large; what is further out borrows it from a part like it)
    s.near = [Math.max(L, -56 * p), Math.min(R, 30 * p)];
    if (s.along === 'y') {
      for (let i = Math.ceil(L / p); (i + 0.5) * p < R; i++) {
        const x = (i + 0.5) * p, power = k > 1 && ((i % 9) + 9) % 9 === 4, q = r(), len = r(), q2 = r();
        let w = p * (0.46 + 0.10 * (r() - 0.5)), a = 0, b = s.deep;
        if (power) w = p * 1.02; else if (k > 0 && q < (k > 7 ? 0.06 : 0.10)) continue; else if (k > 0 && q < 0.24) a = p * (0.6 + 3 * len);
        const segs = []; if (!power && q2 < 0.30 && !(k === 0 && Math.abs(x) < 19)) { const g = a + p * (1.2 + 3.2 * r()); segs.push([a, g], [g + p * 0.75, b]); } else segs.push([a, b]);
        const open = k === 0 && x > CLEAR[0] && x < CLEAR[1]; if (open) { segs.length = 0; segs.push(...(SHORT[x] || [[38 + 14 * len, b]])); }
        for (const [y0, y1] of segs) list.push({ x0: x - w / 2, x1: x + w / 2, y0, y1, m: x, w, power });
      }
    } else {
      for (let j = 0; (j + s.at + 0.5) * p < s.deep; j++) {
        const y = (j + s.at) * p, w0 = p * (0.46 + 0.05 * (r() - 0.5)), power = k > 2 && j === (k % 3 ? 1 : 3); let x = L - r() * 20 * p;
        while (x < R) {
          const l = p * (power ? 60 + 60 * r() : 5 + 26 * r() * r()), w = power ? p * 0.98 : w0, x0 = Math.max(L, x), x1 = Math.min(R, x + l);
          // (the second storey stays out of the clearing: its wires end left and right of it)
          const free = k === 1 && y < 12 ? [CLEAR[0] + 1.5 + 5 * r() + y * 0.3, CLEAR[1] - 7 * r()] : null, pieces = free && x1 > free[0] && x0 < free[1] ? [[x0, Math.min(x1, free[0])], [Math.max(x0, free[1]), x1]] : [[x0, x1]];
          for (const [a, b] of pieces) if (b > a + p && y + w / 2 > p * 0.12) list.push({ x0: a, x1: b, y0: Math.max(0, y - w / 2), y1: y + w / 2, m: y, w, power });
          x += l + p * (r() < 0.25 ? 1.5 + 4 * r() : 0.7);
        }
      }
    }
    wires.push(list);
  });
  await pause();
  const inside = (s, x) => x > s.near[0] && x < s.near[1];
  for (const [k, s] of STOREYS.entries()) {
    if (k === 3) await pause();
    const from = boxes.length, r = mul(5077 + k * 131), p = s.p, d = 3.8 / p, pool = [], vpool = [];
    // (long ones only get light worked out where they are seen: cut in two at the borders of that part)
    for (const w of wires[k]) {
      const cuts = [w.x0]; if (s.along === 'x') for (const e of s.near) if (w.x0 < e - p && w.x1 > e + p) cuts.push(e); cuts.push(w.x1);
      const rnd = r();
      for (let c = 0; c < cuts.length - 1; c++) {
        const near = inside(s, (cuts[c] + cuts[c + 1]) / 2), share = near ? -1 : pool;
        const id = box(cuts[c], cuts[c + 1], w.y0, w.y1, s.z0, s.z1, CU, rnd, d, share, s.along === 'y' ? 0.10 : 0, s.along === 'y' ? 0 : 0.10, false, s.along === 'y'); if (near) pool.push(id);
      }
    }
    // the posts down to the storey below
    if (k > 0) {
      const lo = STOREYS[k - 1], A = s.along === 'y' ? wires[k] : wires[k - 1], B = s.along === 'y' ? wires[k - 1] : wires[k];   // A runs along y, B along x
      const rows = new Map(); for (const b of B) { const l = rows.get(b.m) || []; l.push(b); rows.set(b.m, l); }
      for (const a of A) for (const [y, l] of rows) {
        if (y - a.y0 < 0.02 * p || a.y1 - y < lo.p * 0.3) continue;
        const q = r(); if (q > (a.power || l[0].power ? 0.62 : 0.34)) continue;
        const b = l.find((b) => a.m - b.x0 > lo.p * 0.3 && b.x1 - a.m > lo.p * 0.3); if (!b) continue;
        const wa = Math.min(a.w, lo.p * 0.62) * 0.86, wb = Math.min(b.w, lo.p * 0.62) * 0.86, near = inside(s, a.m) && a.m > -34 * p && a.m < 20 * p, bucket = (vpool[y > 3.2 * p ? 1 : 0] ||= []), share = near && (y < 3.2 * p || bucket.length < 40) ? -1 : bucket;
        const py = Math.max(y, wb / 2 + 0.16 * lo.p);   // (a post always stands a little behind the cut: it is seen round, with its shadow)
        const id = box(a.m - wa / 2, a.m + wa / 2, py - wb / 2, py + wb / 2, lo.z1 - 0.02 * lo.p, s.z0 + 0.02 * p, CU, r(), 5 / lo.p, share, 0.12, 0.12, true); if (share === -1) bucket.push(id);
      }
    }
    groups.push([from, boxes.length]);
  }
  await pause();
  /* the bottom: fins in fours, a gap, fins in fours; gates across them; contacts on what lies between two gates */
  const L = -540, R = 270, r = mul(40961), near = (x) => x > NEAR[0] && x < NEAR[1], from = boxes.length;
  const deep = GATE0 + (ROWS - 1) * CPP + 1.9, part = GATE0 + (FINE - 0.5) * CPP;
  const pool = [];
  for (let i = L; i < R; i++) {
    const m = ((i % 12) + 12) % 12; if (m === 4 || m === 5 || m > 9) continue;
    const x = i + 0.5, n = near(x), rnd = r();
    // (in pieces: the front rows, then five rows at a time, whose light needs fewer patches)
    for (let y0 = 0, k = 0; y0 < deep - 0.1; k++) { const y1 = k ? Math.min(deep, y0 + 5 * CPP) : part, own = n && k < 2 && y1 - y0 > 19, p = (pool[Math.min(k, 1)] ||= []), id = fins.length; if (k && Math.abs(x) > 130) break; fins.push({ x, y0, y1, rnd, n: [Math.round((y1 - y0) * (k ? 4 : 8)), k ? 10 : 16], near: n, shared: own ? -1 : p, m }); if (own) p.push(id); y0 = y1; }
  }
  const has = (x, y) => wires[0].some((w) => Math.abs(w.m - x) < 0.1 && w.y0 < y - 0.3 && w.y1 > y + 0.3);
  const gpool = [], cpool = [], vp = [], ep = [];
  // the piece that is seen large at the end is set by hand, row by row: where each gate begins and how many fours it crosses, which gates have
  // their contact, and which fins (the odd number between two of them; +: one long contact over four)
  const M = 18, SET = [
    { gates: [[-18, 1], [-12, 3], [6, 2]], up: [-1], on: [-11, -5, 1, 9], bars: [] },
    { gates: [[-18, 2], [-6, 3], [12, 1]], up: [-1], on: [-11, -5, 1, 7, 15], bars: [7] },
    { gates: [[-18, 1], [-12, 2], [0, 3]], up: [], on: [-11, -5, 3, 13], bars: [-11] },
    { gates: [[-18, 2], [-6, 2], [6, 2]], up: [], on: [-9, -3, 3, 9], bars: [] },
    { gates: [[-18, 3], [0, 1], [6, 2]], up: [], on: [-9, -3, 3, 9, 13], bars: [] }];
  for (let j = 0; j < ROWS; j++) {
    const y = GATE0 + j * CPP;
    // gates: they reach over one or more fours of fins, and end in the gap between
    let x = L - ((r() * 3) | 0) * 6;
    const reach = j < 3 ? 1 : j < 5 ? 0.42 : 0.24, fine = j < FINE, far = j >= 2 * FINE;   // (far out only three rows of them)
    x *= reach; x = Math.round(x / 6) * 6;
    while (x < R * reach) {
      let cells = r() < 0.45 ? 2 : r() < 0.6 ? 1 : r() < 0.7 ? 4 : 3; if (x < -M) cells = Math.min(cells, (-M - x) / 6); else if (x < M && fine) cells = SET[j].gates.find((g) => g[0] === x)[1];
      const x0 = x - 0.62, x1 = x + cells * 6 - 1.38, a = Math.max(L, x0), b = Math.min(R, x1);
      if (b > a + 2) { const n = b > NEAR[0] && a < NEAR[1] && !far, p = (gpool[fine ? 0 : 1] ||= []), id = box(a, b, y - GW, y + GW, 0, GH, GATE, r(), n ? (fine ? 8 : 4) : 3, n ? -1 : p); if (n) p.push(id); }
      // on a gate, over the gap: its own contact
      for (let c = 0; c < cells; c++) { const gx = x + c * 6 + 5; if (gx < b - 0.2 && gx > a && (Math.abs(gx) < M && fine ? SET[j].up.includes(gx) : r() < 0.62 && has(gx, y))) { const n = near(gx) && fine, id = box(gx - 0.36, gx + 0.36, y - 0.33, y + 0.33, GH - 0.03, Z0 + 0.03, CO, r(), n ? 5 : 2, n ? -1 : vp, 0.20, 0.20, true); if (n) vp.push(id); } }
      x += cells * 6;
    }
    // between this gate and the next: crystal grown on the fins, and a contact on two of them
    const s = y + CPP / 2, on = new Set();
    for (let x = Math.round(L * reach / 2) * 2 + 1; x < R * reach; x += 2) {
      const m = ((x % 12) + 12) % 12; if (![1, 3, 7, 9].includes(m) || (Math.abs(x) < M && fine ? !SET[j].on.includes(x) : r() > 0.52)) continue;
      const bar = (m === 1 || m === 7) && (Math.abs(x) < M && fine ? SET[j].bars.includes(x) : r() < 0.36); on.add(x - 1); on.add(x); if (bar) { on.add(x + 1); on.add(x + 2); }
      const n = near(x) && !far, q = r(), p = (cpool[fine ? 0 : 1] ||= []), id = box(x - 0.76, x + (bar ? 2.76 : 0.76), s - 0.46, s + 0.46, 1.18, 2.04, CO, q, n ? (fine ? 9 : 5) : 2, n ? -1 : p, 0.08); if (n) p.push(id);
      // (a post stands on it only where a wire passes over it)
      if (has(x, s)) { const n = near(x) && fine, v = box(x - 0.38, x + 0.38, s - 0.38, s + 0.38, 2.0, Z0 + 0.03, CO, q, n ? 6 : 2, n ? -1 : vp, 0.20, 0.20, true); if (n) vp.push(v); }
      if (bar) x += 2;
    }
    for (let i = L; i < R; i++) {
      const m = ((i % 12) + 12) % 12; if (m === 4 || m === 5 || m > 9) continue;
      const at = i + 0.5, n = near(at) && fine;
      if (!on.has(i)) continue;
      const id = epis.length; epis.push({ x: at, y0: s - 0.95, y1: s + 0.95, rnd: r(), n: [16, 12], shared: n ? -1 : ep, m }); if (n) ep.push(id);
    }
  }
  groups.push([from, boxes.length]);
  // (what is far out borrows the light of one of its kind near the middle)
  const pick = mul(77); for (const l of [boxes, fins, epis]) for (const b of l) if (b.shared !== -1) b.shared = b.shared[(pick() * b.shared.length) | 0];
  return { boxes, fins, epis, groups, deep, side: [L, R] };
}

/* Where each part's light lies in the picture of it (light.webp): shelves, always packed the same way. */
export const WIDE = 1024;
export function pack({ boxes, fins, epis }) {
  const rects = [];
  boxes.forEach((b) => { if (b.shared < 0) { const [nx, ny, nz] = b.n; b.a = { w: nx + 2 * ny, h: nz }; if (b.round) { b.b = b.a; rects.push(b.a); return; } b.b = { w: 2 * nx, h: ny }; if (b.b.h > b.b.w) b.b = { w: ny, h: 2 * nx, turned: true }; rects.push(b.a, b.b); } });
  for (const l of [fins, epis]) l.forEach((f) => { if (f.shared < 0) { f.a = { w: f.n[0], h: f.n[1] }; rects.push(f.a); } });
  // (a stable order: by height, then width, then as made)
  const order = rects.map((q, i) => [q, i]).sort((m, n) => n[0].h - m[0].h || n[0].w - m[0].w || m[1] - n[1]);
  let x = 0, y = 0, high = 0; for (const [q] of order) { if (x + q.w > WIDE) { x = 0; y += high; high = 0; } q.x = x; q.y = y; x += q.w; high = Math.max(high, q.h); }
  return y + high;
}
