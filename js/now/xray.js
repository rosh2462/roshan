/* Chapter 06's headset, and what it has inside.
 *
 *   it stands in the dark, solid and white, as the site's opening left it
 *   its shell clears to glass, softly from one side to the other, and one thing is lit in there: the main chip
 *   (js/now/chip.js). The board round it, the memory and the cameras stay nearly black
 *
 * The model is the same Quest 3 the site opens with; everything inside is made here, and lit by the
 * same three lights as the rest of the chapter (js/now/studio.js).
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { bakeEnvironment } from '../lab/compile.js';
import { unpackModel } from '../opening/unpack.js';
import { STUDIO } from './studio.js';
import { PACK } from './chip.js';
import { TAU, Q, flat, round, wall, over, shapes } from './shapes.js';
import { outline } from './outline.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.min(1, Math.max(0, x)), lerp = (a, b, t) => a + (b - a) * t;
const chance = (seed) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const SOFT = 0.075;   // how wide the stretch is over which the shell clears
// the three windows in the visor: where the middle of each is, and how it leans (the model's own are plain black, with corners)
const WINDOWS = [[-0.0316, 0.12389, -0.036], [0.0001, 0.12592, 0], [0.0317, 0.12390, 0.036]], WINDOW_Y = -0.0229, DOWN = 0.310;

// where things are on the board, in metres from its middle (x to the right, y up)
const A = 0.0690, B = 0.0372;                                         // half its width and height
const SOC = [0, 0.0085];                                              // the main chip
const MEMORY = [[-0.0245, 0.0085], [0.0245, 0.0085]], CANS = [[-0.0470, 0.0070, 0.0185, 0.0235], [0.0470, 0.0070, 0.0185, 0.0235]];
const EYES = [-0.032, 0, 0.032];

/* ---- the board, painted: gold (red), how bright its lacquer is (green) ---- */
async function paintBoard(W, pause) {
  const H = Math.round(W * B / A), cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d', { alpha: false }), r = chance(90211), k = W / (2 * A);
  const X = (x) => (x + A) * k, Y = (y) => (B - y) * k, ink = (gold, tone) => { g.fillStyle = g.strokeStyle = `rgb(${(gold * 255) | 0},${(tone * 255) | 0},0)`; };
  ink(0, 0.30); g.fillRect(0, 0, W, H);
  // copper under the lacquer: large quiet fields first
  for (let i = 0; i < 26; i++) { ink(0, 0.36 + 0.12 * r()); const w = 0.006 + r() * 0.024, h = 0.004 + r() * 0.014; g.fillRect(X((r() - 0.5) * 2 * A), Y((r() - 0.5) * 2 * B), w * k, h * k); }
  await pause();
  // a bundle of tracks: straight, over at 45 degrees, and straight on, side by side all the way
  const bundle = (x0, y0, x1, y1, n, pitch, upright = false, gold = 0.34) => {
    ink(gold, 0.62); g.lineWidth = Math.max(1, pitch * 0.46 * k); g.lineJoin = 'round';
    for (let i = 0; i < n; i++) {
      const o = (i - (n - 1) / 2) * pitch;
      let a = [x0, y0], b = [x1, y1]; if (upright) { a = [y0, x0]; b = [y1, x1]; }
      const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.abs(dy), sx = Math.sign(dx) || 1, sy = Math.sign(dy) || 1, half = (Math.abs(dx) - d) / 2;
      if (half < 0) continue;
      const shift = -sx * sy * o * 0.4142, pts = [[a[0], a[1] + o], [a[0] + sx * half + shift, a[1] + o], [a[0] + sx * (half + d) + shift, b[1] + o], [b[0], b[1] + o]];
      g.beginPath(); pts.forEach(([u, v], j) => { const [x, y] = upright ? [v, u] : [u, v]; if (j) g.lineTo(X(x), Y(y)); else g.moveTo(X(x), Y(y)); }); g.stroke();
      for (const [u, v] of [pts[0], pts[3]]) { const [x, y] = upright ? [v, u] : [u, v]; ink(0.95, 0.5); g.beginPath(); g.arc(X(x), Y(y), Math.max(1.2, pitch * 0.42 * k), 0, TAU); g.fill(); ink(gold, 0.62); }
    }
  };
  const s = PACK / 2;
  for (const d of [-1, 1]) {
    bundle(d * (s - 0.001), 0.0125, d * 0.0560, 0.0215, 16, 0.00036); bundle(d * (s - 0.001), 0.0030, d * 0.0600, -0.0065, 18, 0.00036);
    bundle(d * (s - 0.001), 0.0085, d * 0.0185, 0.0085, 26, 0.00040);
    bundle(d * 0.0040, SOC[1] - s, d * 0.0290, -0.0135, 14, 0.00036, false); bundle(d * 0.0180, 0.0180, d * 0.0330, 0.0305, 12, 0.00036);
    bundle(-0.0050, d * 0.0075, -0.0130, d * 0.0310, 11, 0.00036, true); bundle(d * 0.0340, -0.0225, d * 0.0560, -0.0135, 10, 0.00036);
    bundle(d * 0.0090, -0.0235, d * 0.0240, -0.0225, 9, 0.00036); bundle(d * 0.0460, -0.0060, d * 0.0620, -0.0020, 9, 0.00036);
    await pause();
  }
  bundle(0.0205, 0.0060, 0.0300, 0.0000, 13, 0.00036, true); bundle(-0.0050, 0.0045, -0.0170, 0.0010, 13, 0.00036, true);
  // where the tracks go down to the next layer, and bare gold where something is soldered on
  for (let i = 0; i < W * 0.42; i++) { const x = (r() - 0.5) * 2 * A, y = (r() - 0.5) * 2 * B, q = 0.00010 + r() * 0.00012; ink(0.75, 0.5); g.beginPath(); g.arc(X(x), Y(y), Math.max(0.9, q * k), 0, TAU); g.fill(); ink(0, 0.2); g.beginPath(); g.arc(X(x), Y(y), Math.max(0.4, q * 0.45 * k), 0, TAU); g.fill(); }
  await pause();
  const pads = (x, y, w, h, nx, ny, f = 0.6) => { ink(1, 0.5); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) g.fillRect(X(x + (i + (1 - f) / 2) * w / nx), Y(y - (j + (1 - f) / 2) * h / ny), Math.max(1, w / nx * f * k), Math.max(1, h / ny * f * k)); };
  for (const d of [-1, 1]) { pads(d * 0.0150 - 0.004, 0.0335, 0.008, 0.0016, 14, 1); pads(d * 0.0610 - 0.0012, 0.0010, 0.0024, 0.0100, 1, 12); pads(d * 0.0470 - 0.0035, -0.0115, 0.007, 0.0030, 8, 3); pads(d * 0.0165 - 0.003, -0.0065, 0.006, 0.0040, 6, 4); }
  // round the shields and the cameras runs a strip of bare gold
  g.lineWidth = 0.0009 * k; ink(1, 0.5);
  for (const [x, y, w, h] of CANS) g.strokeRect(X(x - w / 2 - 0.0004), Y(y + h / 2 + 0.0004), (w + 0.0008) * k, (h + 0.0008) * k);
  for (const x of EYES) { g.beginPath(); g.arc(X(x), Y(-0.0168), 0.0074 * k, Math.PI, TAU); g.arc(X(x), Y(-0.0276), 0.0074 * k, 0, Math.PI); g.closePath(); g.stroke(); }
  const t = new THREE.CanvasTexture(cv); t.anisotropy = 8;
  return t;
}

