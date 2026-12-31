/* What the wafer of chapter 06 is made of, layer by layer: four foils that rise off its polished silicon
 * and hang over one another. From the bottom up: the transistors, the finest of all; fine copper wiring;
 * broad copper wiring; and the gold contacts. Each is a real thing of its own: its metal mirrors the
 * studio's lights, one sees through where there is none, and in each one the next above it is mirrored,
 * and its shadow falls there.
 *
 * One chip of each is painted into one channel of the same small picture, repeated over the disc like the
 * wafer's own chips (js/now/wafer.js), so every chip lies exactly over the same one below it. What is too
 * fine for the screen becomes an even veil there, not a flicker: the picture's smaller copies see to that.
 *
 * A foil is only itself where it has left the wafer: what lies flat on it is the wafer.
 */
import * as THREE from 'three';
import { STUDIO, RAINBOW } from './studio.js';
import { R, TILE, NOTCH_R, chance, outline } from './disc.js';

export const FOILS = 4;

/* ---- one chip of each layer, painted: contacts (red), broad wires (green), fine ones (blue), and the
   transistors, which are the wafer's own chip (alpha) ---- */
async function paint(chip, S, pause) {
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const g = cv.getContext('2d', { alpha: false, willReadFrequently: true }), r = chance(2203);
  const box = (x, y, w, h) => { g.fillRect(x * S, y * S, w * S, h * S); };
  const blank = () => { g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, S, S); g.fillStyle = '#fff'; };
  const px = new Uint8Array(S * S * 4);
  const keep = (n) => { const d = g.getImageData(0, 0, S, S).data; for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) px[((S - 1 - y) * S + x) * 4 + n] = d[(y * S + x) * 4]; };
  const E = 0.05;   // (the street between two chips)

  // the contacts: a field of square pads
  blank();
  const N = 4, step = (1 - 2 * E - 0.06) / N, pad = step * 0.62;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = E + 0.03 + (i + 0.5) * step, y = E + 0.03 + (j + 0.5) * step;
    g.beginPath(); g.roundRect((x - pad / 2) * S, (y - pad / 2) * S, pad * S, pad * S, pad * 0.2 * S); g.fill();
  }
  keep(0); await pause();

  // the broad wires: power, in wide rails up the chip, with straps across and a gap here and there
  blank();
  const rails = 7, rw = (1 - 2 * E) / rails;
  for (let i = 0; i < rails; i++) {
    let y = E; const x = E + i * rw + rw * 0.17, w = rw * 0.66;
    for (const cut of [0.30 + r() * 0.12, 0.62 + r() * 0.12, 1 - E]) { box(x, y, w, cut - y); y = cut + 0.022; }
  }
  for (const y of [0.17, 0.485, 0.80]) { const a = Math.floor(r() * 3), b = rails - Math.floor(r() * 3); box(E + a * rw + rw * 0.17, y, (b - a) * rw - rw * 0.34, 0.062); }
  keep(1); await pause();

  // the fine ones: across the chip, line under line, in blocks that are wired more closely or less
  blank();
  const rows = 40, rh = (1 - 2 * E) / rows;
  for (const [x0, x1] of [[E, 0.36], [0.375, 0.64], [0.655, 1 - E]]) for (let j = 0, on = 0; j < rows; j++) {
    if (j % 10 === 0) on = 0.42 + 0.26 * r();
    if (j % 10 === 9) continue;
    let x = x0; const y = E + j * rh + rh * (1 - on) / 2;
    while (x < x1 - 0.03) { const w = Math.min(x1 - x, 0.12 + r() * 0.5); box(x, y, w, rh * on); x += w + 0.016; }
  }
  keep(2); await pause();

  // the transistors
  blank(); g.imageSmoothingQuality = 'high'; g.drawImage(chip, 0, 0, S, S); keep(3);
  const t = new THREE.DataTexture(px, S, S, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 16; t.needsUpdate = true;
  return t;
}

/* ---- where the foils are, and what a look meets on its way up through them (needs STUDIO). All in the
   wafer's own frame: its face is z = 0. ---- */
