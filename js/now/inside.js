/* Into the chip: it opens along one straight cut, and the camera goes to the cut face and down through its storeys of copper to
 * the transistors at the bottom. One number, d (0: the chip's coloured face fills the picture; 1: the transistors), decides
 * everything, so it runs backwards through the very same pictures.
 *
 * What is in the chip is worked out in layout.js. How much light reaches each patch of it was worked out beforehand (bake/): the
 * main light, the one overhead, the room, and what the copper throws back. The mirroring is worked out here, for every point.
 */
import * as THREE from 'three';
import { through } from './through.js';
import { STUDIO, makeStudio } from './studio.js';
import { TILE } from './wafer.js';
import { U, SLAB, FACE, BASE, FIN, ROOT, EPI, STOREYS, NEAR, FINE, WIDE, GW, CPP, layout, pack } from './layout.js';
import { RIG, BACK, KEY } from './light.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
const ramp = (x, a, b) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

/* ---------------- the camera and the cut, by d ---------------- */
const CUT = -180;                    // where the cut runs: this far below the chip's middle, in units
// [d, how high it stands (degrees), how far round, how much of the chip is in the picture (units across; on a tall screen: units high), what it looks at x, z, how far aside, how deep in the block; on a tall screen: how far down]
const WAY = [
  [0.00, 90, 0, 2184, 2184, 0, FACE, 0, 0, 0],
  [0.05, 85, 1, 2160, 2184, 0, FACE, 0, 0, 0],
  [0.10, 67, 3, 1830, 2010, 0, 185, 0, 0, 0],
  [0.15, 45, 7, 1290, 1480, 0, 118, 0.00, 0, 0.04],
  [0.22, 32, 8.5, 820, 820, 0, 104, 0.02, 0, 0.11],
  [0.30, 24.5, 10, 425, 372, 0, 121, 0.05, 0, 0.18],
  [0.40, 20, 13, 200, 188, 0, 80, 0.10, 0, 0.20],
  [0.50, 17, 18, 91, 93, 0, 36, 0.15, 0, 0.21],
  [0.60, 17.5, 23, 48, 52, 0.4, 12, 0.20, 0.5, 0.24],
  [0.72, 22, 27, 33, 35, 1.0, 4.8, 0.25, 1.6, 0.28],
  [0.86, 29.5, 31, 29.5, 31, 1.8, 2.8, 0.27, 3.2, 0.33],
  [1.00, 33.5, 34, 28, 29, 2.6, 2.2, 0.28, 4.0, 0.35],
];
const one = (i, f = (q) => q) => through(WAY.map((k) => k[0]), WAY.map((k) => f(k[i])));
const way = { el: one(1), az: one(2), wide: one(3, Math.log), tall: one(4, Math.log), x: one(5), z: one(6), put: one(7), y: one(8), low: one(9) };
// (on a tall screen it stands higher in the middle, or the tops of one storey lie in one line with the eye across the whole picture)
const higher = through([0, 0.3, 0.45, 0.6, 0.75, 0.88, 1], [0, 0, 4, 6, 4, 2, 0]);
// how far the front part has moved away: it comes loose by a hair, goes heavily, and comes to rest; the camera passes over it
const slide = through([0, 0.03, 0.055, 0.10, 0.15, 0.22, 0.32], [0, 0, 8, 122, 300, 400, 440]);

/* ---------------- shapes ---------------- */
// a box, five sides of it (nobody ever sees the back), as signs: -1..1. aF: which side; aT: where on it (0..1)
function plainBox() {
  const P = [], F = [], T = [], N = [], I = [], side = (n, a, b, f) => { const k = P.length / 3; for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push(...[0, 1, 2].map((i) => n[i] + a[i] * u + b[i] * v)); N.push(...n); F.push(f); T.push((u + 1) / 2, (v + 1) / 2); } I.push(k, k + 1, k + 2, k, k + 2, k + 3); };
  side([0, -1, 0], [1, 0, 0], [0, 0, 1], 0); side([1, 0, 0], [0, 1, 0], [0, 0, 1], 1); side([-1, 0, 0], [0, 1, 0], [0, 0, 1], 2); side([0, 0, 1], [1, 0, 0], [0, 1, 0], 3); side([0, 0, -1], [1, 0, 0], [0, 1, 0], 4);
  // (all seen from outside)
  for (let i = 0; i < I.length; i += 3) { const p = (k) => V(...P.slice(I[i + k] * 3, I[i + k] * 3 + 3)), a = p(0), n = V(...N.slice(I[i] * 3, I[i] * 3 + 3)); if (p(1).sub(a).cross(p(2).sub(a)).dot(n) < 0) [I[i + 1], I[i + 2]] = [I[i + 2], I[i + 1]]; }
  return { P, F, T, N, I };
}
// a round post, of which three quarters are made; the light's patches lie on it as on a box
function post(M) {
  const P = [], F = [], T = [], N = [], I = [];
  for (const [f, mid, way] of [[0, 0, 1], [1, Math.PI / 2, 1], [2, -Math.PI / 2, -1]]) { const k = P.length / 3; for (let i = 0; i <= M; i++) for (const z of [-1, 1]) { const a = mid + way * (i / M - 0.5) * Math.PI / 2; P.push(Math.sin(a), -Math.cos(a), z); N.push(Math.sin(a), -Math.cos(a), 0); F.push(f); T.push(i / M, (z + 1) / 2); } for (let i = 0; i < M; i++) { const q = k + i * 2; if (way > 0) I.push(q, q + 2, q + 3, q, q + 3, q + 1); else I.push(q, q + 3, q + 2, q, q + 1, q + 3); } }
  return { P, F, T, N, I };
}
// something long with one cross-section all along: its rounded sides, and its end at the cut. aT.x: along; aT.y: round it
function long(prof, hard, end = prof) {
  const P = [], N = [], T = [], F = [], I = [], len = [0]; for (let i = 1; i < prof.length; i++) len.push(len[i - 1] + Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1])); const all = len[len.length - 1];
  const nn = prof.slice(1).map((q, i) => { const dx = q[0] - prof[i][0], dz = q[1] - prof[i][1], l = Math.hypot(dx, dz); return [-dz / l, dx / l]; });
  for (let i = 0; i < prof.length - 1; i++) {
    const k = P.length / 3, soft = (m) => { const a = nn[Math.max(0, m - 1)], b = nn[Math.min(nn.length - 1, m)], w = hard ? 0.82 : 0.5, me = nn[i], o = m === i ? a : b, x = me[0] * w + o[0] * (1 - w), z = me[1] * w + o[1] * (1 - w), l = Math.hypot(x, z); return [x / l, 0, z / l]; };
    for (const [m, y] of [[i, 0], [i + 1, 0], [i + 1, 1], [i, 1]]) { P.push(prof[m][0], y, prof[m][1]); N.push(...soft(m)); T.push(y, len[m] / all); F.push(1); } I.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  const k = P.length / 3; end.forEach(([x, z]) => { P.push(x, 0, z); N.push(0, -1, 0); T.push(0, 0.5); F.push(0); }); for (let i = 0; i < end.length / 2 - 1; i++) { const a = k + i, b = k + i + 1, c = k + end.length - 2 - i, e = c + 1; I.push(a, c, b, a, e, c); }
  return { P, F, T, N, I };
}
const made = ({ P, F, T, N, I }) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('aF', new THREE.Float32BufferAttribute(F, 1)); g.setAttribute('aT', new THREE.Float32BufferAttribute(T, 2)); g.setIndex(I); return g; };

