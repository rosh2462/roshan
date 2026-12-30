/* Makes assets/bmw-drive/dummy.glb: the dummy head that sits in the driver's seat (js/bmw/dummy.js),
 * a head and shoulders as sound engineers use them, with a microphone in either ear, and the
 * headphones it puts on. Made here from nothing but shapes: no scan, nobody's face.
 *
 *   node js/bmw/build-dummy.mjs [out.glb]
 *
 * The head is one formula (`head`: how far any point is from its surface). A net is laid over it,
 * pulled tight, thinned out and packed. Every point knows how much of its surroundings is hidden
 * from it (_PART, as in the car's file). In metres; the origin is between the ears, x the dummy's
 * left, y up, z where it looks.
 * Needs @gltf-transform/core, /extensions, /functions, meshoptimizer, three, three-mesh-bvh. */
import { Document, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions';
import { quantize, reorder } from '@gltf-transform/functions';
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { MeshBVH } from 'three-mesh-bvh';
import sharp from 'sharp';
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';

const output = process.argv[2] || 'assets/bmw-drive/dummy.glb', WORN = [26, 23];   // (how high the headset sits, and how far ahead)
await Promise.all([MeshoptEncoder.ready, MeshoptSimplifier.ready]);

/* ---- the shapes: distances, in millimetres ---- */
const { hypot, min, max, abs, sin, cos, PI } = Math;
const ball = (x, y, z, [a, b, c], [r, s, t]) => {      // (an ellipsoid, near enough)
  const X = x - a, Y = y - b, Z = z - c, k = hypot(X / r, Y / s, Z / t), g = hypot(X / (r * r), Y / (s * s), Z / (t * t));
  return g < 1e-9 ? -min(r, s, t) : k * (k - 1) / g;
};
const rod = (x, y, z, [a, b, c], [d, e, f], r, s = r) => {   // (from here to there, one thickness to the other)
  const X = x - a, Y = y - b, Z = z - c, u = d - a, v = e - b, w = f - c, h = min(1, max(0, (X * u + Y * v + Z * w) / (u * u + v * v + w * w)));
  return hypot(X - u * h, Y - v * h, Z - w * h) - (r + (s - r) * h);
};
const join = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * h * k / 6; };
const carve = (a, b, k) => -join(-a, b, k);
const curve = (points, r) => {      // (a soft line through them, in short pieces, and its thickness)
  const c = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), n = points.length - 1, m = n * 6;
  return [Array.from({ length: m + 1 }, (_, i) => c.getPoint(i / m).toArray()), Array.from({ length: m + 1 }, (_, i) => { const t = i / m * n, k = min(n - 1, Math.floor(t)); return r[k] + (r[k + 1] - r[k]) * (t - k); })];
};
const line = (x, y, z, [points, r]) => { let d = 1e9; for (let i = 0; i + 1 < points.length; i++) d = min(d, rod(x, y, z, points[i], points[i + 1], r[i], r[i + 1])); return d; };

