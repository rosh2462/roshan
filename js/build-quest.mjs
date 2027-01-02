/* Packs the headset for the web: assets/now/quest3.glb (the source, never downloaded by the page)
 * into assets/now/quest3-packed.glb, and the same as a script for pages opened from disk.
 *
 *   node js/build-quest.mjs
 *
 * The first thing a visitor waits for is this model, so it is packed about three times smaller
 * than it was (1.7 MB to 0.6 MB as sent), with nothing you could see changed: positions keep 16
 * bits (4 thousandths of a millimetre), normals 11 bits a side (under a tenth of a degree),
 * texture coordinates 14 bits (a sixteenth of a texel); the textures are copied as they are.
 * Triangles are put in an order where each shares an edge with one just before it, and each new
 * vertex is stored as its difference from where that edge says it should be. What is left is
 * mostly small numbers, which the server's own gzip then squeezes well.
 * js/opening/unpack.js turns it back into an ordinary GLB.
 */
import fs from 'fs';
import zlib from 'zlib';

const src = fs.readFileSync('assets/now/quest3.glb');
const jl = src.readUInt32LE(12), json = JSON.parse(src.subarray(20, 20 + jl)), bin = src.subarray(28 + jl);
const view = (i) => { const v = json.bufferViews[i]; return bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength); };
const read = (i, T, n) => {
  const a = json.accessors[i], b = view(a.bufferView), o = b.byteOffset + (a.byteOffset || 0);
  return new T(b.buffer.slice(o, o + a.count * n * T.BYTES_PER_ELEMENT));
};
const prim = json.meshes[0].primitives[0];
if (json.meshes.length !== 1 || json.meshes[0].primitives.length !== 1) throw new Error('one mesh, one primitive expected');
const P = read(prim.attributes.POSITION, Float32Array, 3), N = read(prim.attributes.NORMAL, Float32Array, 3);
const U = read(prim.attributes.TEXCOORD_0, Float32Array, 2), I = read(prim.indices, Uint16Array, 1);
const nv = P.length / 3, nt = I.length / 3, WINDOW = 16;
const BITS = { p: 16, n: 11, u: 14 };

/* ---- quantise ---- */
const lo = [0, 1, 2].map((k) => { let m = Infinity; for (let i = k; i < P.length; i += 3) m = Math.min(m, P[i]); return m; });
const hi = [0, 1, 2].map((k) => { let m = -Infinity; for (let i = k; i < P.length; i += 3) m = Math.max(m, P[i]); return m; });
const size = Math.max(...lo.map((m, k) => hi[k] - m));
const pq = 2 ** BITS.p - 1, nq = 2 ** BITS.n - 1, uq = 2 ** BITS.u - 1;
const q = new Int32Array(nv * 7);
for (let i = 0; i < nv; i++) {
  for (let k = 0; k < 3; k++) q[i * 7 + k] = Math.round(((P[i * 3 + k] - lo[k]) / size) * pq);
  let x = N[i * 3], y = N[i * 3 + 1]; const z = N[i * 3 + 2], l = Math.abs(x) + Math.abs(y) + Math.abs(z) || 1;
  x /= l; y /= l;
  if (z < 0) [x, y] = [(1 - Math.abs(y)) * (x >= 0 ? 1 : -1), (1 - Math.abs(x)) * (y >= 0 ? 1 : -1)];
  q[i * 7 + 3] = Math.round((x * 0.5 + 0.5) * nq); q[i * 7 + 4] = Math.round((y * 0.5 + 0.5) * nq);
  q[i * 7 + 5] = Math.round(U[i * 2] * uq); q[i * 7 + 6] = Math.round(U[i * 2 + 1] * uq);
}

/* ---- order the triangles: each next to one just before it, finishing vertices off as it goes ---- */
const edge = (a, b) => (a < b ? a * 65536 + b : b * 65536 + a);
const near = new Map(), left = new Int32Array(nv);
for (let t = 0; t < nt; t++) for (let k = 0; k < 3; k++) {
  const e = edge(I[t * 3 + k], I[t * 3 + (k + 1) % 3]);
  if (!near.has(e)) near.set(e, []);
  near.get(e).push(t); left[I[t * 3 + k]]++;
}
const order = [], done = new Uint8Array(nt), met = new Uint8Array(nv), recent = [];
for (let scan = 0; order.length < nt;) {
  let best = -1, cost = Infinity;
  recent.forEach((t, r) => {
    for (let k = 0; k < 3; k++) for (const n of near.get(edge(I[t * 3 + k], I[t * 3 + (k + 1) % 3]))) {
      if (done[n]) continue;
      let c = r * 0.5;
      for (let j = 0; j < 3; j++) { const v = I[n * 3 + j]; c += (met[v] ? 0 : 8) + left[v] * 0.4; }
      if (c < cost) { cost = c; best = n; }
    }
  });
  if (best < 0) { while (done[scan]) scan++; best = scan; }
  done[best] = 1; order.push(best);
  for (let k = 0; k < 3; k++) { const v = I[best * 3 + k]; met[v] = 1; left[v]--; }
  recent.unshift(best); if (recent.length > WINDOW) recent.pop();
}

