/* The headset made ready to be looked at from near and to be put down (js/now/rest.js), from the model
 * the site opens with:
 *
 *   rounder: where its edges bend so much between two corners that the corners would show, one more is
 *   set between them, on the curve that their two directions tell of
 *   its strap can be let down: it turns about the two joints on the headset's sides, as the real one does
 *   a light version of it, for counting shadows with
 */
import * as THREE from 'three';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);

export const JOINT = [-0.0195, 0.0855];   // where the strap turns: how high, how far forward
/* How much of that turn a corner takes: the strap and its buckles all of it, the band over the head
   from nothing where it is held to all of it behind, the rest of the headset none.
   (x, y, z in metres from the headset's middle; u, v: its place on the model's picture) */
function loose(x, y, z, u, v) {
  const side = Math.abs(x);
  if (side < 0.04 && y > -0.004 && z > -0.03) return z < 0.02 || (u < 0.15 && v > 0.5) ? 1 - smooth(clamp((z + 0.015) / 0.115)) : 0;
  if (z < 0.02) return 1;
  if (side > 0.0795 && Math.abs(y - JOINT[0]) < 0.008 && Math.abs(z - JOINT[1]) < 0.0112) return v > 0.74 && v < 0.79 ? 0 : 1;
  return side > 0.05 && ((u < 0.372 && v > 0.508) || (u < 0.03 && v > 0.35) || (u > 0.733 && v > 0.82 && side > 0.07)) ? 1 : 0;
}
export const LOOSE = /* glsl */ `
uniform float uLoose;
vec3 let_(vec3 p, float k, bool place) { float a = uLoose * k, c = cos(a), s = sin(a); vec2 j = place ? vec2(${JOINT[0].toFixed(4)}, ${JOINT[1].toFixed(4)}) : vec2(0.0), q = p.yz - j; return vec3(p.x, j + vec2(q.x * c + q.y * s, q.y * c - q.x * s)); }`;
// (the same for one point, `a` being its own share of the turn)
export function letDown(p, a) { const c = Math.cos(a), s = Math.sin(a), y = p.y - JOINT[0], z = p.z - JOINT[1]; return p.set(p.x, JOINT[0] + y * c + z * s, JOINT[1] + z * c - y * s); }

const FLAT = 0.00008;   // (as far as a corner's neighbours may cut the curve short, in metres)

/* `own` puts the model's corners where they stand; `tick` lets the page breathe between two slices. */
export async function prepare(geo, own, tick) {
  const at = geo.attributes.position, face = geo.attributes.normal, map = geo.attributes.uv, index = geo.index, n = at.count;
  const P = [], N = [], T = [], p = new THREE.Vector3(), turn = new THREE.Matrix3().getNormalMatrix(own);
  const ids = new Map(), id = [];   // (corners in one place, whatever they face)
  for (let i = 0; i < n; i++) {
    p.fromBufferAttribute(at, i).applyMatrix4(own); P.push(p.x, p.y, p.z);
    const k = (Math.round(p.x * 1e5) + 32768) * 4294967296 + (Math.round(p.y * 1e5) + 32768) * 65536 + Math.round(p.z * 1e5) + 32768;
    let m = ids.get(k); if (m === undefined) ids.set(k, m = i); id[i] = m;
    p.fromBufferAttribute(face, i).applyMatrix3(turn).normalize(); N.push(p.x, p.y, p.z); T.push(map.getX(i), map.getY(i));
    if (!(i & 2047)) await tick();
  }
  // (twice over: the first time leaves a quarter of what was missing)
  let I = Array.from(index.array); for (let k = 0; k < 2; k++) I = await rounder(I, P, N, T, id, tick);
  const K = new Float32Array(P.length / 3); for (let i = 0; i < K.length; i++) K[i] = loose(P[i * 3], P[i * 3 + 1], P[i * 3 + 2], T[i * 2], T[i * 2 + 1]);
  const whole = new THREE.BufferGeometry();
  whole.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); whole.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  whole.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); whole.setAttribute('aLoose', new THREE.BufferAttribute(K, 1)); whole.setIndex(I);
  await tick();
  // where its flat underside is, and how far the strap turns until it lies as low
  let foot = 9, drop = 0; const strap = [];
  for (let i = 0; i < K.length; i++) if (!K[i]) foot = Math.min(foot, P[i * 3 + 1]); else if (P[i * 3 + 1] < -0.02) strap.push(i);
  for (let a = 0, b = 0.5, k = 0; k < 18; k++) {
    drop = (a + b) / 2; let low = 9; for (const i of strap) low = Math.min(low, letDown(p.fromArray(P, i * 3), K[i] * drop).y);
    if (low > foot) a = drop; else b = drop;
  }
  return { whole, light: lighter(P, K, index), foot, drop };
}

