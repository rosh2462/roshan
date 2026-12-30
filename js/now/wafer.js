/* The wafer of chapter 06: a 300 mm disc of silicon, polished like a mirror, with a few hundred chips
 * on it. The chip the camera dives into in the headset is one of them (js/now/xray.js draws its die
 * with this same material), so the camera only has to pull back to show the rest.
 *
 * Its colours are the real thing's: the chips' lines are finer than the light's own waves, so every
 * colour leaves them at an angle of its own. Worked out for every point from where the lights and the
 * eye are (`rainbow`); they run over the disc as either moves.
 *
 * It breaks along cuts made in advance: straight ones, as silicon breaks, that run out from where it
 * hits the floor. All pieces are one mesh, placed by one number (uBreak), so the same number brings
 * them back, each the way it came. While it is whole a plain disc is drawn instead: no seams.
 */
import * as THREE from 'three';
import { STUDIO } from './studio.js';

export const R = 0.15;            // its radius, in metres
export const THICK = 0.0011;      // (a real one: 0.8 mm. A hair more, so its edge still shows on a phone)
export const TILE = 0.012;        // one chip and its share of the street between them
export const NOTCH = -Math.PI / 2;
export const FIELD = 2, ROW = 4;  // the machine prints so many chips at once, across and up; and so many times in a row
const TAU = Math.PI * 2;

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
  for (let k = 0; k < 2; k++) for (let i = 0; i < 62; i++) {
    const a = 0.036 + (i + 0.5 * k) * 0.0150, b = 0.0205 + k * 0.0135, s = 0.0088;
    if (a > 0.955) continue;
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
  for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) memory(L + i * s, X1 - (j + 1) * s, s * 0.95, s * 0.95, 5, 5, 0.34, 0.65, 0.5);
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

/* ---- its outline, with the notch, and the cuts ---- */
const NOTCH_R = 0.0042;
function outline(n) {
  const pts = [], half = Math.asin(NOTCH_R / R) * 1.12;
  for (let i = 0; i <= n; i++) { const a = NOTCH + half + (TAU - 2 * half) * (i / n); pts.push([Math.cos(a) * R, Math.sin(a) * R]); }
  // (a small round bite)
  const cx = Math.cos(NOTCH) * R, cy = Math.sin(NOTCH) * R, from = NOTCH - Math.PI / 2, m = 9;
  for (let i = 1; i < m; i++) { const a = from - Math.PI * (i / m); pts.push([cx + Math.cos(a) * NOTCH_R, cy + Math.sin(a) * NOTCH_R]); }
  return pts;
}
// one side of a straight line: what is left of a shape
function side(poly, px, py, nx, ny) {
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], da = (a[0] - px) * nx + (a[1] - py) * ny, db = (b[0] - px) * nx + (b[1] - py) * ny;
    if (da >= 0) out.push(a);
    if ((da > 0 && db < 0) || (da < 0 && db > 0)) { const t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  }
  return out;
}
const area = (p) => { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; };
const middle = (p) => { let x = 0, y = 0; for (const q of p) { x += q[0]; y += q[1]; } return [x / p.length, y / p.length]; };

