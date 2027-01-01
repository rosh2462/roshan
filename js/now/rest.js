/* The end of the page (chapter 07): taking the headset off.
 *
 *   chapter 06's last picture, the chip, is what the headset shows: the rim of a lens closes in round it, and
 *   it is the picture in that lens; the camera goes on backwards, a second lens comes up beside the first, and there
 *   it rests (REST) until the visitor goes on: round to the front, while the headset is put down on a table
 *
 * All of it is worked out from one number, u: how far the visitor is through it (0..1, `exit` in
 * js/now/boot.js). At 0 the picture is chapter 06's own, to the pixel.
 *
 * While the lens is large in the picture, what is seen in it is chapter 06's scene itself, still drawn
 * live (`through` moves and scales that picture as the lens does). From where the second lens comes up,
 * both show a picture that was kept of it.
 *
 * The table is worked out per point: its wood, the lights of js/now/studio.js, what it mirrors of the
 * headset (drawn once more from below, small) and the shadows on it, which are exact: a light version
 * of the headset is laid down on the table along dozens of rays of each light, and counted.
 */
import * as THREE from 'three';
import { STUDIO } from './studio.js';
import { TAU, Q, round } from './shapes.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const ramp = (c, a, b) => smooth(seg(c, a, b));

/* ---------------- measures, in metres, from the headset's middle ---------------- */
const EYE = [0.0366, -0.0386], LZ = 0.0745;   // where the lenses are, and how far in
const TILT = 0.112;                           // (their upper edge lies a little deeper)
const DEEP = 0.075, KEEP = 0.040;             // the picture stands this far behind the lens; half of what is kept of it
const FILL = 0.01826;                         // half the chip's width in a lens
const TABLE = -0.125;                         // the table, under it
export const REST = 0.35;                     // where in it both lenses stand before the camera, and it waits
const SPREAD = 0.62;                          // how much of the table the shadows are worked out for (half)
// an opening's outline, as the model has it: not quite round
const OUT = [25.88, 0.051, 0.285, -0.733, -0.715, 0.22, 0.345, -0.046, -0.491, -0.013, 0.061];
// (the lens itself is round, and so is the rim round it: only where that goes into the soft part does it follow the model)
const ROUND = 0.02588, GLASS_R = 0.900;
const outline = (a, side) => { const t = side > 0 ? a : Math.PI - a; let r = OUT[0]; for (let k = 1; k < 6; k++) r += OUT[2 * k - 1] * Math.cos(k * t) + OUT[2 * k] * Math.sin(k * t); return r / 1000; };

/* ---------------- the light version of the headset, for the shadows ---------------- */
// (its corners drawn together into cells of 4 mm, and what falls flat left out)
function lighter(position, index, cell) {
  const ids = new Map(), at = new Uint32Array(position.count), P = [], I = [];
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i), k = `${Math.round(x / cell)},${Math.round(y / cell)},${Math.round(z / cell)}`;
    let id = ids.get(k); if (id === undefined) { id = P.length / 3; ids.set(k, id); P.push(x, y, z); }
    at[i] = id;
  }
  const seen = new Set();
  for (let i = 0; i < index.count; i += 3) {
    const a = at[index.getX(i)], b = at[index.getX(i + 1)], c = at[index.getX(i + 2)];
    if (a === b || b === c || a === c) continue;
    const k = [a, b, c].sort((x, y) => x - y).join(); if (seen.has(k)) continue; seen.add(k);
    I.push(a, b, c);
  }
  return [P, I];
}

