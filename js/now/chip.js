/* The main chip of chapter 06's headset, whole: the piece of board it is soldered to, a frame of metal round
 * it, the grains of ceramic that steady its current, and in the middle the chip itself, with its coloured face.
 * It is the only thing that is lit inside the glass headset, then the only thing in the picture, and then the
 * picture in the headset's two lenses (js/now/xray.js, now.js, rest.js).
 *
 * All of it is one mesh, stood up: x to the right, y up, z towards who looks at it; (0, 0, 0) is the middle of the face.
 */
import * as THREE from 'three';
import { STUDIO } from './studio.js';
import { Q, wall, over, shapes } from './shapes.js';

export const PACK = 0.0250, DIE = 0.0134;   // how wide the whole is, and the chip in its middle, in metres
const BASE = 0.0010, TOP = 0.00180;         // how high its board is, and the chip's face
const EDGE = 0.00010;                       // how wide the chip's ground edge is

const chance = (seed) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

/* ---- one chip, painted: how bright (red), how thick its coat is (green: its tint), how fine its lines
   are (blue: its rainbow). Memory in even fields, logic as a sea of small cells, contacts round the edge. */
async function paintChip(S, pause) {
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const g = cv.getContext('2d', { alpha: false }), r = chance(4211);
  const ink = (tone, film, fine) => { g.fillStyle = `rgb(${(tone * 255) | 0},${(film * 255) | 0},${(fine * 255) | 0})`; };
  const box = (x, y, w, h) => { const a = Math.round(x * S), b = Math.round(y * S); g.fillRect(a, b, Math.max(1, Math.round((x + w) * S) - a), Math.max(1, Math.round((y + h) * S) - b)); };
  ink(0.24, 0.5, 0.0); g.fillRect(0, 0, S, S);                             // the street between two chips
  const e = 0.011; ink(0.62, 0.62, 0.0); box(e, e, 1 - 2 * e, 1 - 2 * e);  // the ring that seals it
  ink(0.2, 0.45, 0.35); box(e + 0.004, e + 0.004, 1 - 2 * e - 0.008, 1 - 2 * e - 0.008);
  // the contacts, in two rows
  for (let k = 0; k < 2; k++) for (let i = 0; i < 46; i++) {
    const a = 0.036 + (i + 0.5 * k) * 0.0204, b = 0.0190 + k * 0.0160, s = 0.0112;
    if (a > 0.953) continue;
    ink(0.86 + 0.1 * r(), 0.1, 0.05);
    box(a, b, s, s); box(a, 1 - b - s, s, s); box(b, a, s, s); box(1 - b - s, a, s, s);
  }
  await pause();
  // a field of memory: banks, halved by a spine, on a grid
  const memory = (x, y, w, h, nx, ny, film, fine, tone = 0.6) => {
    ink(0.16, film, fine * 0.6); box(x, y, w, h);
    const cw = w / nx, ch = h / ny, p = Math.min(cw, ch) * 0.07;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const t = tone * (0.94 + 0.12 * r()), bx = x + i * cw + p, by = y + j * ch + p, bw = cw - 2 * p, bh = ch - 2 * p;
      ink(t, film, fine); box(bx, by, bw, bh);
      ink(t * 0.55, film + 0.06, fine); if (bw > bh) box(bx + bw * 0.485, by, bw * 0.03, bh); else box(bx, by + bh * 0.485, bw, bh * 0.03);
      ink(t * 0.8, film, fine); for (let k = 1; k < 4; k++) if (bw > bh) box(bx + bw * k / 4 - 0.0004, by, 0.0008, bh); else box(bx, by + bh * k / 4 - 0.0004, bw, 0.0008);
    }
  };
  // a sea of logic: rows of cells, in soft patches
  const logic = (x, y, w, h, film, fine, tone = 0.36) => {
    ink(tone * 0.8, film, fine); box(x, y, w, h);
    const rows = Math.max(4, Math.round(h / 0.0032)), rh = h / rows, waves = [r() * 9, r() * 9, 14 + r() * 16, 10 + r() * 18];
    for (let j = 0; j < rows; j++) for (let at = x; at < x + w - 0.0008;) {
      const cw = Math.min(x + w - at, 0.0014 + r() * r() * 0.012), yy = y + j * rh;
      const patch = 0.5 + 0.5 * Math.sin(at * waves[2] * 3 + waves[0]) * Math.sin(yy * waves[3] * 3 + waves[1]);
      ink(tone * (0.5 + 0.6 * r() + 0.45 * patch), film + 0.12 * (patch - 0.5), fine * (0.7 + 0.3 * patch)); box(at, yy, cw * 0.94, rh * 0.86); at += cw;
    }
  };
  const X0 = 0.056, X1 = 0.944, W = X1 - X0;
  ink(0.13, 0.5, 0.3); box(X0 - 0.004, X0 - 0.004, W + 0.008, W + 0.008);
  // left and right: where the memory outside is reached
  for (const x of [X0, X1 - 0.05]) for (let i = 0; i < 8; i++) { const y = X0 + i * W / 8; logic(x, y + 0.002, 0.03, W / 8 - 0.004, 0.72, 0.75, 0.5); memory(x + (x < 0.5 ? 0.032 : -0.0), y + 0.002, 0.016, W / 8 - 0.004, 1, 6, 0.3, 0.9, 0.7); }
  await pause();
  const L = X0 + 0.058, Rr = X1 - 0.058, MW = Rr - L;
  // four large cores in a row, all alike
  const row = 0.232, cw = (MW - 0.018) / 4;
  for (let i = 0; i < 4; i++) {
    const x = L + i * (cw + 0.006), y = X0, put = (f, a, b, c, d, ...more) => f(x + a * cw, y + b * row, c * cw, d * row, ...more);
    put(logic, 0, 0, 0.44, 0.40, 0.42, 0.55, 0.42); put(logic, 0.46, 0, 0.54, 0.24, 0.56, 0.5, 0.38);
    put(memory, 0.46, 0.26, 0.26, 0.30, 2, 5, 0.22, 0.85, 0.54); put(logic, 0.74, 0.26, 0.26, 0.30, 0.38, 0.6, 0.40);
    put(memory, 0, 0.42, 0.44, 0.14, 5, 1, 0.26, 0.8, 0.52); put(memory, 0, 0.58, 1, 0.42, 7, 5, 0.12, 0.95, 0.6);
    await pause();
  }
  // the memory they share, across the whole of it
  const my = X0 + row + 0.010, mh = 0.118; memory(L, my, MW * 0.485, mh, 14, 5, 0.05, 1.0, 0.64); memory(L + MW * 0.515, my, MW * 0.485, mh, 14, 5, 0.05, 1.0, 0.64);
  logic(L + MW * 0.488, my, MW * 0.024, mh, 0.6, 0.3, 0.5);
  await pause();
  // the picture part, down the right: ten alike
  const by = my + mh + 0.010, bh = X1 - by, gx = L + MW * 0.56, gw = (Rr - gx - 0.006) / 2, gh = bh / 5;
  for (let j = 0; j < 5; j++) for (let i = 0; i < 2; i++) {
    const x = gx + i * (gw + 0.006), y = by + j * gh;
    logic(x, y, gw * 0.62, gh - 0.005, 0.86, 0.4, 0.42); memory(x + gw * 0.64, y, gw * 0.36, gh - 0.005, 3, 6, 0.94, 0.75, 0.52);
  }
  await pause();
  // a field of small multipliers, and what is left, cut up by chance
  const s = MW * 0.55 / 7;
  for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) memory(L + i * s, X1 - (j + 1) * s, s * 0.95, s * 0.95, 5, 5, 0.17, 0.65, 0.53);
  await pause();
  const cut = (x, y, w, h, n) => {
    if (!n || Math.max(w, h) < 0.05) {
      const t = r(), a = 0.002; if (t < 0.36) memory(x + a, y + a, w - 2 * a, h - 2 * a, Math.max(1, Math.round(w / 0.022)), Math.max(1, Math.round(h / 0.018)), r(), 0.6 + 0.4 * r(), 0.44 + 0.16 * r());
      else if (t < 0.92) logic(x + a, y + a, w - 2 * a, h - 2 * a, r(), 0.3 + 0.5 * r(), 0.3 + 0.16 * r());
      else { ink(0.4, 0.6, 0.1); box(x + a, y + a, w - 2 * a, h - 2 * a); ink(0.66, 0.2, 0.1); for (let i = 0; i < 6; i++) box(x + w * (0.1 + i * 0.14), y + h * 0.15, w * 0.08, h * 0.7); }
      return;
    }
    const k = 0.32 + 0.36 * r();
    if (w > h) { cut(x, y, w * k, h, n - 1); cut(x + w * k, y, w * (1 - k), h, n - 1); } else { cut(x, y, w, h * k, n - 1); cut(x, y + h * k, w, h * (1 - k), n - 1); }
  };
  cut(L, by, MW * 0.55, bh - 3 * s - 0.004, 5);
  await pause();
  // the wide wires over all of it: power, in a fine even mesh
  g.globalAlpha = 0.16; ink(0.75, 0.25, 0.4); for (let i = 0; i < 34; i++) box(X0 + i * W / 34, X0, 0.0011, W); for (let i = 0; i < 34; i++) box(X0, X0 + i * W / 34, W, 0.0011); g.globalAlpha = 1;
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

