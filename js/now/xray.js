/* Chapter 06's way in: what a VR headset has inside.
 *
 *   it stands in the dark, and is lit by a tall lamp that stood in front of it and moves aside
 *   a thin line of light goes across it, and behind that line its shell is clear glass: the board, the
 *   memory, the cameras, and in the middle of it all the main chip           "Inside, it runs on chips."
 *   the camera dives into that chip until it fills the picture; and it is one of the hundreds on the
 *   wafer of js/now/wafer.js, drawn with the wafer's own material, so there is nothing to cut to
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
import { TILE } from './wafer.js';
import { TAU, Q, flat, round, wall, over, shapes } from './shapes.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const chance = (seed) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const LINE = 'vec3(1.0, 0.93, 0.80)';
// the three windows in the visor: where the middle of each is, and how it leans (the model's own are plain black, with corners)
const WINDOWS = [[-0.0316, 0.12389, -0.036], [0.0001, 0.12592, 0], [0.0317, 0.12390, 0.036]], WINDOW_Y = -0.0229, DOWN = 0.310;

// where things are on the board, in metres from its middle (x to the right, y up)
const A = 0.0690, B = 0.0372;                                         // half its width and height
const SOC = [0, 0.0085], PACK = 0.0250;                               // the main chip, and the piece it sits on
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
   5 glass, 6 black plastic, 7 solder, 8 a flat amber cable, 9 what the main chip sits on ---- */
