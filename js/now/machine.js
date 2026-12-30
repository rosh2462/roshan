/* The machine the wafer is put on in chapter 06: a photolithography machine, in its idea and not after
 * any maker's. On a block of polished granite a stage glides, with the turned steel plate that holds the
 * wafer. Over it stands one tall lens; above the lens lies the mask, a small clear plate with the chips'
 * pattern on it, and above that the lamp. Light falls through mask and lens and prints a few chips on the
 * wafer; the stage steps on, and it prints the next few (js/now/wafer.js draws that light on the wafer).
 *
 * An edge of light goes across it (uEdge). On one side of it the thing is a grey 3D print, with the
 * layers it was printed in (as far up as uGrown: it is seen being printed); on the other it is the real
 * one: what you touch, and what you see in the headset. Both are the same shape, so nothing moves as
 * the edge passes, only what it is made of.
 *
 * Measured from where the light meets the wafer. FLOOR: how far under that it stands.
 */
import * as THREE from 'three';
import { STUDIO, WALL } from './studio.js';
import { FIELD } from './wafer.js';
import { Q, TAU, flat, round, wall, over, below, shapes } from './shapes.js';

export const FLOOR = 0.186;
export const LENS = 0.027;        // the lens' last glass is this far over the wafer, and this wide:
export const GLASS = 0.0195;
export const LOAD = 0.300;        // how far the stage comes out to the front to be given a wafer
const PLATE = 0.166, STONE = -0.058, BACK = -0.205, RAIL = 0.224;