export function shatter(at, want) {
  const r = chance(977), hit = [Math.cos(at) * R, Math.sin(at) * R];
  // long cuts from where it hit, across the whole disc ...
  let pieces = [outline(150)];
  const inward = at + Math.PI, rays = 11;
  for (let i = 0; i < rays; i++) {
    const a = inward + ((i + 0.5 + (r() - 0.5) * 0.7) / rays - 0.5) * 2.7, nx = -Math.sin(a), ny = Math.cos(a);
    const ox = hit[0] + (r() - 0.5) * 0.004, oy = hit[1] + (r() - 0.5) * 0.004;
    pieces = pieces.flatMap((p) => [side(p, ox, oy, nx, ny), side(p, ox, oy, -nx, -ny)].filter((q) => q.length > 2 && area(q) > 2e-7));
  }
  // ... and across those, the largest first, smaller the nearer they are to it
  while (pieces.length < want) {
    let best = 0, k = 0;
    pieces.forEach((p, i) => { const c = middle(p), d = Math.hypot(c[0] - hit[0], c[1] - hit[1]), s = area(p) / (0.0010 + d * d * 0.35 + d * 0.012); if (s > best) { best = s; k = i; } });
    const p = pieces[k], c = middle(p); let far = 0, dir = 0;
    for (const a of p) for (const b of p) { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d > far) { far = d; dir = Math.atan2(b[1] - a[1], b[0] - a[0]); } }
    const a = dir + (r() - 0.5) * 1.3, px = c[0] + (r() - 0.5) * far * 0.25, py = c[1] + (r() - 0.5) * far * 0.25;
    const two = [side(p, px, py, Math.cos(a), Math.sin(a)), side(p, px, py, -Math.cos(a), -Math.sin(a))].filter((q) => q.length > 2 && area(q) > 1e-8);
    if (two.length < 2) { pieces.push(p); break; }
    pieces.splice(k, 1, ...two);
  }
  return { pieces, hit };
}

// flat shapes to one mesh: their two faces, and their sides. kind: 0 the polished face, 1 its back,
// 2 a broken side, 3 the disc's own rounded rim
function mesh(shapes, hit) {
  const P = [], N = [], C = [], S = [], I = [], r = chance(311);
  const onRim = (a) => Math.hypot(a[0], a[1]) > R - 0.00002 || Math.hypot(a[0], a[1] + R) < NOTCH_R * 1.02;
  const rim = 0.0005, tuck = (a) => { const l = Math.hypot(a[0], a[1]); return onRim(a) ? [a[0] * (1 - rim / l), a[1] * (1 - rim / l)] : a; };
  for (const sh of shapes) {
    const p = sh.pts || sh, c = middle(p), seed = [r(), r(), r(), sh.tiny ? 1 : 0], from = P.length / 3;
    let ccw = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; ccw += a[0] * b[1] - b[0] * a[1]; }
    const q = ccw < 0 ? p.slice().reverse() : p;
    const put = (x, y, z, nx, ny, nz, kind) => { P.push(x, y, z); N.push(nx, ny, nz); C.push(c[0], c[1], kind); S.push(...seed); return P.length / 3 - 1; };
    const top = put(c[0], c[1], 0, 0, 0, 1, 0), t = q.map((a) => { const b = tuck(a); return put(b[0], b[1], 0, 0, 0, 1, 0); });
    const back = put(c[0], c[1], -THICK, 0, 0, -1, 1), u = q.map((a) => { const b = tuck(a); return put(b[0], b[1], -THICK, 0, 0, -1, 1); });
    for (let i = 0; i < q.length; i++) {
      const j = (i + 1) % q.length; I.push(top, t[i], t[j], back, u[j], u[i]);
      const a = q[i], b = q[j], out = onRim(a) && onRim(b);
      if (out) {
        // (round: up at the top, out in the middle, down below)
        const na = [a[0] / R, a[1] / R], nb = [b[0] / R, b[1] / R], A = tuck(a), B = tuck(b), h = THICK / 2;
        const v = [put(A[0], A[1], 0, na[0] * 0.5, na[1] * 0.5, 0.86, 3), put(B[0], B[1], 0, nb[0] * 0.5, nb[1] * 0.5, 0.86, 3), put(a[0], a[1], -h, na[0], na[1], 0, 3), put(b[0], b[1], -h, nb[0], nb[1], 0, 3), put(A[0], A[1], -THICK, na[0] * 0.5, na[1] * 0.5, -0.86, 3), put(B[0], B[1], -THICK, nb[0] * 0.5, nb[1] * 0.5, -0.86, 3)];
        I.push(v[0], v[2], v[1], v[1], v[2], v[3], v[2], v[4], v[3], v[3], v[4], v[5]);
      } else {
        const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l, A = tuck(a), B = tuck(b);
        const v = [put(A[0], A[1], 0, nx, ny, 0, 2), put(B[0], B[1], 0, nx, ny, 0, 2), put(A[0], A[1], -THICK, nx, ny, 0, 2), put(B[0], B[1], -THICK, nx, ny, 0, 2)];
        I.push(v[0], v[2], v[1], v[1], v[2], v[3]);
      }
    }
    if (from > 65000) break;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('aC', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(S, 4));
  g.setIndex(I);
  return g;
}