/* ---------------- the light on all of it ---------------- */
const SHADE = /* glsl */ `
${STUDIO}
uniform sampler2D tBake, tGrain; uniform vec3 uEye, uS; uniform vec4 uPool, uSide, uKey, uDark; uniform vec2 uTop, uSlit; uniform vec3 uCu; uniform vec4 uGain; uniform float uK, uFar, uPx, uSink;
// (uGain: how strong the four parts of the light are; uEye, uPool, uKey: in units; uK: metres of the studio in one unit; uFar: one over the camera's distance; uPx: what one dot of the picture covers, one unit away)
varying vec3 vP;
// the square roots of: how much is seen of the main light, what comes from the room, what is thrown back, how much is seen of the light behind
// (that one only the bottom has: further up the one overhead reaches as far as the room does). As x: main, y: second, z: room, w: thrown back
vec4 baked(vec2 at) { vec4 l = texture2D(tBake, at / vec2(float(BAKE_W), float(BAKE_H))); l *= l; l.yz *= 0.625;
  #ifdef LOW
    return l.xwyz;
  #else
    return vec4(l.x, smoothstep(0.22, 0.55, l.y), l.yz);
  #endif
}
// how far the light reaches: a pool round what one looks at, less of it to the left (where the words are) and upwards (what is close to the lens, and on a tall screen the words)
float pool() {
  vec3 q = (vP - uPool.xyz) * uFar; float s = max(0.0, dot(q, uSide.xyz) - 0.02), t = max(0.0, q.z - uTop.x);
  float w = exp(-dot(q, q) * uPool.w - s * s * uSide.w - t * t * uTop.y);
  // (and nothing at all where the words stand: uDark, in shares of the picture)
  vec2 g = gl_FragCoord.xy * uDark.xy; w *= mix(1.0, smoothstep(0.0, 1.0, uDark.x > 0.0 ? g.x - uDark.z : uDark.z - g.y), uDark.w);
  // (and while the gap is narrow, little of it falls in, the less the deeper: the copper dawns as the front part goes)
  if (uSlit.y > 0.0) w *= pow(uSlit.x / (uSlit.x + 0.55 * max(0.0, FACE_Z - vP.z)), uSlit.y);
  #ifdef LOW
    vec2 k = (vP.xy - uKey.xy) * uKey.z; w *= 1.0 + uKey.w * exp(-dot(k, k));
  #endif
  return w;
}
// the large card in front, as what is cut and polished mirrors it: a soft fall from one side to the other, and two bright tubes in it, a wide one and a narrow one
vec3 card(vec3 p, vec3 r, float rough) {
  vec3 n = cross(lU[2], lV[2]); float d = dot(r, n); if (d > -1e-9) return vec3(0.0); float t = dot(lC[2] - p, n) / d; if (t <= 0.0) return vec3(0.0);
  vec3 q = p + r * t - lC[2]; vec2 h = vec2(length(lU[2]), length(lV[2])), at = vec2(dot(q, lU[2]), dot(q, lV[2])) / (h * h), s = (rough * t + 0.006) / h; float x = (at.x + 0.30) / (0.12 + s.x), y = (at.x - 0.42) / (0.05 + s.x);
  return lE[2] * across(at.x, s.x) * across(at.y, s.y) * (0.235 + 0.13 * at.x + 1.45 * exp(-x * x) * 0.12 / (0.12 + s.x) + 1.5 * exp(-y * y) * 0.05 / (0.05 + s.x));
}
// metal: what it mirrors, spread by how rough it is; the wide foot of that; the room; and the warm light between two wires
vec3 metal(vec3 n, vec3 v, vec3 f0, float rough, float wide, vec4 l) {
  vec3 p = uS + vP * uK, r = reflect(-v, n); float c = max(0.0, dot(n, v)); vec3 F = f0 + (1.0 - f0) * pow(1.0 - c, 5.0) * (1.0 - rough);
  vec3 s = lamp(0, p, r, vec2(rough)) * l.x + lamp(1, p, r, vec2(rough)) * l.y + card(p, r, rough) * min(1.0, l.z * 1.6);
  vec3 b = lE[0] * falls(0, p, n) * l.x + lE[1] * falls(1, p, n) * l.y;
  return F * (s * uGain.x + b * wide * uGain.y) + f0 * l.z * uGain.z + f0 * sqrt(f0) * l.w * lE[0] * uGain.w;
}
// the fine lines of the last polish, all one way over the whole cut: always as fine as the picture shows, whatever the distance (two sizes of them, one giving way to the other)
float polish(vec2 p) {
  float s = log2(uFar) + 20.0, k = floor(s), f = s - k, a = exp2(k - 20.0) * 2.2; p = vec2(p.x + p.y * 0.21, p.y - p.x * 0.21);
  return mix(texture2D(tGrain, p * a * vec2(0.012, 1.0)).r, texture2D(tGrain, p * a * 2.0 * vec2(0.012, 1.0)).r, f) - 0.5;
}
`;
const CUT_SILICON = /* glsl */ `
vec3 silicon(vec3 v) { // cut through and polished: the block and the fins that stand on it are one piece
  float g = polish(vP.xz); vec3 n = normalize(vec3(0.0, -1.0, g * 0.016));
  return metal(n, v, vec3(0.120, 0.146, 0.190), 0.12, 0.16, vec4(1.0, 1.0, 0.8, 0.0)) * pool() * mix(1.0, exp(min(0.0, vP.z + 1.8) * 0.55), uSink);   // (uSink: down in the block it grows dark, once one is among the fins)
}
// fins too narrow for the picture: they and the oxide between them are one even grey, or the row of them would crawl
float blend(float px) { return smoothstep(0.10, 0.32, px); }`;
const BOX_VERT = /* glsl */ `
uniform vec3 uEye; uniform float uFar; attribute float aF; attribute vec2 aT; attribute vec3 aC, aH, aN; attribute vec4 aA, aM;   // (middle, half its size, its patches; where its light is; [what, chance, how much narrower below in x and in y])
varying vec3 vP, vN, vL, vH; varying vec4 vM, vT, vR;   // (vT: where on its side, and which way its patches lie closer at the cut; vR: that side's piece of the picture of the light)
void main() {
  vec3 q = position * aH; vN = normal;
  // (at the cut everything stays flush with it)
  float flush = step(aC.y - aH.y, 0.0005); vL = q; vH = aH;
  q.xy *= 1.0 - aM.zw * vec2(1.0, position.y < 0.0 ? 1.0 - flush : 1.0) * 0.5 * (1.0 - position.z);
  vP = aC + q; vM = vec4(aM.x, aM.y, aF, flush);
  // where on the picture of the light: the front, right and left lie side by side, top and bottom in a second piece
  vec3 n = abs(aN); float sq = step(aN.y, 0.0);
  if (aF < 0.5) { vR = vec4(aA.xy, n.xz); vT = vec4(aT, 0.0, 0.0); }
  else if (aF < 2.5) { vR = vec4(aA.x + n.x + (aF - 1.0) * n.y, aA.y, n.yz); vT = vec4(aT, sq, 0.0); }
  else if (aN.x < 0.0) { vR = vec4(aA.z, aA.w + (aF - 3.0) * n.x, n.yx); vT = vec4(aT.yx, sq, 0.0); }
  else { vR = vec4(aA.z + (aF - 3.0) * n.x, aA.w, n.xy); vT = vec4(aT, 0.0, sq); }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 1.0);
  #ifndef ROUND
    // (a side seen exactly along itself is thinner than a dot: left out, or it leaves specks on what is in front of it)
    if (dot(uEye - aC - normal * aH, normal) * uFar < 0.0008) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  #endif
}`;
const BOX_FRAG = /* glsl */ `
${SHADE}
varying vec3 vN, vL, vH; varying vec4 vM, vT, vR;
void main() {
  vec2 on = mix(vT.xy, sqrt(max(vec2(0.0), vT.xy)), vT.zw);
  #ifdef ROUND
    on = vec2(mix(0.5, vR.z - 0.5, on.x), clamp(on.y * vR.w, 0.5, vR.w - 0.5));
  #else
    on = clamp(on * vR.zw, vec2(0.5), vR.zw - 0.5);
  #endif
  vec4 l = baked(vR.xy + on);
  vec3 v = normalize(uEye - vP), n = normalize(vN), a = abs(n); float what = vM.x, small = min(vH.x, min(vH.y, vH.z)), px = uPx * distance(uEye, vP);
  float cut = vM.w * step(0.5, a.y) * step(vN.y, -0.5), shows = 1.0; vec3 f0; float rough, wide;
  #ifdef ROUND
    vec2 uv = vec2(atan(vL.x, -vL.y) * vH.x, vL.z); float thick = vH.x / px;
    n = normalize(n + vec3(0.0, 0.0, texture2D(tGrain, uv / small * vec2(0.5, 0.02) + vM.y * 7.0).r - 0.5) * 0.03);
  #else
    // its edges are round. Each draws a line where it mirrors a light: never finer than the picture can show, but weaker then, until there is none
    vec3 flat_ = 1.0 - step(0.5, a), e = vH - abs(vL), w = max(fwidth(vL), vec3(px * 0.5)); float edge = small * 0.16;
    vec3 x = clamp(e / max(vec3(edge), w * 2.0), 0.0, 1.0), k = 1.0 - x; k = mix(1.0 - smoothstep(0.55, 1.0, x), k * k, smoothstep(1.6, 5.0, edge / w)) * smoothstep(0.30, 1.3, edge / w) * flat_ * (1.0 - cut);
    if (vL.y < 0.0) k.y *= 1.0 - vM.w;   // (where it was cut an edge is sharp)
    // (seen so flat that it is hardly a dot thick, a side is no brighter than what is round it, or it breaks up into dots)
    vec3 t = mix(vec3(9.0), 2.0 * vH / w, flat_); shows = smoothstep(0.8, 2.6, min(t.x, min(t.y, t.z)));
    vec2 uv = a.x > 0.5 ? vL.yz : a.y > 0.5 ? vL.xz : vL.xy; if (vH.y > vH.x && a.z > 0.5) uv = uv.yx;
    // (drawn metal: fine lines along it; and no face is quite flat, nor quite square to the next)
    float g = texture2D(tGrain, uv / small * vec2(0.008, 0.45) + vM.y * 7.0).r - 0.5, near = smoothstep(0.10, 0.02, px / small);
    vec3 across_ = a.z > 0.5 ? (vH.y > vH.x ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0)) : vec3(0.0, 0.0, 1.0), tilt = fract(vM.y * vec3(17.3, 31.7, 53.9)) - 0.5;
    if (cut > 0.5) n += flat_ * (vL / vH * 0.045 * min(vec3(1.0), 3.0 * small / vH) + tilt * 0.022) + vec3(0.0, 0.0, polish(vP.xz)) * 0.045;
    else n += flat_ * (vL / vH * vec3(0.05, 0.03, 0.10) * min(vec3(1.0), 3.0 * small / vH) + tilt * 0.05) + across_ * g * 0.05 * near;
    // (where it is hardly wider than a dot, a turned normal would run through all it mirrors within that dot, and break up: there the line is simply drawn, in one tone)
    float line = max(k.x, max(k.y, k.z)), thin = smoothstep(6.0, 3.0, dot(edge / w, k) / max(1e-3, dot(k, vec3(1.0)))), tone = 0.10 + 0.62 * smoothstep(0.0, 0.3, k.z * sign(vL.z)); n = normalize(n + sign(vL) * k * (1.0 - thin)); line *= thin;
  #endif
  if (what < 0.5) { f0 = uCu * (0.92 + 0.14 * vM.y); rough = 0.13 + 0.04 * vM.y; wide = 0.20; if (cut > 0.5) { rough = 0.045; wide = 0.10; } }
  else if (what < 1.5) { f0 = vec3(0.29, 0.305, 0.34); rough = 0.13 + 0.03 * vM.y; wide = 0.24; }
  else { f0 = vec3(0.52, 0.335, 0.135); rough = 0.15; wide = 0.30; }
  #if defined(LOW) && !defined(ROUND)
    if (what > 1.5) { // a gate: metal between two thin clear walls, with a finer lining of gold just inside them. From above one sees all of it; from the side the metal through the wall
      float h = abs(vL.y), py = max(w.y, 1e-4), top = 1.0 - step(0.5, a.y), wall = smoothstep(GATE - 0.12 - py * 0.5, GATE - 0.12 + py * 0.5, h) * top, gold = (1.0 - smoothstep(0.016, 0.016 + py, abs(h - GATE + 0.148))) * min(1.0, 0.032 / py) * top;
      f0 = mix(f0, vec3(0.80, 0.50, 0.17) * 1.5, gold); f0 = mix(f0, vec3(0.085, 0.098, 0.12), wall); f0 = mix(f0, vec3(0.235, 0.180, 0.105), 1.0 - top); rough = mix(rough, 0.12, max(wall, 1.0 - top));
    }
  #endif
  if (cut > 0.5) f0 *= mix(0.62, 1.0, max(smoothstep(0.012, 0.022 + px / small, min(vH.x - abs(vL.x), vL.z + vH.z) / small), smoothstep(0.02, 0.06, px / small)));   // (the thin lining a copper wire lies in)
  vec3 c = metal(n, v, f0, rough, wide, l);
  #ifndef ROUND
    if (cut > 0.5) { vec2 q = vec2(min(vL.x + vH.x, 9.0), vH.z - vL.z), w2 = fwidth(vL.xz); q = smoothstep(w2 * 1.5, w2 * 0.6, q); c += f0 * max(q.y, 0.45 * q.x) * 0.34 * smoothstep(5.0, 16.0, small / px); }
    c *= mix(0.42, 1.0, max(shows, cut)); c = mix(c, f0 * tone * (0.2 + 0.8 * max(l.x, l.y)), line);
  #endif
  c *= pool();
  gl_FragColor = vec4(c, 1.0);
}`;
const LONG_VERT = /* glsl */ `
attribute float aF; attribute vec2 aT; attribute vec4 aC, aA;   // (aC: x, from, to, chance; aA: where its light is, and how large)
varying vec3 vP, vN; varying vec2 vB; varying vec4 vM;   // (vM: 0 for its end at the cut; chance; how far from its own middle)
void main() {
  vP = vec3(aC.x + position.x, mix(aC.y - 0.008, aC.z, max(0.0, position.y)), position.z); vN = normal; vM = vec4(aF + step(0.01, aC.y), aC.w, position.x, 0.0);
  vB = aA.xy + clamp(aT * aA.zw, vec2(0.5), aA.zw - 0.5);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 1.0);
}`;
const LONG_FRAG = /* glsl */ `
${SHADE}
${CUT_SILICON}
varying vec3 vN; varying vec2 vB; varying vec4 vM;
void main() {
  vec3 v = normalize(uEye - vP), n = normalize(vN), c; float px = uPx * distance(uEye, vP);
  if (vM.x < 0.5) { // its end, cut and polished, with a fine bright edge round the top
    c = silicon(v) * (1.0 - 0.55 * blend(px));
    float x = abs(vM.z), in_ = vP.z > 1.0 ? 0.165 - length(vec2(x, vP.z - 1.0)) : mix(0.235, 0.165, vP.z) - x;
    c += vec3(0.62, 0.70, 0.84) * smoothstep(0.007 + px * 1.3, 0.007 + px * 0.3, in_) * smoothstep(0.10, 0.95, vP.z) * smoothstep(0.045, 0.012, px) * 0.42 * pool();
  } else {
    float g = texture2D(tGrain, vec2(vP.y * 0.01, vP.z * 0.35 + vM.y * 3.0)).r - 0.5; n = normalize(n + vec3(0.0, 0.0, g * 0.04 * smoothstep(0.06, 0.015, px)));
    c = metal(n, v, SILICON, 0.09, 0.42, baked(vB)) * pool();
  }
  gl_FragColor = vec4(c, 1.0);
}`;
// the flat things: the cut through silicon and oxide, the floor between the fins, the dark behind, the chip's sides
const FLAT_VERT = /* glsl */ `
attribute float aF; varying vec3 vP, vN; varying float vF;
void main() { vP = position; vN = normal; vF = aF; gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 1.0);
  gl_Position.z += 1.8e-4 * gl_Position.w; // six steps of a 16-bit depth buffer further back: the ends of the fins lie in the very same plane, and must win everywhere
}`;
const FLAT_FRAG = /* glsl */ `
${SHADE}
${CUT_SILICON}
varying vec3 vN; varying float vF;
void main() {
  vec3 v = normalize(uEye - vP), n = normalize(vN), c; float px = uPx * distance(uEye, vP); int kind = int(vF + 0.5);
  if (kind == 0) c = silicon(v);
  else if (kind == 1) { // the oxide between the fins: glass with little light in it (behind the front rows their light comes again)
    vec4 l = vec4(0.35, 0.2, 0.3, 0.1); vec2 q = vP.xy; if (q.y > FLOOR_Y) q.y = FLOOR_Y - CPP + mod(q.y - FLOOR_Y, CPP); q = (q - vec2(FLOOR_X, 0.0)) / vec2(FLOOR_W, FLOOR_Y);
    if (q.x > 0.0 && q.x < 1.0) l = baked(vec2(q.x * 512.0, float(FLOOR_AT) + clamp(q.y * 160.0, 0.5, 159.5)));
    c = metal(n, v, vec3(0.045, 0.05, 0.058), 0.20, 0.6, l) * pool();
  } else if (kind == 2) { c = metal(n, v, vec3(0.022, 0.026, 0.033), 0.12, 0.4, vec4(1.0, 1.0, 0.8, 0.0)) * pool(); float f = blend(px); if (f > 0.0) c = mix(c, silicon(v) * 0.45, f); }
  else if (kind == 3) c = vec3(0.0030, 0.0024, 0.0022) * pool();
  else c = metal(n, v, vec3(0.10, 0.10, 0.11), 0.30, 0.4, vec4(1.0, 1.0, 0.8, 0.0));
  gl_FragColor = vec4(c, 1.0);
}`;
/* The cut face's glass: fully clear. All that is drawn of it is one fine bright line where the cut meets the coloured face; and of a
   storey whose wires are too small to be seen one by one, their mean colour stands there: as they grow it clears, and what is behind is the wires. */