/* ---------------- shaders ---------------- */
const COMMON = /* glsl */ `
${STUDIO}
uniform vec3 uEyeA, uEyeB, uEyeN, uGlow;
// the light that comes out of the two lenses
vec3 eyes(vec3 p, vec3 n) {
  float s = 0.0;
  for (int i = 0; i < 2; i++) { vec3 l = (i == 0 ? uEyeA : uEyeB) - p; float d = dot(l, l); l *= inversesqrt(d); s += max(0.0, dot(n, l)) * max(0.0, dot(-l, uEyeN)) / (d + 0.0005); }
  return uGlow * s * 0.0055;
}
// the room it stands in: dark, with a breath of the lamp's warmth on the wall behind it
uniform vec3 uWarm; uniform float uRoomLit;
vec3 around(vec3 d) {
  float k = max(0.0, dot(normalize(vec3(d.x, d.y * 1.5 - 0.10, d.z)), uWarm));
  return (vec3(0.0105, 0.0090, 0.0084) * (1.0 + 0.5 * exp(-d.y * d.y * 9.0)) + vec3(0.085, 0.050, 0.027) * k * k * k * k) * uRoomLit * smoothstep(-0.25, 0.25, d.y + 0.12);
}`;
const HEAD_VERT = 'uniform mat4 uOwn; centroid varying vec3 vP, vN, vL; centroid varying vec2 vUv2; void main() { vUv2 = uv; vL = (uOwn * vec4(position, 1.0)).xyz; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }';
const HEAD = /* glsl */ `
${COMMON}
uniform sampler2D tMap, tOrm, tNor; uniform vec2 uNor; uniform highp sampler2DShadow tKey; uniform mat4 uKeyM, uKeyV; uniform float uTable, uUp, uCup;
// (centroid: at its edges as well, only what is on it is looked up)
centroid varying vec3 vP, vN, vL; centroid varying vec2 vUv2;
// how much of the lamp gets here (each look is tilted as the surface is, or it would shade itself)
float reaches(vec3 p, vec3 n) {
  vec3 q = (uKeyM * vec4(p + n * 0.0010, 1.0)).xyz, m = (uKeyV * vec4(n, 0.0)).xyz; vec2 tilt = m.xy / max(m.z, 0.12) * (0.38 / 1.2); float s = 0.0, a = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 1.6;
  for (int i = 0; i < 18; i++) { float r = sqrt((float(i) + 0.5) / 18.0), t = a + float(i) * 2.39996; vec2 o = vec2(cos(t), sin(t)) * r * 0.0125; s += texture(tKey, vec3(q.xy + o, q.z + min(0.0, dot(tilt, o)) - 0.0009)); }
  return s / 18.0;
}
void main() {
  // (the soft part round the face reaches a little over the lenses in the model: here it leaves them free)
  vec2 off = vec2(abs(vL.x) - EX, vL.y - EY); if (vL.z < LZ + 0.112 * off.y + 0.004 && vL.z > 0.0 && dot(off, off) < 0.0272 * 0.0272) discard;
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); float side = gl_FrontFacing ? 1.0 : -1.0;
  // the fine relief of its picture (three's way: from how the place and the picture change over the screen)
  vec3 q0 = dFdx(vP), q1 = dFdy(vP), q1p = cross(q1, n), q0p = cross(n, q0); vec2 s0 = dFdx(vUv2), s1 = dFdy(vUv2);
  vec3 T = q1p * s0.x + q0p * s1.x, B = q1p * s0.y + q0p * s1.y; float det = max(dot(T, T), dot(B, B)), k0 = det == 0.0 ? 0.0 : inversesqrt(det);
    vec3 orm = texture2D(tOrm, vUv2, 3.0).rgb, base = texture2D(tMap, vUv2).rgb; orm.r = texture2D(tOrm, vUv2).r;
  // (the straps lie at the left of its picture: soft woven stuff, the rest is plastic)
  float strap = max(step(vUv2.x, 0.372) * step(0.53, vUv2.y), step(vUv2.x, 0.172) * step(vUv2.y, 0.36)) * step(0.3, base.g), rough = orm.g;
  vec3 nm = texture2D(tNor, vUv2).xyz * 2.0 - 1.0; nm.xy *= uNor;
  if (strap > 0.5) { orm.r = texture2D(tOrm, vUv2, 4.0).r; rough = 0.62; nm = texture2D(tNor, vUv2, 3.0).xyz * 2.0 - 1.0; nm.xy *= 0.3; }
  n = normalize(T * nm.x * k0 + B * nm.y * k0 + n * nm.z) * side;
  // (where it turns within a point of the picture, a glint would only be a row of white dots)
  vec3 nx = dFdx(n), ny = dFdy(n); rough = min(1.0, sqrt(rough * rough + min(0.6, 1.2 * (dot(nx, nx) + dot(ny, ny)))));
  // (and what shows between that and a lens is black, as all of it is in there)
  float behind = smoothstep(0.1, 0.4, dot(v, uEyeN)) * step(0.0, vL.z), inside = smoothstep(0.046, 0.040, length(off)) * behind; base *= 1.0 - 0.96 * inside * smoothstep(0.1, 0.2, base.g);
  float open_ = mix(0.35, 1.0, orm.r), metal = orm.b * (1.0 - strap); vec3 r = reflect(-v, n);
  float h = vP.y - uTable, near = 1.0 - 0.72 * exp(-max(0.0, h) / 0.022) * (0.5 - 0.5 * n.y);
  float key = reaches(vP, normalize(vN) * side) * mix(0.2, 1.0, smoothstep(0.25, 0.60, orm.r));   // (no lamp shines into a groove)
  vec3 matt = lE[0] * falls(0, vP, n) * key + (lE[1] * falls(1, vP, n) + lE[2] * falls(2, vP, n)) * mix(0.55, 1.0, open_) * near;
  matt += (around(n) * 1.6 + vec3(0.020, 0.012, 0.007) * uRoomLit * max(0.0, 0.5 - 0.5 * n.y)) * open_ * near + eyes(vP, n);
  float F = pow(1.0 - max(0.0, dot(n, v)), 5.0); vec3 f0 = mix(vec3(0.04), base, metal), f = f0 + (vec3(1.0) - f0) * F * (1.0 - 0.72 * rough);
  vec2 wide = vec2(rough * rough * 0.9 + 0.04);
  vec3 seen = lamp(0, vP, r, wide) * key + lamp(1, vP, r, wide) + lamp(2, vP, r, wide) * open_ + around(r) * open_;
  if (r.y < 0.0) seen = mix(seen, vec3(0.030, 0.018, 0.010) * lE[0] * 0.10, smoothstep(0.0, -0.3, r.y));
  vec3 c = min(vec3(3.0), base * (1.0 - metal) * matt + seen * f);
  c *= uUp * (1.0 - behind * smoothstep(0.0350, 0.0315, length(off)));
  // (what the lenses show lights the soft cushion round them a little)
  c += eyes(vP, normalize(vN) * side) * vec3(0.0105, 0.0105, 0.0110) * behind * uCup;
  gl_FragColor = vec4(c, 1.0);
}`;
const RING_VERT = 'attribute float aKind; attribute vec2 aOff; varying vec3 vP, vN; varying vec2 vO; varying float vK; void main() { vK = aKind; vO = aOff; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }';
const RING = /* glsl */ `
${COMMON}
uniform float uNear, uRim, uCup; varying vec3 vP, vN; varying vec2 vO; varying float vK;
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n; vec3 r = reflect(-v, n);
  float F = 0.05 + 0.95 * pow(1.0 - max(0.0, dot(n, v)), 5.0);
  // (no lamp is mirrored in it: on so fine a rim that was a row of white dots)
  vec3 c = room(r) * 0.4 * (0.04 + 0.5 * F) + (lE[0] * falls(0, vP, n) + lE[1] * falls(1, vP, n)) * 0.0025;
  // (its outermost part lies in the soft stuff round it, and shows through it here and there: as dark as that, or it would glitter)
  float k = length(vO) / ROUND_, lip = smoothstep(0.890, 0.915, k) * smoothstep(0.990, 0.945, k), high = 0.72 + 0.28 * dot(vO / length(vO), vec2(0.6, 0.8));
  c *= uNear * smoothstep(0.985, 0.955, k);
  // one even, closed rim: the light of the picture on its lip, brightest where the glass sits in it
  c += vec3(0.80, 0.88, 1.0) * uRim * (0.034 * lip + 0.060 * exp(-pow((k - 0.914) / 0.012, 2.0))) * high;
  c += eyes(vP, n) * vec3(0.0105, 0.0105, 0.0110) * uCup * smoothstep(0.95, 1.0, k);
  gl_FragColor = vec4(c, 1.0);
}`;
const GLASS_VERT = 'attribute vec3 aAt; attribute float aSide; varying vec3 vP, vL, vN, vAt; varying float vSide; void main() { vL = position; vAt = aAt; vSide = aSide; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }';
/* A lens: the picture stands a little way behind it, so it moves in it as the camera does, and is gone
   when seen from too far aside. uLive: it is not drawn here, but already there, under the lens. uOther: the light of
   the second lens, that comes in from the picture's edge. */