// what it is made of: 0 the turned plate, 1 satin steel, 2 black anodised, 3 bright turned steel,
// 5 the glasses the light passes, 6 granite, 7 the mask (as it is printed; the clear one is its own)
function stillParts() {
  const s = shapes(), { lathe, slab, screw } = s;
  slab(0.540, 0.800, 0.034, [...below(0.004, STONE - 0.112), ...wall(STONE - 0.108, STONE - 0.005), ...over(0.005, STONE)], 6, 0, 0.115);
  for (const x of [-0.20, 0.20]) for (const z of [-0.22, 0.45]) lathe(flat([0.030, -FLOOR], [0.030, STONE - 0.110]), 2, x, z, 32);
  // the two rails the stage glides on, from under the lens out to the front
  for (const x of [-RAIL, RAIL]) slab(0.022, 0.760, 0.0025, [...wall(STONE - 0.001, STONE + 0.0065), [0.0035, STONE + 0.0085, 1, 0], [0.0035, STONE + 0.0105, 1, 0], ...wall(STONE + 0.0125, STONE + 0.0155), ...over(0.0012, STONE + 0.0170)], 3, x, 0.112, 3);
  // the tower behind, on its foot, with the three arms that hold lens, mask and lamp
  slab(0.232, 0.150, 0.022, [...wall(STONE - 0.001, STONE + 0.011), ...over(0.003, STONE + 0.014)], 1, 0, BACK);
  for (const x of [-0.098, 0.098]) for (const z of [-0.055, 0.055]) screw(x, BACK + z, STONE + 0.0165, 0.0058);
  slab(0.156, 0.098, 0.016, [...wall(STONE + 0.013, 0.452), ...over(0.005, 0.457)], 1, 0, BACK);
  for (const x of [-0.046, 0.046]) slab(0.012, 0.008, 0.0038, [...wall(STONE + 0.02, 0.44), ...over(0.001, 0.441)], 3, x, BACK + 0.051);
  slab(0.120, 0.140, 0.012, [...below(0.003, 0.1500), ...wall(0.153, 0.1715), ...over(0.003, 0.1745)], 2, 0, BACK + 0.110);
  slab(0.070, 0.120, 0.010, [...below(0.003, 0.2740), ...wall(0.277, 0.2850), ...over(0.003, 0.2880)], 2, 0, BACK + 0.095);
  slab(0.074, 0.160, 0.012, [...below(0.003, 0.3900), ...wall(0.393, 0.4200), ...over(0.003, 0.4230)], 2, 0, BACK + 0.115);
  // the lens, from its last glass upwards
  lathe([...flat([0, LENS + 0.0012], [GLASS, LENS + 0.0012]), ...flat([GLASS, LENS + 0.0012], [GLASS + 0.0005, LENS - 0.0006])], 5, 0, 0, 72);
  lathe([...flat([GLASS + 0.0005, LENS + 0.0010], [GLASS + 0.0015, LENS - 0.0010]), ...round(GLASS + 0.0048, LENS + 0.0006, 0.0016, -Q, 0, 3), ...flat([GLASS + 0.0064, LENS + 0.0006], [GLASS + 0.0064, 0.0350])], 3, 0, 0, 96);
  lathe([...flat([GLASS + 0.0072, 0.0350], [0.0440, 0.0590]), ...flat([0.0440, 0.0590], [0.0440, 0.0640])], 2, 0, 0, 96);
  const ring = (r, a, b, k, e = 0.0014) => lathe([...flat([r - 0.008, a], [r - e, a]), ...round(r - e, a + e, e, -Q, 0, 3), ...flat([r, a + e], [r, b - e]), ...round(r - e, b - e, e, 0, Q, 3), ...flat([r - e, b], [r - 0.012, b])], k, 0, 0, 128);
  ring(0.0520, 0.0640, 0.0720, 3); ring(0.0495, 0.0720, 0.1000, 2);
  for (let i = 0; i < 3; i++) ring(0.0508, 0.0765 + i * 0.0072, 0.0800 + i * 0.0072, 2, 0.0006);
  ring(0.0590, 0.1000, 0.1500, 3, 0.0020); ring(0.0730, 0.1500, 0.1580, 3, 0.0018);
  for (let i = 0; i < 12; i++) { const a = (i + 0.5) / 12 * TAU; screw(Math.cos(a) * 0.0665, Math.sin(a) * 0.0665, 0.1605, 0.0034); }
  ring(0.0600, 0.1580, 0.2045, 2, 0.0016); ring(0.0860, 0.2040, 0.2100, 3, 0.0016); ring(0.0555, 0.2100, 0.2260, 2);
  lathe([...flat([0.0555, 0.2260], [0.0455, 0.2440])], 2, 0, 0, 96); ring(0.0480, 0.2440, 0.2520, 3);
  lathe(flat([0.040, 0.2505], [0, 0.2505]), 5, 0, 0, 64);
  // the mask's holder: a frame on four short posts
  for (const x of [-0.055, 0.055]) for (const z of [-0.055, 0.055]) lathe(flat([0.0050, 0.2100], [0.0050, 0.2885]), 3, x, z, 24);
  for (const [x, z, w, d] of [[0, 0.0585, 0.134, 0.017], [0, -0.0585, 0.134, 0.017], [0.0585, 0, 0.017, 0.100], [-0.0585, 0, 0.017, 0.100]]) slab(w, d, 0.0025, [...below(0.0012, 0.2880), ...wall(0.2892, 0.2968), ...over(0.0012, 0.2980)], 1, x, z, 4);
  slab(0.106, 0.106, 0.0015, [...wall(0.2982, 0.3042)], 7, 0, 0, 3);
  // the lamp
  lathe([...flat([0, 0.3625], [0.0285, 0.3625])], 5, 0, 0, 64);
  ring(0.0370, 0.3600, 0.3690, 3); lathe([...flat([0.0350, 0.3690], [0.0480, 0.3860]), ...flat([0.0480, 0.3860], [0.0480, 0.4260]), ...round(0.0440, 0.4260, 0.0040, 0, Q), ...flat([0.0440, 0.4300], [0, 0.4300])], 2, 0, 0, 96);
  return s.done();
}
function stageParts() {
  const s = shapes(), { lathe, slab, screw } = s;
  lathe([...flat([0.06, -0.026], [0.06, -0.0140]), ...flat([0.06, -0.0140], [PLATE - 0.003, -0.0140]), ...round(PLATE - 0.003, -0.0110, 0.003, -Q, 0), ...round(PLATE - 0.0022, -0.0022, 0.0022, 0, Q), ...flat([PLATE - 0.0022, 0], [0, 0])], 0, 0, 0, 160);
  slab(0.392, 0.372, 0.030, [...below(0.003, -0.0562), ...wall(-0.0532, -0.0400), [0.0015, -0.0392, 0.5, 0.86], [0.0015, -0.0374, 0.5, -0.86], ...wall(-0.0366, -0.0260), ...over(0.004, -0.0220)], 1);
  for (const x of [-0.176, 0.176]) for (const z of [-0.166, 0.166]) screw(x, z, -0.0195, 0.0062);
  // its four shoes, on the rails
  for (const x of [-RAIL + 0.004, RAIL - 0.004]) for (const z of [-0.122, 0.122]) {
    slab(0.052, 0.084, 0.005, [...below(0.002, STONE + 0.0040), ...wall(STONE + 0.0060, -0.0290), ...over(0.0025, -0.0262)], 2, x, z);
    for (const d of [-0.028, 0.028]) screw(x + Math.sign(x) * 0.010, z + d, -0.0240, 0.0040);
  }
  // two polished bars along its sides, which it is measured by
  for (const x of [-0.1855, 0.1855]) slab(0.013, 0.262, 0.0012, [...wall(-0.0222, -0.0085), ...over(0.0010, -0.0075)], 3, x, 0, 3);
  return s.done();
}