const GLASS_FRAG = /* glsl */ `
${SHADE}
uniform vec3 uStorey[N], uMean[N]; uniform float uLine;   // (uStorey: from, to, distance between two wires)
void main() {
  vec3 v = normalize(uEye - vP); float px = uPx * distance(uEye, vP);
  vec3 c = vec3(0.0); float a = 0.0, z = vP.z;
  for (int k = 0; k < N; k++) {
    vec3 s = uStorey[k]; if (z < s.x || z >= s.y) continue;
    float b = smoothstep(0.13, 0.24, px / s.z), t = (z - s.x) / (s.y - s.x), e = px / (s.y - s.x) + 0.03; a = b; c = uMean[k] * b * mix(0.35, 1.25, smoothstep(0.24 - e, 0.24 + e, t) * smoothstep(0.80 + e, 0.80 - e, t));
  }
  float w = pool(); c *= w;
  float h = fwidth(z), line = smoothstep(h * 2.0, h * 1.0, FACE_Z - z); c = mix(c, vec3(0.62, 0.66, 0.72) * w, line * uLine); a = max(a, line * uLine);
  gl_FragColor = vec4(c, a);
}`;

/* The coloured face is the wafer's own material. Its colours change with where one looks from; so that it stays the same chip while the
   camera goes down, they are worked out for an eye that hardly leaves its place (uFaceEye), and for where each spot was before the front part moved.
   (uCrisp: from near its picture is larger than the screen's own points. All in it is boxes, so between two of its points it changes within one of the screen's.) */