const GLASS = /* glsl */ `
${COMMON}
uniform sampler2D tPicture; uniform vec3 uCam; uniform vec2 uMid; uniform float uLive, uSoft, uNear, uBend, uRim, uZoom, uOther; varying vec3 vP, vL, vN, vAt; varying float vSide;
void main() {
  vec3 d = normalize(vL - uCam), v = normalize(cameraPosition - vP), n = normalize(vN);
  float rim = 1.0 - smoothstep(1.0 - uSoft, 1.0, vAt.z), aside = smoothstep(0.50, 0.90, d.z);
  vec2 hit = vL.xy + d.xy * (${(LZ + DEEP).toFixed(4)} - vL.z) / max(0.08, d.z) - vec2(vSide * ${EYE[0]}, ${EYE[1]});
  // (in each lens the picture goes along with whoever looks, so that it always stands whole in its middle; and the lens makes it larger)
  vec3 to = vec3(vSide * ${EYE[0]}, ${EYE[1]}, ${LZ}) - uCam; hit -= to.xy * ${DEEP.toFixed(4)} / max(0.02, to.z) * (vSide < 0.0 ? uMid.x : uMid.y);
  vec2 q = vec2(-hit.x, hit.y) / ${KEEP.toFixed(4)} / mix(1.0, uZoom, uBend); q *= 1.0 + uBend * 0.05 * dot(q, q);
  vec3 c = vec3(0.0); float a = 1.0;
  if (uLive > 0.5 && vSide < 0.0) a = 1.0 - rim * aside;
  else {
    vec2 out_ = smoothstep(vec2(1.0), vec2(0.90), abs(q)); float k = uBend * 0.010 * dot(q, q);
    c = vec3(texture2D(tPicture, q * (0.5 - k) + 0.5).r, texture2D(tPicture, q * 0.5 + 0.5).g, texture2D(tPicture, q * (0.5 + k) + 0.5).b);
    c *= rim * aside * out_.x * out_.y * (1.0 + 0.30 * uBend) * (vSide < 0.0 ? 1.0 : uOther);
  }
  // the coats on it mirror the lights a little violet; and along its upper edge lies a soft bow of light, as on any curved glass
  float F = 0.03 + 0.97 * pow(1.0 - max(0.0, dot(n, v)), 5.0); vec3 r = reflect(-v, n);
  c += (mirrored(vP, r, vec2(0.03)) * vec3(0.92, 0.82, 1.05) * F * 0.05) * uNear;
  float k = vAt.z / 1.03, bow = smoothstep(0.76, 0.90, k) * smoothstep(0.985, 0.94, k) * smoothstep(0.62, 0.98, dot(normalize(vAt.xy + 1e-6), vec2(0.66, 0.75)));
  c += vec3(0.78, 0.88, 1.0) * 0.050 * bow * uRim * aside;
  c += vec3(0.006, 0.0055, 0.008) * uNear * (1.0 - aside);
  gl_FragColor = vec4(c, a);
}`;

/* What the shadows are counted in: the light headset laid down on the table, once for every ray (an
   instance), each a hair nearer than the one before, so none counts a place twice.
   aRay: a point of the lamp (w 1) or of a lens (w 2), or a way up to the sky (w 0). */
const LAY_VERT = /* glsl */ `
attribute vec4 aRay; attribute vec3 aAdd; uniform float uTable, uCount; varying vec3 vAdd;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float h = p.y - uTable, w = 1.0; vec2 at = p.xz; vAdd = aAdd; vec4 ray = aRay;
  if (ray.w > 1.5) ray = vec4((modelMatrix * vec4(ray.xyz, 1.0)).xyz, 1.0);
  if (ray.w > 0.5) { float H = ray.y - uTable; w = H - h; at = ray.xz * w + (p.xz - ray.xz) * H; }
  else at -= ray.xz * h / ray.y;
  gl_Position = vec4(at / ${SPREAD.toFixed(3)}, (0.9 - 1.8 * (float(gl_InstanceID) + 0.5) / uCount) * w, w);
}`;
const LAY = 'varying vec3 vAdd; void main() { gl_FragColor = vec4(vAdd, 1.0); }';

const TABLE_FRAG = /* glsl */ `
${COMMON}
uniform sampler2D tNoise, tMirror, tLaid; uniform sampler2D tHigh; uniform mat4 uMirrorM; uniform vec2 uMirrorPx, uMirrorS; uniform vec3 uFocus; uniform float uTable, uCoc;
varying vec3 vP;
vec4 noise(vec2 p, float blur) { return texture2D(tNoise, p, blur); }
void main() {
  vec3 v = normalize(cameraPosition - vP), n = vec3(0.0, 1.0, 0.0); float far = distance(cameraPosition, vP);
  // sharp where the headset stands, softer before and behind it, as through a camera
  float blur = min(4.5, uCoc * abs(1.0 / far - 1.0 / uFocus.x) * uFocus.x);
  // walnut boards, lying nearly along the picture
  const mat2 turned = mat2(${Math.cos(0.30).toFixed(4)}, ${(-Math.sin(0.30)).toFixed(4)}, ${Math.sin(0.30).toFixed(4)}, ${Math.cos(0.30).toFixed(4)});
  vec2 p = turned * vP.xz + vec2(3.0, 0.043);
  float board = floor(p.y / 0.158), y = p.y - (board + 0.5) * 0.158, own = hash1(board + 4.0); p.x += own * 7.3;
  vec4 slow = noise(vec2(p.x * 0.31, own * 3.1 + y * 0.7), 0.0), mid = noise(vec2(p.x * 0.9, p.y * 5.0), blur), low = noise(vec2(p.x * 0.55, p.y * 17.0), blur);
  // its yearly rings, cut nearly along the trunk: long, steep and never twice as wide
  float deep = 0.010 + 0.125 * slow.r * slow.r, c0 = (own - 0.5) * 0.09, away = sqrt((y - c0) * (y - c0) + deep * deep), ring = away / 0.0050 + (mid.r - 0.5) * 1.5 + (low.g - 0.5) * 0.7, px = fwidth(ring) * (1.0 + blur);
  float f = fract(ring), one = hash1(floor(ring)), late = smoothstep(0.15, 0.93, f) * (1.0 - smoothstep(0.93, 1.0, f)); late = mix(late * (0.35 + 0.9 * one), 0.32, smoothstep(0.25, 0.8, px));
  float fibre = noise(vec2(p.x * 2.3, p.y * 58.0), blur + 0.2).g * 0.5 + noise(vec2(p.x * 6.0, p.y * 150.0), blur + 0.2).b * 0.5;
  float pore = smoothstep(0.60, 0.82, noise(vec2(p.x * 7.0, p.y * 175.0), blur + 0.2).a) * (0.45 + 0.55 * late);
  float tone = 0.44 + 0.75 * (low.r - 0.5) + 0.55 * (slow.g - 0.5) + 0.26 * (own - 0.5) - 0.30 * (late - 0.32) + 1.05 * (fibre - 0.5);
  vec3 wood = mix(vec3(0.040, 0.0215, 0.0125), vec3(0.180, 0.104, 0.058), clamp(tone, 0.0, 1.0)); wood *= 1.0 - 0.55 * pore;
  // (fibres that lie a little up or down take the light differently: soft bars across the grain)
  wood *= 1.0 + 0.34 * (noise(vec2(p.x * 4.5, p.y * 1.3 + own), blur).r - 0.5);
  float seam = abs(abs(y) - 0.079), sp = fwidth(p.y) * (1.0 + blur); float gap = smoothstep(0.0007 + sp, 0.0, seam) * min(1.0, 0.0009 / sp); wood *= 1.0 - 0.85 * gap;
  // the light on it, less what the headset keeps away
  vec2 at = vP.xz / ${SPREAD.toFixed(3)} * 0.5 + 0.5; vec3 kept = vec3(0.0);
  vec2 e = abs(at - 0.5); float in_ = smoothstep(0.5, 0.46, max(e.x, e.y));
  for (int i = 0; i < 5; i++) { float a = float(i) * 1.2566 + 0.4; kept += texture2D(tLaid, at + vec2(cos(a), sin(a)) * 0.0020).rgb; } kept *= 0.2 * in_;
  float key = 1.0 - kept.r, sky = 1.0 - kept.g; sky *= sky * 0.35 + 0.65;
  vec3 matt = lE[0] * falls(0, vP, n) * key + (lE[1] * falls(1, vP, n) * 0.28 + lE[2] * falls(2, vP, n)) * sky + vec3(0.016, 0.0125, 0.0105) * uRoomLit * sky + eyes(vP, n) * (1.0 - kept.b);
  // varnish: a soft shine, broken by the grain, in which the headset stands once more
  vec3 m = normalize(vec3((fibre - 0.5) * 0.020 + (late - 0.36) * 0.006, 1.0, (fibre - 0.5) * 0.050)), r = reflect(-v, m); float F = 0.040 + 0.96 * pow(1.0 - max(0.0, dot(m, v)), 5.0);
  // (the light on the headset's face is for the headset: on the wood it would lie like fog)
  vec2 soft = vec2(0.24); vec3 seen = lamp(0, vP, r, soft) + lamp(1, vP, r, soft) * 0.16 + lamp(2, vP, r, soft) + room(r) + around(r);
  // (how high what is mirrored here stands over the table says how soft it is)
  vec4 q = uMirrorM * vec4(vP, 1.0); vec2 u = q.xy / q.w * 0.5 + 0.5, high = textureLod(tHigh, u, 2.0).rg + textureLod(tHigh, u, 4.0).rg * 0.02 + vec2(0.0003, 0.001);
  float t = min(0.3, high.x / high.y / max(0.12, r.y));
  q = uMirrorM * vec4(vP + vec3(m.x, 0.0, m.z) * t, 1.0); u = q.xy / q.w * 0.5 + 0.5;
  vec2 wide = (0.007 + t * 0.17) / far * uMirrorS; vec4 img = vec4(0.0); float lod = clamp(log2(1.0 + wide.x * 0.42 / uMirrorPx.x), 0.0, 6.0);
  for (int i = 0; i < 10; i++) { float a = float(i) * 2.39996, k = sqrt((float(i) + 0.5) / 10.0); img += textureLod(tMirror, u + vec2(cos(a), sin(a) * 1.5) * wide * k, lod); } img /= 10.0;
  vec2 o = smoothstep(vec2(0.5), vec2(0.42), abs(u - 0.5)); img *= o.x * o.y;
  seen = seen * (1.0 - img.a) + img.rgb;
  vec3 c = wood * matt * (1.0 - 0.5 * F) + seen * F * (1.0 - 0.6 * pore - 0.8 * gap) * mix(0.25, 1.0, sky);
  // the table goes off into the dark
  float gone = smoothstep(1.35, 0.30, length(vP.xz - vec2(0.10, -0.05))); c *= gone; c += around(vec3(-v.x, max(0.0, -v.y), -v.z)) * (1.0 - gone) * 0.9;
  gl_FragColor = vec4(c, 1.0);
}`;
const WALL_FRAG = /* glsl */ `
${COMMON}
varying vec3 vD; void main() { gl_FragColor = vec4(around(normalize(vD)), 1.0); }`;