/* ---- what stands on it. Of what: 0 the board, 1 black moulding, 2 satin tin, 3 gold, 4 ceramic,
   5 glass, 6 black plastic, 7 solder, 8 a flat amber cable ---- */
function parts() {
  const s = shapes(), { lathe, slab, pull, ribbon } = s, r = chance(5113);
  // (y of these shapes is the height over the board; z runs down it)
  const chip = (x, y, w, h, tall, k, corner = 0.0003, edge = 0.00012, n = 3) => slab(w, h, corner, [...wall(0, tall - edge), ...over(edge, tall)], k, x, -y, n);
  const ring = []; for (let i = 0; i < 120; i++) { const a = (i / 120) * TAU, c = Math.cos(a), t = Math.sin(a), e = 2 / 2.7, x = Math.sign(c) * Math.abs(c) ** e * A, z = Math.sign(t) * Math.abs(t) ** e * B, nx = Math.sign(c) * Math.abs(c) ** (2 - e) / A, nz = Math.sign(t) * Math.abs(t) ** (2 - e) / B, l = Math.hypot(nx, nz) || 1; ring.push([x, z, nx / l, nz / l]); }
  pull(ring, [...wall(-0.0012, -0.0001), [0.0001, 0, 0.6, 0.8]], 0);
  for (const [x, y] of MEMORY) chip(x, y, 0.0125, 0.0150, 0.0011, 1, 0.0002);
  // shields of tin over what is loud
  for (const [x, y, w, h] of CANS) { chip(x, y, w, h, 0.0022, 2, 0.0012, 0.0005, 6); }
  for (const [x, y, w, h] of [[-0.0330, 0.0275, 0.0130, 0.0075], [0.0330, 0.0275, 0.0130, 0.0075], [-0.0470, -0.0130, 0.0095, 0.0070], [0.0470, -0.0130, 0.0095, 0.0070], [0, 0.0300, 0.0100, 0.0055], [-0.0160, -0.0130, 0.0060, 0.0060], [0.0160, -0.0130, 0.0060, 0.0060]]) chip(x, y, w, h, 0.0009, 1, 0.0002);
  // coils, in a row under the main chip
  for (let i = 0; i < 6; i++) chip(-0.0100 + i * 0.0040, -0.0083, 0.0031, 0.0031, 0.0017, 6, 0.0005, 0.0003);
  // plugs, with their two rows of gold pins, and the flat cables that go back to the speakers
  for (const d of [-1, 1]) {
    chip(d * 0.0150, 0.0333, 0.0110, 0.0030, 0.0012, 6, 0.0004);
    for (let i = 0; i < 16; i++) for (const y of [0.0327, 0.0339]) chip(d * 0.0150 - 0.0046 + i * 0.000613, y, 0.0003, 0.0007, 0.00145, 3, 0.00005, 0.00005, 1);
    chip(d * 0.0600, -0.0040, 0.0036, 0.0120, 0.0013, 6, 0.0004);
    const path = []; for (let i = 0; i <= 14; i++) { const a = (i / 14) * Q * 1.15; path.push([d * (0.0605 + Math.sin(a) * 0.0085), 0.0020 - (1 - Math.cos(a)) * 0.0085]); } path.push([d * 0.0705, -0.0230]);
    ribbon([[d * 0.0585, 0.0020], ...path], -0.0010 + 0.0002, 0.0088, 8);
  }
  // the cameras, two in each window of the visor
  for (const x of EYES) {
    slab(0.0140, 0.0248, 0.0070, [...wall(0, 0.0026), ...over(0.0006, 0.0032)], 6, x, 0.0222, 10);
    for (const y of [-0.0165, -0.0279]) {
      lathe([...flat([0.0052, 0.0030], [0.0052, 0.0060]), ...round(0.0047, 0.0060, 0.0005, 0, Q, 4), ...flat([0.0047, 0.0065], [0.0036, 0.0065]), ...flat([0.0036, 0.0065], [0.0032, 0.0056])], 2, x, -y, 40);
      lathe(round(0, 0.0056 - 0.0060, 0.0068, 0.49 * Math.PI, Math.PI / 2, 1).concat(flat([0.0034, 0.0057], [0, 0.0062])), 5, x, -y, 32);
    }
  }
  // the many small ones: a grain of ceramic between two ends of solder
  const grain = (x, y, turned, l = 0.0010, w = 0.00055) => {
    const e = l * 0.24, m = l - 2 * e, h = w * 0.95, put = (o, len, k, t) => chip(x + (turned ? 0 : o), y + (turned ? o : 0), turned ? w : len, turned ? len : w, t, k, 0.00006, 0.00005, 1);
    put(-(m + e) / 2, e, 7, h); put((m + e) / 2, e, 7, h); put(0, m, 4, h * 0.94);
  };
  for (const [x, y, nx, ny] of [[-0.0360, 0.0190, 4, 2], [0.0330, 0.0190, 4, 2], [-0.0225, -0.0050, 5, 2], [0.0180, -0.0050, 5, 2], [-0.0345, 0.0010, 2, 6], [0.0330, 0.0010, 2, 6], [-0.0570, 0.0215, 3, 3], [0.0540, 0.0215, 3, 3], [-0.0185, -0.0275, 3, 5], [0.0140, -0.0275, 3, 5], [-0.0480, -0.0230, 5, 3], [0.0430, -0.0230, 5, 3], [-0.0075, 0.0255, 7, 1], [-0.0270, -0.0110, 4, 2], [0.0220, -0.0110, 4, 2]])
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (r() > 0.14) grain(x + i * 0.0016, y - j * 0.0012, r() > 0.86);
  const g = s.done(); g.rotateX(Q);   // (stood up: its height is now towards the front, z)
  return g;
}

