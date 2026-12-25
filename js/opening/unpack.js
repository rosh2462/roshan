/* The headset comes packed (see js/build-quest.mjs); this gives back an ordinary GLB for
 * three's loader. Anything that isn't packed is returned as it is. The opening and chapter 06
 * both use it: the work is done once. */
const memo = new WeakMap();

export function unpackModel(packed) {
  if (memo.has(packed)) return memo.get(packed);
  const out = unpack(packed);
  memo.set(packed, out);
  return out;
}

function unpack(packed) {
  const dv = new DataView(packed), jl = dv.getUint32(12, true);
  const json = JSON.parse(new TextDecoder().decode(new Uint8Array(packed, 20, jl)));
  const K = json.extensions && json.extensions.RM_packed;
  if (!K) return packed;
  const base = 28 + jl, bytes = new Uint8Array(packed, base + json.bufferViews[K.view].byteOffset, json.bufferViews[K.view].byteLength);
  const nv = K.vertices, nt = K.triangles;
  let at = 0;
  const plane = (n) => { const p = bytes.subarray(at, at + n); at += n; return p; };
  const ops = plane(nt), refLo = plane(K.refs), refHi = plane(K.refs);
  const diff = K.widths.map((w) => Array.from({ length: w }, () => plane(nv)));

  /* corners and the seven numbers of each vertex, in the order they were written */
  const tri = new Uint16Array(nt * 3), q = K.widths.map(() => new Int32Array(nv));
  let next = 0, r = 0;
  for (let t = 0; t < nt; t++) {
    const op = ops[t], shares = op !== 255, o = t * 3;
    let over = -1;
    if (shares) {
      const u = (t - 1 - Math.floor(op / 3)) * 3, k = op % 3;
      tri[o] = tri[u + (k + 1) % 3]; tri[o + 1] = tri[u + k]; over = tri[u + (k + 2) % 3];
    }
    for (let j = shares ? 2 : 0; j < 3; j++) {
      const ref = refLo[r] | (refHi[r] << 8); r++;
      if (ref) { tri[o + j] = next - ref; continue; }
      const a = j >= 1 ? tri[o] : next - 1, b = j === 2 ? tri[o + 1] : -1;
      for (let m = 0; m < 7; m++) {
        const Q = q[m], D = diff[m];
        let z = D[0][next] | (D[1][next] << 8);
        if (D.length > 2) z |= D[2][next] << 16;
        const d = z & 1 ? -((z + 1) >> 1) : z >> 1;
        const guess = a < 0 ? 0 : b < 0 ? Q[a] : shares && m !== 3 && m !== 4 ? Q[a] + Q[b] - Q[over] : (Q[a] + Q[b]) >> 1;
        Q[next] = guess + d;
      }
      tri[o + j] = next++;
    }
  }

  /* back to a plain GLB: positions, normals, texture coordinates, triangles, then the textures */
  const images = json.images.map((im) => json.bufferViews[im.bufferView]);
  const four = (n) => (n + 3) & ~3;
  const sizes = [nv * 12, nv * 12, nv * 8, nt * 6, ...images.map((v) => v.byteLength)];
  let total = 0;
  const views = sizes.map((n) => { const v = { buffer: 0, byteOffset: total, byteLength: n }; total += four(n); return v; });
  const doc = { ...json, bufferViews: views, buffers: [{ byteLength: total }],
    images: json.images.map((im, i) => ({ ...im, bufferView: 4 + i })),
    accessors: [
      { bufferView: 0, componentType: 5126, count: nv, type: 'VEC3', min: K.min, max: K.max },
      { bufferView: 1, componentType: 5126, count: nv, type: 'VEC3' },
      { bufferView: 2, componentType: 5126, count: nv, type: 'VEC2' },
      { bufferView: 3, componentType: 5123, count: nt * 3, type: 'SCALAR' },
    ],
    meshes: [{ ...json.meshes[0], primitives: [{ ...json.meshes[0].primitives[0], attributes: { POSITION: 0, NORMAL: 1, TEXCOORD_0: 2 }, indices: 3 }] }] };
  delete doc.extensions; delete doc.extensionsUsed; delete doc.extensionsRequired;
  const text = new TextEncoder().encode(JSON.stringify(doc)), tl = four(text.length);
  const out = new ArrayBuffer(28 + tl + total), ov = new DataView(out), start = 28 + tl;
  new Uint8Array(out, 20, tl).fill(32); new Uint8Array(out, 20).set(text);
  [0x46546c67, 2, out.byteLength, tl, 0x4e4f534a].forEach((v, i) => ov.setUint32(i * 4, v, true));
  ov.setUint32(20 + tl, total, true); ov.setUint32(24 + tl, 0x004e4942, true);

  const P = new Float32Array(out, start + views[0].byteOffset, nv * 3), N = new Float32Array(out, start + views[1].byteOffset, nv * 3);
  const U = new Float32Array(out, start + views[2].byteOffset, nv * 2);
  const ps = K.size / (2 ** K.bits.p - 1), ns = 2 / (2 ** K.bits.n - 1), us = 1 / (2 ** K.bits.u - 1);
  for (let i = 0; i < nv; i++) {
    P[i * 3] = K.lo[0] + q[0][i] * ps; P[i * 3 + 1] = K.lo[1] + q[1][i] * ps; P[i * 3 + 2] = K.lo[2] + q[2][i] * ps;
    let x = q[3][i] * ns - 1, y = q[4][i] * ns - 1; const z = 1 - Math.abs(x) - Math.abs(y);
    if (z < 0) { const X = (1 - Math.abs(y)) * (x >= 0 ? 1 : -1); y = (1 - Math.abs(x)) * (y >= 0 ? 1 : -1); x = X; }
    const l = Math.hypot(x, y, z) || 1;
    N[i * 3] = x / l; N[i * 3 + 1] = y / l; N[i * 3 + 2] = z / l;
    U[i * 2] = q[5][i] * us; U[i * 2 + 1] = q[6][i] * us;
  }
  new Uint16Array(out, start + views[3].byteOffset, nt * 3).set(tri);
  images.forEach((v, i) => new Uint8Array(out, start + views[4 + i].byteOffset, v.byteLength).set(new Uint8Array(packed, base + v.byteOffset, v.byteLength)));
  return out;
}