function skinOf(wafer, U_) {
  const m = wafer.mat.clone(), put = (s, a, b) => { if (!s.includes(a)) throw new Error('inside.js: wafer.js has changed: ' + a); return s.replace(a, b); };
  m.uniforms = { ...wafer.U, ...U_ }; m.depthFunc = THREE.AlwaysDepth;   // (it lies on top of everything, for as long as one sees it)
  m.vertexShader = put(put(m.vertexShader, 'vP = w.xyz;', 'vP = uHome + position; vS = w.xyz;'), 'attribute float aKind;', 'attribute float aKind; uniform vec3 uHome; varying vec3 vS;');
  m.fragmentShader = put(put(put(put(m.fragmentShader, 'textureGrad(tChip, g, gx, gy)', 'textureGrad(tChip, crisp(g, gx, gy), gx, gy)'), 'cameraPosition - vP', 'uFaceEye - vP'), 'uniform sampler2D tChip;', `uniform sampler2D tChip; uniform vec3 uFaceEye; uniform vec4 uLip, uFall; uniform float uCrisp; varying vec3 vS;
  vec2 crisp(vec2 g, vec2 gx, vec2 gy) {
    vec2 size = vec2(textureSize(tChip, 0)), t = g * size - 0.5, k = floor(t), w = clamp((abs(gx) + abs(gy)) * size, 0.02, 1.0);
    return mix(g, (k + clamp((t - k - 0.5) / w + 0.5, 0.0, 1.0) + 0.5) / size, uCrisp);
  }`), 'gl_FragColor = vec4(c, 1.0);', `
  // (as the cut opens, each side of it catches the light on its edge; and the light falls off towards the back)
  c *= exp(-pow(max(0.0, (vS.y - uFall.x) * uFall.y), 2.0)) * mix(1.0, uFall.w, uFall.z);
  float q = abs(vH.y - uLip.x), w_ = fwidth(vH.y); c = mix(c, uLip.w * vec3(0.62, 0.66, 0.72), uLip.z * smoothstep(w_ * 2.0, w_ * 0.9, q));
  gl_FragColor = vec4(c, 1.0);`);
  return m;
}