/* ---------------- a small tile of noise, in four grains ---------------- */
function grains(N = 256) {
  const px = new Uint8Array(N * N * 4), lattice = (s, seed) => { let x = seed; const g = new Float32Array(s * s); for (let i = 0; i < g.length; i++) { x = (x * 16807) % 2147483647; g[i] = x / 2147483647; } return g; };
  const layers = [[4, 5], [8, 7], [16, 11], [32, 13], [64, 17], [128, 19]].map(([s, seed]) => [s, lattice(s, seed * 7919), lattice(s, seed * 104729)]);
  const at = (g, s, x, y) => { const u = (x / N) * s, v = (y / N) * s, i = Math.floor(u), j = Math.floor(v), a = smooth(u - i), b = smooth(v - j), i1 = (i + 1) % s, j1 = (j + 1) % s; return lerp(lerp(g[j * s + i], g[j * s + i1], a), lerp(g[j1 * s + i], g[j1 * s + i1], a), b); };
  const mix = (x, y, w, k) => { let s = 0, t = 0; layers.forEach((l, n) => { if (w[n]) { s += at(l[k], l[0], x, y) * w[n]; t += w[n]; } }); return clamp(((s / t) - 0.5) * 1.7 + 0.5) * 255; };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = (y * N + x) * 4;
    px[i] = mix(x, y, [1, 0.6, 0.35, 0.15, 0, 0], 1); px[i + 1] = mix(x, y, [0, 0.4, 0.7, 1, 0.8, 0.5], 1); px[i + 2] = mix(x, y, [0, 0, 0.3, 0.6, 1, 1], 2); px[i + 3] = mix(x, y, [0, 0, 0, 0.5, 1, 0.8], 1);
  }
  const t = new THREE.DataTexture(px, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true;
  return t;
}