function head(x_, y, z) {
  const x = abs(x_);
  let d = join(ball(x, y, z, [0, 42, -14], [75, 88, 86]), ball(x, y, z, [0, 50, 21], [63, 70, 72]), 26);
  d = join(d, ball(x, y, z, [0, -12, 32], [61, 72, 54]), 34);                       // the face
  d = join(d, ball(x, y, z, [43, -12, 50], [20, 16, 24]), 34);                      // cheekbones
  d = join(d, rod(x, y, z, [45, -46, 6], [15, -80, 64], 17, 16), 34);               // jaw
  d = join(d, ball(x, y, z, [0, -62, 40], [40, 28, 46]), 26);
  d = join(d, ball(x, y, z, [0, -81, 68], [19, 14, 18]), 22);                       // chin
  d = join(d, rod(x, y, z, [4, 27, 82], [40, 25, 64], 8, 8), 26);                   // brow
  d = carve(d, ball(x, y, z, [31, 6, 98], [18, 12, 18]), 20);                       // eye sockets, no eyes
  d = join(d, rod(x, y, z, [0, 18, 82], [0, -16, 103], 6.5, 8), 12);                // nose
  d = join(d, ball(x, y, z, [0, -20, 104], [9.5, 8.5, 10]), 8);
  d = join(d, ball(x, y, z, [10, -25, 96], [7, 6.5, 9]), 7);
  d = join(d, ball(x, y, z, [0, -47, 83], [21, 5, 8.5]), 8);                        // lips, closed
  d = join(d, ball(x, y, z, [0, -55.5, 82.5], [18, 5, 8.5]), 6);
  d = join(d, rod(x, y, z, [0, -62, -24], [0, -168, -32], 55, 54), 26);             // neck
  return max(d, -160 - y);
}
function body(x_, y, z) {
  const x = abs(x_);
  let d = rod(x, y, z, [0, -150, -32], [0, -215, -36], 60, 66);
  d = join(d, rod(x, y, z, [30, -236, -36], [158, -268, -40], 62, 54), 60);
  d = join(d, ball(x, y, z, [0, -395, -20], [172, 205, 112]), 70);
  return max(d, y + 150, -560 - y);
}
const RIM = curve([[8, 1, 3], [0, 6, 5], [-6.5, 14, 6.5], [-7, 24, 8.5], [-1, 33, 10], [9, 37, 11.5], [19, 34, 12], [26, 25, 12], [28, 13, 11.5], [26, 1, 11], [21, -9, 9.5], [15, -18, 7]], [1.4, 2.2, 2.8, 3.1, 3.3, 3.4, 3.4, 3.3, 3.2, 3.1, 3.0, 2.8]);
const FOLD = curve([[13, -11, 6], [18, -3, 7.5], [18.5, 7, 8.5], [15.5, 15, 8], [8, 22, 7], [1, 25, 6]], [2.4, 3, 3.3, 3.2, 2.4, 1.6]);
const FORK = curve([[15.5, 15, 7.5], [15, 23, 7.5], [12, 29, 7.5]], [2.8, 2.4, 1.6]);
// An ear: u backwards, v up, w out from the head; it stands off by a good twenty degrees.
function ear(x, y, z) {
  const a = 0.40, zz = -(z - 7), xx = x - 63.5, u = zz * cos(a) + xx * sin(a) - 8 , w = -zz * sin(a) + xx * cos(a), v = y + 1;
  let d = ball(u, v, w, [10, 7, 2.6], [19.5, 31, 4.8]);
  d = join(d, ball(u, v, w, [6.5, -21, 4], [10, 9.5, 4.2]), 7);                     // lobe
  d = join(d, line(u, v, w, RIM), 4.5);
  d = join(d, line(u, v, w, FOLD), 5.5);
  d = join(d, line(u, v, w, FORK), 5);
  d = carve(d, ball(u, v, w, [7, -1.5, 8.5], [8.6, 10.5, 9.2]), 3.5);               // the bowl
  d = join(d, ball(u, v, w, [-5.2, -3, 5], [3.4, 6, 4.6]), 4);                      // its little flap in front
  d = join(d, ball(u, v, w, [9, -13.5, 6.2], [5.6, 3.4, 3.6]), 4);
  return d;
}

