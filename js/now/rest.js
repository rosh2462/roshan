/* The end of the page (chapter 07): taking the headset off.
 *
 *   chapter 06's last picture, the machine at work, is what the headset shows: a soft dark rim closes in
 *   round it, and it is a picture in a lens; the camera backs out of it, a second lens comes up beside
 *   the first, and it goes round to the front while the headset is put down on a table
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
import { TAU, Q, flat, round } from './shapes.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const ramp = (c, a, b) => smooth(seg(c, a, b));

/* ---------------- measures, in metres, from the headset's middle ---------------- */
const EYE = [0.0366, -0.0386], LZ = 0.0745;   // where the lenses are, and how far in
const TILT = 0.112;                           // (their upper edge lies a little deeper)
const DEEP = 0.040, KEEP = 0.034;             // the picture stands this far behind the lens; half of what is kept of it
const TABLE = -0.125;                         // the table, under it
const SPREAD = 0.62;                          // how much of the table the shadows are worked out for (half)
// an opening's outline, as the model has it: not quite round
const OUT = [25.88, 0.051, 0.285, -0.733, -0.715, 0.22, 0.345, -0.046, -0.491, -0.013, 0.061];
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
  return uGlow * s * 0.00046;
}
// the room it stands in: dark, with a breath of the lamp's warmth on the wall behind it
uniform vec3 uWarm; uniform float uRoomLit;
vec3 around(vec3 d) {
  float k = max(0.0, dot(normalize(vec3(d.x, d.y * 1.5 - 0.10, d.z)), uWarm));
  return (vec3(0.0105, 0.0088, 0.0082) + vec3(0.060, 0.034, 0.017) * k * k * k) * uRoomLit * smoothstep(-0.25, 0.25, d.y + 0.12);
}`;
const HEAD_VERT = 'varying vec3 vP, vN; varying vec2 vUv2; void main() { vUv2 = uv; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }';
const HEAD = /* glsl */ `
${COMMON}
uniform sampler2D tMap, tOrm; uniform highp sampler2DShadow tKey; uniform mat4 uKeyM; uniform float uTable;
varying vec3 vP, vN; varying vec2 vUv2;
// how much of the lamp gets here
float reaches(vec3 p, vec3 n) {
  vec3 q = (uKeyM * vec4(p + n * 0.0016, 1.0)).xyz; float s = 0.0, a = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2832;
  for (int i = 0; i < 12; i++) { float r = sqrt((float(i) + 0.5) / 12.0), t = a + float(i) * 2.39996; s += texture(tKey, vec3(q.xy + vec2(cos(t), sin(t)) * r * 0.0125, q.z - 0.0016)); }
  return s / 12.0;
}
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  vec3 orm = texture2D(tOrm, vUv2, 1.0).rgb, base = texture2D(tMap, vUv2).rgb;
  // (the straps lie at the left of its picture: soft woven stuff, the rest is plastic)
  float strap = max(step(vUv2.x, 0.372) * step(0.53, vUv2.y), step(vUv2.x, 0.172) * step(vUv2.y, 0.36)) * step(0.3, base.g), rough = orm.g;
  if (strap > 0.5) {
    vec2 w = vUv2 * vec2(760.0, 760.0), f = fwidth(w); float k = smoothstep(0.75, 0.25, max(f.x, f.y));
    vec2 s = sin(w * 6.2832); float cloth = s.x * s.y; base *= 1.0 + 0.10 * k * cloth; orm = texture2D(tOrm, vUv2, 4.0).rgb; rough = 0.62; n = normalize(n + (dFdx(vP) * s.x * 60.0 + dFdy(vP) * s.y * 60.0) * 0.0 );
  }
  float open_ = mix(0.35, 1.0, orm.r), metal = orm.b * (1.0 - strap); vec3 r = reflect(-v, n);
  float h = vP.y - uTable, near = 1.0 - 0.72 * exp(-max(0.0, h) / 0.022) * (0.5 - 0.5 * n.y);
  float key = reaches(vP, n);
  vec3 matt = lE[0] * falls(0, vP, n) * key + (lE[1] * falls(1, vP, n) + lE[2] * falls(2, vP, n)) * mix(0.55, 1.0, open_) * near;
  matt += (around(n) * 1.6 + vec3(0.020, 0.012, 0.007) * uRoomLit * max(0.0, 0.5 - 0.5 * n.y)) * open_ * near + eyes(vP, n);
  float F = pow(1.0 - max(0.0, dot(n, v)), 5.0); vec3 f0 = mix(vec3(0.04), base, metal), f = f0 + (vec3(1.0) - f0) * F * (1.0 - 0.72 * rough);
  vec2 wide = vec2(rough * rough * 0.9 + 0.04);
  vec3 seen = lamp(0, vP, r, wide) * key + lamp(1, vP, r, wide) + lamp(2, vP, r, wide) * open_ + around(r) * open_;
  if (r.y < 0.0) seen = mix(seen, vec3(0.030, 0.016, 0.008) * lE[0] * 0.10, smoothstep(0.0, -0.3, r.y));
  vec3 c = base * (1.0 - metal) * matt + seen * f;
  gl_FragColor = vec4(c, 1.0);
}`;
const RING_VERT = 'attribute float aKind; varying vec3 vP, vN; varying float vK; void main() { vK = aKind; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }';
const RING = /* glsl */ `
${COMMON}
uniform float uNear; varying vec3 vP, vN; varying float vK;
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n; vec3 r = reflect(-v, n);
  float F = 0.05 + 0.95 * pow(1.0 - max(0.0, dot(n, v)), 5.0);
  vec3 c = mirrored(vP, r, vec2(0.10)) * (0.05 + 0.5 * F) + (lE[0] * falls(0, vP, n) + lE[1] * falls(1, vP, n)) * 0.012;
  c += uGlow * vK * 0.10;   // (its inner side stands in the light of the picture)
  gl_FragColor = vec4(c * uNear, 1.0);
}`;
const GLASS_VERT = 'attribute vec3 aAt; attribute float aSide; varying vec3 vP, vL, vN, vAt; varying float vSide; void main() { vL = position; vAt = aAt; vSide = aSide; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }';
/* A lens: the picture stands a little way behind it, so it moves in it as the camera does, and is gone
   when seen from too far aside. uLive: it is not drawn here, but already there, under the lens. */
const GLASS = /* glsl */ `
${COMMON}
uniform sampler2D tPicture; uniform vec3 uCam; uniform float uLive, uSoft, uNear, uBend; varying vec3 vP, vL, vN, vAt; varying float vSide;
void main() {
  vec3 d = normalize(vL - uCam), v = normalize(cameraPosition - vP), n = normalize(vN);
  float rim = 1.0 - smoothstep(1.0 - uSoft, 1.0, vAt.z), aside = smoothstep(0.50, 0.90, d.z);
  vec2 hit = vL.xy + d.xy * (${(LZ + DEEP).toFixed(4)} - vL.z) / max(0.08, d.z) - vec2(vSide * ${EYE[0]}, ${EYE[1]}), q = vec2(-hit.x, hit.y) / ${KEEP.toFixed(4)};
  q *= 1.0 + uBend * 0.06 * dot(q, q);
  vec3 c = vec3(0.0); float a = 1.0;
  if (uLive > 0.5 && vSide < 0.0) a = 1.0 - rim * aside;
  else {
    vec2 out_ = smoothstep(vec2(1.0), vec2(0.90), abs(q)); float k = uBend * 0.010 * dot(q, q);
    c = vec3(texture2D(tPicture, q * (0.5 - k) + 0.5).r, texture2D(tPicture, q * 0.5 + 0.5).g, texture2D(tPicture, q * (0.5 + k) + 0.5).b);
    c *= rim * aside * out_.x * out_.y;
  }
  // the coats on it mirror the lights violet and green
  float F = 0.03 + 0.97 * pow(1.0 - max(0.0, dot(n, v)), 5.0); vec3 r = reflect(-v, n), m = reflect(-v, normalize(n * vec3(-0.6, -0.6, 1.0)));
  c += (mirrored(vP, r, vec2(0.03)) * vec3(0.95, 0.75, 1.15) * F + mirrored(vP, m, vec2(0.10)) * vec3(0.012, 0.028, 0.022)) * uNear;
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
uniform sampler2D tNoise, tMirror, tLaid; uniform mat4 uMirrorM; uniform vec3 uBoxA, uBoxB, uFocus; uniform float uTable, uCoc;
varying vec3 vP;
vec4 noise(vec2 p, float blur) { return texture2D(tNoise, p, blur); }
void main() {
  vec3 v = normalize(cameraPosition - vP), n = vec3(0.0, 1.0, 0.0); float far = distance(cameraPosition, vP);
  // sharp where the headset stands, softer before and behind it, as through a camera
  float blur = min(4.5, uCoc * abs(1.0 / far - 1.0 / uFocus.x) * uFocus.x);
  // walnut boards, lying nearly along the picture
  vec2 p = mat2(${Math.cos(0.30).toFixed(4)}, ${(-Math.sin(0.30)).toFixed(4)}, ${Math.sin(0.30).toFixed(4)}, ${Math.cos(0.30).toFixed(4)}) * vP.xz + vec2(3.0, 0.043);
  float board = floor(p.y / 0.158), y = p.y - (board + 0.5) * 0.158, own = hash1(board + 4.0); p.x += own * 7.3;
  vec4 slow = noise(vec2(p.x * 0.42, own * 3.1 + y * 0.9), 0.0), mid = noise(vec2(p.x * 1.7, p.y * 9.0), blur);
  float deep = 0.012 + 0.16 * slow.r * slow.r, c0 = (own - 0.5) * 0.07, ring = sqrt((y - c0) * (y - c0) + deep * deep) / 0.0098 + (mid.r - 0.5) * 0.55, px = fwidth(ring) * (1.0 + blur);
  float f = fract(ring), late = smoothstep(0.25, 0.92, f) * (1.0 - smoothstep(0.92, 1.0, f)); late = mix(late, 0.36, smoothstep(0.35, 0.9, px));
  float fibre = noise(vec2(p.x * 3.1, p.y * 74.0), blur + 0.3).g * 0.6 + noise(vec2(p.x * 9.0, p.y * 190.0), blur + 0.3).b * 0.4;
  float pore = smoothstep(0.63, 0.80, noise(vec2(p.x * 11.0, p.y * 210.0), blur + 0.4).a) * (0.35 + 0.65 * late);
  float tone = 0.30 + 0.34 * (slow.g - 0.3) + 0.30 * own - 0.42 * late + 0.55 * (fibre - 0.5);
  vec3 wood = mix(vec3(0.034, 0.0165, 0.0090), vec3(0.165, 0.086, 0.043), clamp(tone, 0.0, 1.0)); wood *= 1.0 - 0.62 * pore;
  float seam = abs(abs(y) - 0.079), sp = fwidth(p.y) * (1.0 + blur); float gap = smoothstep(0.0007 + sp, 0.0, seam) * min(1.0, 0.0009 / sp); wood *= 1.0 - 0.85 * gap;
  // the light on it, less what the headset keeps away
  vec2 at = vP.xz / ${SPREAD.toFixed(3)} * 0.5 + 0.5; vec3 kept = vec3(0.0);
  vec2 e = abs(at - 0.5); float in_ = smoothstep(0.5, 0.46, max(e.x, e.y));
  for (int i = 0; i < 5; i++) { float a = float(i) * 1.2566 + 0.4; kept += texture2D(tLaid, at + vec2(cos(a), sin(a)) * 0.0020).rgb; } kept *= 0.2 * in_;
  float key = 1.0 - kept.r, sky = 1.0 - kept.g; sky *= sky * 0.35 + 0.65;
  vec3 matt = lE[0] * falls(0, vP, n) * key + (lE[1] * falls(1, vP, n) + lE[2] * falls(2, vP, n)) * sky + vec3(0.016, 0.0125, 0.0105) * uRoomLit * sky + eyes(vP, n) * (1.0 - kept.b);
  // varnish: a soft shine, broken by the grain, in which the headset stands once more
  vec3 m = normalize(vec3((fibre - 0.5) * 0.020 + (late - 0.36) * 0.006, 1.0, (fibre - 0.5) * 0.050)), r = reflect(-v, m); float F = 0.040 + 0.96 * pow(1.0 - max(0.0, dot(m, v)), 5.0);
  vec3 seen = mirrored(vP, r, vec2(0.24, 0.24)) + around(r);
  vec3 ta = (uBoxA - vP) / r, tb = (uBoxB - vP) / r, t0 = min(ta, tb), t1 = max(ta, tb); float t = max(0.0, max(t0.x, max(t0.y, t0.z))), t2 = min(t1.x, min(t1.y, t1.z));
  t = t < t2 ? t : 0.30; vec4 q = uMirrorM * vec4(vP + vec3(m.x, 0.0, m.z) * t * 1.2, 1.0); vec2 u = q.xy / q.w * 0.5 + 0.5; float wide = t * 0.20 / max(0.15, far);
  vec4 img = vec4(0.0); float lod = clamp(log2(1.0 + wide * 512.0 * 0.55), 0.0, 6.0);
  for (int i = 0; i < 6; i++) { float a = float(i) * 1.0472 + 0.3; img += textureLod(tMirror, u + vec2(cos(a), sin(a) * 1.3) * wide * 0.34, lod); } img /= 6.0;
  vec2 o = smoothstep(vec2(0.5), vec2(0.42), abs(u - 0.5)); img *= o.x * o.y;
  seen = seen * (1.0 - img.a) + img.rgb;
  vec3 c = wood * matt * (1.0 - 0.5 * F) + seen * F * (1.0 - 0.6 * pore - 0.8 * gap) * mix(0.55, 1.0, sky);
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
    uTable: { value: TABLE }, uNear: { value: 0 }, uKeyM: { value: new THREE.Matrix4() } };

  /* ---- the headset: chapter 06's own model, in this light ---- */
  let model = null; xr.q3.traverse((o) => { if (o.isMesh) model = o; });
  const src = model.material, geo = model.geometry, own = new THREE.Matrix4().copy(model.matrixWorld);
  const hold = (mesh, matrix) => { mesh.matrixAutoUpdate = false; mesh.matrix.copy(matrix); mesh.frustumCulled = false; head.add(mesh); return mesh; };
  const depth = new THREE.DepthTexture(1024, 1024, THREE.UnsignedIntType); depth.compareFunction = THREE.LessEqualCompare; depth.minFilter = depth.magFilter = THREE.LinearFilter;
  const keyRT = new THREE.WebGLRenderTarget(1024, 1024, { depthTexture: depth, generateMipmaps: false });
  const headMat = new THREE.ShaderMaterial({ uniforms: { ...U, tMap: { value: src.map }, tOrm: { value: src.roughnessMap }, tKey: { value: depth } }, vertexShader: HEAD_VERT, fragmentShader: HEAD, side: THREE.DoubleSide });
  const body = hold(new THREE.Mesh(geo, headMat), own);
  for (const m of xr.panes.children) { m.updateMatrixWorld(true); hold(new THREE.Mesh(m.geometry, m.material), m.matrixWorld); }
  await pause();

  /* ---- the lenses: a ring round each, smooth over the model's own, and the glass in it ---- */
  const N = 96, one = new THREE.Matrix4(), rings = new THREE.BufferGeometry(), glass = new THREE.BufferGeometry();
  {
    // (from outside over its lip and down to the glass: [how much of the opening, how far towards the eye, which way it faces])
    const rows = [...flat([0.965, -0.0030], [0.965, 0.0004]), ...round(0.950, 0.0004, 0.015, 0, Q, 4).map(([r, y, a, b]) => [r, 0.0004 + (y - 0.0004) * 0.05, a, b]), ...flat([0.950, 0.00115], [0.868, 0.00115]), ...round(0.868, 0.0004, 0.015, Q, Math.PI, 4).map(([r, y, a, b]) => [r, 0.0004 + (y - 0.0004) * 0.05, a, b]), ...flat([0.853, 0.0004], [0.800, -0.0030])];
    const P = [], Nn = [], K = [], I = [];
    for (const side of [-1, 1]) {
      const from = P.length / 3;
      rows.forEach(([k, h, nr, nh], j) => { for (let i = 0; i <= N; i++) { const a = (i / N) * TAU, r = outline(a, side) * k, x = Math.cos(a) * r, y = Math.sin(a) * r; P.push(side * EYE[0] + x, EYE[1] + y, LZ + 0.0004 - h + TILT * y); Nn.push(Math.cos(a) * nr, Math.sin(a) * nr, -nh); K.push(j > rows.length - 4 ? 1 : 0); } });
      for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < N; i++) { const a = from + j * (N + 1) + i, b = a + N + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
    }
    rings.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); rings.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); rings.setAttribute('aKind', new THREE.Float32BufferAttribute(K, 1)); rings.setIndex(I);
  }
  {
    const P = [], Nn = [], A = [], S = [], I = [], M = 10;
    for (const side of [-1, 1]) {
      const from = P.length / 3;
      for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) {
        const f = j / M, a = (i / N) * TAU, r = outline(a, side) * 0.842 * f, x = Math.cos(a) * r, y = Math.sin(a) * r, n = V(x / 0.060, y / 0.060 - TILT, -1).normalize();
        P.push(side * EYE[0] + x, EYE[1] + y, LZ - 0.0003 + TILT * y + 0.0030 * f * f); Nn.push(n.x, n.y, n.z); A.push(x, y, f * 0.842 / 0.81); S.push(side);
      }
      for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = from + j * (N + 1) + i, b = a + N + 1; I.push(a, a + 1, b, a + 1, b + 1, b); }
    }
    glass.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); glass.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); glass.setAttribute('aAt', new THREE.Float32BufferAttribute(A, 3)); glass.setAttribute('aSide', new THREE.Float32BufferAttribute(S, 1)); glass.setIndex(I);
  }
  const picture = new THREE.WebGLRenderTarget(1024, 1024, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  picture.texture.anisotropy = 4;
  const ringMesh = hold(new THREE.Mesh(rings, new THREE.ShaderMaterial({ uniforms: U, vertexShader: RING_VERT, fragmentShader: RING, side: THREE.DoubleSide })), one);
  const glassU = { ...U, tPicture: { value: picture.texture }, uCam: { value: V(0, 0, 0) }, uLive: { value: 0 }, uSoft: { value: 0.2 }, uBend: { value: 0 } };
  const lens = hold(new THREE.Mesh(glass, new THREE.ShaderMaterial({ uniforms: glassU, vertexShader: GLASS_VERT, fragmentShader: GLASS, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor })), one);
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
  const R2 = (i) => [(0.5 + i * 0.7548776662) % 1, (0.5 + i * 0.5698402910) % 1], RAYS = [30, 30, 12], rays = new THREE.InstancedBufferAttribute(new Float32Array(72 * 4), 4), adds = new THREE.InstancedBufferAttribute(new Float32Array(72 * 3), 3);
  lay.setAttribute('aRay', rays); lay.setAttribute('aAdd', adds); lay.instanceCount = 72; laidU.uCount.value = 72;
  const inv = new THREE.Matrix4().copy(own).invert();
  for (let i = 0; i < 72; i++) {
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
  const mirrorRT = new THREE.WebGLRenderTarget(512, 512, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), mirrorCam = new THREE.PerspectiveCamera();
  const tableU = { ...U, tNoise: { value: grains() }, tMirror: { value: mirrorRT.texture }, tLaid: { value: laidRT.texture }, uMirrorM: { value: new THREE.Matrix4() }, uBoxA: { value: V(-0.1, TABLE, -0.125) }, uBoxB: { value: V(0.1, TABLE + 0.137, 0.14) }, uFocus: { value: V(1, 0, 0) }, uCoc: { value: 5 } };
  const table = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.ShaderMaterial({ uniforms: tableU, vertexShader: 'varying vec3 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: TABLE_FRAG }));
  table.rotation.x = -Q; table.position.y = TABLE; table.renderOrder = -4; scene.add(table);
  const dark = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { ...U, uInv: { value: new THREE.Matrix4() } }, depthWrite: false,
    vertexShader: 'uniform mat4 uInv; varying vec3 vD; void main() { vec4 a = uInv * vec4(position.xy, 1.0, 1.0); vD = a.xyz / a.w - cameraPosition; gl_Position = vec4(position.xy, 0.99999, 1.0); }', fragmentShader: WALL_FRAG }));
  dark.renderOrder = -5; dark.frustumCulled = false; scene.add(dark);
  await pause();

  /* ---- the light: a low warm lamp to one side and behind it, a wide soft one before it, a narrow one over its back ---- */
  const LAMP = [V(0.80, 0.24, -0.62), V(0, -0.05, 0)], WARM = [1, 0.70, 0.42];
  const keyCam = new THREE.OrthographicCamera(-0.19, 0.19, 0.19, -0.19, 0.5, 1.7); keyCam.position.copy(LAMP[0]); keyCam.lookAt(LAMP[1]); keyCam.updateMatrixWorld();
  U.uKeyM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(keyCam.projectionMatrix).multiply(keyCam.matrixWorldInverse);
  const keyScene = new THREE.Scene(), keyMesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide })); keyMesh.matrixAutoUpdate = false; keyMesh.frustumCulled = false; keyScene.add(keyMesh);
  function light(u, glow) {
    const up = lerp(0.55, 1, ramp(u, 0.12, 0.55));
    studio.set(0, LAMP[0], LAMP[1], 0.42, 0.42, WARM, 15 * up);
    studio.set(1, p.set(-0.55, 0.75, 1.05), LAMP[1], 1.1, 0.8, [1, 0.93, 0.86], 0.62 * ramp(u, 0.30, 0.66));
    studio.set(2, p.set(-0.35, 0.9, -0.55), LAMP[1], 1.0, 0.16, [0.80, 0.90, 1], 1.5 * up);
    U.uGlow.value.set(0.80, 0.86, 1).multiplyScalar(glow);
  }
  // (the lamp's rays start all over it)
  studio.set(0, LAMP[0], LAMP[1], 0.42, 0.42, WARM, 1);
  for (let i = 0; i < RAYS[0]; i++) { const [a, b] = R2(i); p.copy(studio.U.lC.value[0]).addScaledVector(studio.U.lU.value[0], a * 2 - 1).addScaledVector(studio.U.lV.value[0], b * 2 - 1); rays.setXYZW(i, p.x, p.y, p.z, 1); }

  /* ---- the camera's way ----
     [u, what it looks at, how far round it stands and how high, how far away, how far aside it is put] */
  let shape = '', way = null, d0 = 0.03;
  function layCamera(fov, aspect) {
    const key = `${fov}|${aspect.toFixed(3)}`; if (key === shape) return; shape = key;
    const halfV = Math.tan(THREE.MathUtils.degToRad(fov) / 2), halfH = halfV * aspect, narrow = aspect < 1;
    // (at the start the lens reaches past every corner of the picture)
    d0 = 0.0166 / Math.hypot(halfV, halfH);
    const end = Math.max(0.155 / (halfH * (narrow ? 0.86 : 0.40)), 0.095 / (halfV * (narrow ? 0.30 : 0.42))), x = -EYE[0], y = EYE[1];
    const back = Math.max(0.36, 0.118 / halfH);
    const K = [
      [0, x, y, LZ, Math.PI, 0, d0, 0],
      [0.05, x, y, LZ, Math.PI, 0, d0 * 1.16, 0],
      [0.13, x, y, LZ, Math.PI, 0, Math.max(0.066, d0 * 1.9), 0],
      [0.20, x * 0.93, y, LZ, Math.PI, 0, Math.max(0.115, d0 * 3), 0],
      [0.27, x * 0.55, y - 0.001, LZ - 0.01, Math.PI, 0, lerp(0.115, back, 0.42), 0],
      [0.35, 0, -0.040, LZ - 0.04, Math.PI - 0.10, 0.03, back, 0],
      [0.46, 0.004, -0.030, 0.0, Math.PI - 0.95, 0.10, lerp(back, end, 0.55), 0.1],
      [0.58, 0.004, -0.038, 0.0, 1.22, 0.17, lerp(back, end, 0.88), 0.55],
      [0.72, 0, -0.058, 0.0, 0.55, 0.215, end, 1],
      [1, 0, -0.058, 0.0, 0.50, 0.215, end * 0.985, 1],
    ];
    const xs = K.map((k) => k[0]); way = [1, 2, 3, 4, 5, 6, 7].map((n) => through(xs, K.map((k) => (n === 6 ? Math.log(k[n]) : k[n]))));
    way.put = narrow ? [0, -0.52] : [0.42, 0]; way.end = end;
  }

  // how much of what is kept chapter 06's whole picture is
  function share(fov, aspect) { layCamera(fov, aspect); const h = Math.tan(THREE.MathUtils.degToRad(fov) / 2) * (d0 + DEEP) / KEEP; return [h * aspect, h]; }

  /* ---- a frame of it ---- */
  const S = { live: false, k: 1, x: 0, y: 0, u: 0 }, look = V(0, 0, 0), pose = new THREE.Matrix4(), turn = new THREE.Matrix4(), back = new THREE.Matrix4();
  let stood = '', posed = '';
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
    const hx = 0.0225 / (away * halfV * aspect), hy = 0.0235 / (away * halfV), mx = (camera.position.x + EYE[0]) / (away * halfV * aspect), my = (EYE[1] - camera.position.y) / (away * halfV);
    const x0 = clamp((mx - hx + 1) / 2), x1 = clamp((mx + hx + 1) / 2), y0 = clamp((my - hy + 1) / 2), y1 = clamp((my + hy + 1) / 2); S.box = [x0, y0, x1 - x0, y1 - y0];
    glassU.uLive.value = S.live ? 1 : 0; hole.visible = S.live;
    glassU.uSoft.value = lerp(0.20, 0.05, ramp(away, 0.05, 0.22)); U.uNear.value = ramp(away, 0.045, 0.16); glassU.uBend.value = ramp(u, 0.20, 0.30);
    glassU.uCam.value.copy(camera.position).applyMatrix4(back.copy(pose).invert());
    U.uEyeA.value.set(-EYE[0], EYE[1], LZ - 0.002).applyMatrix4(pose); U.uEyeB.value.set(EYE[0], EYE[1], LZ - 0.002).applyMatrix4(pose); U.uEyeN.value.set(0, 0, -1).transformDirection(pose);
    light(u, glow);
    tableU.uFocus.value.x = camera.position.distanceTo(V0); dark.material.uniforms.uInv.value.copy(camera.matrixWorld).multiply(camera.projectionMatrixInverse);
    return S;
  }
  const V0 = V(0, TABLE + 0.05, 0);
  // what the picture needs drawn first: the shadows when the headset has moved, and its mirror image
  function before() {
    const key = pose.elements.map((x) => x.toFixed(5)).join();
    renderer.setClearColor(0x000000, 0);
    if (key !== posed) {
      posed = key;
      layMesh.matrix.multiplyMatrices(pose, own); keyMesh.matrix.copy(layMesh.matrix);
      renderer.setRenderTarget(laidRT); renderer.render(layScene, camera);
      renderer.setRenderTarget(keyRT); renderer.render(keyScene, keyCam);
    }
    mirrorCam.position.set(camera.position.x, 2 * TABLE - camera.position.y, camera.position.z); mirrorCam.up.set(0, -1, 0); mirrorCam.lookAt(look.x, 2 * TABLE - look.y, look.z);
    mirrorCam.near = camera.near; mirrorCam.far = camera.far; mirrorCam.projectionMatrix.copy(camera.projectionMatrix); mirrorCam.projectionMatrix.elements[8] *= -1;
    mirrorCam.projectionMatrixInverse.copy(mirrorCam.projectionMatrix).invert(); mirrorCam.updateMatrixWorld();
    tableU.uMirrorM.value.multiplyMatrices(mirrorCam.projectionMatrix, mirrorCam.matrixWorldInverse);
    const was = [hole.visible, glassU.uLive.value, glassU.uCam.value.clone()]; table.visible = dark.visible = hole.visible = false; glassU.uLive.value = 0;
    glassU.uCam.value.copy(mirrorCam.position).applyMatrix4(back);
    renderer.setRenderTarget(mirrorRT); renderer.render(scene, mirrorCam);
    table.visible = dark.visible = true; hole.visible = was[0]; glassU.uLive.value = was[1]; glassU.uCam.value.copy(was[2]);
  }
  return { scene, camera, share, update, light, before, picture, scenes: [scene, layScene, keyScene] };
}