/* Of what: 0 the board, 1 the metal frame, 2 the resin round the chip, 3 the chip, 4 ceramic, 5 solder */
function parts() {
  const s = shapes(), { slab } = s, h = PACK / 2, d = DIE / 2;
  slab(PACK, PACK, 0.0007, [...wall(0, BASE - 0.00008), ...over(0.00008, BASE)], 0, 0, 0, 6);
  // the frame: four bars that meet in the corners, with a soft edge
  const bar = 0.0021, high = BASE + 0.00062, ring = (inset, corner, n = 8) => { const o = [], w = h - inset; for (const [sx, sz, a0] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let i = 0; i <= n; i++) { const a = (a0 + i / n) * Q; o.push([sx * (w - corner) + Math.cos(a) * corner, sz * (w - corner) + Math.sin(a) * corner, Math.cos(a), Math.sin(a)]); } return o; };
  s.band(ring(0.00022, 0.0008), ring(bar, 0.0004), BASE, high, 0.00012, 1);
  // (the resin climbs up the chip's sides)
  slab(DIE + 0.0012, DIE + 0.0012, 0.0007, [0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => [0.00060 * t, BASE + 0.00042 * t * t, 0.10 + 0.70 * t * t, 0.99 - 0.38 * t * t]), 2, 0, 0, 6);
  // (its edge is ground off at a slant: one flat facet, that catches the lamps evenly)
  slab(DIE, DIE, 0.00016, [...wall(BASE, TOP - EDGE), [0, TOP - EDGE, 0.7071, 0.7071], [EDGE, TOP, 0.7071, 0.7071]], 3, 0, 0, 3);
  const grain = (x, y, turned, l, w) => {
    const e = l * 0.24, m = l - 2 * e, tall = BASE + w * 0.9, put = (o, len, k, t) => slab(turned ? w : len, turned ? len : w, 0.00005, [...wall(BASE, t - 0.00005), ...over(0.00005, t)], k, x + (turned ? 0 : o), -(y + (turned ? o : 0)), 2);
    put(-(m + e) / 2, e, 5, tall); put((m + e) / 2, e, 5, tall); put(0, m, 4, tall - w * 0.05);
  };
  const at = (d + 0.00095 + h - bar) / 2;
  for (const side of [-1, 1]) for (let i = 0; i < 11; i++) {
    const o = (i - 5) * 0.00128, big = i === 0 || i === 5 || i === 10;
    if (Math.abs(i - 5) === 3) continue;   // (in groups)
    grain(side * at, o, true, big ? 0.00112 : 0.00092, big ? 0.00060 : 0.00048);
    grain(o, side * at, false, big ? 0.00112 : 0.00092, big ? 0.00060 : 0.00048);
  }
  const g = s.done(); g.rotateX(Q); g.translate(0, 0, -TOP);
  return g;
}