function parts() {
  const s = shapes(), { lathe, slab, pull, ribbon } = s, r = chance(5113);
  // (y of these shapes is the height over the board; z runs down it)
  const chip = (x, y, w, h, tall, k, corner = 0.0003, edge = 0.00012, n = 3) => slab(w, h, corner, [...wall(0, tall - edge), ...over(edge, tall)], k, x, -y, n);
  const ring = []; for (let i = 0; i < 120; i++) { const a = (i / 120) * TAU, c = Math.cos(a), t = Math.sin(a), e = 2 / 2.7, x = Math.sign(c) * Math.abs(c) ** e * A, z = Math.sign(t) * Math.abs(t) ** e * B, nx = Math.sign(c) * Math.abs(c) ** (2 - e) / A, nz = Math.sign(t) * Math.abs(t) ** (2 - e) / B, l = Math.hypot(nx, nz) || 1; ring.push([x, z, nx / l, nz / l]); }
  pull(ring, [...wall(-0.0012, -0.0001), [0.0001, 0, 0.6, 0.8]], 0);
  // the main chip's own piece, with a frame of tin round it
  chip(...SOC, PACK, PACK, 0.0010, 9, 0.0006);
  const f = PACK / 2 + 0.0004;
  for (const [x, y, w, h] of [[0, f, PACK + 0.0024, 0.0008], [0, -f, PACK + 0.0024, 0.0008], [f, 0, 0.0008, PACK], [-f, 0, 0.0008, PACK]]) chip(SOC[0] + x, SOC[1] + y, w, h, 0.0013, 2, 0.0002, 0.0001, 2);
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
  for (const d of [-1, 1]) for (let i = 0; i < 9; i++) { if (Math.abs(i - 4) < 4) grain(d * (PACK / 2 - 0.0014), SOC[1] - 0.0088 + i * 0.0022, true); grain(-0.0088 + i * 0.0022, SOC[1] + d * (PACK / 2 - 0.0014), false); }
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
  else if (kind == 8) { float l = abs(fract(vL.y / 0.00062) - 0.5), w = fwidth(vL.y / 0.00062); c = matt * mix(vec3(0.30, 0.150, 0.030), vec3(0.62, 0.36, 0.11), smoothstep(0.22 + w, 0.22 - w, l) * (1.0 - smoothstep(0.4, 1.2, w))) + mirrored(vP, r, vec2(0.08)) * F * 1.2; }
  else {
    // the piece the main chip sits on: dark green laminate, with a fine field of gold round the chip
    vec2 q = vL.xy - vec2(${SOC[0].toFixed(4)}, ${SOC[1].toFixed(4)}), g = q / 0.00046; float px = length(fwidth(g)), d = length(fract(g) - 0.5), m = max(abs(q.x), abs(q.y));
    float dot_ = smoothstep(0.27 + px * 0.7, 0.27 - px * 0.7, d) * smoothstep(1.4, 0.5, px) * step(0.0068, m) * step(m, 0.0098) * up;
    c = matt * vec3(0.012, 0.030, 0.024) + mirrored(vP, r, vec2(0.12)) * F;
    c = mix(c, mirrored(vP, r, vec2(0.20)) * vec3(1.0, 0.70, 0.34) * 0.8 + matt * vec3(0.32, 0.19, 0.07), dot_);
    c *= 1.0 - 0.7 * smoothstep(0.0016, 0.0, m - ${(TILE / 2).toFixed(4)});
  }
  c *= mix(0.55, 1.0, max(low, up)) * uLit * 2.6;   // (it is lit from close by, more than what stands in the studio)
  c /= 1.0 + 0.35 * max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(c, 1.0);
}`;
/* A window of the visor: black glass, with two cameras a little way behind it. */
const PANE = /* glsl */ `
${STUDIO}
${CAMERA}
uniform float uScan, uLamp, uBoxes; uniform vec3 uScanAx, uLampA, uLampB; varying vec3 vP, vN, vL, vE;
void main() {
  if (dot(vP, uScanAx) < uScan) discard;
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN), r = reflect(-v, n); float F = 0.045 + 0.955 * pow(1.0 - max(0.0, dot(n, v)), 5.0);
  vec2 q = vL.xy - vE.xy / vE.z * 0.0022; q.y = abs(q.y) - 0.0057; q /= 0.0044; float d = length(q);
  vec3 c = vec3(0.0025) + uBoxes * (d < 0.80 ? camera(vP, v, q / 0.80) * 1.3
    : (mirrored(vP, reflect(-v, normalize(vec3(q / d * (d < 0.92 ? -0.5 : 0.45), 1.0))), vec2(0.35)) * 0.045 + 0.004) * smoothstep(1.03, 0.99, d));
  c += mirrored(vP, r, vec2(0.015 + min(0.6, length(fwidth(n))))) * F * 1.4 * uBoxes;
  // (and the tall lamp, as it goes by)
  vec3 a = uLampA - vP, ab = uLampB - uLampA; float ra = dot(r, ab), t = clamp((dot(r, a) * ra - dot(a, ab)) / max(dot(ab, ab) - ra * ra, 1e-6), 0.0, 1.0);
  c += ${LINE} * uLamp * F * 9.0 * smoothstep(0.99990, 0.99998, dot(normalize(a + ab * t), r));
  gl_FragColor = vec4(c, 1.0);
}`;
/* The shell, clear: only its shine, and its edges, over what is behind it. */
const SHELL = /* glsl */ `
${STUDIO}
uniform float uScan, uClear; uniform vec3 uScanAx; varying vec3 vP, vN;
void main() {
  float s = uScan - dot(vP, uScanAx); if (s < 0.0) discard;
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  float e = 1.0 - max(0.0, dot(n, v)), F = 0.035 + 0.965 * e * e * e * e * e;
  vec3 c = mirrored(vP, reflect(-v, n), vec2(0.10)) * F * 0.55 + vec3(0.92, 0.95, 1.0) * 0.085 * e * e * e;
  c += ${LINE} * exp(-s / max(0.06, 1.0 - abs(dot(n, uScanAx))) * 1000.0) * 0.8;
  gl_FragColor = vec4(c * uClear, 1.0);
}`;

export async function buildXray({ quest, renderer, pause, coarse, studio, wafer }) {
  const group = new THREE.Group();
  // (the lamp: its two ends, and how bright it is; the line that crosses the shell, and which way it goes)
  const U = { uLampA: { value: V(0, 0, 1) }, uLampB: { value: V(0, 1, 1) }, uLamp: { value: 0 }, uScan: { value: -1 }, uScanAx: { value: V(1, 0.16, 0.06).normalize() }, uClear: { value: 1 }, uBoxes: { value: 0 }, uLit: { value: 1 } };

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
   * Its own materials, lit by the studio's soft boxes, and by the lamp. The line of light takes it away. */
  await pause(true);
  const envTex = await bakeEnvironment(renderer, new RoomEnvironment(), 0.04);
  await pause();
  const seen = new Set();
  for (const m of meshes) {
    const mat = m.material; if (seen.has(mat)) continue; seen.add(mat);
    mat.envMap = envTex; mat.envMapIntensity = 0;
    if (mat.roughness !== undefined) mat.roughness = Math.max(mat.roughness, 0.42);
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, studio.U, U);
      sh.vertexShader = sh.vertexShader.replace('void main() {', 'varying vec3 vScW;\nvoid main() {')
        .replace('#include <project_vertex>', '#include <project_vertex>\n  vScW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('void main() {', `${STUDIO}
        uniform float uScan, uLamp, uBoxes; uniform vec3 uScanAx, uLampA, uLampB; varying vec3 vScW;
        // a tall thin lamp: what falls on a surface from four places along it, and its long shine
        vec3 lamplight(vec3 p, vec3 n, vec3 v, vec3 matt, vec3 f0, float rough) {
          vec3 a = uLampA - p, ab = uLampB - uLampA; float d = 0.0;
          for (int i = 0; i < 4; i++) { vec3 l = a + ab * (float(i) + 0.5) * 0.25; float q = dot(l, l); d += max(0.0, dot(l, n)) / (q * sqrt(q)); }
          d *= length(ab) * 0.25;
          vec3 r = reflect(-v, n); float ra = dot(r, ab), t = clamp((dot(r, a) * ra - dot(a, ab)) / max(dot(ab, ab) - ra * ra, 1e-6), 0.0, 1.0);
          vec3 l = a + ab * t; float far = length(l); l /= far; vec3 h = normalize(l + v);
          float k = rough * rough, nh = max(0.0, dot(n, h)), q = nh * nh * (k * k - 1.0) + 1.0, nl = max(0.0, dot(n, l));
          float f = pow(1.0 - max(0.0, dot(h, v)), 5.0);
          return (matt * d * 0.034 + (f0 + (1.0 - f0) * f) * min(k / (q * q), 26.0) * nl * 0.026 / far) * uLamp;
        }
        void main() {
          float scS = dot(vScW, uScanAx) - uScan; if (scS < 0.0) discard;`)
        .replace('#include <opaque_fragment>', `vec3 scN = inverseTransformDirection(normal, viewMatrix), scV = normalize(cameraPosition - vScW), scF = material.specularColor + (1.0 - material.specularColor) * pow(1.0 - max(0.0, dot(scN, scV)), 5.0) * 0.6;
          outgoingLight += lamplight(vScW, scN, scV, material.diffuseColor, material.specularColor, max(material.roughness * 0.5, 0.2));
          // the studio's three soft boxes, as they fall on it and as it mirrors them
          vec3 scL = mirrored(vScW, reflect(-scV, scN), vec2(material.roughness * material.roughness * 0.9 + 0.04)) * scF;
          for (int i = 0; i < 3; i++) scL += material.diffuseColor * lE[i] * falls(i, vScW, scN);
          outgoingLight += scL * uBoxes;
          outgoingLight += ${LINE} * exp(-scS / max(0.06, 1.0 - abs(dot(scN, uScanAx))) * 900.0) * 0.9;
          #include <opaque_fragment>`);
    };
    mat.customProgramCacheKey = () => 'now-headset';
  }
  group.add(q3);
  const pane = shapes(); pane.slab(0.0139, 0.0287, 0.00694, [...wall(-0.0010, 0.0002), ...over(0.0003, 0.0005)], 0, 0, 0, 18);
  const paneGeo = pane.done(); paneGeo.rotateX(Q);
  const paneMat = new THREE.ShaderMaterial({ uniforms: { ...studio.U, ...U }, fragmentShader: PANE,
    vertexShader: 'varying vec3 vP, vN, vL, vE; void main() { vL = position; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; vE = transpose(mat3(modelMatrix)) * (cameraPosition - vP); gl_Position = projectionMatrix * viewMatrix * w; }' });
  const panes = new THREE.Group(); group.add(panes);
  for (const [x, z, turn] of WINDOWS) { const m = new THREE.Mesh(paneGeo, paneMat); m.position.set(VC.x + x, VC.y + WINDOW_Y, z); m.rotation.set(DOWN, turn, 0, 'YXZ'); panes.add(m); }
  // (a little light from everywhere; the rest is the studio's)
  const lights = new THREE.Group(), dim = [];
  group.add(lights);
  const add = (l, power) => { dim.push([l, power]); lights.add(l); };
  add(new THREE.HemisphereLight(0xe9edf2, 0x1a1813, 1), 0.035);

  /* the lenses, from the face side: plain dark glass (they are first seen in the next chapter) */
  await pause(true);
  const LY = VC.y - 0.022, ray = new THREE.Raycaster(), lensPins = [];
  for (const x of [-0.032, 0.032]) {   // (a frame each: every ray is tried on the whole model)
    ray.set(V(VC.x + x, LY, -1), V(0, 0, 1));
    lensPins.push(ray.intersectObjects(meshes, false).map((h) => h.point).filter((q) => q.z > 0)[0] || V(VC.x + x, LY, zFront - 0.06));
    await pause();
  }
  const lensMat = new THREE.MeshBasicMaterial({ color: 0x050506 }), lenses = new THREE.Group(); group.add(lenses);
  for (const pin of lensPins) { const d = new THREE.Mesh(new THREE.CircleGeometry(0.02, 64), lensMat); d.position.copy(pin); d.position.z -= 0.004; d.rotation.y = Math.PI; lenses.add(d); }

  /* ---------------- the inside ---------------- */
  const inside = new THREE.Group(); inside.position.set(VC.x, VC.y, zFront - 0.0225); group.add(inside);
  const tBoard = await paintBoard(coarse ? 2048 : 3072, pause); await pause();
  const mat = new THREE.ShaderMaterial({ uniforms: { ...studio.U, tBoard: { value: tBoard }, uLit: U.uLit }, vertexShader: VERT, fragmentShader: INSIDE, side: THREE.DoubleSide });
  const stuff = new THREE.Mesh(parts(), mat); stuff.frustumCulled = false; inside.add(stuff);
  // the main chip itself: one tile of the wafer, where the wafer's middle will be
  const SOCW = V(VC.x + SOC[0], VC.y + SOC[1], inside.position.z + 0.0018), h = TILE / 2, g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-h, -h, 0, h, -h, 0, h, h, 0, -h, h, 0], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3));
  g.setAttribute('aC', new THREE.Float32BufferAttribute(new Array(12).fill(0), 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(new Array(16).fill(0), 4)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const die = new THREE.Mesh(g, wafer.mat); die.position.copy(SOCW); die.frustumCulled = false; group.add(die);
  const sides = shapes(); sides.slab(TILE, TILE, 0.0001, wall(0.0009, 0.00178), 1, SOC[0], -SOC[1], 1);
  const edge = sides.done(); edge.rotateX(Q); const rim = new THREE.Mesh(edge, mat); rim.frustumCulled = false; inside.add(rim);
  await pause();

  /* how far the line has come across it (0..1), how much of the clear shell is there, and how
     strong the studio's lights and the lamp are on it */
  const from = -size.x * 0.62, to = size.x * 0.62;
  function update(scan, clear, studioLight, lamp) {
    U.uScan.value = scan <= 0 ? -1 : from + (to - from) * scan; U.uClear.value = clear; U.uLamp.value = lamp; U.uBoxes.value = studioLight;
    q3.visible = panes.visible = lenses.visible = scan < 1;
    shell.visible = scan > 0 && clear > 0.002; inside.visible = die.visible = scan > 0;
    for (const [l, k] of dim) l.intensity = k * studioLight;
    for (const m of seen) m.envMapIntensity = 0.12 * studioLight;
  }
  function showAll() { q3.visible = panes.visible = lenses.visible = shell.visible = inside.visible = die.visible = true; }
  return { group, update, showAll, U, SOCW, q3, lights, lenses, lensPins, VC, LY, size, shell, inside, die };
}