/* ---- a net over a shape: one point in every cell the surface passes, pulled onto it ---- */
function net(f, lo, hi, step) {
  const n = lo.map((a, k) => Math.ceil((hi[k] - a) / step) + 1), [nx, ny, nz] = n, at = (i, j, k) => i + nx * (j + ny * k);
  const D = new Float32Array(nx * ny * nz);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) D[at(i, j, k)] = f(lo[0] + i * step, lo[1] + j * step, lo[2] + k * step);
  const id = new Int32Array(D.length).fill(-1), P = [], N = [], I = [];
  const slope = (p, e = 0.25) => { const g = [0, 1, 2].map((k) => { const a = [...p], b = [...p]; a[k] += e; b[k] -= e; return f(...a) - f(...b); }), l = hypot(...g) || 1; return [g.map((v) => v / l), l / (2 * e)]; };
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let sum = [0, 0, 0], c = 0;
    for (let e = 0; e < 12; e++) {
      const ax = e >> 2, b = (ax + 1) % 3, d = (ax + 2) % 3, o = [0, 0, 0]; o[b] = e & 1; o[d] = (e >> 1) & 1;
      const q = [...o]; q[ax] = 1; const A = D[at(i + o[0], j + o[1], k + o[2])], B = D[at(i + q[0], j + q[1], k + q[2])];
      if ((A < 0) === (B < 0)) continue;
      const t = A / (A - B); o[ax] = t; sum = sum.map((v, m) => v + o[m]); c++;
    }
    if (!c) continue;
    let p = [i, j, k].map((v, m) => lo[m] + (v + sum[m] / c) * step);
    for (let r = 0; r < 4; r++) { const [g, l] = slope(p), d = f(...p) / max(0.5, l); p = p.map((v, m) => v - g[m] * d); }
    id[at(i, j, k)] = P.length / 3; P.push(...p); N.push(...slope(p, 0.4)[0]);
  }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const A = D[at(i, j, k)] < 0;
    [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(([a, b, c], ax) => {
      if (A === (D[at(i + a, j + b, k + c)] < 0)) return;
      const q = ax === 0 ? [[0, 0, 0], [0, 1, 0], [0, 1, 1], [0, 0, 1]] : ax === 1 ? [[0, 0, 0], [0, 0, 1], [1, 0, 1], [1, 0, 0]] : [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]];
      const v = q.map(([x, y, z]) => id[at(i - x, j - y, k - z)]); if (v.some((m) => m < 0)) return;
      if (A) I.push(v[0], v[1], v[2], v[0], v[2], v[3]); else I.push(v[0], v[2], v[1], v[0], v[3], v[2]);
    });
  }
  return { P: new Float32Array(P), N: new Float32Array(N), I: new Uint32Array(I) };
}
function thin({ P, N, I }, triangles, error) {
  const [ix, err] = MeshoptSimplifier.simplifyWithAttributes(I, P, 3, N, 3, [0.35, 0.35, 0.35], null, triangles * 3, error, []);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setIndex(new THREE.BufferAttribute(ix, 1));
  return tidy(g, err);
}
function tidy(g) {      // (only the points that are used)
  const at = new Map(), I = g.index.array, ix = new Uint32Array(I.length), keep = [];
  I.forEach((v, i) => { if (!at.has(v)) { at.set(v, keep.length); keep.push(v); } ix[i] = at.get(v); });
  const o = new THREE.BufferGeometry();
  for (const [k, a] of Object.entries(g.attributes)) { const n = a.itemSize, b = new Float32Array(keep.length * n); keep.forEach((v, i) => { for (let c = 0; c < n; c++) b[i * n + c] = a.array[v * n + c]; }); o.setAttribute(k, new THREE.BufferAttribute(b, n)); }
  o.setIndex(new THREE.BufferAttribute(ix, 1)); return o;
}

/* ---- the parts ---- */
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const plain = (g) => { const o = g.index ? g : mergeVertices(g); for (const k of Object.keys(o.attributes)) if (k !== 'position' && k !== 'normal') o.deleteAttribute(k); return o; };
const lathe = (points, n = 72) => { const g = new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), n); return plain(g); };
const sum = (list) => mergeGeometries(list.map((g) => { const o = plain(g); if (!o.index) o.setIndex([...Array(o.attributes.position.count).keys()]); return o; }));
const parts = {};
const seat = [];
parts.head = [sum([thin(net(head, [-90, -178, -112], [90, 140, 126], 2.4), 11000, 0.0007),
  ...[1, -1].map((s) => { const e = thin(net((x, y, z) => ear(x, y, z), [48, -40, -46], [100, 46, 30], 0.75), 4200, 0.003); if (s < 0) { e.scale(-1, 1, 1); const i = e.index.array; for (let k = 0; k < i.length; k += 3) [i[k], i[k + 1]] = [i[k + 1], i[k]]; } return e; })]), 'head'];