export async function buildInside({ studio, wafer, light, pause }) {
  const group = new THREE.Group(), L = await layout(pause); await pause(); const high = pack(L);
  /* the picture of the light: four grey ones under each other (bake/), put together here */
  const cv = document.createElement('canvas'); cv.width = light.width; cv.height = light.height; const g2 = cv.getContext('2d', { willReadFrequently: true }); g2.drawImage(light, 0, 0); light.close(); await pause();
  const H = cv.height / 4, px = new Uint8Array(WIDE * H * 4); for (let k = 0; k < 4; k++) { const one = g2.getImageData(0, k * H, WIDE, H).data; for (let i = 0; i < WIDE * H * 4; i += 4) px[i + k] = one[i]; await pause(); }
  cv.width = cv.height = 1;
  const tBake = new THREE.DataTexture(px, WIDE, H); tBake.minFilter = tBake.magFilter = THREE.LinearFilter; tBake.needsUpdate = true; await pause();
  // a little noise that closes on itself, soft: the grain of the metals
  const S = 256, gr = new Uint8Array(S * S * 4), f = new Float32Array(S * S); { let q = 7; const rnd = () => ((q = (q * 16807) % 2147483647) - 1) / 2147483646;
    for (let ch = 0; ch < 3; ch++) { f.fill(0); for (const [n, w] of [[8, 0.2], [32, 0.35], [128, 0.45]]) { const t = Float32Array.from({ length: n * n }, rnd), k = n / S; for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const u = x * k, v = y * k, i = u | 0, j = v | 0, a = u - i, b = v - j, sa = a * a * (3 - 2 * a), sb = b * b * (3 - 2 * b), at = (p, r) => t[(r % n) * n + (p % n)]; f[y * S + x] += w * lerp(lerp(at(i, j), at(i + 1, j), sa), lerp(at(i, j + 1), at(i + 1, j + 1), sa), sb); } } for (let i = 0; i < S * S; i++) gr[i * 4 + ch] = f[i] * 255; await pause(); } for (let i = 0; i < S * S; i++) gr[i * 4 + 3] = 255; }
  const tGrain = new THREE.DataTexture(gr, S, S); tGrain.wrapS = tGrain.wrapT = THREE.RepeatWrapping; tGrain.minFilter = THREE.LinearMipmapLinearFilter; tGrain.magFilter = THREE.LinearFilter; tGrain.generateMipmaps = true; tGrain.anisotropy = 4; tGrain.needsUpdate = true; await pause();

  const UNI = { ...studio.U, tBake: { value: tBake }, tGrain: { value: tGrain }, uEye: { value: V(0, 0, 1) }, uS: { value: V(0, 0, 0) }, uPool: { value: new THREE.Vector4(0, 0, 0, 0) }, uSide: { value: new THREE.Vector4(-1, 0, 0, 0) }, uTop: { value: new THREE.Vector2(0, 0) }, uSlit: { value: new THREE.Vector2(1, 0) }, uK: { value: U }, uFar: { value: 1 }, uPx: { value: 1 }, uSink: { value: 0 }, uKey: { value: new THREE.Vector4(2.4, 1.6, 1 / 4.6, 0) }, uDark: { value: new THREE.Vector4(1, 1, 0, 0) }, uCu: { value: V(0.95, 0.43, 0.215) }, uGain: { value: new THREE.Vector4(0.85, 0.7, 0.028, 0.12) } };
  const low = makeStudio(), LOW = { ...low.U, uRoom: studio.U.uRoom }, own = makeStudio();   // (the transistors' own lights; the coloured face's own three: they stay as they were)
  const defs = { BAKE_W: WIDE, BAKE_H: H, FLOOR_AT: high, FLOOR_X: NEAR[0].toFixed(1), FLOOR_W: (NEAR[1] - NEAR[0]).toFixed(1), FLOOR_Y: (2.35 + (FINE - 0.5) * CPP).toFixed(3), CPP: CPP.toFixed(1), FACE_Z: FACE.toFixed(1), GATE: GW.toFixed(3) };
  const mat = (vertexShader, fragmentShader, more = {}, o = {}) => new THREE.ShaderMaterial({ uniforms: { ...UNI, ...more }, vertexShader, fragmentShader, defines: { ...defs, ...(o.defines || {}) }, ...o.is });
  /* everything stands in a room of its own, in units, its middle where the camera ends: so near it the numbers stay fine enough */
  const inner = new THREE.Group(); inner.scale.setScalar(U); group.add(inner);
  const add = (g, m, order = 0) => { const x = new THREE.Mesh(g, m); x.frustumCulled = false; x.renderOrder = order; inner.add(x); return x; };

  /* the boxes, storey by storey */
  const plain = plainBox(), ROUND = { defines: { ROUND: '' } }, wireMat = mat(BOX_VERT, BOX_FRAG), lowMat = mat(BOX_VERT, BOX_FRAG, LOW, { defines: { LOW: '' } }), postMat = mat(BOX_VERT, BOX_FRAG, {}, ROUND), lowPost = mat(BOX_VERT, BOX_FRAG, LOW, { defines: { ROUND: '', LOW: '' } });
  const fill = (g, list) => {
    const n = list.length, C = new Float32Array(n * 3), Hh = new Float32Array(n * 3), N = new Float32Array(n * 3), M = new Float32Array(n * 4), A = new Float32Array(n * 4);
    list.forEach((b, i) => { const s = b.shared < 0 ? b : L.boxes[b.shared]; C.set(b.c, i * 3); Hh.set(b.h, i * 3); N.set([s.b.turned ? -s.n[0] : s.n[0], s.deep ? -s.n[1] : s.n[1], s.n[2]], i * 3); M.set([b.mat, b.rnd, b.tx, b.ty], i * 4); A.set([s.a.x, s.a.y, s.b.x, s.b.y], i * 4); });
    for (const [k, a, z] of [['aC', C, 3], ['aH', Hh, 3], ['aN', N, 3], ['aM', M, 4], ['aA', A, 4]]) g.setAttribute(k, new THREE.InstancedBufferAttribute(a, z)); g.instanceCount = n; return g;
  };
  const parts = L.groups.map(([a, b], k) => {
    const list = L.boxes.slice(a, b); const posts = list.filter((b) => b.round), rest = list.filter((b) => !b.round); if (k < STOREYS.length) return { mesh: [add(fill(made(plain), rest), wireMat), add(fill(made(post(5)), posts), postMat)], p: STOREYS[k].p };
    return { mesh: [add(fill(made(plain), rest), lowMat), add(fill(made(post(6)), posts), lowPost)], p: 1.6 };
  }); await pause();
  /* the fins, and the crystal grown on them */
  const longs = (prof, list, hard, colour, end) => { const g = made(long(prof, hard, end)), n = list.length, C = new Float32Array(n * 4), A = new Float32Array(n * 4); const from = list; from.forEach((q, i) => { const s = q.shared < 0 ? q : list[q.shared]; C.set([q.x, q.y0, q.y1, q.rnd], i * 4); A.set([s.a.x, s.a.y, s.a.w, s.a.h], i * 4); }); g.setAttribute('aC', new THREE.InstancedBufferAttribute(C, 4)); g.setAttribute('aA', new THREE.InstancedBufferAttribute(A, 4)); g.instanceCount = n; return add(g, mat(LONG_VERT, LONG_FRAG, LOW, { defines: { SILICON: colour, LOW: '' } })); };
  parts[parts.length - 1].mesh.push(longs(ROOT, L.fins, false, 'vec3(0.29, 0.355, 0.465)', FIN), longs(EPI, L.epis, true, 'vec3(0.27, 0.30, 0.36)')); await pause();
  /* the flat things */
  const flats = (list) => { const P = [], N = [], F = [], I = []; for (const [a, b, c, d, n, f] of list) { const k = P.length / 3; P.push(...a, ...b, ...c, ...d); for (let i = 0; i < 4; i++) { N.push(...n); F.push(f); } I.push(k, k + 1, k + 2, k, k + 2, k + 3); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('aF', new THREE.Float32BufferAttribute(F, 1)); g.setIndex(I); return g; };
  const X = SLAB, far = SLAB + 180 - 0, front = (z0, z1, f, y = 0.0) => [[-X, y, z0], [X, y, z0], [X, y, z1], [-X, y, z1], [0, -1, 0], f], list = [front(BASE, -2.2, 0), front(-2.2, 0, 2), [[-X, 0.004, 0], [X, 0.004, 0], [X, L.deep + 2, 0], [-X, L.deep + 2, 0], [0, 0, 1], 1]];
  { let z = 0, y = L.deep + 0.5; STOREYS.forEach((s, k) => { const top = k + 1 < STOREYS.length ? (s.z1 + STOREYS[k + 1].z0) / 2 : FACE - 0.5, d = s.deep * 1.01; if (!k) { list.push([[-X, y, 0], [X, y, 0], [X, y, s.z0], [-X, y, s.z0], [0, -1, 0], 3]); z = s.z0; } list.push([[-X, d, z], [X, d, z], [X, d, top], [-X, d, top], [0, -1, 0], 3], [[-X, y, z], [X, y, z], [X, d, z], [-X, d, z], [0, 0, 1], 3]); y = d; z = top; }); }
  for (const s of [-1, 1]) list.push([[s * X, 0, BASE], [s * X, far, BASE], [s * X, far, FACE], [s * X, 0, FACE], [s, 0, 0], 4]);
  const flatMat = mat(FLAT_VERT, FLAT_FRAG, LOW, { defines: { LOW: '' }, is: { side: THREE.DoubleSide } }); add(flats(list), flatMat);
  // (the part that moves away: its sides, and the cut it shows to nobody)
  const mate = add(flats([[[-X, 0, BASE], [X, 0, BASE], [X, 0, FACE], [-X, 0, FACE], [0, 1, 0], 4], ...[-1, 1].map((s) => [[s * X, 0, BASE], [s * X, -1020, BASE], [s * X, -1020, FACE], [s * X, 0, FACE], [s, 0, 0], 4])]), flatMat);
  /* the cut face's glass */
  const N = STOREYS.length + 2, bands = [], mean = []; { const mid = STOREYS.map((s, k) => k ? (STOREYS[k - 1].z1 + s.z0) / 2 : s.z0); bands.push(V(0, STOREYS[0].z0, 2.2)); mean.push(V(0.05, 0.05, 0.055)); STOREYS.forEach((s, k) => { bands.push(V(mid[k], mid[k + 1] ?? s.z1 + 2, s.p)); mean.push(V(0.17, 0.095, 0.062)); }); bands.push(V(STOREYS.at(-1).z1 + 2, FACE, 900)); mean.push(V(0, 0, 0)); }
  const glass = { uStorey: { value: bands }, uMean: { value: mean }, uLine: { value: 0 } };
  const sheet = add(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-X, 0, 0, X, 0, 0, X, 0, FACE, -X, 0, FACE], 3)).setIndex([0, 1, 2, 0, 2, 3]), mat('varying vec3 vP; void main() { vP = position; vP.y -= 0.0004 / 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 1.0); gl_Position.z -= 1.2e-4 * gl_Position.w; }', GLASS_FRAG, glass, { defines: { N }, is: { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, side: THREE.DoubleSide } }), 5);

  /* the coloured face, in two parts: the wafer's own material, so what is seen at d = 0 is the very same picture */
  const SK = { uHome: { value: V(0, 0, 0) }, uFaceEye: { value: V(0, 0, 1) }, uLip: { value: new THREE.Vector4(CUT * U, 0, 0, 1) }, uFall: { value: new THREE.Vector4(0, 0, 0, 0.9) }, uCrisp: { value: 0 } }, skin = skinOf(wafer, { ...own.U, ...SK });
  const face = (y0, y1) => { const h = TILE / 2, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-h, y0, 0, h, y0, 0, h, y1, 0, -h, y1, 0], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); g.setAttribute('aKind', new THREE.Float32BufferAttribute([0, 0, 0, 0], 1)); g.setIndex([0, 1, 2, 0, 2, 3]); const m = new THREE.Mesh(g, skin); m.frustumCulled = false; m.renderOrder = 2; group.add(m); return m; };
  const kept = face(CUT * U, TILE / 2), gone = face(-TILE / 2, CUT * U);

  const at = V(0, 0, 0), eye = V(0, 0, 0), up = V(0, 0, 0), la = V(0, 0, 0), lt = V(0, 0, 0), home = V(0, 0, 0), alt = V(0, 0, 0);
  // one of a studio's three lights, on its way from where it was (b) to where the chip has it (l)
  const col = [0, 0, 0], card = { ...RIG[2], at: [0, 0, 0] }, OURS = [RIG[0], RIG[1], card], LOWS = [KEY, BACK, card];
  const hang = (to, i, s, l, t) => {
    const b = s.base[i];
    la.set(lerp(b.at[0], s.at.x + l.at[0], t), lerp(b.at[1], s.at.y + l.at[1], t), lerp(b.at[2], s.at.z + l.at[2], t)); alt.set(lerp(0, l.up[0], t), lerp(1, l.up[1], t), lerp(0, l.up[2], t)).normalize();
    for (let q = 0; q < 3; q++) col[q] = lerp(b.c[q], l.c[q], t);
    to.set(i, la, s.at, lerp(b.w, l.w, t), lerp(b.h, l.h, t), col, lerp(b.p, l.p, t), t > 0 ? alt : null);
  };
  /* s: { d, at: where the chip's middle is in the scene (its face looks along z), camera, w, h: the picture's size in points, dpr, base: the three lights as they are at d = 0, low: how far down the words reach on a tall screen, 0..1 } */
  function set(s) {
    const d = clamp(s.d), cam = s.camera, aspect = s.w / s.h, tall = aspect < 1, fov = tall ? 50 : 34, hv = Math.tan(THREE.MathUtils.degToRad(fov) / 2), hh = hv * aspect;
    /* the camera */
    const seen = Math.exp(tall ? way.tall(d) : way.wide(d)), far = seen / (2 * (tall ? hv : hh)), el = THREE.MathUtils.degToRad(way.el(d) + (tall ? higher(d) : 0)), az = THREE.MathUtils.degToRad(way.az(d));
    // what it looks at: first the chip's middle, then the cut
    const go = ramp(d, 0.02, 0.30); at.set(way.x(d), lerp(-CUT, 0, go) + way.y(d), way.z(d));
    eye.set(Math.sin(az) * Math.cos(el), -Math.cos(az) * Math.cos(el), Math.sin(el)); up.set(-Math.sin(az) * Math.sin(el), Math.cos(az) * Math.sin(el), Math.cos(el));
    home.set(s.at.x, s.at.y + CUT * U, s.at.z - FACE * U);   // where the block's own middle (0, 0, 0) is in the scene
    inner.position.copy(home); mate.position.set(0, -slide(d), 0); kept.position.copy(s.at); gone.position.set(s.at.x, s.at.y - slide(d) * U, s.at.z);
    UNI.uEye.value.copy(at).addScaledVector(eye, far); UNI.uPx.value = 2 * hh / (s.w * s.dpr); lt.copy(home).addScaledVector(at, U);
    cam.fov = fov; cam.aspect = aspect; cam.near = far * U * 0.25; cam.far = (far * 7 + 120) * U; cam.position.copy(lt).addScaledVector(eye, far * U); cam.up.copy(up); cam.lookAt(lt); cam.updateProjectionMatrix();
    // (on a low one the picture ends a little further down, so that it stays clear of the words)
    const down = tall ? Math.max(0, s.low - 0.29) * ramp(d, 0.66, 0.96) : 0, x = tall ? 0 : way.put(d), y = tall ? -way.low(d) - 2 * down : 0, e = cam.projectionMatrix.elements; e[8] = -x; e[9] = -y; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld();
    /* the light: from where it was at d = 0 to the chip's own */
    const t = ramp(d, 0.03, 0.16);
    // (the card stands where the cut face mirrors it, whatever the camera does; and a little to one side of that, then the other, so that its edge slides over the ends of the wires)
    card.at[0] = -eye.x * 1.1 + lerp(0.20, -0.30, ramp(d, 0.14, 0.64)); card.at[1] = eye.y * 1.1; card.at[2] = -eye.z * 1.1 + 0.10;
    for (let i = 0; i < 3; i++) { hang(studio, i, s, OURS[i], t); hang(low, i, s, LOWS[i], t); const o = s.base[i]; own.set(i, la.fromArray(o.at), s.at, o.w, o.h, o.c, o.p, null); }
    // the coloured face: its eye stays where it was, but for a little
    SK.uHome.value.copy(s.at); la.copy(cam.position); const first = WAY[0][tall ? 4 : 3] / (2 * (tall ? hv : hh)) * U; SK.uFaceEye.value.set(s.at.x, s.at.y, s.at.z + first).lerp(la, 0.05 * ramp(d, 0.05, 0.4));
    SK.uCrisp.value = ramp(d, 0.05, 0.13); SK.uLip.value.z = 0.8 * ramp(d, 0.032, 0.055); SK.uLip.value.w = lerp(1, 0.7, ramp(d, 0.2, 0.4)); SK.uFall.value.set(s.at.y + CUT * U, ramp(d, 0.02, 0.14) / (lerp(3000, 420, ramp(d, 0.10, 0.36)) * U), ramp(d, 0.08, 0.30), 0.72);
    /* the studio seems as large beside what is seen as it is beside the whole chip, so long things have light that changes along them */
    UNI.uS.value.copy(s.at); UNI.uK.value = lerp(U, 0.42 / far, ramp(d, 0.2, 0.5)); UNI.uFar.value = 1 / far; UNI.uPool.value.set(at.x, at.y, at.z, lerp(0, 0.75, ramp(d, 0.3, 0.6))); UNI.uSide.value.set(tall ? 0 : -Math.cos(az), tall ? 0 : -Math.sin(az), 0, 10 * ramp(d, 0.62, 0.95)); UNI.uSink.value = 0.9 * ramp(d, 0.52, 0.86); UNI.uKey.value.z = 1 / Math.max(4.6, 0.25 * seen); UNI.uKey.value.w = 0.7 * ramp(d, 0.30, 0.55);
    UNI.uSlit.value.set(Math.max(1, slide(d)), 2.2 * (1 - ramp(d, 0.06, 0.17)));
    { const b = ramp(d, 0.66, 0.96), W = s.w * s.dpr, H = s.h * s.dpr; if (tall) UNI.uDark.value.set(0, 1 / (0.10 * H), (0.70 - down) / 0.10, b); else UNI.uDark.value.set(1 / (0.18 * W), 0, 0.285 / 0.18, b); }
    { const a = ramp(d, 0.42, 0.60), b = ramp(d, 0.82, 0.98); if (tall) UNI.uTop.value.set(lerp(0.20, 0.31, b), a * Math.exp(lerp(Math.log(13), Math.log(420), b))); else UNI.uTop.value.set(0.12, a * lerp(26, 8, b)); }
    const per = s.w * s.dpr / seen; for (const p of parts) for (const m of p.mesh) m.visible = p.p * per > (p === parts[parts.length - 1] ? 1.7 : 2.6) && d > 0.05;
    inner.visible = d > 0; sheet.visible = d > 0; kept.visible = gone.visible = UNI.uEye.value.z > FACE + 0.5; glass.uLine.value = 0.8 * ramp(d, 0.05, 0.10);
  }
  return { group, set };
}