// a camera's own glass, q from its middle (1: its edge), seen along v: deep, with a coat that mirrors the lights small and round
const CAMERA = /* glsl */ `
vec3 camera(vec3 p, vec3 v, vec2 q) {
  float d = length(q); vec3 m = normalize(vec3(q * 0.62, 1.0)), k = normalize(vec3(-q * 0.80, 1.0));
  vec3 c = mirrored(p, reflect(-v, m), vec2(0.05)) * vec3(0.17, 0.10, 0.24) + mirrored(p, reflect(-v, k), vec2(0.12)) * vec3(0.030, 0.055, 0.040);
  c *= smoothstep(1.02, 0.90, d); c += vec3(0.010, 0.008, 0.014) * smoothstep(0.35, 0.95, d);
  return c * (1.0 - 0.75 * smoothstep(0.50, 0.46, d) * smoothstep(0.38, 0.42, d));
}`;
const VERT = 'attribute float aKind; varying vec3 vP, vN, vL; varying float vKind; void main() { vL = position; vKind = aKind; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }';
const INSIDE = /* glsl */ `
${STUDIO}
${CAMERA}
uniform sampler2D tBoard; uniform float uLit; varying vec3 vP, vN, vL; varying float vKind;
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  vec3 r = reflect(-v, n), c, matt = vec3(0.0); int kind = int(vKind + 0.5);
  for (int i = 0; i < 3; i++) matt += falls(i, vP, n) * lE[i]; matt += room(n) * 2.0;
  float F = 0.045 + 0.955 * pow(1.0 - max(0.0, dot(n, v)), 5.0), low = smoothstep(0.0, 0.0012, vL.z), up = step(0.7, n.z);
  if (kind == 0) {
    // lacquer over copper; where the lacquer is left out, gold
    vec3 t = texture2D(tBoard, vec2(vL.x / ${(2 * A).toFixed(4)} + 0.5, vL.y / ${(2 * B).toFixed(4)} + 0.5)).rgb; float bare = smoothstep(0.55, 0.85, t.r) * up;
    c = matt * mix(vec3(0.026, 0.030, 0.033) * (0.3 + 1.6 * t.g), vec3(0.44, 0.25, 0.090), smoothstep(0.1, 0.4, t.r) * 0.62) + mirrored(vP, r, vec2(0.10)) * F * 0.7;
    c = mix(c, mirrored(vP, r, vec2(0.20)) * vec3(1.0, 0.70, 0.34) * 0.75 + matt * vec3(0.34, 0.20, 0.07), bare);
  } else if (kind == 1) c = matt * vec3(0.022, 0.0225, 0.024) + mirrored(vP, r, vec2(0.34)) * (F * 0.7 + 0.012);
  else if (kind == 2) {
    // (the shields: drawn from sheet, with a step near the edge and a few rows of holes)
    vec2 q = vec2(abs(vL.x) - ${CANS[1][0].toFixed(4)}, vL.y - ${CANS[1][1].toFixed(4)}), g = abs(q) - vec2(${(CANS[1][2] / 2).toFixed(5)}, ${(CANS[1][3] / 2).toFixed(5)}), h = q / 0.0029; float e = max(g.x, g.y), px = fwidth(e), tin = step(e, 0.0) * step(0.0018, vL.z) * up, hole = 0.0;
    vec3 m = n;
    if (tin > 0.5) {
      m = normalize(n + (g.x > g.y ? vec3(sign(q.x), 0.0, 0.0) : vec3(0.0, sign(q.y), 0.0)) * smoothstep(0.0004 + px, 0.0, abs(e + 0.0019)) * 0.55);
      vec2 o = floor(h + 0.5); hole = step(abs(o.x), 2.1) * step(abs(o.y), 2.1) * smoothstep(0.17 + px / 0.0029, 0.17 - px / 0.0029, length(h - o));
    }
    c = (mirrored(vP, reflect(-v, m), vec2(0.24)) * mix(0.52, 0.30, tin) + matt * mix(0.16, 0.12, tin)) * vec3(1.0, 1.0, 0.985) * (1.0 - 0.93 * hole);
  }
  else if (kind == 3) c = mirrored(vP, r, vec2(0.16)) * vec3(1.0, 0.71, 0.34) * 0.9 + matt * vec3(0.32, 0.19, 0.07);
  else if (kind == 4) c = matt * vec3(0.33, 0.235, 0.15) + mirrored(vP, r, vec2(0.22)) * F * 0.6;
  else if (kind == 5) c = camera(vP, v, vec2(vL.x - 0.032 * floor(vL.x / 0.032 + 0.5), abs(vL.y + 0.0222) - 0.0057) / 0.0034);
  else if (kind == 6) c = matt * vec3(0.016, 0.0165, 0.018) + mirrored(vP, r, vec2(0.22)) * F * 0.8;
  else if (kind == 7) c = mirrored(vP, r, vec2(0.20)) * vec3(0.66, 0.66, 0.64) + matt * 0.12;
  else { float l = abs(fract(vL.y / 0.00062) - 0.5), w = fwidth(vL.y / 0.00062); c = matt * mix(vec3(0.30, 0.150, 0.030), vec3(0.62, 0.36, 0.11), smoothstep(0.22 + w, 0.22 - w, l) * (1.0 - smoothstep(0.4, 1.2, w))) + mirrored(vP, r, vec2(0.08)) * F * 1.2; }
  c *= mix(0.55, 1.0, max(low, up)) * uLit * 2.6;   // (it is lit from close by, more than what stands in the studio)
  c /= 1.0 + 0.35 * max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(c, 1.0);
}`;
// how solid the shell still is, so far (s) ahead of where it is all glass
const CLEARS = `float clears(float s) { return smoothstep(0.0, ${SOFT.toFixed(3)}, s); }`;
/* The light comes over it with an edge, as when a flag is drawn off a lamp: how much of each of the three a point has got
   (the two that draw its outline run ahead of the large soft one that fills it). */