const VERT = 'attribute float aKind; varying vec3 vP, vL; centroid varying vec3 vN; centroid varying float vUp; varying float vKind; void main() { vL = position; vKind = aKind; vUp = normal.z; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }';
const FRAG = /* glsl */ `
${STUDIO}
uniform sampler2D tChip; uniform float uLit, uFrame, uSweep, uFront, uFresh, uPack, uTouch; // (centroid: at a rim nothing is worked out for a place beside it; those were sparks)
varying vec3 vP, vL; centroid varying vec3 vN; centroid varying float vUp; varying float vKind;
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash1(i.x + i.y * 57.0), hash1(i.x + 1.0 + i.y * 57.0), f.x), mix(hash1(i.x + i.y * 57.0 + 57.0), hash1(i.x + i.y * 57.0 + 58.0), f.x), f.y); }
// as mirrored() in studio.js, for two roughnesses at once: the metal's and that of the clear coat over it
void coated(vec3 p, vec3 r, float a, float b, out vec3 soft, out vec3 sharp) {
  soft = sharp = room(r);
  for (int i = 0; i < 3; i++) {
    vec3 n = cross(lU[i], lV[i]); float d = dot(r, n), t = d < -1e-9 ? dot(lC[i] - p, n) / d : 0.0;
    if (t > 0.0) {
      vec3 q = p + r * t - lC[i]; vec2 h = vec2(length(lU[i]), length(lV[i])), at = vec2(dot(q, lU[i]), dot(q, lV[i])) / (h * h), s = (a * t + 0.006) / h, c = (b * t + 0.006) / h;
      float d2 = dot(at, at); vec3 e = lE[i] * mix(1.0 - 0.28 * min(1.0, d2 * 0.5), max(0.0, 1.0 - d2) * max(0.0, 1.0 - d2), uFade);
      soft += e * across(at.x, s.x) * across(at.y, s.y); sharp += e * across(at.x, c.x) * across(at.y, c.y);
    }
  }
}
// polished silicon: a dark mirror. Of the second lamp it shows one clear edge, aslant, and behind it the light that fades away
vec3 silicon(vec3 v, vec3 n, vec3 matt, vec2 g) {
  vec3 r = reflect(-v, normalize(n + vec3(g - 0.5, 0.0) * 0.05)), l = cross(lU[1], lV[1]); float d = min(dot(r, l), -1e-9), t = max(0.0, dot(lC[1] - vP, l) / d);
  float x = 1.0 - dot(vP + r * t - lC[1], lU[1]) / dot(lU[1], lU[1]) - 0.75 * (g.y - 0.62) + 0.35 * (g.y - 0.5) * (g.y - 0.5);
  // (small, in the headset, that light has to be told at a glance: brighter, and its edge across the middle)
  x = mix(x, 1.5 * x - 1.02 + 0.55 * (g.x - 0.5), uPack);
  return lE[1] * (smoothstep(-0.09, 0.08, x) * (0.015 + mix(0.075, 0.105, uPack) * exp(-mix(3.0, 1.6, uPack) * max(0.0, x)))) * vec3(0.93, 0.97, 1.05) + mirrored(vP, r, vec2(0.25)) * vec3(0.0085, 0.009, 0.011) * (1.0 + 2.0 * uPack) + matt * vec3(0.008, 0.009, 0.011);
}
void main() {
  // (how fast things change from one point of the picture to the next: asked before the first branch, inside one it is undefined)
  vec2 q = vL.xy, a = abs(q), wq = fwidth(q), g = q / ${DIE.toFixed(4)} + 0.5, gx = dFdx(g), gy = dFdy(g); float m = max(a.x, a.y), wm = fwidth(m);
  int kind = int(vKind + 0.5); vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  float cosv = max(0.0, dot(n, v)), F = 0.045 + 0.955 * pow(1.0 - cosv, 5.0), up = step(0.7, vUp);
  // (one long soft light goes over all of it, from left to right)
  float band = (dot(q, vec2(0.88, 0.47)) / ${(PACK / 2).toFixed(5)} - uSweep) / 0.38, shine = exp(-band * band);
  // the light that prints: a soft window, open for a quarter of the chip's height behind uFront, a little wider than the chip
  float on = max(1.0 - 0.6 * uPack, smoothstep(0.9, 1.0, uFront)), long_ = 0.25 + 0.10 * uFresh, side = 1.0 - smoothstep(0.60, 0.85, abs(g.x - 0.5));
  float aside = g.x - 0.5 - 0.18 * uTouch, by = (g.x - 0.5 - 0.5 * uTouch) / 0.32, ahead = uFront - 0.16 * aside * aside;   // (its middle a little ahead: a pool of light, not a bar)
  on *= side * (1.0 - 0.24 * abs(uTouch) + 0.34 * abs(uTouch) * exp(-by * by));   // (a little stronger where the finger is)
  float pool = smoothstep(-0.065, 0.045, ahead - g.y) * (1.0 - smoothstep(long_ - 0.17, long_ + 0.03, ahead - g.y));
  // frame, board and small parts: how much of their light they have (it comes out of the dark from the chip's upper end on, where
  // the light left it), and a breath of the light that prints on what lies beside the chip
  float pack = 1.0; vec3 beside = vec3(0.0);
  if (kind != 3 && uPack < 1.0) {
    pack = max(max(uPack * uPack, kind == 1 ? 0.012 : kind == 2 ? 0.27 : 0.0), smoothstep(0.0, 1.0, uPack * 2.2 - 1.2 * min(1.0, length(q - vec2(0.0, ${(DIE / 2).toFixed(5)})) / ${(PACK * 0.85).toFixed(5)})));
    float off = m - ${(DIE / 2).toFixed(5)};
    beside = exp(-off / 0.0012) * on * smoothstep(-0.10, 0.06, ahead - g.y) * (1.0 - smoothstep(long_ - 0.20, long_ + 0.10, ahead - g.y)) * 0.06 * max(0.0, 0.3 + 0.7 * n.z)
      * (kind == 0 ? vec3(0.10, 0.15, 0.13) : kind == 1 || kind == 5 ? vec3(0.6) : kind == 2 ? vec3(0.06) : vec3(0.45, 0.36, 0.27));
    if (pack < 0.003) { gl_FragColor = vec4(beside * uLit, 1.0); return; }   // (in the dark: the lamps needn't be asked)
  }
  vec3 r = reflect(-v, n), c, matt = room(n) * 2.0;
  for (int i = 0; i < 3; i++) matt += falls(i, vP, n) * lE[i];
  if (kind == 3) {
    vec3 t = textureGrad(tChip, g, gx * 0.8, gy * 0.8).rgb; float px = max(length(gx), length(gy));
    float s = ahead - g.y - (t.g - 0.5) * 0.030;   // (how far behind the front: each field a breath earlier or later)
    float lit = smoothstep(-0.065, 0.045, s) * (1.0 - smoothstep(long_ - 0.17, long_ + 0.03, s)) * on, done = smoothstep(0.0, 0.05, s), small = uPack * (1.0 - smoothstep(0.9, 1.0, uFront)), cool = max(smoothstep(0.02, 0.15 + 0.11 * uFresh, s), small);
    float fine = smoothstep(0.0011, 0.0003, px), rows = t.b > 0.5 ? g.y : g.x; t.r *= 1.0 + fine * 0.30 * (smoothstep(0.25, 0.4, abs(fract(rows * 640.0) - 0.5)) - 0.45) * step(0.3, t.b);
    float f = t.g + 1.1 * (dot(r.xy, vec2(0.8, -0.6)) - 0.377);   // (the colours change with where one stands)
    vec3 tint = mix(mix(vec3(1.00, 0.52, 0.17), vec3(0.70, 0.33, 0.33), smoothstep(0.18, 0.40, f)), vec3(0.07, 0.36, 0.80), smoothstep(0.32, 0.60, f)); tint = mix(tint, vec3(0.44, 0.17, 0.74), 0.85 * smoothstep(0.66, 0.92, f)); tint = mix(vec3(0.62), tint, 0.93);
    c = vec3(0.0);
    if (done < 1.0) c += (1.0 - done) * silicon(v, n, matt, g);   // (still bare)
    if (done > 0.0) {
      // its face: metal wires finer than the eye, under clear coats that give each field a colour of its own
      float metal = 0.10 + 0.90 * t.r * t.r * 1.5;
      vec3 soft, sharp; coated(vP, r, 0.10, 0.05, soft, sharp);
      vec3 d = soft * tint * metal * 0.40 + matt * tint * (0.004 + 0.034 * t.r * t.r) + sharp * F * 0.35;
      d += shine * tint * metal * 1.15 + smoothstep(0.95, 0.70, abs(band + 0.15)) * vec3(0.014, 0.015, 0.018);   // (in its metal the light is soft, on the clear coat over it sharper)
      c += done * d;
    }
    // in the light: the pattern itself, nearly white, that cools down to its colours
    c = c * (1.0 - 0.6 * lit * (1.0 - cool)) + lit * (0.03 + 0.97 * smoothstep(0.14, 0.62, t.r)) * mix(vec3(0.95, 0.98, 1.0), tint * 1.5, cool) * mix(1.08, 0.85, cool) * (1.0 - 0.42 * small);   // (small, in the headset, less of it: there the colours have to be told)
    c *= smoothstep(0.0, max(0.00005, 1.6 * wm), ${(DIE / 2 - EDGE).toFixed(5)} - m);   // (its rim, soft: as a hard one it was a row of teeth)
    // its ground edge catches the lamps; under it the sawn side
    if (vUp < 0.95) c = vUp < 0.3 ? matt * vec3(0.012, 0.0125, 0.014)
      : (mirrored(vP, r, vec2(0.22)) * (0.03 + 0.15 * exp(-9.0 * (g.x - 0.60) * (g.x - 0.60))) + matt * 0.055 + on * pool * 0.16) * vec3(0.93, 0.97, 1.04) * mix(0.25, 1.0, smoothstep(0.4, 2.2, ${EDGE.toFixed(5)} / wm));
  } else if (kind == 0) {
    // dark lacquer; under it the tracks run straight out from the chip on every side
    float along = a.x > a.y ? q.y : q.x, w = (a.x > a.y ? wq.y : wq.x) / 0.00026, line = smoothstep(0.30 + w, 0.30 - w, abs(fract(along / 0.00026) - 0.5)) * (1.0 - smoothstep(0.5, 1.4, w)) * up;
    float close = smoothstep(${(PACK / 2 - 0.0021 + 0.0002).toFixed(5)}, ${(PACK / 2 - 0.0021 - 0.0011).toFixed(5)}, m) * mix(0.55, 1.0, smoothstep(${(DIE / 2).toFixed(5)}, ${(DIE / 2 + 0.0022).toFixed(5)}, m));   // (in the corners between the frame and the chip less light gets there)
    c = matt * mix(vec3(0.010, 0.022, 0.019), vec3(0.030, 0.048, 0.036), line) * mix(0.35, 1.0, close) + mirrored(vP, r, vec2(0.14)) * F * 0.55 * close + shine * up * close * mix(vec3(0.004, 0.0065, 0.0055), vec3(0.012, 0.017, 0.013), line);
    if (up < 0.5) { float s = smoothstep(0.25, 0.4, abs(fract((vL.z + ${TOP.toFixed(5)}) / 0.00025) - 0.5)); c = matt * mix(vec3(0.050, 0.046, 0.030), vec3(0.020, 0.024, 0.018), s) + mirrored(vP, r, vec2(0.3)) * F * 0.4; }
  } else if (kind == 1) {
    // satin nickel, drawn along each bar
    vec2 g = a.x > a.y ? q.yx : q; float w = a.x > a.y ? wq.x : wq.y;
    // (each only as long as it is coarser than a point of the picture)
    float brush = (noise(vec2(g.x * 520.0, g.y * 26000.0)) - 0.5) * smoothstep(1.7, 0.7, w * 26000.0) + 0.6 * (noise(vec2(g.x * 260.0, g.y * 9000.0)) - 0.5) * smoothstep(1.7, 0.7, w * 9000.0) + 0.35 * (noise(vec2(g.x * 160.0, g.y * 3200.0)) - 0.5) * smoothstep(1.7, 0.7, w * 3200.0);
    vec3 k = normalize(n + (a.x > a.y ? vec3(brush, 0.0, 0.0) : vec3(0.0, brush, 0.0)) * 0.07 * up);
    c = (mirrored(vP, reflect(-v, k), vec2(0.30)) * vec3(0.50, 0.488, 0.47) * (0.92 + 0.16 * brush) + matt * vec3(0.052, 0.051, 0.050) * (1.0 + 0.25 * brush)) * 0.50
      + shine * vec3(0.60, 0.585, 0.56) * (0.85 + 0.35 * brush);
    c *= mix(0.10, 1.0, smoothstep(0.6, 0.98, n.z));   // (its bevel is finer than a point of the picture)
  } else if (kind == 2) c = matt * vec3(0.014, 0.0145, 0.016) + mirrored(vP, r, vec2(0.20)) * F * 0.7 * smoothstep(${(DIE / 2 + 0.0002).toFixed(5)}, ${(DIE / 2 - 0.0008).toFixed(5)}, min(a.x, a.y));   // (none in its round corners: there it was a speck)
  else if (kind == 4) c = matt * vec3(0.30, 0.215, 0.145) + mirrored(vP, r, vec2(0.20)) * F * 0.6;
  else c = mirrored(vP, r, vec2(0.22)) * vec3(0.66, 0.66, 0.64) + matt * 0.13;
  c = c * pack + beside;
  if (kind == 1 || kind == 5) c *= uFrame;   // (small, in the headset, its frame would outshine its face)
  c *= uLit; c /= 1.0 + 0.30 * max(c.r, max(c.g, c.b));
  // (alpha 0: a point of the printed face, whose lines are finer than what js/now/post.js can smooth)
  gl_FragColor = vec4(c, kind == 3 && vUp > 0.95 ? smoothstep(${(DIE / 2 - 0.0008).toFixed(5)}, ${(DIE / 2 - 0.0004).toFixed(5)}, m) : 1.0);
}`;

