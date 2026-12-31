/* The wafer of chapter 06: a 300 mm disc of silicon, polished like a mirror, with a few hundred chips
 * on it. The chip the camera dives into in the headset is one of them (js/now/xray.js draws its die
 * with this same material), so the camera only has to pull back to show the rest.
 *
 * Its colours are the real thing's: the chips' lines are finer than the light's own waves, so every
 * colour leaves them at an angle of its own. Worked out for every point from where the lights and the
 * eye are (`rainbow`); they run over the disc as either moves.
 */
import * as THREE from 'three';
import { STUDIO } from './studio.js';

const R = 0.15;             // its radius, in metres
const THICK = 0.0011;       // (a real one: 0.8 mm. A hair more, so its edge still shows on a phone)
export const TILE = 0.012;  // one chip and its share of the street between them
const NOTCH = -Math.PI / 2, NOTCH_R = 0.0042, TAU = Math.PI * 2;

const chance = (seed) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

// points round its rim, with the notch
function outline(n) {
  const pts = [], half = Math.asin(NOTCH_R / R) * 1.12;
  for (let i = 0; i <= n; i++) { const a = NOTCH + half + (TAU - 2 * half) * (i / n); pts.push([Math.cos(a) * R, Math.sin(a) * R]); }
  // (a small round bite)
  const cx = Math.cos(NOTCH) * R, cy = Math.sin(NOTCH) * R, from = NOTCH - Math.PI / 2, m = 9;
  for (let i = 1; i < m; i++) { const a = from - Math.PI * (i / m); pts.push([cx + Math.cos(a) * NOTCH_R, cy + Math.sin(a) * NOTCH_R]); }
  return pts;
}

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