export const STACK = /* glsl */ `
uniform sampler2D tFoil; uniform vec4 uFoil[4], uBend[4]; uniform mat3 uTurn; uniform float uApart;   // (uFoil: how high it hangs, and its slope; uBend: along what it is bent, by how much, and how far it is bowed)
const float CLEAR = 0.05, LOW = 0.17;
float height(int k, vec2 q) { float s = dot(uBend[k].xy, q); return uFoil[k].x + dot(uFoil[k].yz, q) + uBend[k].z * s * s + uBend[k].w * dot(q, q); }
vec2 slope(int k, vec2 q) { return uFoil[k].yz + uBend[k].xy * (2.0 * uBend[k].z * dot(uBend[k].xy, q)) + 2.0 * uBend[k].w * q; }
float own(int k, vec2 q) { return smoothstep(0.0003, 0.0030, height(k, q)); }
float ink(int k, vec4 s) { return k == 3 ? s.r : k == 2 ? s.g : k == 1 ? s.b : 0.36 + 0.58 * s.a; }
vec3 metal(int k) { return k == 3 ? vec3(1.22, 0.60, 0.13) : k == 2 ? vec3(0.95, 0.40, 0.20) : k == 1 ? vec3(0.74, 0.25, 0.13) : vec3(0.20, 0.10, 0.44); }
float inside(vec2 q) { return min(RADIUS - length(q), length(q + vec2(0.0, RADIUS)) - NOTCH); }
// from p along r (and the same in the world), past the foils over number k, to the lights: \`low\` is what lights the foils from below, \`shine\` how much of the lights is seen
vec3 beyond(vec3 p, vec3 r, vec3 pw, vec3 rw, int k, float rough, vec2 gx, vec2 gy, float far, vec3 low, float shine) {
  vec3 c = vec3(0.0); float left = 1.0;
  if (uApart > 0.0 && r.z > 0.02) for (int j = k + 1; j < 4; j++) {
    float t = (height(j, p.xy) - p.z) / r.z; t = max(0.0, (height(j, p.xy + r.xy * t) - p.z) / r.z);
    vec2 q = p.xy + r.xy * t; float wide = rough * t, grow = 1.0 + t / far, fine = max(length(gx), length(gy));
    grow = max(grow, wide / TILE / fine); float w = wide + fine * TILE + 0.0002;
    float has = own(j, q); if (left < 0.04 || has <= 0.0 || inside(q) < -w) continue;
    // (blurred by a rough metal it has the same blur both ways, which costs a quarter)
    float even = fine * grow; vec4 s = rough > 0.05 ? textureGrad(tFoil, q / TILE + 0.5, vec2(even, 0.0), vec2(0.0, even)) : textureGrad(tFoil, q / TILE + 0.5, gx * grow, gy * grow); float m = ink(j, s);
    float a = smoothstep(-w, w, inside(q) - 0.0004) * has * mix(CLEAR, 1.0, m * smoothstep(0.0019, 0.0023, inside(q)));
    vec3 lit = metal(j) * low;
    // (in the bare silicon: each fainter than the one before, with its edge as a fine line)
    if (k < 0) lit = lit * (j == 0 ? 0.95 : 0.80) / (1.0 + 0.45 * float(j)) + vec3(0.30, 0.29, 0.34) * smoothstep(0.0010 + w, 0.0003, inside(q)) / (1.0 + float(j));
    c += left * a * lit; left *= 1.0 - a;
  }
  return c + left * shine * mirrored(pw, rw, vec2(rough));
}`;