const VERT = /* glsl */ `
attribute vec3 aC; attribute vec4 aS;
uniform float uBreak, uFloor, uFlip; uniform vec2 uHit;
varying vec3 vP, vN, vT; varying vec3 vH;   // (vH: where on the disc, and which kind of face)
mat3 turn(vec3 a, float w) { float c = cos(w), s = sin(w), d = 1.0 - c; return mat3(c + a.x * a.x * d, a.x * a.y * d + a.z * s, a.x * a.z * d - a.y * s, a.x * a.y * d - a.z * s, c + a.y * a.y * d, a.y * a.z * d + a.x * s, a.x * a.z * d + a.y * s, a.y * a.z * d - a.x * s, c + a.z * a.z * d); }
void main() {
  vec3 p = position, n = normal, t = vec3(1.0, 0.0, 0.0), go = vec3(0.0);
  vH = vec3(position.xy, aC.z);
  if (uBreak > 0.0) {
    vec2 away = aC.xy - uHit; float d = length(away), late = d * 0.10;   // (the cuts run through it, far ones a little later)
    float k = max(0.0, uBreak - late) / max(0.05, 1.0 - late), near = exp(-d * 11.0);
    vec3 h = aS.xyz - 0.5;
    vec3 a = normalize(vec3(h.y * 2.0 + away.y * 4.0, h.z * 2.0 - away.x * 4.0, h.x * 0.8) + 1e-4);
    mat3 m = turn(a, k * (0.55 + 3.0 * near * (0.35 + aS.y) + aS.w * 5.0) * (aS.z > 0.5 ? 1.0 : -1.0) * (0.5 + aS.x));
    p = m * (p - vec3(aC.xy, 0.0)); n = m * n; t = m * t;
    if (aS.w > 0.5) p *= smoothstep(0.0, 0.06, k);
    // out from where it hit, some to the front and some to the back; the top of it hardly at all
    vec2 dir = away / max(d, 1e-4);
    float speed = 0.050 + 0.150 * near * (0.45 + aS.x) + aS.w * 0.24 * aS.x;
    go = vec3(dir * speed + h.yx * 0.085 * (0.25 + near), (aS.y - 0.40) * (0.17 + 0.36 * near + aS.w * 0.22)) * k;
    p += vec3(aC.xy, 0.0) + go;
  }
  vec4 w = modelMatrix * vec4(p, 1.0);
  if (uBreak > 0.0) {   // (none of them sinks into the floor)
    float mid = (modelMatrix * vec4(vec3(aC.xy, 0.0) + go, 1.0)).y, lift = max(0.0, uFloor + 0.004 + 0.02 * aS.z * uBreak - mid);
    w.y += lift; w.y = max(w.y, uFloor + 0.0004);
  }
  vP = w.xyz; vN = mat3(modelMatrix) * n; vT = mat3(modelMatrix) * t;
  if (uFlip > 0.5) w.y = 2.0 * uFloor - w.y;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const FRAG = /* glsl */ `