const COMES = /* glsl */ `
uniform vec4 uFlag; uniform vec3 uAhead; uniform float uEdge;
vec3 comes(vec3 p) { return smoothstep(vec3(-uEdge), vec3(uEdge), uFlag.w + uAhead - dot(p, uFlag.xyz)); }
vec3 shines(vec3 p, vec3 r, vec2 rough, vec3 on) { return lamp(0, p, r, rough) * on.x + lamp(1, p, r, rough) * on.y + lamp(2, p, r, rough) * on.z + room(r) * on.y; }`;
/* A window of the visor: black glass, with two cameras a little way behind it. */
const PANE = /* glsl */ `
${STUDIO}
${CAMERA}
${COMES}
uniform float uScan, uBoxes; uniform vec3 uScanAx; varying vec3 vP, vN, vL, vE;
${CLEARS}
void main() {
  float s = dot(vP, uScanAx) - uScan; if (s <= 0.0) discard;
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN), r = reflect(-v, n); float F = 0.045 + 0.955 * pow(1.0 - max(0.0, dot(n, v)), 5.0);
  vec2 q = vL.xy - vE.xy / vE.z * 0.0022; q.y = abs(q.y) - 0.0057; q /= 0.0044; float d = length(q);
  vec3 c = vec3(0.0025) + uBoxes * (d < 0.80 ? camera(vP, v, q / 0.80) * 1.3
    : (mirrored(vP, reflect(-v, normalize(vec3(q / d * (d < 0.92 ? -0.5 : 0.45), 1.0))), vec2(0.35)) * 0.045 + 0.004) * smoothstep(1.03, 0.99, d));
  vec3 on = comes(vP); c = c * on.y + shines(vP, r, vec2(0.015 + min(0.6, length(fwidth(n)))), on) * F * 1.4 * uBoxes;
  gl_FragColor = vec4(c, clears(s));
}`;
/* The shell, clear: only its shine, and its edges, over what is behind it. */
const SHELL = /* glsl */ `
${STUDIO}
uniform float uScan, uClear; uniform vec3 uScanAx; varying vec3 vP, vN;
${CLEARS}
void main() {
  float k = 1.0 - clears(dot(vP, uScanAx) - uScan); if (k <= 0.0) discard;
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  float e = 1.0 - max(0.0, dot(n, v)), F = 0.035 + 0.965 * e * e * e * e * e;
  vec3 c = mirrored(vP, reflect(-v, n), vec2(0.10)) * F * 0.55 + vec3(0.92, 0.95, 1.0) * 0.085 * e * e * e;
  gl_FragColor = vec4(c * uClear * k, 1.0);
}`;