export async function buildRest({ xr, renderer, pause, coarse, studio, through }) {
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(34, 1, 0.004, 12), head = new THREE.Group(); scene.add(head); head.matrixAutoUpdate = false;
  const U = { ...studio.U, uEyeA: { value: V(0, 0, 0) }, uEyeB: { value: V(0, 0, 0) }, uEyeN: { value: V(0, 0, -1) }, uGlow: { value: V(0, 0, 0) }, uWarm: { value: V(0.55, 0.05, -0.83).normalize() }, uRoomLit: { value: 1 },
    uTable: { value: TABLE }, uNear: { value: 0 }, uCup: { value: 0 }, uRim: { value: 0 }, uKeyM: { value: new THREE.Matrix4() }, uKeyV: { value: new THREE.Matrix4() } };

  /* ---- the headset: chapter 06's own model, in this light ---- */
  let model = null; xr.q3.traverse((o) => { if (o.isMesh) model = o; });
  const src = model.material, geo = model.geometry, own = new THREE.Matrix4().copy(model.matrixWorld);
  const hold = (mesh, matrix) => { mesh.matrixAutoUpdate = false; mesh.matrix.copy(matrix); mesh.frustumCulled = false; head.add(mesh); return mesh; };
  const FINE = coarse ? 768 : 1024, depth = new THREE.DepthTexture(FINE, FINE, THREE.UnsignedIntType); depth.compareFunction = THREE.LessEqualCompare; depth.minFilter = depth.magFilter = THREE.LinearFilter;
  const keyRT = new THREE.WebGLRenderTarget(FINE, FINE, { depthTexture: depth, generateMipmaps: false });
  const headMat = new THREE.ShaderMaterial({ uniforms: { ...U, tMap: { value: src.map }, tOrm: { value: src.roughnessMap }, tNor: { value: src.normalMap }, uNor: { value: src.normalScale }, uOwn: { value: own }, uUp: { value: 1 }, uCup: U.uCup, tKey: { value: depth } }, vertexShader: HEAD_VERT, fragmentShader: HEAD, side: THREE.DoubleSide, defines: { EX: EYE[0].toFixed(5), EY: `(${EYE[1].toFixed(5)})`, LZ: LZ.toFixed(5) } });
  hold(new THREE.Mesh(geo, headMat), own);
  const pane = xr.panes.children[0].material, glassy = new THREE.ShaderMaterial({ uniforms: { ...pane.uniforms, uScan: { value: -9 }, uBoxes: { value: 1 } }, vertexShader: pane.vertexShader, fragmentShader: pane.fragmentShader, defines: pane.defines, side: pane.side });
  for (const m of xr.panes.children) { m.updateMatrixWorld(true); hold(new THREE.Mesh(m.geometry, glassy), m.matrixWorld); }
  await pause();

  /* ---- the lenses: a ring round each, smooth over the model's own, and the glass in it ---- */
  const N = 96, one = new THREE.Matrix4(), rings = new THREE.BufferGeometry(), glass = new THREE.BufferGeometry();
  {
    // (from the soft part round it, in to its lip and down to the glass: [how much of the opening, how far towards the eye, which way it faces])
    const rows = [[1.125, 0.0052, -0.8, 0.6], [0.985, 0.0004, -0.8, 0.6], ...round(0.950, 0.0004, 0.015, 0, Q, 4).map(([r, y, a, b]) => [r, 0.0004 + (y - 0.0004) * 0.05, a, b]), ...round(0.925, 0.0004, 0.015, Q, Math.PI, 4).map(([r, y, a, b]) => [r, 0.0004 + (y - 0.0004) * 0.05, a, b]), [0.910, 0.0004, -0.55, 0.83], [0.850, -0.0018, -0.55, 0.83]];
    const P = [], Nn = [], K = [], O = [], I = [];
    for (const side of [-1, 1]) {
      const from = P.length / 3;
      rows.forEach(([k, h, nr, nh], j) => { for (let i = 0; i <= N; i++) { const a = (i / N) * TAU, r = lerp(outline(a, side), ROUND, clamp((1.125 - k) / 0.14)) * k, x = Math.cos(a) * r, y = Math.sin(a) * r; P.push(side * EYE[0] + x, EYE[1] + y, LZ + 0.0004 - h + TILT * y); Nn.push(Math.cos(a) * nr, Math.sin(a) * nr, -nh); K.push(j > rows.length - 2 ? 1 : j > rows.length - 3 ? 0.3 : 0); O.push(x, y); } });
      for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < N; i++) { const a = from + j * (N + 1) + i, b = a + N + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
    }
    rings.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); rings.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); rings.setAttribute('aKind', new THREE.Float32BufferAttribute(K, 1)); rings.setAttribute('aOff', new THREE.Float32BufferAttribute(O, 2)); rings.setIndex(I);
  }
  {
    const P = [], Nn = [], A = [], S = [], I = [], M = 10;
    for (const side of [-1, 1]) {
      const from = P.length / 3;
      for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) {
        const f = j / M, a = (i / N) * TAU, r = ROUND * GLASS_R * f, x = Math.cos(a) * r, y = Math.sin(a) * r, n = V(x / 0.026, y / 0.026 - TILT, -1).normalize();
        P.push(side * EYE[0] + x, EYE[1] + y, LZ - 0.0003 + TILT * y + 0.0030 * f * f); Nn.push(n.x, n.y, n.z); A.push(x, y, f * 1.03); S.push(side);
      }
      for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = from + j * (N + 1) + i, b = a + N + 1; I.push(a, a + 1, b, a + 1, b + 1, b); }
    }
    glass.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); glass.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); glass.setAttribute('aAt', new THREE.Float32BufferAttribute(A, 3)); glass.setAttribute('aSide', new THREE.Float32BufferAttribute(S, 1)); glass.setIndex(I);
  }
  const picture = new THREE.WebGLRenderTarget(coarse ? 704 : 896, coarse ? 704 : 896, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  picture.texture.anisotropy = 4;
  hold(new THREE.Mesh(rings, new THREE.ShaderMaterial({ uniforms: U, defines: { ROUND_: ROUND.toFixed(5) }, vertexShader: RING_VERT, fragmentShader: RING, side: THREE.DoubleSide })), one);
  const glassU = { ...U, tPicture: { value: picture.texture }, uCam: { value: V(0, 0, 0) }, uLive: { value: 0 }, uSoft: { value: 0.2 }, uBend: { value: 0 }, uMid: { value: new THREE.Vector2(0, 0.94) }, uZoom: { value: 1 }, uOther: { value: 1 } };
  hold(new THREE.Mesh(glass, new THREE.ShaderMaterial({ uniforms: glassU, vertexShader: GLASS_VERT, fragmentShader: GLASS, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor })), one);
  // (while the picture in the first lens is the live one, nothing that is behind that lens may be drawn over it)
  const first = new THREE.BufferGeometry(); first.setAttribute('position', glass.attributes.position); first.setIndex([...glass.index.array.slice(0, glass.index.count / 2)]);
  const hole = hold(new THREE.Mesh(first, new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide })), new THREE.Matrix4().makeTranslation(0, 0, 0.0002)); hole.renderOrder = -10;
  await pause();

  /* ---- how it is put down: its front edge first, then back on to its strap ---- */
  const at = geo.attributes.position, p = V(0, 0, 0), LEAN = -0.3633, LOW = [];
  {
    const y = new Float32Array(at.count), z = new Float32Array(at.count); for (let i = 0; i < at.count; i++) { p.fromBufferAttribute(at, i).applyMatrix4(own); y[i] = p.y; z[i] = p.z; }
    for (let k = 0; k <= 12; k++) { const a = (LEAN * k) / 12, c = Math.cos(a), s = Math.sin(a); let m = 9; for (let i = 0; i < y.length; i++) { const h = c * y[i] - s * z[i]; if (h < m) m = h; } LOW.push(m); }
  }
  await pause();
  const lowest = (k) => { const x = clamp(k) * 12, i = Math.min(11, Math.floor(x)); return lerp(LOW[i], LOW[i + 1], x - i); };

  /* ---- the shadows on the table ---- */
  const [LP, LI] = lighter(at, geo.index, 0.0042 / own.getMaxScaleOnAxis()), laidRT = new THREE.WebGLRenderTarget(coarse ? 512 : 768, coarse ? 512 : 768, { type: THREE.HalfFloatType });
  const laidU = { uTable: U.uTable, uCount: { value: 1 } }, lay = new THREE.InstancedBufferGeometry(); lay.setAttribute('position', new THREE.Float32BufferAttribute(LP, 3)); lay.setIndex(LI);
  // (from outside in, so any first part of them is an even picture of its light)
  const R2 = (i) => [(0.5 + i * 0.7548776662) % 1, (0.5 + i * 0.5698402910) % 1], RAYS = coarse ? [24, 32, 8] : [32, 48, 16], ALL = RAYS[0] + RAYS[1] + RAYS[2], rays = new THREE.InstancedBufferAttribute(new Float32Array(ALL * 4), 4), adds = new THREE.InstancedBufferAttribute(new Float32Array(ALL * 3), 3);
  lay.setAttribute('aRay', rays); lay.setAttribute('aAdd', adds); lay.instanceCount = laidU.uCount.value = ALL;
  const inv = new THREE.Matrix4().copy(own).invert();
  for (let i = 0; i < ALL; i++) {
    const kind = i < RAYS[0] ? 0 : i < RAYS[0] + RAYS[1] ? 1 : 2, [a, b] = R2(i);
    if (kind === 1) { const r = Math.sqrt(a) * 0.985, t = b * TAU; rays.setXYZW(i, Math.cos(t) * r, Math.sqrt(1 - r * r), Math.sin(t) * r, 0); }
    if (kind === 2) { const r = Math.sqrt(a) * 0.018, t = b * TAU; p.set((i % 2 ? 1 : -1) * EYE[0] + Math.cos(t) * r, EYE[1] + Math.sin(t) * r, LZ - 0.004).applyMatrix4(inv); rays.setXYZW(i, p.x, p.y, p.z, 2); }
    adds.setXYZ(i, kind === 0 ? 1 / RAYS[0] : 0, kind === 1 ? 1 / RAYS[1] : 0, kind === 2 ? 1 / RAYS[2] : 0);
  }
  const layMesh = new THREE.Mesh(lay, new THREE.ShaderMaterial({ uniforms: laidU, vertexShader: LAY_VERT, fragmentShader: LAY, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthFunc: THREE.LessDepth }));
  layMesh.frustumCulled = false; layMesh.matrixAutoUpdate = false;
  const layScene = new THREE.Scene(); layScene.add(layMesh);
  await pause();

  /* ---- the table, and the dark behind it ---- */
  const mirrorRT = new THREE.WebGLRenderTarget(512, 512, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, depthTexture: new THREE.DepthTexture(512, 512, THREE.UnsignedIntType) }), mirrorCam = new THREE.PerspectiveCamera();
  // how high over the table each point of that image is, much smaller
  const highRT = new THREE.WebGLRenderTarget(128, 128, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), mirrorI = new THREE.Matrix4();
  const highScene = new THREE.Scene(), highMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { tFar: { value: mirrorRT.depthTexture }, uMirrorI: { value: mirrorI }, uTable: U.uTable }, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `uniform highp sampler2D tFar; uniform mat4 uMirrorI; uniform float uTable; varying vec2 vUv; void main() { vec2 s = vec2(0.0);
      for (int i = 0; i < 16; i++) { vec2 u = vUv + (vec2(i % 4, i / 4) - 1.5) / 512.0; float z = texture2D(tFar, u).r; if (z < 1.0) { vec4 q = uMirrorI * vec4(vec3(u, z) * 2.0 - 1.0, 1.0); s += vec2(max(0.0, q.y / q.w - uTable), 1.0); } }
      gl_FragColor = vec4(s / 16.0, 0.0, 1.0); }` }));
  highMesh.frustumCulled = false; highScene.add(highMesh);
  const tableU = { ...U, tNoise: { value: grains() }, tMirror: { value: mirrorRT.texture }, tLaid: { value: laidRT.texture }, uMirrorM: { value: new THREE.Matrix4() }, tHigh: { value: highRT.texture }, uMirrorPx: { value: new THREE.Vector2(1 / 512, 1 / 512) }, uMirrorS: { value: new THREE.Vector2(1, 1) }, uFocus: { value: V(1, 0, 0) }, uCoc: { value: 5 } };
  const table = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.ShaderMaterial({ uniforms: tableU, vertexShader: 'varying vec3 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: TABLE_FRAG }));
  table.rotation.x = -Q; table.position.y = TABLE; table.renderOrder = 4; scene.add(table);
  const dark = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { ...U, uInv: { value: new THREE.Matrix4() } }, depthWrite: false,
    vertexShader: 'uniform mat4 uInv; varying vec3 vD; void main() { vec4 a = uInv * vec4(position.xy, 1.0, 1.0); vD = a.xyz / a.w - cameraPosition; gl_Position = vec4(position.xy, 0.99999, 1.0); }', fragmentShader: WALL_FRAG }));
  dark.renderOrder = 5; dark.frustumCulled = false; scene.add(dark);
  await pause();

  /* ---- the light: a low warm lamp to one side and behind it, a wide soft one before it, a narrow one over its back ---- */
  const LAMP = [V(0.62, 0.36, -0.62), V(0, -0.05, 0)], WARM = [1, 0.78, 0.54];
  const keyCam = new THREE.OrthographicCamera(-0.19, 0.19, 0.19, -0.19, 0.5, 1.7); keyCam.position.copy(LAMP[0]); keyCam.lookAt(LAMP[1]); keyCam.updateMatrixWorld();
  U.uKeyM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(keyCam.projectionMatrix).multiply(keyCam.matrixWorldInverse);
  U.uKeyV.value.copy(keyCam.matrixWorldInverse);
  const keyScene = new THREE.Scene(), keyMesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide })); keyMesh.matrixAutoUpdate = false; keyMesh.frustumCulled = false; keyScene.add(keyMesh);
  function light(u, glow) {
    // (it comes up only as the headset has backed away: before, its strap goes past behind the words, and is black. And
    //  while the lenses stand before the camera the strap stays dim: what they show is what is looked at)
    const come = seg(u, 0.304, REST) ** 2, up = lerp(0.55, 1, ramp(u, 0.12, 0.55)) * come; headMat.uniforms.uUp.value = lerp(0.16, 1, ramp(u, 0.375, 0.56)) * come;
    U.uRoomLit.value = come; U.uCup.value = S.clear * (1 - ramp(u, 0.40, 0.50)); U.uRim.value = S.clear * (1 - ramp(u, 0.42, 0.52));
    studio.set(0, LAMP[0], LAMP[1], 0.40, 0.40, WARM, 19 * up);
    studio.set(1, p.set(-0.75, 0.70, 0.95), LAMP[1], 0.9, 0.5, [1, 0.94, 0.87], 4.2 * ramp(u, 0.30, 0.66));
    studio.set(2, p.set(-0.95, 0.55, -1.55), LAMP[1], 1.7, 0.42, [1, 0.80, 0.62], 1.7 * up);
    U.uFade.value = 0; U.uGlow.value.set(0.84, 0.91, 1).multiplyScalar(glow);
  }
  // (the lamp's rays start all over it)
  studio.set(0, LAMP[0], LAMP[1], 0.40, 0.40, WARM, 1);
  for (let i = 0; i < RAYS[0]; i++) { const [a, b] = R2(i); p.copy(studio.U.lC.value[0]).addScaledVector(studio.U.lU.value[0], a * 2 - 1).addScaledVector(studio.U.lV.value[0], b * 2 - 1); rays.setXYZW(i, p.x, p.y, p.z, 1); }

  /* ---- the camera's way ----
     [u, what it looks at, how far round it stands and how high, how far away, how far aside it is put] */
  const LAST = [0.50, 0.215, -0.058], eye = V(0, 0, 0), from = new THREE.Matrix4();   // (how far round and how high it stands at the end, and what it looks at)
  let shape = '', way = null, d0 = 0.03, shown = 0.146, room = [0.5, 1, 0, 1];
  // (where the words leave room for the headset: js/now/boot.js)
  function place(r) { room = r; shape = ''; }
  // (how large the chip is in chapter 06's last picture: half its width, one step before the camera)
  function shows(k) { shown = k; shape = ''; }
  function layCamera(fov, aspect) {
    const key = `${fov}|${aspect.toFixed(3)}`; if (key === shape) return; shape = key;
    const halfV = Math.tan(THREE.MathUtils.degToRad(fov) / 2), halfH = halfV * aspect, tall = aspect < 1, [l, r, t, b] = room;
    // (at the start the lens reaches past every corner of the picture)
    d0 = 0.0166 / Math.hypot(halfV, halfH);
    // (in the end the chip fills each lens as far as its corners allow, however large it was in the picture)
    glassU.uZoom.value = FILL / (shown * (d0 + DEEP));
    // (put down, the headset is as large as that room lets it be: its own outline is measured for that)
    const x = -EYE[0], y = EYE[1], [az, el, ly] = LAST, wide = (r - l) * (tall ? 0.96 : 0.74), high = tall ? (b - t) * 0.9 : 0.44; let end = 0.8, cx = 0, cy = 0;
    pose_(1); turn.multiplyMatrices(pose, own);
    for (let k = 0; k < 4; k++) {
      let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      eye.set(Math.sin(az) * Math.cos(el) * end, ly + Math.sin(el) * end, Math.cos(az) * Math.cos(el) * end); from.lookAt(eye, look.set(0, ly, 0), camera.up).setPosition(eye).invert().multiply(turn);
      for (let i = 0; i < LP.length; i += 3) { p.set(LP[i], LP[i + 1], LP[i + 2]).applyMatrix4(from); const u = -p.x / p.z, v = -p.y / p.z; if (u < x0) x0 = u; if (u > x1) x1 = u; if (v < y0) y0 = v; if (v > y1) y1 = v; }
      end *= Math.max((x1 - x0) / (2 * halfH * wide), (y1 - y0) / (2 * halfV * high)); cx = (x0 + x1) / 2 / halfH; cy = (y0 + y1) / 2 / halfV;
    }
    // (so far that there is room for a line over the headset and one under it)
    const back = tall ? Math.max(0.39, 0.107 / halfH) : (aspect > 1.9 ? 0.200 : 0.172) / halfV;   // (a phone held sideways is low, and the words take more of it)
    const K = [
      [0, x, y, LZ, Math.PI, 0, d0, 0],
      [0.05, x, y, LZ, Math.PI, 0, d0 * 1.16, 0],
      [0.13, x, y, LZ, Math.PI, 0, Math.max(0.066, d0 * 1.9), 0],
      [0.20, x * 0.86, y, LZ, Math.PI, 0, Math.max(0.125, d0 * 3), 0],
      [0.27, x * 0.38, tall ? -0.020 : -0.024, LZ - 0.01, Math.PI, -0.02, lerp(0.115, back, 0.50), 0],
      [REST, 0, tall ? -0.012 : -0.0045, LZ - 0.04, Math.PI - 0.02, -0.045, back, 0],
      [0.46, 0.004, -0.030, 0.0, Math.PI - 0.95, 0.10, lerp(back, end, 0.55), 0.1],
      [0.58, 0.004, -0.038, 0.0, 1.22, 0.17, lerp(back, end, 0.88), 0.55],
      [0.72, 0, ly, 0.0, az, el, end, 1],
      [1, 0, ly, 0.0, az, el, end, 1],
    ];
    const xs = K.map((k) => k[0]); way = [1, 2, 3, 4, 5, 6, 7].map((n) => through(xs, K.map((k) => (n === 6 ? Math.log(k[n]) : k[n]))));
    way.put = [l + r - 1 - cx, (tall ? 1 - t - b : -0.09) - cy];
  }

  // how much of what is kept chapter 06's whole picture is
  function share(fov, aspect) { layCamera(fov, aspect); const h = Math.tan(THREE.MathUtils.degToRad(fov) / 2) * (d0 + DEEP) / KEEP; return [h * aspect, h]; }

  /* ---- a frame of it ---- */
  const S = { clear: 0, live: false, k: 1, x: 0, y: 0, u: 0 }, look = V(0, 0, 0), pose = new THREE.Matrix4(), turn = new THREE.Matrix4(), back = new THREE.Matrix4();
  const posed = new THREE.Matrix4(), camWas = V(0, 0, 0); let fresh = true;
  function pose_(u) {
    const k = ramp(u, 0.44, 0.71), lean = Math.pow(k, 1.25), gap = 0.0397 * (1 - ramp(u, 0.40, 0.645));
    turn.makeRotationX(LEAN * lean); pose.makeTranslation(0, TABLE - lowest(lean) + gap, 0).multiply(turn);
    head.matrix.copy(pose); head.matrixWorldNeedsUpdate = true;
  }
  /* Where everything is at u; and how chapter 06's own picture stands in the first lens, as long as that
     is still drawn: `live`, how large, and how far aside. */
  function update(u, fov, aspect, glow = 1) {
    layCamera(fov, aspect); pose_(u);
    const at = way.map((f) => f(u)), d = Math.exp(at[5]), az = at[3], el = at[4], halfV = Math.tan(THREE.MathUtils.degToRad(fov) / 2);
    look.set(at[0], at[1], at[2]);
    camera.fov = fov; camera.aspect = aspect; camera.near = Math.min(0.02, d * 0.2); camera.far = 9;
    camera.position.set(look.x + Math.sin(az) * Math.cos(el) * d, look.y + Math.sin(el) * d, look.z + Math.cos(az) * Math.cos(el) * d);
    camera.up.set(0, 1, 0); camera.lookAt(look); camera.updateProjectionMatrix();
    const e = camera.projectionMatrix.elements; e[8] = -way.put[0] * at[6]; e[9] = -way.put[1] * at[6];
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert(); camera.updateMatrixWorld();
    // the picture in the lens: as large as this against the whole of the camera's own
    const away = LZ - camera.position.z; S.live = u < 0.20; S.u = u; S.k = (d0 + DEEP) / (away + DEEP);
    S.x = (camera.position.x + EYE[0]) / ((away + DEEP) * halfV * aspect); S.y = (EYE[1] - camera.position.y) / ((away + DEEP) * halfV);
    const hx = 0.0262 / (away * halfV * aspect), hy = 0.0262 / (away * halfV), mx = (camera.position.x + EYE[0]) / (away * halfV * aspect), my = (EYE[1] - camera.position.y) / (away * halfV);
    const x0 = clamp((mx - hx + 1) / 2), x1 = clamp((mx + hx + 1) / 2), y0 = clamp((my - hy + 1) / 2), y1 = clamp((my + hy + 1) / 2); S.box = [x0, y0, x1 - x0, y1 - y0];
    // (the rim catches the light once all of it is below the words, wherever these end on this screen)
    const free = aspect < 1 ? 0.48 : aspect > 1.9 ? 0.38 : 0.60; S.clear = 1 - ramp(my + 0.0250 / (away * halfV), free, free + (aspect < 1 ? 0.22 : 0.18));
    glassU.uLive.value = S.live ? 1 : 0; hole.visible = S.live;
    glassU.uSoft.value = lerp(0.20, 0.05, ramp(away, 0.05, 0.22)); U.uNear.value = ramp(away, 0.045, 0.16); glassU.uBend.value = ramp(u, 0.20, 0.33); glassU.uMid.value.x = 0.94 * ramp(u, 0.20, 0.25);
    glassU.uCam.value.copy(camera.position).applyMatrix4(back.copy(pose).invert());
    // (the second lens lights up only once the chip in it is wholly in the picture: the screen's edge never cuts it)
    p.set(EYE[0], EYE[1], LZ).applyMatrix4(pose); const far = p.distanceTo(camera.position), edge = Math.abs(p.project(camera).x) + FILL * 1.12 / (far * halfV * aspect);
    glassU.uOther.value = u < 0.42 ? (1 - ramp(edge, 0.80, 0.98)) * S.clear : 1;
    U.uEyeA.value.set(-EYE[0], EYE[1], LZ - 0.002).applyMatrix4(pose); U.uEyeB.value.set(EYE[0], EYE[1], LZ - 0.002).applyMatrix4(pose); U.uEyeN.value.set(0, 0, -1).transformDirection(pose);
    light(u, glow);
    tableU.uFocus.value.x = camera.position.distanceTo(V0); dark.material.uniforms.uInv.value.copy(camera.matrixWorld).multiply(camera.projectionMatrixInverse);
    return S;
  }
  // the mirror image takes in the headset and nothing else, to be as sharp as it can
  function fitted() {
    let x0 = 9, x1 = -9, y0 = 9, y1 = -9; const m = turn.multiplyMatrices(mirrorCam.projectionMatrix, mirrorCam.matrixWorldInverse).multiply(pose), v = v4;
    for (let i = 0; i < 8; i++) { v.set(i & 1 ? 0.1 : -0.1, i & 2 ? 0.088 : -0.087, i & 4 ? 0.13 : -0.134, 1).applyMatrix4(m); if (v.w < 0.03) { x0 = y0 = -1; x1 = y1 = 1; break; } x0 = Math.min(x0, v.x / v.w); x1 = Math.max(x1, v.x / v.w); y0 = Math.min(y0, v.y / v.w); y1 = Math.max(y1, v.y / v.w); }
    x0 = Math.max(-1.3, x0 - 0.03); x1 = Math.min(1.3, x1 + 0.03); y0 = Math.max(-1.3, y0 - 0.03); y1 = Math.min(1.3, y1 + 0.03);
    const kx = 2 / Math.max(0.1, x1 - x0), ky = 2 / Math.max(0.1, y1 - y0), sx = -(x0 + x1) / 2 * kx, sy = -(y0 + y1) / 2 * ky, e = mirrorCam.projectionMatrix.elements;
    tableU.uMirrorS.value.set(kx * e[0] * 0.5, ky * e[5] * 0.5);
    for (let i = 0; i < 16; i += 4) { e[i] = e[i] * kx + e[i + 3] * sx; e[i + 1] = e[i + 1] * ky + e[i + 3] * sy; }
    mirrorCam.projectionMatrixInverse.copy(mirrorCam.projectionMatrix).invert();
  }
  const v4 = new THREE.Vector4(), V0 = V(0, TABLE + 0.05, 0);
  // what the picture needs drawn first: the shadows when the headset has moved, and its mirror image
  function before() {
    renderer.setClearColor(0x000000, 0);
    if (fresh || !posed.equals(pose)) {
      fresh = false; posed.copy(pose);
      layMesh.matrix.multiplyMatrices(pose, own); keyMesh.matrix.copy(layMesh.matrix);
      renderer.setRenderTarget(laidRT); renderer.render(layScene, camera);
      renderer.setRenderTarget(keyRT); renderer.render(keyScene, keyCam);
    }
    if (S.live) return;   // (the table can't be seen yet)
    mirrorCam.position.set(camera.position.x, 2 * TABLE - camera.position.y, camera.position.z); mirrorCam.up.set(0, -1, 0); mirrorCam.lookAt(look.x, 2 * TABLE - look.y, look.z);
    mirrorCam.near = camera.near; mirrorCam.far = camera.far; mirrorCam.projectionMatrix.copy(camera.projectionMatrix); mirrorCam.projectionMatrix.elements[8] *= -1; mirrorCam.projectionMatrix.elements[9] *= -1;
    mirrorCam.projectionMatrixInverse.copy(mirrorCam.projectionMatrix).invert(); mirrorCam.updateMatrixWorld();
    fitted();
    tableU.uMirrorM.value.multiplyMatrices(mirrorCam.projectionMatrix, mirrorCam.matrixWorldInverse); mirrorI.copy(tableU.uMirrorM.value).invert();
    const holed = hole.visible, alive = glassU.uLive.value; camWas.copy(glassU.uCam.value); table.visible = dark.visible = hole.visible = false; glassU.uLive.value = 0;
    glassU.uCam.value.copy(mirrorCam.position).applyMatrix4(back);
    renderer.setRenderTarget(mirrorRT); renderer.render(scene, mirrorCam); renderer.setRenderTarget(highRT); renderer.render(highScene, mirrorCam);
    table.visible = dark.visible = true; hole.visible = holed; glassU.uLive.value = alive; glassU.uCam.value.copy(camWas);
  }
  // what it holds on the graphics card, given back while the visitor is far away
  function letGo() { fresh = true; for (const t of [picture, keyRT, laidRT, mirrorRT, highRT]) t.dispose(); }
  return { scene, camera, share, place, shows, letGo, update, light, before, picture, scenes: [scene, layScene, keyScene, highScene] };
}