/* The lamps it is printed under: [where (from the middle of its face), how wide, how high, how bright]. The second is the one whose
   edge lies aslant over the bare silicon */
export const PRINT_LAMPS = [[[-0.62, 0.80, 0.80], 0.85, 1.0, 3.2], [[0.62, -0.05, 0.90], 0.62, 1.3, 1.9], [[0.15, 1.15, 0.30], 1.6, 0.35, 2.2]];

export async function buildChip({ studio, coarse, pause }) {
  const face = await paintChip(coarse ? (Math.max(screen.width, screen.height) > 1000 ? 1536 : 1024) : 2048, pause); face.wrapS = face.wrapT = THREE.ClampToEdgeWrapping;
  const U = { ...studio.U, tChip: { value: face }, uLit: { value: 1 }, uFrame: { value: 1 }, uSweep: { value: -2 }, uFront: { value: 2 }, uFresh: { value: 0 }, uPack: { value: 1 }, uTouch: { value: 0 } };
  const mesh = new THREE.Mesh(parts(), new THREE.ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: FRAG }));
  mesh.frustumCulled = false;
  // (it leans a little to where the visitor points, -1..1 each way: under three degrees)
  const lean = (x, y) => mesh.rotation.set(-0.030 * y, 0.045 * x, 0);
  return { mesh, U, lean };
}