// the whole disc: its two faces and its rounded rim. aKind: 0 the polished face, 1 its back, 2 the rim
function disc() {
  const P = [0, 0, 0, 0, 0, -THICK], N = [0, 0, 1, 0, 0, -1], K = [0, 1], I = [], q = outline(300), n = q.length, tuck = 0.0005;
  const put = (x, y, z, nx, ny, nz, kind) => { P.push(x, y, z); N.push(nx, ny, nz); K.push(kind); return K.length - 1; };
  // (round: up at the top, out in the middle, down below)
  const rows = q.map(([x, y]) => {
    const l = Math.hypot(x, y), a = x * (1 - tuck / l), b = y * (1 - tuck / l), u = x / R, v = y / R;
    return [put(a, b, 0, 0, 0, 1, 0), put(a, b, -THICK, 0, 0, -1, 1), put(a, b, 0, u * 0.5, v * 0.5, 0.86, 2), put(x, y, -THICK / 2, u, v, 0, 2), put(a, b, -THICK, u * 0.5, v * 0.5, -0.86, 2)];
  });
  for (let i = 0; i < n; i++) { const a = rows[i], b = rows[(i + 1) % n]; I.push(0, a[0], b[0], 1, b[1], a[1], a[2], a[3], b[2], b[2], a[3], b[3], a[3], a[4], b[3], b[3], a[4], b[4]); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('aKind', new THREE.Float32BufferAttribute(K, 1)); g.setIndex(I);
  return g;
}

const VERT = /* glsl */ `
attribute float aKind;
varying vec3 vP, vN, vT, vO, vH;   // (vO: outwards from its middle; vH: where on the disc, and which kind of face)
void main() {
  vH = vec3(position.xy, aKind);
  vec4 w = modelMatrix * vec4(position, 1.0);
  vP = w.xyz; vN = mat3(modelMatrix) * normal; vT = mat3(modelMatrix) * vec3(1.0, 0.0, 0.0); vO = mat3(modelMatrix) * vec3(position.xy, 0.0);
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const FRAG = /* glsl */ `
${STUDIO}
uniform sampler2D tChip; uniform float uBow, uLit, uDark;   // (uDark: 0 near its chips, 1 from where all of it is seen. Its edge is polished then, and past violet is black)
varying vec3 vP, vN, vT, vO, vH;
vec3 hump(vec3 x, vec3 y) { return clamp(1.0 - x * x - y, 0.0, 1.0); }
vec3 colour(float l) {   // (of light with waves this long, in thousandths of a millimetre)
  float w = clamp((l - 0.395) / 0.31, 0.0, 1.0);
  return mix(1.0, smoothstep(0.385, 0.415, l), uDark) * (hump(vec3(3.546, 2.932, 2.416) * (w - vec3(0.695, 0.492, 0.277)), vec3(0.023, 0.152, 0.526)) + hump(vec3(3.903, 3.212, 3.966) * (w - vec3(0.117, 0.868, 0.661)), vec3(0.849, 0.884, 0.739)));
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
  for (int m = 1; m <= 2; m++) {
    float q = d / float(m), z = wide * q * 0.5, w = z + all * q / len, x = u * q;
    vec3 white = vec3(0.42) * max(0.0, min(x + w, 0.705) - max(x - w, 0.395)) / w;
    s += mix(colour(x - z) + colour(x + z), white, smoothstep(0.05, 0.25, w - z)) * (m == 1 ? 0.5 : 0.24);
  }
  return lE[i] * s * exp(-off * off * 26.0) * c;
}
// its polished edge is round, and thinner than a pixel: each light draws one line there, as long as the light is wide, where the edge faces halfway to it
vec3 polished(vec3 v) {
  vec3 o = normalize(vO), t = normalize(cross(o, vN)), c = vec3(0.022);
  for (int i = 0; i < 3; i++) {
    vec3 l = lC[i] - vP; float d = length(l); vec3 h = normalize(l / d + v); float a = dot(h, t) / (0.05 + 0.35 * (length(lU[i]) + length(lV[i])) / d);
    c += lE[i] * exp(-a * a) * smoothstep(-0.02, 0.12, dot(h, o)) * 0.12;
  }
  return min(c, vec3(0.42));
}
void main() {
  vec3 v = normalize(cameraPosition - vP);
  vec3 n = normalize(vN), tx = normalize(vT), ty = cross(n, tx), c; int kind = int(vH.z + 0.5);
  if (kind == 0) {
    vec2 g = vH.xy / TILE + 0.5, gx = dFdx(g), gy = dFdy(g); float px = max(length(gx), length(gy));
    vec3 chip = textureGrad(tChip, g, gx, gy).rgb;
    // the finest lines, once the camera is near enough to tell them apart
    float far = length(vH.xy), rim = smoothstep(RADIUS - 0.0019, RADIUS - 0.0023, far);
    float fine = smoothstep(0.0011, 0.0003, px), rows = chip.b > 0.5 ? g.y : g.x;
    chip.r *= 1.0 + fine * 0.35 * (smoothstep(0.25, 0.4, abs(fract(rows * 640.0) - 0.5)) - 0.45) * step(0.3, chip.b);
    // (a disc this thin is never quite flat)
    vec3 nb = normalize(n + (tx * vH.x + ty * vH.y) / RADIUS * uBow);
    float cosv = max(0.0, dot(n, v)), F = 0.34 + 0.66 * pow(1.0 - cosv, 5.0);
    vec3 r = reflect(-v, nb);
    // what the polished silicon mirrors, tinted by the coats on it
    float tone = mix(0.62, chip.r, rim);
    vec3 film = 0.5 + 0.5 * cos(6.2832 * (chip.g * 1.7 * (0.75 + 0.25 * cosv) + vec3(0.02, 0.36, 0.70)));
    vec3 tint = mix(vec3(1.0), 0.55 + 0.75 * film, 0.62 * rim);
    c = mirrored(vP, r, vec2(0.03)) * F * (0.22 + 1.05 * tone) * tint;
    // and the rainbows: the memory's even fields have the strongest
    float dx = mix(1.05, 1.75, chip.b), dy = mix(1.35, 2.1, chip.g), power = 1.12 * rim * (0.12 + chip.b) * (0.25 + tone);
    vec3 pr = vec3(0.0);
    for (int i = 0; i < 3; i++) pr += rainbow(i, vP, nb, v, tx, ty, dx) + 0.8 * rainbow(i, vP, nb, v, ty, tx, dy);
    c += pr * power;
    // (a little of everything is scattered, so no chip is ever quite black)
    c += (falls(0, vP, n) * lE[0] + falls(1, vP, n) * lE[1]) * (0.014 + 0.05 * tone * tone) * mix(vec3(0.92, 0.95, 1.0), film, 0.35);
    // its rounded edge, a hair wide: drawn here as well, as wide as a pixel at least, so that it never breaks up into dots
    float hair = fwidth(far), edge = smoothstep(RADIUS - 0.0009 - hair * 2.2, RADIUS - 0.0008 - hair * 0.6, far);
    if (edge > 0.0) { vec3 o = normalize(n * 0.75 + (tx * vH.x + ty * vH.y) / far); // (never very bright: a dot of it would show as a white one)
      c = mix(min(c, mix(vec3(9.0), vec3(0.45), edge)), clamp((mirrored(vP, reflect(-v, o), vec2(0.30)) + 0.05) * 0.55, vec3(0.0), vec3(0.30)), edge); if (uDark > 0.0) c = mix(c, polished(v), edge * uDark); }
    c *= uLit;
  } else {
    vec3 al = kind == 2 ? vec3(0.42, 0.43, 0.45) : vec3(0.24, 0.245, 0.255), r = reflect(-v, n); float F = pow(1.0 - max(0.0, dot(n, v)), 5.0);
    c = mirrored(vP, r, vec2(kind == 2 ? 0.22 : 0.32)) * mix(al * 0.8, vec3(1.0), F * 0.5);
    if (kind == 2) c = mix(min(c + 0.02, vec3(0.30)), polished(v), uDark); else for (int i = 0; i < 3; i++) c += falls(i, vP, n) * lE[i] * al * 0.3;
    c *= uLit;
  }
  gl_FragColor = vec4(c, 1.0);
}`;

export async function buildWafer({ studio, coarse, pause }) {
  const chip = await paintChip(coarse ? 1024 : 2048, pause);
  const U = { ...studio.U, tChip: { value: chip }, uBow: { value: 0.035 }, uLit: { value: 1 }, uDark: { value: 0 } };
  const mat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide,
    defines: { TILE: TILE.toFixed(4), RADIUS: R.toFixed(3) } });
  const mesh = new THREE.Mesh(disc(), mat);
  mesh.frustumCulled = mesh.matrixAutoUpdate = false;
  function place(pose) { mesh.matrix.copy(pose); mesh.matrixWorldNeedsUpdate = true; }
  return { mesh, U, place, mat };
}