const VERT = /* glsl */ `
attribute float aKind, aIn; uniform float uFlip, uFloor;
varying vec3 vP, vN, vL; varying float vKind, vIn;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0); vL = position; vP = w.xyz; vN = normal; vKind = aKind; vIn = aIn;
  if (uFlip > 0.5) w.y = 2.0 * uFloor - w.y;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
const HEAD = /* glsl */ `
${STUDIO}
uniform float uFlip, uFloor, uEdge, uLit, uWork, uGrown, uLayer; uniform vec3 uAt, uStage, uField;
varying vec3 vP, vN, vL; varying float vKind, vIn;
float grain(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3.0 - 2.0 * f); float n = i.x + i.y * 57.0; return mix(mix(hash1(n), hash1(n + 1.0), f.x), mix(hash1(n + 57.0), hash1(n + 58.0), f.x), f.y); }
// (on a tall screen the words stand over it: its light ends under them. uTop: how high up the screen, and how soon)
uniform vec2 uTop; float clear() { float k = clamp((uTop.x - gl_FragCoord.y) * uTop.y, 0.0, 1.0); return k * k * (3.0 - 2.0 * k); }
float edge(vec3 q) { return q.x + 0.13 * q.y + 0.10 * q.z - uEdge; }
`;
const FRAG = /* glsl */ `
${HEAD}
${WALL}
uniform vec4 uDisc; uniform vec3 uDiscN, uSpot; uniform float uDim;
// how much of a look the wafer covers (o, d; the look opens by k)
float wafer(vec3 o, vec3 d, float k) {
  float e = dot(d, uDiscN); if (abs(e) < 1e-3) return 0.0;
  float t = dot(uDisc.xyz - o, uDiscN) / e; if (t < 0.0004) return 0.0;
  float w = k * t + 0.0005; return smoothstep(uDisc.w + w, uDisc.w - w, distance(o + d * t, uDisc.xyz));
}
float bend = 0.0;   // (where a shape turns within a pixel it mirrors more of the room: no glitter)
vec3 seen(vec3 p, vec3 r, float rough, float w) {
  vec3 l = mirrored(p, r, vec2(rough + bend)); if (w > 0.5) l = mix(l, vec3(0.05, 0.051, 0.054), wafer(p, r, rough));
  // (and two wide pale walls far behind the camera, which are what black metal shows its shape by)
  float far = max(0.0, dot(r, vec3(-0.58, 0.30, 0.757))), side = max(0.0, dot(r, vec3(0.62, 0.12, 0.775))); return l + vec3(0.125, 0.129, 0.139) * (far * far + 1.3 * side * side * side);
}
// a mirror drawn out one way, as turned and brushed steel are: several looks along g
vec3 brushed(vec3 p, vec3 v, vec3 n, vec3 g, float wide, float rough, float bars, float w) {
  vec3 c = vec3(0.0);
  for (int i = 0; i < TAPS; i++) {
    float o = (float(i) + 0.5) / float(TAPS) * 2.0 - 1.0; vec3 m = normalize(n + g * o * abs(o) * wide), r = reflect(-v, m);
    vec3 l = seen(p, r, rough, w); if (bars > 0.5) l *= 1.0 - 0.94 * barred(p, r, rough);
    c += l * (1.15 - 0.45 * abs(o));
  }
  return c / (float(TAPS) * 0.92);
}
// the mark: a small arrow let into the rim, which the wafer's notch has to meet
float mark(vec3 at, float r) { float px = 0.7 * fwidth(r), w = (r - 0.1528) * 0.42; return smoothstep(w + px, w - px, abs(at.x)) * smoothstep(0.1628 + px, 0.1628 - px, r) * step(0.1528, r) * step(0.0, at.z); }
void main() {
  if (vP.y > uGrown) discard;   // (not printed yet)
  vec3 v = normalize((uFlip > 0.5 ? vec3(cameraPosition.x, 2.0 * uFloor - cameraPosition.y, cameraPosition.z) : cameraPosition) - vP);
  vec3 n = normalize(vN), at = vL, big = vP - uAt; int kind = int(vKind + 0.5);
  bend = min(0.7, length(fwidth(n)) * 0.9);
  if (dot(n, v) < 0.0) n = -n;
  float r = length(at.xz), y = at.y, top = step(0.7, n.y); vec3 e = vec3(at.x, 0.0, at.z) / max(r, 1e-4);
  bool stage = STAGE > 0.5, low = stage || kind == 6;
  // what stands in its own way: under the plate, round the stage and the tower on the granite, down by the floor
  float shade = 1.0;
  if (stage && kind == 1) shade = top > 0.5 ? (r < PLATE_R ? 0.12 : 1.0 - 0.72 * exp(-(r - PLATE_R) / 0.011)) : mix(0.35, 1.0, smoothstep(-0.056, -0.030, y)) * (1.0 - 0.8 * smoothstep(0.0020, 0.0006, abs(y + 0.0383)));
  if (kind == 0 && y < -0.0008) shade = 0.35 + 0.65 * smoothstep(-0.014, 0.0, y);
  if (stage && kind == 3) shade = mix(0.35, 1.0, smoothstep(-0.022, -0.012, y));
  if (kind == 6) {
    if (top > 0.5) {
      vec2 q = abs(big.xz - uStage.xz) - vec2(0.166, 0.156); float d = length(max(q, 0.0)) - 0.030, far = max(0.0, d);
      shade = (1.0 - 0.80 * exp(-far / 0.010)) * (1.0 - 0.42 * exp(-far / 0.060)) * step(-0.004, d);
      q = abs(big.xz - vec2(0.0, BACK_Z)) - vec2(0.094, 0.053); shade *= 1.0 - 0.7 * exp(-max(0.0, length(max(q, 0.0)) - 0.022) / 0.014);
      q = abs(vec2(abs(big.x) - RAIL_X, big.z - 0.112)) - vec2(0.011, 0.380); shade *= 1.0 - 0.6 * exp(-max(0.0, length(max(q, 0.0))) / 0.007);
    } else shade = mix(0.35, 1.0, smoothstep(-0.170, -0.070, y));
  }
  if (!stage && kind != 6 && y < 0.0) shade = mix(0.5, 1.0, smoothstep(-0.058, 0.0, y));
  // what falls on it, less what the lens, the tower and the wafer keep away
  vec3 keep = vec3(1.0, 1.0, 1.0); float w = low ? 1.0 : 0.0, open_ = 1.0;
  if (low) {
    for (int i = 0; i < 2; i++) { vec3 l = normalize(lC[i] - vP); keep[i] = 1.0 - max(barred(vP + n * 0.0006, l, 0.20) * 0.85, wafer(vP + n * 0.0004, l, 0.30)); }
    open_ = 1.0 - 0.75 * wafer(vP, n, 0.9);
  }
  // the light it prints with, thrown back by the wafer
  vec3 fl = uField - vP; float fd = dot(fl, fl); vec3 fn = fl * inversesqrt(fd);
  vec3 thrown = vec3(0.86, 0.83, 1.0) * uWork * max(0.0, dot(n, fn)) * max(0.0, -fn.y) * 0.00030 / (fd + 0.00008);
  float s_ = edge(big), wide_ = 0.7 * fwidth(s_) + 1e-5, real = smoothstep(-wide_, wide_, s_);
  vec3 c = vec3(0.0);
  if (real > 0.0) {
    vec3 matt = room(n) * 2.0; for (int i = 0; i < 3; i++) matt += falls(i, vP, n) * lE[i] * keep[i]; matt *= open_;
    if (kind == 0) {
      if (top > 0.5) {
        // turned: fine rings, each cut a hair differently; and a few deeper ones that hold a wafer down
        float px = fwidth(r), k = r / 0.00042, f = smoothstep(0.9, 0.25, px / 0.00042), lean = (hash1(floor(k)) - 0.5) * 0.05 * f + (hash1(floor(r / 0.0045) + 9.0) - 0.5) * 0.012;
        float deep = 0.0; for (int i = 0; i < 4; i++) { float q = abs(r - (0.026 + 0.0375 * float(i))); deep = max(deep, smoothstep(0.0011 + px, 0.0011 - px * 0.5, q)); }
        float mk = mark(at, r);
        c = brushed(vP, v, normalize(n + e * lean), e, 0.17, 0.035, 1.0, 1.0) * vec3(0.63, 0.615, 0.59) * (1.0 - 0.8 * deep) + matt * 0.10;
        c = mix(c, vec3(1.0, 0.70, 0.26) * (0.035 + 0.95 * dot(matt, vec3(0.33))), mk);
      } else c = brushed(vP, v, n, vec3(0.0, 1.0, 0.0), 0.12, 0.05, 1.0, 1.0) * vec3(0.62, 0.61, 0.59) + matt * 0.06;
      c += thrown * 0.3;
    } else if (kind == 1) {
      // satin steel, brushed along
      vec3 g = top > 0.5 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0); float k = (top > 0.5 ? at.z : at.y) / 0.00055, f = smoothstep(0.9, 0.25, fwidth(k)), q = top > 0.5 ? at.x : at.x + at.z;
      float lean = (hash1(floor(k) + floor(q * 9.0 + hash1(floor(k)) * 7.0) * 3.7) - 0.5) * 0.045 * f;
      c = brushed(vP, v, normalize(n + g * lean), g, 0.30, 0.13, w, w) * vec3(0.42, 0.425, 0.435) + (matt + thrown) * vec3(0.150, 0.152, 0.156);
    } else if (kind == 2) {
      float F = 0.045 + 0.95 * pow(1.0 - max(0.0, dot(n, v)), 5.0);
      c = (stage || y < 0.0 ? seen(vP, reflect(-v, n), 0.2, 0.0) : brushed(vP, v, n, vec3(0.0, 1.0, 0.0), 0.35, 0.14, 0.0, 0.0)) * (0.115 + 0.5 * F) + (matt + thrown * 1.6) * vec3(0.024, 0.0245, 0.0260);
    } else if (kind == 5) {
      // glass, deep and coated; and full of soft light while it prints
      vec3 rr = reflect(-v, n); float q = y > 0.3 ? r / 0.0285 : y > 0.2 ? r / 0.040 : r / GLASS_R; q = min(q, 1.0);
      c = seen(vP, rr, 0.03, 0.0) * vec3(0.16, 0.10, 0.20) + vec3(0.004, 0.003, 0.006);
      c += vec3(0.86, 0.82, 1.0) * uWork * (y > 0.2 ? 0.5 : 1.0) * (0.35 + 1.5 * exp(-q * q * 5.0)) * smoothstep(1.02, 0.86, q);
    } else if (kind == 6) {
      // dark granite, polished: pale and black crystals under a hard shine (told apart only from near)
      vec2 g = (top > 0.5 ? big.xz : vec2(big.x + big.z, big.y)) / 0.0010; float px = length(fwidth(g));
      float grit = 1.0 + smoothstep(1.1, 0.35, px) * (smoothstep(0.62, 0.95, grain(g)) * 1.1 - smoothstep(0.50, 0.90, grain(g * 0.71 + 31.0)) * 0.55) + smoothstep(3.0, 1.0, px) * (grain(g * 0.31 + 7.0) - 0.5) * 0.22;
      vec3 rr = reflect(-v, n); float F = 0.045 + 0.955 * pow(1.0 - max(0.0, dot(n, v)), 5.0);
      c = matt * vec3(0.075, 0.077, 0.082) * grit + vec3(0.42, 0.44, 0.49) * exp(-rr.y * rr.y * 7.0) * max(0.0, -rr.z) * F + (seen(vP, rr, 0.05, 1.0) - lamp(2, vP, rr, vec2(0.05))) * (1.0 - 0.9 * barred(vP, rr, 0.05)) * F * 1.3 + thrown * 0.05;
    } else if (kind == 3) {
      vec3 g = top > 0.5 ? e : vec3(0.0, 1.0, 0.0);
      c = brushed(vP, v, n, g, 0.13, 0.05, w, w) * vec3(0.60, 0.59, 0.575) + (matt + thrown * 2.0) * 0.07;
    } else discard;   // (the clear mask is drawn by itself)
  }
  vec3 p = vec3(0.0);
  if (real < 1.0) {
    // printed: a thread of plastic, laid down layer by layer. On the walls the layers lie on each other
    // like cords, on a slope they show as steps; on top the thread goes three times round the edge and
    // then to and fro between
    float up = abs(n.y), k = at.y / uLayer, px = fwidth(k), a = fract(k) - 0.5, fa = smoothstep(0.40, 0.15, px) * (1.0 - smoothstep(0.93, 0.995, up));
    vec3 dx = dFdx(vP), dy = dFdy(vP), ex = cross(dy, n), ey = cross(n, dx), in_ = dFdx(vIn) * ex + dFdy(vIn) * ey; in_ *= sign(dot(dx, ex)) / max(length(in_), 1e-9);
    float round_ = step(vIn, 3.0 * THREAD), row = mix((at.x + at.z) * 0.7071, vIn, round_) / THREAD, pr = length(vec2(dot(dx, vec3(0.7071, 0.0, 0.7071)), dot(dy, vec3(0.7071, 0.0, 0.7071)))) / THREAD;
    float b = fract(row) - 0.5, flat_ = smoothstep(0.97, 0.999, up), fb = smoothstep(0.42, 0.16, pr) * flat_;
    vec3 across_ = mix(vec3(0.7071, 0.0, 0.7071), in_, round_), g = mix(vec3(0.0, 1.0, 0.0), across_, flat_);
    // (round again to flat over the last pixel of each, or its edge would run in steps on a coarse screen)
    vec3 m = normalize(n + vec3(0.0, 1.0, 0.0) * a * smoothstep(0.5, 0.5 - 1.5 * px, abs(a)) * 1.7 * fa + across_ * b * smoothstep(0.5, 0.5 - 1.5 * pr, abs(b)) * 0.9 * fb);
    float seam = 1.0 - 0.55 * fa * smoothstep(0.24 - 0.5 * px, 0.5 + 0.5 * px, abs(a)) - 0.38 * fb * smoothstep(0.28 - 0.5 * pr, 0.5 + 0.5 * pr, abs(b));
    vec3 l = vec3(0.0); for (int i = 0; i < 3; i++) l += falls(i, vP, m) * lE[i] * keep[i] * (i == 1 ? 1.25 : i == 2 ? 0.55 : 1.0);
    l = (l + room(n) * 1.2) * open_;
    float own = 1.0 + 0.10 * (hash1(floor(k)) - 0.5) * fa + 0.07 * (hash1(floor(row) + 40.0 * round_) - 0.5) * fb;   // (no two are quite alike)
    p = (l + vec3(0.095, 0.098, 0.106) * max(0.0, dot(m, vec3(-0.40, 0.25, 0.88)))) * vec3(0.90, 0.885, 0.86) * seam * own;
    if (kind == 0 && up > 0.7) p = mix(p, l * vec3(1.0, 0.52, 0.06), mark(at, r));
    // (and each cord shines a little, so a wall of them has the sheen of silk)
    p += seen(vP, reflect(-v, normalize(m - g * dot(m, g) * 0.8)), 0.40, 0.0) * (0.055 + 0.5 * pow(1.0 - max(0.0, dot(n, v)), 5.0)) * seam;
    // the layers just laid are still warm
    float fresh = uGrown - vP.y; p += vec3(1.0, 0.62, 0.30) * (exp(-fresh / 0.016) * 0.16 + exp(-fresh / 0.0022) * 0.9) * step(uGrown - uAt.y, 0.46);
  }
  c = mix(p, c, real) * shade;
  // it stands in a pool of light, round where the wafer is; the rest of it goes off into the dark
  c *= mix(0.10, 1.0, exp(-dot(vP - uSpot, vP - uSpot) * uDim));
  // where one gives way to the other: an edge as of a cut, which catches the light
  float px = fwidth(s_), lip = smoothstep(0.0011 + px, 0.0, abs(s_ - 0.0008)), under = exp(-max(0.0, -s_) / 0.006) * step(s_, 0.0);
  c *= 1.0 - 0.45 * under; c += vec3(1.0, 0.93, 0.82) * lip * 0.34 * (0.25 + 0.75 * shade);
  // (where it is not lit it is no black shape before the wall either: it isn't there yet)
  float there = uLit * (low ? 1.0 : clear());
  if (uFlip > 0.5) c *= there * 0.26 * exp(-max(0.0, vP.y - uFloor) * 9.0);
  else c = mix(wall(), c, there);
  gl_FragColor = vec4(c, 1.0);
}`;
/* The mask: a clear plate, so it adds its shine and its pattern to what is seen through it. The pattern
   is the chip's own, as large as the lens then makes it small. */
const MASK = /* glsl */ `
${HEAD}
uniform sampler2D tChip;
void main() {
  if (edge(vP - uAt) < 0.0 || vP.y > uGrown) discard;
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  float F = 0.05 + 0.95 * pow(1.0 - max(0.0, dot(n, v)), 5.0); vec3 c = mirrored(vP, reflect(-v, n), vec2(0.03)) * F;
  if (n.y > 0.7) {
    vec2 q = vL.xz / 0.094 + 0.5; float in_ = step(abs(q.x - 0.5), 0.5) * step(abs(q.y - 0.5), 0.5);
    vec3 t = texture2D(tChip, vec2(q.x, 1.0 - q.y) * FIELD).rgb; float open_ = smoothstep(0.36, 0.56, t.r);
    c += in_ * (vec3(0.86, 0.82, 1.0) * uWork * (0.05 + 0.85 * open_) * (0.55 + 0.45 * exp(-dot(vL.xz, vL.xz) * 900.0)) + (1.0 - open_) * mirrored(vP, reflect(-v, n), vec2(0.08)) * 0.20);
  } else c += vec3(0.50, 0.55, 0.56) * (falls(0, vP, vec3(0.0, 1.0, 0.0)) * 0.5 + 0.05) + vec3(0.80, 0.78, 1.0) * uWork * 0.30;   // (its cut edge gathers the light)
  gl_FragColor = vec4(c * uLit * clear(), 1.0);
}`;

/* The floor: black polished stone. It adds what it mirrors of the lights to what stands under it. */
const GROUND = /* glsl */ `
${STUDIO}
uniform float uFloor, uLit, uPool; uniform vec4 uFoot; varying vec3 vP;
void main() {
  vec3 v = normalize(cameraPosition - vP), n = vec3(0.0, 1.0, 0.0); float F = 0.04 + 0.6 * pow(1.0 - v.y, 5.0);
  vec2 q = abs(vP.xz - uFoot.xy) - uFoot.zw; float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  float foot = uFoot.z > 0.0 ? smoothstep(-0.01, 0.16, d) * 0.85 + 0.15 : 1.0;
  vec3 c = mirrored(vP, reflect(-v, n), vec2(0.36)) * F * 0.55, l = vec3(0.0);
  for (int i = 0; i < 2; i++) l += falls(i, vP, n) * lE[i];
  c += l * 0.030; c *= foot * uPool * exp(-dot(vP.xz - uFoot.xy, vP.xz - uFoot.xy) * 3.2);
  gl_FragColor = vec4(c, 1.0);
}`;

export function buildMachine({ studio, coarse, chip }) {
  const v3 = () => new THREE.Vector3();
  const U = { ...studio.U, ...studio.wall, uFloor: { value: 0 }, uEdge: { value: -9 }, uLit: { value: 1 }, uWork: { value: 0 }, uGrown: { value: 1e3 }, uLayer: { value: 0.003 }, uAt: { value: v3() }, uStage: { value: v3() }, uField: { value: v3() },
    uSpot: { value: v3() }, uDim: { value: 5 }, uTop: { value: new THREE.Vector2(1e6, 1) }, uDisc: { value: new THREE.Vector4(0, 9, 0, 0.15) }, uDiscN: { value: new THREE.Vector3(0, 1, 0) } };
  const make = (stage, flip) => new THREE.ShaderMaterial({ uniforms: { ...U, uFlip: { value: flip } }, vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide,
    defines: { TAPS: coarse ? 4 : 6, STAGE: stage ? '1.0' : '0.0', PLATE_R: PLATE.toFixed(4), GLASS_R: GLASS.toFixed(4), BACK_Z: BACK.toFixed(4), RAIL_X: RAIL.toFixed(4), THREAD: '0.0034' } });
  const group = new THREE.Group(), under = new THREE.Group(), body = stillParts(), stage = stageParts(), still = [], moving = [];
  for (const [geo, list, s] of [[body, still, false], [stage, moving, true]]) for (const flip of [0, 1]) {
    const m = new THREE.Mesh(geo, make(s, flip)); m.frustumCulled = false; (flip ? under : group).add(m); list.push(m);
  }
  const clear = shapes(); clear.slab(0.106, 0.106, 0.0015, [...wall(0.2982, 0.3042)], 7, 0, 0, 3);
  const mask = new THREE.Mesh(clear.done(), new THREE.ShaderMaterial({ uniforms: { ...U, uFlip: { value: 0 }, tChip: { value: chip } }, vertexShader: VERT, fragmentShader: MASK, defines: { FIELD: FIELD.toFixed(1) }, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  mask.frustumCulled = false; group.add(mask); still.push(mask);
  const groundU = { ...studio.U, uFloor: U.uFloor, uLit: U.uLit, uPool: { value: 1 }, uFoot: { value: new THREE.Vector4(0, 0, 0, 0) } };
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.ShaderMaterial({ uniforms: groundU, blending: THREE.AdditiveBlending, depthWrite: false,
    vertexShader: 'varying vec3 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: GROUND }));
  ground.rotation.x = -Q;
  const a = v3(), b = v3();
  // where it stands (where the light meets the wafer), and where the stage is from there
  function place(at, sx, sz) {
    const { x, y, z } = at;
    U.uAt.value.copy(at); U.uStage.value.set(sx, 0, sz); U.uField.value.set(x, y + 0.0012, z);
    for (const m of still) m.position.set(x, y, z);
    for (const m of moving) m.position.set(x + sx, y, z + sz);
    U.uFloor.value = y - FLOOR; ground.position.set(x, y - FLOOR, z); groundU.uFoot.value.set(x, z + 0.115, 0.27, 0.40);
    studio.bar(0, a.set(x, y + 0.108, z), b.set(x, y + 0.41, z), 0.054);
    studio.bar(1, a.set(x, y + 0.052, z), b.set(x, y + 0.090, z), 0.030);
    studio.bar(2, a.set(x, y - 0.05, z + BACK), b.set(x, y + 0.44, z + BACK), 0.080);
  }
  return { group, under, ground, groundU, U, place };
}