async function rounder(from, P, N, T, id, tick) {
  // how far the middle of each edge must move out to lie on the curve (every face that meets there has its say)
  const edges = new Map(), move = [];
  const edge = (a, b) => { const i = id[a], j = id[b]; return i < j ? i * 131072 + j : j * 131072 + i; };
  for (let t = 0; t < from.length; t += 3) {
    for (let e = 0; e < 3; e++) {
      const a = from[t + e] * 3, b = from[t + (e + 1) % 3] * 3, nx = N[a] + N[b], ny = N[a + 1] + N[b + 1], nz = N[a + 2] + N[b + 2], l = Math.hypot(nx, ny, nz);
      if (l < 1.75) continue;   // (more than 58 degrees between them: that is a corner)
      const x = P[b] - P[a], y = P[b + 1] - P[a + 1], z = P[b + 2] - P[a + 2], bow = ((N[b] - N[a]) * x + (N[b + 1] - N[a + 1]) * y + (N[b + 2] - N[a + 2]) * z) / 8;
      if (Math.abs(bow) < FLAT / 3) continue;
      const k = edge(a / 3, b / 3); let m = edges.get(k); if (m === undefined) { edges.set(k, m = move.length); move.push(0, 0, 0, -1); }
      const left = (bow - (move[m] * nx + move[m + 1] * ny + move[m + 2] * nz) / l) / l; move[m] += nx * left; move[m + 1] += ny * left; move[m + 2] += nz * left;
    }
    if (!(t & 4095)) await tick();
  }
  const I = [], made = new Map(), mid = [0, 0, 0];
  for (let t = 0; t < from.length; t += 3) {
    const c = [from[t], from[t + 1], from[t + 2]];
    for (let e = 0; e < 3; e++) {
      const a = c[e], b = c[(e + 1) % 3], m = edges.get(edge(a, b)); mid[e] = -1;
      if (m === undefined || Math.hypot(move[m], move[m + 1], move[m + 2]) < FLAT) continue;
      const k = a < b ? a * 131072 + b : b * 131072 + a; let q = made.get(k);
      if (q === undefined) {
        made.set(k, q = P.length / 3); const l = Math.hypot(N[a * 3] + N[b * 3], N[a * 3 + 1] + N[b * 3 + 1], N[a * 3 + 2] + N[b * 3 + 2]) || 1;
        for (let i = 0; i < 3; i++) { P.push((P[a * 3 + i] + P[b * 3 + i]) / 2 + move[m + i]); N.push((N[a * 3 + i] + N[b * 3 + i]) / l); }
        T.push((T[a * 2] + T[b * 2]) / 2, (T[a * 2 + 1] + T[b * 2 + 1]) / 2);
        if (move[m + 3] < 0) move[m + 3] = q; id[q] = move[m + 3];
      }
      mid[e] = q;
    }
    // cut at the new corners, whichever of the three there are
    const s = mid.findIndex((q, i) => q >= 0 && (mid[(i + 2) % 3] < 0 || mid.every((r) => r >= 0)));
    if (s < 0) I.push(...c);
    else {
      const [a, b, d] = [c[s], c[(s + 1) % 3], c[(s + 2) % 3]], [x, y, z] = [mid[s], mid[(s + 1) % 3], mid[(s + 2) % 3]];
      if (z >= 0) I.push(a, x, z, x, b, y, z, y, d, x, y, z); else if (y >= 0) I.push(x, b, y, a, x, y, a, y, d); else I.push(a, x, d, x, b, d);
    }
    if (!(t & 4095)) await tick();
  }
  return I;
}

// its corners drawn together into cells of 4 mm, and what falls flat left out: [x, y, z of each, how loose it is, the faces]
function lighter(P, K, index, cell = 0.0042) {
  const ids = new Map(), to = new Uint32Array(P.length / 3), X = [], L = [], I = [], seen = new Set();
  for (let i = 0; i < to.length; i++) {
    const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], k = ((Math.round(x / cell) + 64) * 128 + Math.round(y / cell) + 64) * 256 + (Math.round(z / cell) + 64) * 2 + (K[i] > 0 ? 1 : 0);
    let m = ids.get(k); if (m === undefined) { ids.set(k, m = L.length); X.push(x, y, z); L.push(K[i]); }
    to[i] = m;
  }
  for (let i = 0; i < index.count; i += 3) {
    const f = [to[index.getX(i)], to[index.getX(i + 1)], to[index.getX(i + 2)]]; if (f[0] === f[1] || f[1] === f[2] || f[0] === f[2]) continue;
    const k = f.slice().sort((x, y) => x - y).reduce((s, v) => s * 16384 + v, 0); if (seen.has(k)) continue;
    seen.add(k); I.push(...f);
  }
  return { X, L, I };
}