// (what falls on it from the lights changes slowly over a disc: worked out at its corners)
const VERT = /* glsl */ `
${STUDIO}
uniform vec4 uFoil[4], uBend[4]; uniform int uK; uniform mat4 uPose; uniform mat3 uTurn; uniform vec3 uEye;
varying vec3 vL, vP, vLow, vKey, vRest;
void main() {
  vec2 q = position.xy; float s = dot(uBend[uK].xy, q);
  vL = vec3(q, uFoil[uK].x + dot(uFoil[uK].yz, q) + uBend[uK].z * s * s + uBend[uK].w * dot(q, q));
  vec4 w = uPose * vec4(vL, 1.0); vP = w.xyz;
  vec3 n = normalize(vec3(-uFoil[uK].yz - uBend[uK].xy * (2.0 * uBend[uK].z * s) - 2.0 * uBend[uK].w * q, 1.0)); n = uTurn * n * sign(dot(n, uEye - vL));
  vLow = lE[1] * falls(1, vP, uTurn * vec3(0.0, 0.0, -1.0)); vKey = lE[0] * falls(0, vP, n); vRest = lE[1] * falls(1, vP, n) + lE[2] * falls(2, vP, n);
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const FRAG = /* glsl */ `
#define ORDERS 1
${STUDIO}
${RAINBOW}
${STACK}
uniform int uK; uniform vec3 uEye; uniform float uLit; uniform sampler2D tChip;
varying vec3 vL, vP, vLow, vKey, vRest;
void main() {
  float is = own(uK, vL.xy); if (is <= 0.0) discard;
  vec2 q = vL.xy, g = q / TILE + 0.5, gx = dFdx(g) * 1.2, gy = dFdy(g) * 1.2; float fine = max(length(gx), length(gy)), in_ = inside(q);
  vec3 eye = uEye - vL; float far = length(eye); vec3 v = eye / far;
  // it is never quite flat: slow waves, a few to the disc
  float f = float(uK); vec2 wave = 0.006 * vec2(sin(q.y * 61.0 + f * 2.1 + 2.0 * sin(q.x * 33.0 + f)), sin(q.x * 53.0 - f * 1.7 + 2.0 * sin(q.y * 41.0 + f * 3.0)));
  vec3 n = normalize(vec3(-slope(uK, q) + wave, 1.0)); float top = dot(n, v) > 0.0 ? 1.0 : -1.0;
  float m = ink(uK, textureGrad(tFoil, g, gx, gy)), field = smoothstep(0.0019, 0.0023, in_);
  // its wires stand up a little: their edges catch the light
  vec2 d = vec2(0.0); float up = 0.30 * smoothstep(0.06, 0.015, fine);
  if (up > 0.0) { float e = max(fine * 0.75, 0.004); vec2 a = vec2(fine, 0.0), b = a.yx; d = up * (vec2(ink(uK, textureGrad(tFoil, g + vec2(e, 0.0), a, b)), ink(uK, textureGrad(tFoil, g + vec2(0.0, e), a, b))) - ink(uK, textureGrad(tFoil, g, a, b))); }
  vec3 nb = normalize(n - vec3(d, 0.0)) * top; n *= top;
  float cosv = max(0.02, dot(n, v)), graze = pow(1.0 - cosv, 5.0);
  vec3 low = vLow * 1.2 + vec3(LOW);
  float rough = uK == 3 ? 0.07 : uK == 2 ? 0.10 : uK == 1 ? 0.16 : 0.09;
  vec3 r = reflect(-v, dot(nb, v) > 0.03 ? nb : n);
  vec3 seen = beyond(vL, r, vP, uTurn * r, uK, rough, gx, gy, far, low, 1.0);
  // what falls on it, past what hangs over it
  float shade = 1.0; vec3 l = (lC[0] - vP) * uTurn; float len = length(l); l /= len;
  if (l.z > 0.05) for (int j = uK + 1; j < 4; j++) {
    float t = (height(j, q) - vL.z) / l.z; vec2 o = q + l.xy * t; float w = t * 0.30 + 0.0006, wide = max(w / TILE, fine);
    if (inside(o) < -w) continue;
    float has = own(j, o); if (has > 0.0) shade *= 1.0 - 0.92 * smoothstep(-w, w, inside(o)) * has * mix(CLEAR, 1.0, ink(j, textureGrad(tFoil, o / TILE + 0.5, vec2(wide, 0.0), vec2(0.0, wide))));
  }
  vec3 lit = vKey * shade + vRest;
  vec3 tint = metal(uK), c; float tone = 1.0;
  if (uK == 0) {   // (the transistors are the wafer's own chip: its memory violet, its logic grey)
    vec3 chip = textureGrad(tChip, g, gx, gy).rgb; tone = 0.25 + 1.5 * chip.r;
    tint = mix(vec3(0.17, 0.15, 0.31), vec3(0.27, 0.11, 0.52), smoothstep(0.35, 0.85, chip.b)) * mix(vec3(1.0), vec3(0.8, 0.95, 1.25), chip.g);
  }
  c = seen * mix(tint, vec3(1.0), graze * 0.15) * tone + lit * tint * (uK == 0 ? 0.55 : 0.16) * tone;
  if (uK == 0) {
    vec3 tx = uTurn * vec3(1.0, 0.0, 0.0), ty = uTurn * vec3(0.0, 1.0, 0.0), wv = uTurn * v, wf = uTurn * n, pr = vec3(0.0);
    for (int i = 0; i < 2; i++) pr += rainbow(i, vP, wf, wv, tx, ty, 1.15) + rainbow(i, vP, wf, wv, ty, tx, 1.45);
    c += pr * vec3(0.50, 0.24, 0.80) * tone * 0.55 * shade;
  }
  // where there is no metal it is clear, but for a breath of light
  vec3 glass = seen * (0.02 + 0.14 * graze);
  float ga = CLEAR + 0.3 * graze, a = mix(ga, 1.0, m * field); c = mix(glass, c, m * field);
  // its edge
  float hair = fwidth(in_), edge = smoothstep(0.0006 + hair * 2.0, 0.0004 + hair * 0.6, in_);
  if (edge > 0.0) {
    vec3 o = normalize(n * 0.6 + vec3(q / length(q), 0.0)); vec3 ec = (mirrored(vP, uTurn * reflect(-v, o), vec2(0.30)) + 0.05) * mix(vec3(0.8), tint, 0.5);
    c = mix(c, min(ec, vec3(0.75)), edge); a = mix(a, 0.95, edge);
  }
  gl_FragColor = vec4(c * uLit * is, a * is);
}`;

// a disc that can bend: rings and spokes, the last ring the wafer's own outline
function foil(rings) {
  const rim = outline(150), n = rim.length, P = [0, 0, 0], I = [];
  for (let k = 1; k <= rings; k++) for (const [x, y] of rim) { const t = k / rings, l = Math.hypot(x, y), s = k < rings ? t * R / l : 1; P.push(x * s, y * s, 0); }
  // (the ring before the last one keeps clear of the notch)
  for (let i = 0; i < n; i++) I.push(0, 1 + i, 1 + (i + 1) % n);
  for (let k = 0; k < rings - 1; k++) for (let i = 0; i < n; i++) { const a = 1 + k * n + i, b = 1 + k * n + (i + 1) % n, c = a + n, d = b + n; I.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I);
  return g;
}

export async function buildLayers({ studio, chip, coarse, pause }) {
  const four = () => Array.from({ length: FOILS }, () => new THREE.Vector4());
  const U = { ...studio.U, tChip: { value: chip }, tFoil: { value: await paint(chip.image, 512, pause) }, uFoil: { value: four() }, uBend: { value: four() }, uTurn: { value: new THREE.Matrix3() }, uPose: { value: new THREE.Matrix4() }, uEye: { value: new THREE.Vector3() }, uApart: { value: 0 } };
  const defines = { TILE: TILE.toFixed(4), RADIUS: R.toFixed(3), NOTCH: NOTCH_R.toFixed(4), LAMPS: 3 };
  const lit = { value: 1 }, geo = foil(coarse ? 14 : 20), group = new THREE.Group(), meshes = [];
  for (let k = 0; k < FOILS; k++) {
    const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: { ...U, uK: { value: k }, uLit: lit }, defines, vertexShader: VERT, fragmentShader: FRAG,
      side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor }));
    m.frustumCulled = false; group.add(m); meshes.push(m);
  }
  group.visible = false;
  const back = new THREE.Matrix4();
  /* states: for each foil its height, the way it leans and how much, how it is bent along that way, and how
     far it is bowed. It is lifted by as much as it needs to clear the one under it. */
  const RIM = Array.from({ length: 12 }, (_, i) => [Math.cos(i * Math.PI / 6) * R, Math.sin(i * Math.PI / 6) * R]);
  const at = (k, x, y) => { const a = U.uFoil.value[k], b = U.uBend.value[k], s = b.x * x + b.y * y; return a.x + a.y * x + a.z * y + b.z * s * s + b.w * (x * x + y * y); };
  function set(pose, states) {
    let up = 0;
    for (let k = 0; k < FOILS; k++) {
      const { h, way, lean, bend, bow } = states[k], c = Math.cos(way), s = Math.sin(way);
      const a = U.uFoil.value[k].set(h, c * lean, s * lean, 0); U.uBend.value[k].set(c, s, bend, bow);
      let clear = at(k, 0, 0) - (k ? at(k - 1, 0, 0) : 0);
      for (const [x, y] of RIM) clear = Math.min(clear, at(k, x, y) - (k ? at(k - 1, x, y) : 0));
      a.x += Math.max(0, -clear);
      up = Math.max(up, a.x);
    }
    group.visible = up > 1e-5; U.uApart.value = group.visible ? 1 : 0;
    U.uPose.value.copy(pose); U.uTurn.value.setFromMatrix4(pose);
  }
  // (what is behind is drawn first: from the bottom up, and those over the eye from the top down)
  function see(camera) {
    U.uEye.value.copy(camera.position).applyMatrix4(back.copy(U.uPose.value).invert());
    const z = U.uEye.value.z;
    meshes.forEach((m, k) => { const h = U.uFoil.value[k].x; m.renderOrder = 10 + (h < z ? k : 2 * FOILS - k); });
  }
  return { group, U, lit, set, see };
}