/* ---- write each triangle: the edge it shares (or 255), then its new corners ---- */
const zig = (v) => (v >= 0 ? v * 2 : -v * 2 - 1);
const renamed = new Int32Array(nv).fill(-1), was = [], tris = [], ops = [], refs = [], diff = Array.from({ length: 7 }, () => []);
for (const t of order) {
  let c = [I[t * 3], I[t * 3 + 1], I[t * 3 + 2]], op = 255, turn = 0;
  find: for (let r = 0; r < Math.min(WINDOW, tris.length); r++) {
    const u = tris[tris.length - 1 - r];
    for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) {
      if (renamed[c[j]] === u[(k + 1) % 3] && renamed[c[(j + 1) % 3]] === u[k]) { op = r * 3 + k; turn = j; break find; }
    }
  }
  c = [c[turn], c[(turn + 1) % 3], c[(turn + 2) % 3]];
  const shares = op !== 255, over = shares ? tris[tris.length - 1 - Math.floor(op / 3)][(op % 3 + 2) % 3] : -1;
  ops.push(op);
  for (let j = shares ? 2 : 0; j < 3; j++) {
    const v = c[j];
    if (renamed[v] >= 0) { refs.push(was.length - renamed[v]); continue; }
    refs.push(0);
    const a = j >= 1 ? renamed[c[0]] : was.length - 1, b = j === 2 ? renamed[c[1]] : -1;
    for (let m = 0; m < 7; m++) {
      const at = (i) => q[was[i] * 7 + m];
      // where the edge says it should be: across it from the last triangle's far corner
      // (normals: between its two ends)
      const guess = a < 0 ? 0 : b < 0 ? at(a) : shares && m !== 3 && m !== 4 ? at(a) + at(b) - at(over) : (at(a) + at(b)) >> 1;
      diff[m].push(zig(q[v * 7 + m] - guess));
    }
    renamed[v] = was.length; was.push(v);
  }
  tris.push(c.map((v) => renamed[v]));
}

/* ---- one GLB: the numbers' low bytes together, then their high bytes; the textures as they were ---- */
const bytes = (a, k) => Buffer.from(a.map((v) => (v >> (8 * k)) & 255));
const wide = (a) => (a.some((v) => v > 65535) ? 3 : 2);
const planes = [Buffer.from(ops), bytes(refs, 0), bytes(refs, 1)], widths = diff.map(wide);
diff.forEach((a, m) => { for (let k = 0; k < widths[m]; k++) planes.push(bytes(a, k)); });
const pad = (b, fill = 0) => Buffer.concat([b, Buffer.alloc((4 - (b.length % 4)) % 4, fill)]);
const geometry = pad(Buffer.concat(planes)), images = json.images.map((im) => pad(view(im.bufferView)));
const views = []; let at = 0;
for (const [b, n] of [[geometry, Buffer.concat(planes).length], ...images.map((b, i) => [b, view(json.images[i].bufferView).length])]) { views.push({ buffer: 0, byteOffset: at, byteLength: n }); at += b.length; }
const out = {
  ...json,
  extensionsUsed: ['RM_packed'], extensionsRequired: ['RM_packed'],
  extensions: { RM_packed: { view: 0, vertices: nv, triangles: nt, refs: refs.length, widths, bits: BITS, window: WINDOW, lo, size,
    min: json.accessors[prim.attributes.POSITION].min, max: json.accessors[prim.attributes.POSITION].max } },
  images: json.images.map((im, i) => ({ ...im, bufferView: i + 1 })),
  bufferViews: views, buffers: [{ byteLength: at }], accessors: [],
};
const jsonChunk = pad(Buffer.from(JSON.stringify(out)), 0x20), binChunk = Buffer.concat([geometry, ...images]);
const head = (n, type) => { const b = Buffer.alloc(8); b.writeUInt32LE(n, 0); b.writeUInt32LE(type, 4); return b; };
const start = Buffer.alloc(12); start.write('glTF', 0, 'latin1'); start.writeUInt32LE(2, 4);
start.writeUInt32LE(12 + 8 + jsonChunk.length + 8 + binChunk.length, 8);
const glb = Buffer.concat([start, head(jsonChunk.length, 0x4e4f534a), jsonChunk, head(binChunk.length, 0x004e4942), binChunk]);
fs.writeFileSync('assets/now/quest3-packed.glb', glb);
fs.writeFileSync('assets/now/quest3-packed.js', `(window.NowAssets = window.NowAssets || {})['quest3-packed'] = '${glb.toString('base64')}';\n`);
const kb = (b) => `${Math.round(zlib.gzipSync(b, { level: 6 }).length / 1024)} KB`;
console.log(`quest3: ${kb(src)} as sent before, ${kb(glb)} now; ${nv} vertices, ${nt} triangles`);