parts.body = [thin(net(body, [-230, -570, -170], [230, -120, 130], 7), 5000, 0.001), 'body'];
// the collar the head sits on, and the microphones in the ears
const collar = lathe([[54, -7], [60, -7], [61.4, -5.6], [61.4, 5.6], [60, 7], [54, 7]], 96).rotateX(-0.06).translate(0, -152, -31);
const mics = [1, -1].map((s) => {
  const m = sum([lathe([[5.9, -5], [5.9, 2.9], [5.4, 3.4], [4.4, 3.4], [4.3, 2.6], [3.6, 2.6], [3.5, 3.1], [2.6, 3.1], [2.5, 2.6], [1.7, 2.6], [1.6, 3.1], [0, 3.1]], 48)]);
  return m.rotateZ(-PI / 2).rotateY(0.40).translate(70.5, -2.5, -6).applyMatrix4(new THREE.Matrix4().makeScale(s, 1, 1));
});
for (const m of [mics[1]]) { const i = m.index.array; for (let k = 0; k < i.length; k += 3) [i[k], i[k + 1]] = [i[k + 1], i[k]]; }
parts.steel = [sum([collar, ...mics]), 'steel'];

/* ---- the headphones: a closed pair, as in a studio ---- */
// A bar bent along a path: its width across the path's plane, its thickness in it, rounded edges.
function bar(path, wide, thick, round = 0.45, n = 90, axis = V(0, 0, 1)) {
  const P = [], I = [], M = 20, t = V(0, 0, 0), o = V(0, 0, 0), p = V(0, 0, 0);
  for (let i = 0; i <= n; i++) {
    const k = i / n; path.getPointAt(k, p); path.getTangentAt(k, t); o.crossVectors(axis, t).normalize();
    const w = (typeof wide === 'function' ? wide(k) : wide) / 2, h = (typeof thick === 'function' ? thick(k) : thick) / 2;
    for (let j = 0; j < M; j++) {
      const a = (j / M) * 2 * PI, c = cos(a), s = sin(a), q = round, X = Math.sign(c) * abs(c) ** q * w, Y = Math.sign(s) * abs(s) ** q * h;
      P.push(p.x + axis.x * X + o.x * Y, p.y + axis.y * X + o.y * Y, p.z + axis.z * X + o.z * Y);
    }
    if (i) for (let j = 0; j < M; j++) { const a = (i - 1) * M + j, b = (i - 1) * M + (j + 1) % M; I.push(a, a + M, b, b, a + M, b + M); }
  }
  for (const [first, s] of [[0, 1], [n * M, -1]]) { const c = P.length / 3; let m = [0, 0, 0]; for (let j = 0; j < M; j++) for (let k = 0; k < 3; k++) m[k] += P[(first + j) * 3 + k] / M; P.push(...m); for (let j = 0; j < M; j++) { const a = first + j, b = first + (j + 1) % M; s > 0 ? I.push(c, a, b) : I.push(c, b, a); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
// ... and one that lies on the head, whichever way it goes: flat against it.
function band(points, wide, thick) {
  const path = new THREE.CatmullRomCurve3(points.map((q) => V(...q)), false, 'centripetal'), n = 64, P = [], I = [], M = 12, t = V(0, 0, 0), p = V(0, 0, 0);
  for (let i = 0; i <= n; i++) {
    path.getPointAt(i / n, p); path.getTangentAt(i / n, t);
    const e = 1, up = V(...[[e, 0, 0], [0, e, 0], [0, 0, e]].map(([a, b, c]) => head(p.x + a, p.y + b, p.z + c) - head(p.x - a, p.y - b, p.z - c))).normalize(), side = t.clone().cross(up).normalize(); up.crossVectors(side, t).normalize();
    for (let j = 0; j < M; j++) { const a = (j / M) * 2 * PI, X = Math.sign(cos(a)) * abs(cos(a)) ** 0.35 * wide / 2, Y = Math.sign(sin(a)) * abs(sin(a)) ** 0.5 * thick / 2; const q = p.clone().addScaledVector(side, X).addScaledVector(up, Y); P.push(q.x, q.y, q.z); }
    if (i) for (let j = 0; j < M; j++) { const a = (i - 1) * M + j, b = (i - 1) * M + (j + 1) % M; I.push(a, a + M, b, b, a + M, b + M); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
{
  // (a cup stands upright, an oval; its profile goes from its middle out: [how far, how far from the head])
  const oval = (points, n = 96) => lathe(points, n).rotateZ(-PI / 2).scale(1, 1, 0.86);
  const path = (points) => new THREE.CatmullRomCurve3(points.map((p) => V(...p)), false, 'centripetal');
  const arch = (from, to, r, x) => path(Array.from({ length: 33 }, (_, i) => { const a = from + (to - from) * i / 32; return [x, sin(a) * r, cos(a) * r * 0.88]; }));
  const cushion = oval([[25, 77], [26, 74.5], [30, 73], [37, 73], [42, 75], [45, 79], [46, 84], [45.4, 89], [43, 93], [40, 94.6], [24, 94.6], [24, 77], [25, 77]]);
  const cup = oval([[38, 94], [43.6, 94.4], [44.6, 95.6], [44.8, 98], [43.8, 103], [41, 107.6], [38.6, 109.2], [38, 109.2], [37.4, 108.6], [36.6, 108.2], [30, 109], [16, 109.8], [0, 110]]);
  const ring = oval([[38.9, 108.9], [40.4, 108.3], [40.9, 109.1], [40.2, 110.2], [38.8, 110.5], [38.1, 109.9], [38.2, 109]]);
  const fork = bar(arch(-0.12, PI + 0.12, 49.5, 101.5), 6.4, 2.6, 0.5, 80, V(1, 0, 0));
  const pin = (s) => { const g = new THREE.CylinderGeometry(3.6, 3.6, 7, 28).rotateX(PI / 2).translate(101.5, 0, s * 40.5); return g; };
  const stem = bar(path([[101.5, 49, 0], [103, 62, 0], [102.5, 78, 0], [99, 92, 0]]), 9, 3, 0.4, 30);
  const turnIn = (g) => g.rotateZ(0.05).translate(-1, 1, -7);
  const left = { pad: plain(cushion), shell: plain(cup), alu: sum([ring, fork, pin(1), pin(-1), stem]) };
  for (const [name, g] of Object.entries(left)) { turnIn(g); parts[`cup-${name}`] = [g, name]; }   // (the other one is this one, mirrored: js/bmw/dummy.js)
  const over = path(Array.from({ length: 41 }, (_, i) => { const a = -0.1 + (PI + 0.2) * i / 40; return [cos(a) * 99, 72 + sin(a) * 71, -7]; }));
  parts.band = [bar(over, (k) => 24 + 10 * sin(PI * k), (k) => 7 + 4.5 * sin(PI * k) ** 0.6, 0.62, 110), 'pad'];
}

/* ---- the headset: chapter 06's own (assets/now/quest3.glb), thinned out, its straps drawn over this head ---- */
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
const worn = await io.read('assets/now/quest3.glb'), images = {};
{
  const mesh = worn.getRoot().listMeshes()[0].listPrimitives()[0], node = worn.getRoot().listNodes()[0], m = new THREE.Matrix4().fromArray(node.getMatrix());
  const g = new THREE.BufferGeometry();
  for (const [a, b, n] of [['POSITION', 'position', 3], ['NORMAL', 'normal', 3], ['TEXCOORD_0', 'uv', 2]]) g.setAttribute(b, new THREE.BufferAttribute(new Float32Array(mesh.getAttribute(a).getArray()), n));
  g.setIndex(new THREE.BufferAttribute(new Uint32Array(mesh.getIndices().getArray()), 1)); g.applyMatrix4(m); g.scale(1000, 1000, 1000).translate(0, WORN[0], WORN[1]);
  const p = g.attributes.position;
  // how far out the head is: sideways at a height and depth, and from its middle all round
  const side = (y, z) => { let a = 20, b = 140; for (let i = 0; i < 24; i++) { const c = (a + b) / 2; if (head(c, y, z) < 0) a = c; else b = c; } return a; };
  const even = (list, r) => list.map((_, i) => { let s = 0, w = 0; for (let j = -r; j <= r; j++) { const v = list[min(list.length - 1, max(0, i + j))]; const k = 1 - abs(j) / (r + 1); s += v * k; w += k; } return s / w; });
  // the side straps: drawn in to the head, from just behind the visor to the back
  const S = Array.from({ length: 60 }, () => [0, 0, 0]), zOf = (z) => min(59, max(0, (z + 110) / 160 * 59));
  for (let i = 0; i < p.count; i++) { const x = abs(p.getX(i)), z = p.getZ(i); if (x > 66 && z > -110 && z < 50) { const b = S[Math.round(zOf(z))]; b[0] += x; b[1] += p.getY(i); b[2]++; } }
  const pull = even(S.map(([x, y, n], i) => { if (!n) return 0; const z = i / 59 * 160 - 110, k = min(1, max(0, (46 - z) / 34)); return max(0, x / n - side(y / n, z) - 3.2) * k * k * (3 - 2 * k); }), 4);
  // the straps over the top are left out: this head is higher than they are (two pieces of the
  // model that hang together, and reach above it: found by that)
  const near = new Map(), group = Int32Array.from({ length: p.count }, (_, i) => i), of = (i) => { while (group[i] !== i) i = group[i] = group[group[i]]; return i; };
  for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map((v) => Math.round(v * 50)).join(); if (near.has(k)) group[of(i)] = of(near.get(k)); else near.set(k, i); }
  const I = g.index.array; for (let k = 0; k < I.length; k += 3) { group[of(I[k])] = of(I[k + 1]); group[of(I[k + 1])] = of(I[k + 2]); }
  const high = new Set(); for (let i = 0; i < p.count; i++) if (p.getY(i) > WORN[0] + 70) high.add(of(i));
  const old = []; for (let i = 0; i < p.count; i++) if (high.has(of(i))) old.push([p.getX(i), p.getY(i), p.getZ(i)]);
  const rest = []; for (let k = 0; k < I.length; k += 3) if (!high.has(of(I[k]))) rest.push(I[k], I[k + 1], I[k + 2]);
  g.setIndex(new THREE.BufferAttribute(new Uint32Array(rest), 1));
  // ... and made anew: from where it leaves the visor, taut over this head, and in two down to the
  // buckles at the back
  const from = old.reduce((a, q) => (q[2] > a[2] ? q : a)), start = [from[1], from[2]];
  const back = old.filter((q) => q[0] > 40 && q[2] < -80).reduce((a, q) => (q[1] < a[1] ? q : a));
  console.log('strap from', from.map(Math.round).join(' '), 'to', back.map(Math.round).join(' '));
  const out = (q, by) => { for (let r = 0; r < 12; r++) { const e = 0.5, n = [0, 1, 2].map((k) => { const a = [...q], b = [...q]; a[k] += e; b[k] -= e; return head(...a) - head(...b); }), l = hypot(...n), d = head(...q) - by; q = q.map((v, k) => v - n[k] / l * d); } return q; };
  const over = []; for (let a = 0.05; a < PI * 0.66; a += 0.03) { const q = out([0, 20 + sin(a) * 100, -10 + cos(a) * 100], 2.1); over.push([q[1], q[2]]); }
  const taut = [start]; for (const q of over) { while (taut.length > 1) { const [a, b] = taut.slice(-2); if ((b[0] - a[0]) * (q[1] - b[1]) - (b[1] - a[1]) * (q[0] - b[0]) < 0) break; taut.pop(); } if (taut.length > 1 || q[0] > start[0]) taut.push(q); }
  const strips = [taut.map(([y, z]) => [0, y, z])], split = strips[0][strips[0].length - 1];
  const branch = Array.from({ length: 25 }, (_, i) => { const t = i / 24, e = [back[0] - 4, 40, -88], w = 6 + (e[0] - 6) * t ** 1.25; return out([w * min(1, t * 5 + 0.2), split[1] + (e[1] - split[1]) * t, split[2] + (e[2] - split[2]) * t - 60 * sin(PI * t)], 1.5 + 0.6 * min(1, t * 4)); });
  strips.push(branch, branch.map((q) => { const [x, y, z] = out(q, head(...q) + 0.35); return [-x, y, z]; }));   // (one lies on the other where they part)
  parts.strap = [sum(strips.map((points, i) => band(points, i ? 17 : 24, 1.7))), 'cloth'];
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i); const y = p.getY(i), z = p.getZ(i);
    if (abs(x) > 60 && z < 50) x -= Math.sign(x) * pull[Math.round(zOf(z))];
    p.setXYZ(i, x, y, z);
  }
  const N = new Float32Array(p.count * 5); for (let i = 0; i < p.count; i++) { N[i * 5] = g.attributes.normal.getX(i); N[i * 5 + 1] = g.attributes.normal.getY(i); N[i * 5 + 2] = g.attributes.normal.getZ(i); N[i * 5 + 3] = g.attributes.uv.getX(i); N[i * 5 + 4] = g.attributes.uv.getY(i); }
  const [ix, err] = MeshoptSimplifier.simplifyWithAttributes(g.index.array, p.array, 3, N, 5, [0.5, 0.5, 0.5, 1, 1], null, 15000 * 3, 0.004, []);
  console.log('headset thinned, off by', err); g.setIndex(new THREE.BufferAttribute(ix, 1));
  parts.quest = [tidy(g), 'quest'];
  const mat = mesh.getMaterial();
  images.color = await sharp(mat.getBaseColorTexture().getImage()).resize(1024).webp({ quality: 82 }).toBuffer();
  images.rough = await sharp(mat.getMetallicRoughnessTexture().getImage()).resize(512).webp({ quality: 80 }).toBuffer();
}
for (const [name, [g]] of Object.entries(parts)) console.log(name, g.attributes.position.count, 'points', g.index.count / 3, 'triangles');

/* ---- how much of its surroundings each point sees ---- */
function shade(list, blockers) {
  const all = sum(blockers.map((g) => { const c = g.clone(); for (const k of Object.keys(c.attributes)) if (k !== 'position') c.deleteAttribute(k); c.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(c.attributes.position.count * 3), 3)); return c; }));
  const tree = new MeshBVH(all), ray = new THREE.Ray(), n = V(0, 0, 0), RAYS = 96;
  for (const g of list) {
    const p = g.attributes.position, m = g.attributes.normal, out = new Uint8Array(p.count * 2);
    for (let i = 0; i < p.count; i++) {
      n.fromBufferAttribute(m, i).normalize(); let open = 0;
      const t = Math.abs(n.y) < 0.9 ? V(0, 1, 0).cross(n).normalize() : V(1, 0, 0).cross(n).normalize(), b = n.clone().cross(t);
      for (let r = 0; r < RAYS; r++) {
        const a = r * 2.399963, q = (r + 0.5) / RAYS, s = Math.sqrt(q), c = Math.sqrt(1 - q);
        ray.direction.set(0, 0, 0).addScaledVector(t, cos(a) * s).addScaledVector(b, sin(a) * s).addScaledVector(n, c);
        ray.origin.fromBufferAttribute(p, i).addScaledVector(n, 0.4);
        const hit = tree.raycastFirst(ray, THREE.DoubleSide); if (!hit || hit.distance > 130) open++; else open += (hit.distance / 130) ** 2;
      }
      // (not where it is cut off below, under the collar)
      out[i * 2 + 1] = Math.round(255 * (1 - open / RAYS) * (g === parts.head[0] ? min(1, max(0.2, (p.getY(i) + 118) / 40)) : g === parts.body[0] ? min(1, max(0, (-164 - p.getY(i)) / 30)) : 1));
    }
    // (evened out between neighbours: long triangles would show it as streaks)
    const I = g.index.array, sum = new Float32Array(p.count), n_ = new Float32Array(p.count);
    for (let r = 0; r < (g === parts.head[0] ? 5 : 1); r++) {
      sum.fill(0); n_.fill(0);
      for (let k = 0; k < I.length; k++) { const a = I[k], b = I[k - k % 3 + (k + 1) % 3]; sum[a] += out[b * 2 + 1]; n_[a]++; sum[b] += out[a * 2 + 1]; n_[b]++; }
      for (let i = 0; i < p.count; i++) if (n_[i]) out[i * 2 + 1] = Math.round(0.5 * out[i * 2 + 1] + 0.5 * sum[i] / n_[i]);
    }
    g.setAttribute('_part', new THREE.BufferAttribute(out, 2));
  }
}
// (the dummy as it is without them, for it is first seen so; what it puts on, as it is worn)
{
  const all = Object.keys(parts), bare = all.filter((n) => /^(head|body|steel)$/.test(n)).map((n) => parts[n][0]);
  const some = (test) => all.filter((n) => test.test(n)).map((n) => parts[n][0]);
  shade(bare, bare); shade(some(/quest|strap/), some(/quest|strap|head/)); shade(some(/cup|band/), some(/cup|band/));
}

/* ---- packed ---- */
const doc = new Document(), buffer = doc.createBuffer(), scene = doc.createScene();
doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });
doc.createExtension(KHRMeshQuantization).setRequired(true); doc.createExtension(EXTTextureWebP).setRequired(true);
const materials = {};
const material = (name) => {
  if (!materials[name]) {
    materials[name] = doc.createMaterial(name);
    if (name === 'quest') materials[name].setBaseColorTexture(doc.createTexture('color').setImage(images.color).setMimeType('image/webp')).setMetallicRoughnessTexture(doc.createTexture('rough').setImage(images.rough).setMimeType('image/webp'));
  }
  return materials[name];
};
for (const [name, [g, look]] of Object.entries(parts)) {
  g.scale(0.001, 0.001, 0.001);
  const acc = (a, type, T) => doc.createAccessor().setType(type).setArray(new T(a.array)).setBuffer(buffer);
  const prim = doc.createPrimitive().setIndices(doc.createAccessor().setType('SCALAR').setArray(g.attributes.position.count > 65535 ? new Uint32Array(g.index.array) : new Uint16Array(g.index.array)).setBuffer(buffer))
    .setAttribute('POSITION', acc(g.attributes.position, 'VEC3', Float32Array)).setAttribute('NORMAL', acc(g.attributes.normal, 'VEC3', Float32Array)).setAttribute('_PART', acc(g.attributes._part, 'VEC2', Uint8Array))
    .setMaterial(material(look));
  if (g.attributes.uv) prim.setAttribute('TEXCOORD_0', acc(g.attributes.uv, 'VEC2', Float32Array));
  scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(prim)));
}
await doc.transform(reorder({ encoder: MeshoptEncoder }), quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12 }));
await io.write(output, doc);
console.log(output);