#define ORDERS 2
${STUDIO}
uniform sampler2D tChip; uniform float uFloor, uFlip, uFlat, uBow, uPrism, uLit, uGloss, uWork, uStep; uniform vec2 uOff, uFrom; uniform vec3 uLens;   // (uLens: the last glass over it, its height and its half-width)
uniform vec2 uAxis; uniform float uStay;
const vec3 PRINT = vec3(0.88, 0.84, 1.0);
varying vec3 vP, vN, vT; varying vec3 vH;
vec3 hump(vec3 x, vec3 y) { return clamp(1.0 - x * x - y, 0.0, 1.0); }
vec3 colour(float l) {   // (of light with waves this long, in thousandths of a millimetre)
  float w = clamp((l - 0.395) / 0.31, 0.0, 1.0);
  return hump(vec3(3.546, 2.932, 2.416) * (w - vec3(0.695, 0.492, 0.277)), vec3(0.023, 0.152, 0.526)) + hump(vec3(3.903, 3.212, 3.966) * (w - vec3(0.117, 0.868, 0.661)), vec3(0.849, 0.884, 0.739));
}
// lines side by side along g, d thousandths of a millimetre apart, seen in light i
vec3 rainbow(int i, vec3 p, vec3 n, vec3 v, vec3 g, vec3 k, float d) {
  vec3 a = lC[i] - p, ax = dot(lV[i], lV[i]) > dot(lU[i], lU[i]) ? lV[i] : lU[i], wd = dot(lV[i], lV[i]) > dot(lU[i], lU[i]) ? lU[i] : lV[i];
  float vk = dot(v, k), bk = dot(ax, k), ak = dot(a, k), len = length(a), t = 0.0;
  // (where on it the light comes from. Of one that lies along the lines, all of it at once: then its colours run into each other, to white)
  float soft = bk / (bk * bk + 0.012), all = 0.09 * abs(dot(ax, g)) / (abs(bk) + 0.09);
  for (int j = 0; j < 2; j++) { t = clamp((-vk * len - ak) * soft, -1.0, 1.0); len = length(a + ax * t); }
  vec3 l = (a + ax * t) / len; float off = dot(l + v, k), u = abs(dot(l + v, g)), c = max(0.0, dot(l, n));
  vec3 s = vec3(0.0); float wide = length(wd) / len;
  for (int m = 1; m <= ORDERS; m++) {
    float q = d / float(m), z = wide * q * 0.5, w = z + all * q / len, x = u * q;
    vec3 white = vec3(0.42) * max(0.0, min(x + w, 0.705) - max(x - w, 0.395)) / w;
    s += mix(colour(x - z) + colour(x + z), white, smoothstep(0.05, 0.25, w - z)) * (m == 1 ? 0.5 : 0.24);
  }
  return lE[i] * s * exp(-off * off * 26.0) * c;
}
void main() {
  if (uFlip > 0.5 && vP.y < uFloor) discard;
  vec3 v = normalize(cameraPosition - vP);
  if (uFlip > 0.5) { v = cameraPosition; v.y = 2.0 * uFloor - v.y; v = normalize(v - vP); }
  vec3 n = normalize(vN), tx = normalize(vT), ty = cross(n, tx), c; int kind = int(vH.z + 0.5);
  if (kind == 0) {
    vec2 g = vH.xy / TILE + uOff, gx = dFdx(g), gy = dFdy(g); float px = max(length(gx), length(gy));
    vec3 chip = textureGrad(tChip, g, gx, gy).rgb;
    // the finest lines, once the camera is near enough to tell them apart
    float far = length(vH.xy), rim = smoothstep(RADIUS - 0.0019, RADIUS - 0.0023, far);
    float fine = smoothstep(0.0011, 0.0003, px), rows = chip.b > 0.5 ? g.y : g.x;
    chip.r *= 1.0 + fine * 0.35 * (smoothstep(0.25, 0.4, abs(fract(rows * 640.0) - 0.5)) - 0.45) * step(0.3, chip.b);
    // (a disc this thin is never quite flat)
    vec3 nb = normalize(n + (tx * vH.x + ty * vH.y) / RADIUS * uBow * (1.0 - uFlat));
    float cosv = max(0.0, dot(n, v)), F = 0.34 + 0.66 * pow(1.0 - cosv, 5.0);
    vec3 r = reflect(-v, nb);
    // what the polished silicon mirrors, tinted by the coats on it
    float tone = mix(0.62, chip.r, rim);
    vec3 film = 0.5 + 0.5 * cos(6.2832 * (chip.g * 1.7 * (0.75 + 0.25 * cosv) + vec3(0.02, 0.36, 0.70)));
    vec3 tint = mix(vec3(1.0), 0.55 + 0.75 * film, 0.62 * rim);
    vec3 seen = mirrored(vP, r, vec2(0.03)) * uGloss;
    if (uLens.z > 0.0) {
      seen *= 1.0 - 0.96 * barred(vP, r, 0.03);
      // (the lens' last glass, full of light, is mirrored round the chips it prints)
      float t = (uLens.x - vP.y) / max(r.y, 1e-3); float q = length(vP.xz + r.xz * t - uAxis) / uLens.y;
      seen += PRINT * uWork * 0.8 * (0.3 + 1.2 * exp(-q * q * 4.0)) * smoothstep(1.12, 0.92, q);
    }
    c = seen * F * (0.22 + 1.05 * tone) * tint;
    // and the rainbows: the memory's even fields have the strongest
    float dx = mix(1.05, 1.75, chip.b), dy = mix(1.35, 2.1, chip.g), power = uPrism * rim * (0.12 + chip.b) * (0.25 + tone);
    vec3 pr = vec3(0.0);
    for (int i = 0; i < LAMPS; i++) pr += rainbow(i, vP, nb, v, tx, ty, dx) + 0.8 * rainbow(i, vP, nb, v, ty, tx, dy);
    c += pr * power;
    // (a little of everything is scattered, so no chip is ever quite black)
    c += (falls(0, vP, n) * lE[0] + falls(1, vP, n) * lE[1]) * (0.014 + 0.05 * tone * tone) * mix(vec3(0.92, 0.95, 1.0), film, 0.35);
    // its rounded edge, a hair wide: drawn here as well, as wide as a pixel at least, so that it never breaks up into dots
    float hair = fwidth(far), edge = smoothstep(RADIUS - 0.0009 - hair * 2.2, RADIUS - 0.0008 - hair * 0.6, far);
    if (edge > 0.0) { vec3 o = normalize(n * 0.75 + (tx * vH.x + ty * vH.y) / far); // (never very bright: a dot of it would show as a white one)
      c = mix(min(c, mix(vec3(9.0), vec3(0.45), edge)), min((mirrored(vP, reflect(-v, o), vec2(0.30)) + 0.05) * 0.55, vec3(0.30)), edge); }
    c *= uLit;
    // the light it is printed with: a few chips at a time, and what is printed keeps a little of it
    if (uStep > -0.5 && uFlip < 0.5) {
      vec2 h = g / FIELD, id = floor(h) - uFrom; float n_ = id.y * ROW + (mod(id.y, 2.0) < 0.5 ? id.x : ROW - 1.0 - id.x), ago = uStep - n_;
      float has = step(-0.5, id.x) * step(id.x, ROW - 0.5) * step(-0.5, id.y) * step(-0.25, ago);
      vec2 f = abs(fract(h) - 0.5), w = 0.7 * fwidth(h) + 0.002; float sq = smoothstep(0.491 + w.x, 0.491 - w.x, f.x) * smoothstep(0.491 + w.y, 0.491 - w.y, f.y);
      float now_ = has * step(ago, 0.5) * uWork, late = has * step(0.5, ago) * (0.55 * exp(-(ago - 1.0) * 0.9) + 0.45) * uStay;
      c += sq * late * (c * 0.9 + PRINT * (0.05 + 0.55 * chip.r * chip.r));
      c += PRINT * sq * now_ * (0.45 + 3.0 * chip.r * chip.r);
      float d = length(vP.xz - uAxis); c += PRINT * uWork * (0.10 + 0.25 * tone) * (exp(-d / 0.0065) * 0.55 + exp(-d / 0.024) * 0.07);
    }
  } else {
    float rough = kind == 3 ? 0.22 : kind == 2 ? 0.55 : 0.32; vec3 al = kind == 3 ? vec3(0.42, 0.43, 0.45) : kind == 2 ? vec3(0.30, 0.305, 0.315) : vec3(0.24, 0.245, 0.255);
    vec3 r = reflect(-v, n); float F = pow(1.0 - max(0.0, dot(n, v)), 5.0);
    c = mirrored(vP, r, vec2(rough)) * mix(al * (kind == 2 ? 0.35 : 0.8), vec3(1.0), F * 0.5);
    if (kind != 3) for (int i = 0; i < 3; i++) c += falls(i, vP, n) * lE[i] * al * 0.3;
    if (kind == 3) c = min(c + 0.02, vec3(0.30));
    c *= uLit;
  }
  if (uFlip > 0.5) c *= 0.34 * exp(-max(0.0, vP.y - uFloor) * 7.0);
  gl_FragColor = vec4(c, 1.0);
}`;

export async function buildWafer({ studio, coarse, pause, hit, off }) {
  const chip = await paintChip(coarse ? 1024 : 2048, pause);
  const U = { ...studio.U, tChip: { value: chip }, uFloor: { value: -9 }, uFlat: { value: 0 }, uBow: { value: 0.035 }, uPrism: { value: 1.12 }, uLit: { value: 1 }, uGloss: { value: 1 },
    uOff: { value: off }, uBreak: { value: 0 }, uHit: { value: new THREE.Vector2(Math.cos(hit) * R, Math.sin(hit) * R) },
    // the machine at work on it: how bright, which field of chips it is at, where the first one is, how much of the last ones still glows
    uWork: { value: 0 }, uStep: { value: -1 }, uFrom: { value: new THREE.Vector2() }, uStay: { value: 1 }, uAxis: { value: new THREE.Vector2() }, uLens: { value: new THREE.Vector3() } };
  const make = (flip) => new THREE.ShaderMaterial({
    uniforms: { ...U, uFlip: { value: flip } }, vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide,
    defines: { TILE: TILE.toFixed(4), RADIUS: R.toFixed(3), LAMPS: 3, FIELD: FIELD.toFixed(1), ROW: ROW.toFixed(1) },
  });
  const mat = make(0), below = make(1);
  const whole = new THREE.Mesh(mesh([outline(300)]), mat);
  await pause();
  const { pieces, hit: from } = shatter(hit, coarse ? 90 : 140);
  // (and splinters, which are only there once it has broken)
  const r = chance(71), tiny = [];
  for (let i = 0; i < (coarse ? 90 : 190); i++) {
    const d = 0.004 + r() * r() * 0.16, a = hit + Math.PI + (r() - 0.5) * 2.4, x = from[0] + Math.cos(a) * d, y = from[1] + Math.sin(a) * d;
    if (Math.hypot(x, y) > R - 0.003) continue;
    const s = 0.0006 + r() * r() * 0.0024, b = r() * TAU;
    tiny.push({ tiny: true, pts: [0, 1, 2].map((k) => [x + Math.cos(b + k * 2.1) * s * (0.5 + r()), y + Math.sin(b + k * 2.1) * s * (0.3 + r())]) });
  }
  const broken = new THREE.Mesh(mesh([...pieces, ...tiny]), mat);
  const group = new THREE.Group(), under = new THREE.Group();
  const whole2 = new THREE.Mesh(whole.geometry, below), broken2 = new THREE.Mesh(broken.geometry, below);
  group.add(whole, broken); under.add(whole2, broken2);
  for (const m of [whole, broken, whole2, broken2]) m.frustumCulled = false;
  group.matrixAutoUpdate = under.matrixAutoUpdate = false;
  function place(matrix, broke) {
    group.matrix.copy(matrix); under.matrix.copy(matrix); group.matrixWorldNeedsUpdate = under.matrixWorldNeedsUpdate = true;
    U.uBreak.value = broke;
    whole.visible = whole2.visible = broke <= 0; broken.visible = broken2.visible = broke > 0;
  }
  return { group, under, U, place, mat, chip };
}