export async function buildXray({ quest, renderer, pause, coarse, studio, chip }) {
  const group = new THREE.Group();
  // (how far it has cleared, and which way that goes; how strong the clear shell and the studio's lights are; how much light the board gets)
  const U = { uFlag: { value: new THREE.Vector4(1, 0, 0, 9) }, uAhead: { value: V(0, 0, 0) }, uEdge: { value: 1 }, uScan: { value: -1 }, uScanAx: { value: V(1, 0.16, 0.06).normalize() }, uClear: { value: 1 }, uBoxes: { value: 0 }, uLit: { value: 1 } };

  /* ---------------- the headset: the same model the site opens with, centred ---------------- */
  const glb = unpackModel(quest); await pause();
  const q3 = await new Promise((res, rej) => new GLTFLoader().parse(glb, '', (g) => res(g.scene), rej));
  await pause();
  q3.updateMatrixWorld(true);
  const meshes = [];
  q3.traverse((o) => { if (o.isMesh) meshes.push(o); });
  const box = new THREE.Box3().setFromObject(q3), c0 = box.getCenter(V(0, 0, 0)), p = V(0, 0, 0);
  q3.position.sub(c0); q3.updateMatrixWorld(true);
  box.translate(c0.clone().negate());
  const size = box.getSize(V(0, 0, 0));
  // the front body alone (the visor, without the strap): where the inside is laid out
  let zFront = -1e9; const vb = new THREE.Box3();
  const each = (step, f) => { for (const m of meshes) { const a = m.geometry.attributes.position; for (let i = 0; i < a.count; i += step) f(p.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld)); } };
  each(7, (v) => { zFront = Math.max(zFront, v.z); });
  each(3, (v) => { if (v.z > zFront - 0.030 && v.y < 0.012 && Math.abs(v.x) < 0.0835) vb.expandByPoint(v); });
  const VC = vb.getCenter(V(0, 0, 0));
  await pause();

  // the shell, clear
  const shellMat = new THREE.ShaderMaterial({ uniforms: { ...studio.U, ...U }, vertexShader: 'varying vec3 vP, vN; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: SHELL, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: coarse ? THREE.FrontSide : THREE.DoubleSide });
  const shell = new THREE.Group();
  for (const m of meshes) { const s = new THREE.Mesh(m.geometry, shellMat); m.matrixWorld.decompose(s.position, s.quaternion, s.scale); s.renderOrder = 5; shell.add(s); }
  group.add(shell);

  /* ---------------- the headset as it was first seen: solid, in its studio light ----------------
   * Its own materials, lit by the studio's soft boxes. */
  await pause(true);
  const envTex = await bakeEnvironment(renderer, new RoomEnvironment(), 0.04);
  await pause();
  const seen = new Set();
  for (const m of meshes) {
    const mat = m.material; if (seen.has(mat)) continue; seen.add(mat);
    mat.transparent = true;
    mat.envMap = envTex; mat.envMapIntensity = 0;
    if (mat.roughness !== undefined) mat.roughness = Math.max(mat.roughness, 0.42);
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, studio.U, U);
      sh.vertexShader = sh.vertexShader.replace('void main() {', 'varying vec3 vScW;\nvoid main() {')
        .replace('#include <project_vertex>', '#include <project_vertex>\n  vScW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('void main() {', `${STUDIO}${COMES}
        uniform float uScan, uBoxes; uniform vec3 uScanAx; varying vec3 vScW;
        ${CLEARS}
        void main() {
          float scS = dot(vScW, uScanAx) - uScan; if (scS <= 0.0) discard;`)
        .replace('#include <opaque_fragment>', `vec3 scN = inverseTransformDirection(normal, viewMatrix), scV = normalize(cameraPosition - vScW), scF = material.specularColor + (1.0 - material.specularColor) * pow(1.0 - max(0.0, dot(scN, scV)), 5.0) * 0.6;
          // the studio's three soft boxes, as they fall on it and as it mirrors them
          vec3 scOn = comes(vScW), scL = shines(vScW, reflect(-scV, scN), vec2(material.roughness * material.roughness * 0.9 + 0.04), scOn) * scF;
          for (int i = 0; i < 3; i++) scL += material.diffuseColor * lE[i] * falls(i, vScW, scN) * scOn[i];
          outgoingLight = outgoingLight * scOn.y + scL * uBoxes;
          diffuseColor.a = clears(scS);
          #include <opaque_fragment>`);
    };
    mat.customProgramCacheKey = () => 'now-headset';
  }
  group.add(q3);
  // (while it clears, only what is outermost of it may show: its depth is drawn first, then its colour)
  const under = new THREE.MeshBasicMaterial({ colorWrite: false, transparent: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 });
  under.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('void main() {', 'varying vec3 vScW;\nvoid main() {').replace('#include <project_vertex>', '#include <project_vertex>\n  vScW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('void main() {', 'uniform float uScan; uniform vec3 uScanAx; varying vec3 vScW;\nvoid main() {\n  if (dot(vScW, uScanAx) - uScan <= 0.0) discard;');
  };
  const outer = new THREE.Group(); group.add(outer);
  for (const m of meshes) { m.renderOrder = 2; const u = new THREE.Mesh(m.geometry, under); m.matrixWorld.decompose(u.position, u.quaternion, u.scale); u.renderOrder = 1; outer.add(u); }
  const pane = shapes(); pane.slab(0.0139, 0.0287, 0.00694, [...wall(-0.0010, 0.0002), ...over(0.0003, 0.0005)], 0, 0, 0, 18);
  const paneGeo = pane.done(); paneGeo.rotateX(Q);
  const paneMat = new THREE.ShaderMaterial({ uniforms: { ...studio.U, ...U }, fragmentShader: PANE, transparent: true,
    vertexShader: 'varying vec3 vP, vN, vL, vE; void main() { vL = position; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; vE = transpose(mat3(modelMatrix)) * (cameraPosition - vP); gl_Position = projectionMatrix * viewMatrix * w; }' });
  const panes = new THREE.Group(); group.add(panes);
  for (const [x, z, turn] of WINDOWS) { const m = new THREE.Mesh(paneGeo, paneMat); m.position.set(VC.x + x, VC.y + WINDOW_Y, z); m.rotation.set(DOWN, turn, 0, 'YXZ'); m.renderOrder = 3; panes.add(m); }
  // (a little light from everywhere; the rest is the studio's)
  const lights = new THREE.Group(), dim = [];
  group.add(lights);
  const add = (l, power) => { dim.push([l, power]); lights.add(l); };
  add(new THREE.HemisphereLight(0xe9edf2, 0x1a1813, 1), 0.035);

  /* ---------------- the inside ---------------- */
  const inside = new THREE.Group(); inside.position.set(VC.x, VC.y, zFront - 0.0225); group.add(inside);
  const tBoard = await paintBoard(coarse ? 2048 : 3072, pause); await pause();
  const mat = new THREE.ShaderMaterial({ uniforms: { ...studio.U, tBoard: { value: tBoard }, uLit: U.uLit }, vertexShader: VERT, fragmentShader: INSIDE, side: THREE.DoubleSide });
  const stuff = new THREE.Mesh(parts(), mat); stuff.frustumCulled = false; inside.add(stuff);
  // the main chip: SOCW is the middle of its face
  const SOCW = V(VC.x + SOC[0], VC.y + SOC[1], inside.position.z + 0.0018);
  chip.mesh.position.copy(SOCW); group.add(chip.mesh);
  await pause();

  /* its light comes over it from one side to the other (0..1): along the picture on a wide screen, down it on an
     upright one, in both a little aslant; `u` and `v` are those two ways in the world */
  const along = V(1, 0, 0), ends = { from: -0.11, to: 0.11 }, AHEAD = [0.045, 0, 0.035], EDGE = 0.026;   // (in metres)
  U.uAhead.value.set(...AHEAD); U.uEdge.value = EDGE;
  const first = () => ends.from - AHEAD[0] - EDGE, last = () => ends.to + EDGE;
  function light(on) { U.uFlag.value.set(along.x, along.y, along.z, on >= 1 ? 9 : lerp(first(), last(), on)); }
  // how white it is, at each of its corners
  let tint = null;
  function tones() {
    const { geometry: g, material: { map } } = meshes[0], uv = g.attributes.uv, side = 256, cv = document.createElement('canvas'); cv.width = cv.height = side;
    const c = cv.getContext('2d', { willReadFrequently: true }); c.drawImage(map.image, 0, 0, side, side);
    const d = c.getImageData(0, 0, side, side).data, at = (x) => Math.min(side - 1, Math.floor((x - Math.floor(x)) * side)), out = new Float32Array(uv.count);
    for (let i = 0; i < uv.count; i++) { const k = (at(map.flipY ? 1 - uv.getY(i) : uv.getY(i)) * side + at(uv.getX(i))) * 4; out[i] = Math.min(1, (d[k] + d[k + 1] + d[k + 2]) / 690); }
    return out;
  }
  // where the star dust lands on it, and when the light is there (js/dust)
  function points(camera, W, H) {
    along.setFromMatrixColumn(camera.matrixWorld, 0).multiplyScalar(W < H ? 0.30 : 1).addScaledVector(V(0, -1, 0), W < H ? 1 : 0.16).normalize();
    try { tint ||= tones(); } catch { /* (all of it the same, then) */ }
    const { at, when } = outline({ mesh: meshes[0], tint, camera, W, H, along, count: W < H && W < 600 ? 1400 : 2000 });
    if (!when.length) return null;
    ends.from = when[0]; ends.to = when[when.length - 1];
    for (let i = 0; i < when.length; i++) when[i] = clamp((when[i] - first()) / (last() - first()));
    return { at, when };
  }

  /* how far it has cleared (0..1), how much of the clear shell is there, how much light the board gets, and the
     chip (which stays when all the rest of it has gone) */
  const from = -size.x * 0.62 - SOFT, to = size.x * 0.62;
  function update(scan, clear, board, lit, frame = 1) {
    U.uScan.value = scan <= 0 ? -1 : from + (to - from) * scan; U.uClear.value = clear; U.uBoxes.value = 1; U.uLit.value = board; chip.U.uLit.value = lit; chip.U.uFrame.value = frame;
    q3.visible = panes.visible = scan < 1; outer.visible = scan > 0 && scan < 1;
    shell.visible = scan > 0 && clear > 0.002; inside.visible = scan > 0 && board > 0.002; chip.mesh.visible = scan > 0;
    for (const [l, k] of dim) l.intensity = k;
    for (const m of seen) { m.envMapIntensity = 0.12; m.depthWrite = !outer.visible; }   // (or the clear shell would be lost behind it here and there)
  }
  function showAll() { q3.visible = panes.visible = outer.visible = shell.visible = inside.visible = chip.mesh.visible = true; }
  // (the card drew the reflections itself: after lost graphics they have to be drawn again)
  const relight = async () => { const t = await bakeEnvironment(renderer, new RoomEnvironment(), 0.04); for (const m of seen) m.envMap = t; };
  return { relight, group, update, light, points, showAll, U, SOCW, q3, panes };
}
