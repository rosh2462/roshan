/* Chapter 06's world: a city of light that turns out to be a microchip.
 *
 *   points of light settle into a city at night; a low flyover     "Imagine a city…"
 *   the camera pulls up: the whole city sits on a fingernail       "…smaller than your fingernail."
 *   from above: a square with gold contacts                        "It's a microchip." (Your phone runs on one.)
 *   back over the city                                             "Building them takes years of training."
 *   one block falters and dies; the blackout runs out from it      "One mistake, and the lights go out."
 *     block by block, as a power cut does
 *   a rewind; the lights come back                                 "In VR, you can undo it."
 *     (touch the dark city and it is you who undoes it: the light runs out from your finger)
 *   the camera rises over the whole lit city                       "A flight simulator, for chips."
 *
 * Built the way the HiWi lab is: nothing to download (every building, window,
 * street, tree, car and the finger are made here), a handful of draws for the
 * whole city, and the motion done on the graphics card from a few numbers, so
 * a frame costs the page almost nothing. No scene lights are used (the shading
 * is in these shaders).
 * Everything is a function of q (0..1), so scrolling back runs it backwards.
 */
import * as THREE from 'three';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;
const win = (p, a, b, c, d) => smooth(seg(p, a, b)) * (1 - smooth(seg(p, c, d)));
const rand = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function pchip(xs, ys) {   // monotone cubic: smooth through every key, no overshoot
  const n = xs.length, h = [], d = [], m = new Array(n).fill(0);
  for (let k = 0; k < n - 1; k++) { h[k] = xs[k + 1] - xs[k]; d[k] = (ys[k + 1] - ys[k]) / h[k]; }
  for (let k = 1; k < n - 1; k++) { if (d[k - 1] * d[k] <= 0) continue; const w1 = 2 * h[k] + h[k - 1], w2 = h[k] + 2 * h[k - 1]; m[k] = (w1 + w2) / (w1 / d[k - 1] + w2 / d[k]); }
  return (x) => {
    if (x <= xs[0]) return ys[0]; if (x >= xs[n - 1]) return ys[n - 1];
    let k = 0; while (x > xs[k + 1]) k++;
    const t = (x - xs[k]) / h[k], t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[k] + (t3 - 2 * t2 + t) * h[k] * m[k] + (-2 * t3 + 3 * t2) * ys[k + 1] + (t3 - t2) * h[k] * m[k + 1];
  };
}

/* Points of light that move smoothly. A point a pixel or so across snaps from one
   pixel to the next as it moves and flickers as its size crosses whole pixels, which
   reads as jitter. So each is drawn as a small round spot a couple of pixels across,
   positioned to a fraction of a pixel, its light spread so it keeps its brightness:
   softPoint(size, e) sets the sprite and returns the brightness factor (e: how much
   light a very small point carries); softPointA() is the spot's shape. */
export const POINT_VS = `
  varying float vPx, vS;
  float softPoint(float size, float e) {
    float sig = max(size * 0.19, 0.42);
    e = max(size * 0.19, e);
    vPx = max(size, sig * 5.0); vS = 1.0 / (2.0 * sig * sig);
    gl_PointSize = vPx;
    return (e * e) / (sig * sig);
  }`;
export const POINT_FS = `
  varying float vPx, vS;
  float softPointA() { vec2 d = (gl_PointCoord - 0.5) * vPx; return exp(-dot(d, d) * vS); }`;

// how bright the picture is behind the words (now.js darkens under them only when it needs to)
const brightAt = (q) => clamp(0.35 + 0.55 * win(q, 0.1, 0.18, 0.28, 0.34) + 0.35 * win(q, 0.66, 0.72, 0.77, 0.8) + 0.5 * win(q, 0.48, 0.52, 0.61, 0.64) + 0.4 * smooth(seg(q, 0.92, 0.98)));

/* where everything shares its light from: the wave that turns the city on, the blackout and the relight */
const LIGHT_UNI = 'uniform float uOn, uBlack, uRe, uFl, uIn, uWakeR, uReach, uEdge, uJit, uNB, uSick; uniform vec2 uBad, uFrom; uniform vec3 uWake[6];';
const LIGHT_FN = `
  // the blackout, 0 lit to 1 dark: a power cut, so whole blocks drop out together, outwards
  // from the block that failed, some holding on a moment longer than their neighbours
  float darkAt(vec2 p) {
    vec2 id = floor((p + 0.5) * uNB);
    float d = length(mix(p, (id + 0.5) / uNB - 0.5, 0.85) - uBad) + 0.13 * fract(sin(dot(id, vec2(27.7, 113.9))) * 2751.3);
    return smoothstep(d - 0.012, d + 0.012, uBlack * 1.08 - 0.04);
  }
  float cityLight(vec2 p) {
    float r = length(p);
    float on = smoothstep(r - 0.05, r + 0.03, uOn * 0.95);
    // (uSick: how well the block that fails first is holding, 1 to 0)
    float off = max(darkAt(p), (1.0 - uSick) * (1.0 - step(0.5, length(floor((p + 0.5) * uNB) - floor((uBad + 0.5) * uNB)))));
    // the light coming back: out from uFrom (the block, or where the visitor touched), each
    // block of the city a moment sooner or later than the next, brightest where it has just arrived
    vec2 id = floor((p + 0.5) * uNB);
    float f = length(p - uFrom) + uJit * 0.09 * fract(sin(dot(id, vec2(41.3, 289.1))) * 4375.5);
    float rad = uRe * (uReach + 0.03) - 0.03;
    float re = smoothstep(f - 0.03, f + 0.03, rad) * (1.1 + 1.3 * uEdge * exp(-max(0.0, rad - f) * 8.0));
    return max(on * (1.0 - off), re) * uFl;
  }
  // in the blackout, the visitor's own light: how awake the city is round where they touch it (0..1)
  float wakeAt(vec2 p) {
    if (uBlack < 0.01 || uWakeR <= 0.0) return 0.0;
    float w = 0.0;
    for (int i = 0; i < 6; i++) { float d = length(p - uWake[i].xy) / uWakeR; w = max(w, uWake[i].z * (1.0 - smoothstep(0.1, 1.0, d))); }
    return w * darkAt(p);
  }
  // the haze is lit by the city: warm while it is on, a cold trace of night when it goes dark
  vec3 haze() { return mix(vec3(0.09, 0.07, 0.06) * (0.3 + 0.7 * uOn), vec3(0.012, 0.016, 0.026), uBlack * (1.0 - uRe)); }
  float hash3(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }`;
// value noise, for skin and the like
const NOISE_FN = `
  float h31(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float vnoise(vec3 x) {
    vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(h31(i), h31(i + vec3(1, 0, 0)), f.x), mix(h31(i + vec3(0, 1, 0)), h31(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h31(i + vec3(0, 0, 1)), h31(i + vec3(1, 0, 1)), f.x), mix(h31(i + vec3(0, 1, 1)), h31(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }`;

export async function buildCity({ pause, coarse }) {
  const group = new THREE.Group(); group.visible = false;
  const lightU = { uOn: { value: 0 }, uBlack: { value: 0 }, uRe: { value: 0 }, uFl: { value: 1 }, uIn: { value: 1 }, uBad: { value: new THREE.Vector2() },
    uFrom: { value: new THREE.Vector2() }, uSick: { value: 1 }, uReach: { value: 0.97 }, uEdge: { value: 0 }, uJit: { value: 0 }, uNB: { value: coarse ? 9 : 11 },
    uWakeR: { value: 0 }, uWake: { value: Array.from({ length: 6 }, () => V(0, 0, 0)) } };
  const common = { uT: { value: 0 }, uH: { value: 400 }, uFog: { value: 0 } };

  /* ---------------- the plan: blocks, parks, buildings, their upper tiers and rooftop plant ---------------- */
  const NB = coarse ? 9 : 11, CELL = 1 / NB, ST = 0.18;
  const parks = new Set();
  for (let k = 0; k < 40 && parks.size < (coarse ? 4 : 6); k++) {
    const bi = Math.floor(rand(k * 13.7 + 2) * NB), bj = Math.floor(rand(k * 17.3 + 5) * NB);
    if (Math.hypot(bi + 0.5 - NB / 2, bj + 0.5 - NB / 2) > 1.6) parks.add(bi * NB + bj);    // not in the downtown
  }
  const bld = [], tiers = [], plant = [], trees = []; let seq = 0;
  for (let bi = 0; bi < NB; bi++) for (let bj = 0; bj < NB; bj++) {
    const x0 = -0.5 + bi * CELL + CELL * ST / 2, z0 = -0.5 + bj * CELL + CELL * ST / 2, s = CELL * (1 - ST);
    if (parks.has(bi * NB + bj)) {          // a park: trees, a path through it
      for (let t = 0; t < 26; t++) { const k = seq++; const tx = x0 + rand(k * 2.9) * s, tz = z0 + rand(k * 3.7) * s; if (Math.abs(tx - (x0 + s / 2)) < s * 0.06) continue; trees.push([tx, tz, 0.0035 + rand(k * 4.1) * 0.003]); }
      continue;
    }
    const kind = rand(bi * 31 + bj * 7), n = kind < 0.3 ? 2 : kind < 0.75 ? 3 : 4, cs = s / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const k = seq++, r = rand(k * 3.3 + 1);
      if (r < 0.06) continue;
      const x = x0 + (i + 0.5) * cs, z = z0 + (j + 0.5) * cs, centre = Math.hypot(x, z);
      const h = (0.012 + Math.pow(rand(k * 5.1), 2.2) * 0.07) * (1.25 - centre * 0.9);
      const w = cs * (0.72 + rand(k * 7.7) * 0.18), d = cs * (0.72 + rand(k * 9.1) * 0.18);
      bld.push({ x, z, w, d, h, r, k });
    }
  }
  const BAD = bld.reduce((b, c, i) => (Math.hypot(c.x - 0.06, c.z + 0.04) < Math.hypot(bld[b].x - 0.06, bld[b].z + 0.04) ? i : b), 0);
  bld[BAD].h = 0.085; lightU.uBad.value.set(bld[BAD].x, bld[BAD].z); lightU.uFrom.value.copy(lightU.uBad.value);
  bld.forEach((b) => {
    const k = b.k;
    // towers step back as they rise, and the tallest carry a spire
    if (b.h > 0.04 && rand(k * 11.3) > 0.35) {
      const t1 = 0.55 + rand(k * 12.1) * 0.2, h1 = b.h * (0.25 + rand(k * 12.9) * 0.2);
      tiers.push({ x: b.x, z: b.z, w: b.w * t1, d: b.d * t1, y: b.h, h: h1, r: rand(k * 13.3) });
      if (b.h > 0.06 && rand(k * 14.1) > 0.5) tiers.push({ x: b.x, z: b.z, w: b.w * t1 * 0.6, d: b.d * t1 * 0.6, y: b.h + h1, h: h1 * 0.6, r: rand(k * 14.7) });
      if (b.h > 0.065) plant.push({ x: b.x, z: b.z, w: 0.0012, d: 0.0012, y: b.h + h1, h: 0.03, spire: 1 });
    }
    // rooftop plant: air handlers, a water tank or two
    const np = 1 + Math.floor(rand(k * 15.1) * 3);
    for (let p = 0; p < np; p++) {
      const pw = b.w * (0.15 + rand(k * 16 + p) * 0.2), pd = b.d * (0.15 + rand(k * 17 + p) * 0.2);
      plant.push({ x: b.x + (rand(k * 18 + p) - 0.5) * (b.w - pw) * 0.8, z: b.z + (rand(k * 19 + p) - 0.5) * (b.d - pd) * 0.8, w: pw, d: pd, y: b.h, h: 0.002 + rand(k * 20 + p) * 0.003 });
    }
  });

  /* ---------------- the buildings: one shader for blocks, tiers and plant ----------------
   * per instance: aB = (x, z, r, style), aY = (base height, kind: 0 building, 1 plant, 2 spire, lit share) */
  const box = new THREE.BoxGeometry(1, 1, 1); box.translate(0, 0.5, 0); box.deleteAttribute('uv');
  const bU = { ...lightU, ...common, uForm: { value: 0 } };
  const bMat = new THREE.ShaderMaterial({
    uniforms: bU,
    vertexShader: `attribute vec4 aB; attribute vec4 aY; uniform float uForm;
      varying vec3 vWP; varying vec3 vN; flat varying vec4 vB; varying vec4 vY; varying vec3 vLoc;
      void main() {
        float r = length(aB.xy);
        float rise = clamp((uForm * 1.8 - (r / 0.72) * 0.8 - fract(abs(aB.z) * 7.31) * 0.15) / 0.35, 0.0, 1.0);
        rise = rise * rise * (3.0 - 2.0 * rise);
        rise = max(1e-4, rise);
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        wp.y *= rise;                                   // the whole stack grows from the street
        vWP = wp.xyz; vN = normalize(mat3(modelMatrix * instanceMatrix) * normal); vB = aB; vY = aY; vLoc = position;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: `${LIGHT_UNI} ${LIGHT_FN}
      uniform float uT, uFog; varying vec3 vWP; varying vec3 vN; flat varying vec4 vB; varying vec4 vY; varying vec3 vLoc;
      void main() {
        vec3 n = normalize(vN);
        float L = cityLight(vWP.xz);
        float side = 1.0 - step(0.5, abs(n.y)), roof = (1.0 - side) * step(0.0, n.y);
        vec3 V = normalize(cameraPosition - vWP);
        float style = vB.w, kind = vY.y;
        // concrete and glass under a night sky: cool from above, the street's warmth from below, darker at the foot
        vec3 base = mix(vec3(0.03, 0.033, 0.042), vec3(0.022, 0.03, 0.045), step(1.5, style));
        vec3 c = base * (0.75 + 0.25 * n.y) + vec3(0.045, 0.06, 0.095) * max(dot(n, normalize(vec3(-0.5, 0.8, 0.3))), 0.0) * 0.6;
        c *= 0.55 + 0.45 * smoothstep(0.0, 0.01, vWP.y);
        c += vec3(1.0, 0.6, 0.3) * L * 0.07 * (1.0 - smoothstep(0.0, 0.014, vWP.y)) * side;
        // glass catches the sky at a glance
        c += vec3(0.04, 0.055, 0.09) * pow(1.0 - max(dot(n, V), 0.0), 4.0) * side * (0.4 + 0.6 * step(1.5, style));
        if (kind < 0.5) {
          // windows, in the building's own rhythm: 0 punched grid, 1 ribbons, 2 curtain wall
          float dens = 360.0 + fract(abs(vB.z) * 41.0) * 220.0;
          float u = (abs(n.x) > 0.5 ? vWP.z : vWP.x) * dens, v = vWP.y * 520.0;
          float wx = style < 0.5 ? step(0.3, fract(u)) * step(fract(u), 0.72) : style < 1.5 ? step(0.08, fract(u * 0.25)) : step(0.06, fract(u));
          float wy = style < 1.5 ? step(0.32, fract(v)) * step(fract(v), 0.72) : step(0.1, fract(v));
          float w = wx * wy;
          float cellU = style < 1.5 && style > 0.5 ? floor(u * 0.25) : floor(u);
          float hw = hash3(vec3(cellU, floor(v), vB.z * 91.0));
          float floorLit = step(0.93, hash3(vec3(0.0, floor(v), vB.z * 13.0)));          // the odd fully lit floor
          float lit = max(step(1.0 - vY.w, hw), floorLit);
          vec3 warm = mix(vec3(1.0, 0.72, 0.42), vec3(0.74, 0.86, 1.0), step(0.9, hash3(vec3(cellU, floor(v), 3.0 + vB.z))));
          warm = mix(warm, vec3(1.0, 0.86, 0.66), step(1.5, style) * 0.5);
          c += warm * w * lit * side * L * (0.34 + 0.38 * fract(hw * 13.0));
          // someone is up: windows come on one by one, each at its own moment, nearest first
          float wk = wakeAt(vWP.xz) * (1.0 - min(L, 1.0)), at = fract(hw * 57.0) * 0.7;
          c += mix(warm, vec3(1.0, 0.7, 0.38), 0.75) * w * max(lit, step(0.45, hw)) * side * smoothstep(at, at + 0.12, wk) * (0.6 + 0.6 * fract(hw * 13.0));
          // mullions and a parapet line at the top
          c *= 1.0 - 0.25 * side * step(0.9, fract(u * 0.125)) * step(1.5, style);
          c += vec3(0.05, 0.05, 0.06) * side * smoothstep(0.985, 1.0, vLoc.y);
          // roofs: dark membrane, a few small lights
          vec2 rc = vWP.xz * 900.0;
          float rl = step(0.88, hash3(vec3(floor(rc), vB.z * 17.0))) * step(0.25, fract(rc.x)) * step(fract(rc.x), 0.75) * step(0.25, fract(rc.y)) * step(fract(rc.y), 0.75);
          c = mix(c, vec3(0.025, 0.026, 0.03) + vec3(1.0, 0.78, 0.5) * L * (0.015 + rl * 0.7), roof);
        } else if (kind < 1.5) {
          // rooftop plant: grey metal, catching the sky and a little of the city's glow
          c = vec3(0.05, 0.052, 0.058) * (0.6 + 0.4 * n.y) + vec3(1.0, 0.7, 0.4) * L * 0.02;
        } else {
          // a spire: dark, with a light at its tip that blinks red
          c = vec3(0.04, 0.042, 0.05);
          c += vec3(1.0, 0.08, 0.04) * smoothstep(0.92, 1.0, vLoc.y) * L * (0.6 + 1.6 * step(0.5, fract(uT * 0.45 + vB.z)));
        }
        float f = 1.0 - exp(-length(vWP - cameraPosition) * uFog);
        c = mix(c, haze(), f);
        gl_FragColor = vec4(c * uIn, 1.0);
      }`,
  });
  const M = new THREE.Matrix4(), Qn = new THREE.Quaternion(), E = new THREE.Euler();
  function instanced(list, toB, toY, toM) {
    const geo = box.clone();
    const aB = new Float32Array(list.length * 4), aY = new Float32Array(list.length * 4);
    list.forEach((b, i) => { aB.set(toB(b, i), i * 4); aY.set(toY(b, i), i * 4); });
    geo.setAttribute('aB', new THREE.InstancedBufferAttribute(aB, 4)); geo.setAttribute('aY', new THREE.InstancedBufferAttribute(aY, 4));
    const m = new THREE.InstancedMesh(geo, bMat, list.length); m.frustumCulled = false;
    list.forEach((b, i) => m.setMatrixAt(i, toM(b)));
    group.add(m); return m;
  }
  const style = (r) => (r < 0.45 ? 0 : r < 0.75 ? 1 : 2);
  instanced(bld,
    (b, i) => [b.x, b.z, b.r, style(rand(b.k * 21.7))],
    (b) => [0, 0, 0, 0.28 + rand(b.k * 22.3) * 0.3],
    (b) => M.compose(V(b.x, 0, b.z), Qn.identity(), V(b.w, b.h, b.d)));
  instanced(tiers, (t) => [t.x, t.z, t.r, style(rand(t.r * 99))], (t) => [t.y, 0, 0, 0.3 + t.r * 0.3], (t) => M.compose(V(t.x, t.y, t.z), Qn.identity(), V(t.w, t.h, t.d)));
  instanced(plant, (p) => [p.x, p.z, rand(p.x * 77 + p.z * 31), 0], (p) => [p.y, p.spire ? 2 : 1, 0, 0], (p) => M.compose(V(p.x, p.y, p.z), Qn.identity(), V(p.w, p.h, p.d)));
  await pause();

  /* trees in the parks: small dark crowns, lit from below by the paths */
  if (trees.length) {
    const tg = new THREE.IcosahedronGeometry(1, 1); tg.deleteAttribute('uv');
    const tm = new THREE.InstancedMesh(tg, new THREE.ShaderMaterial({
      uniforms: { ...lightU, uForm: bU.uForm },
      vertexShader: `uniform float uForm; varying vec3 vWP; varying vec3 vN;
        void main() { vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0); wp.y *= smoothstep(0.3, 0.9, uForm); vWP = wp.xyz; vN = normalize(mat3(modelMatrix * instanceMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * wp; }`,
      fragmentShader: `${LIGHT_UNI} ${LIGHT_FN} varying vec3 vWP; varying vec3 vN;
        void main() { vec3 n = normalize(vN); float L = cityLight(vWP.xz);
          vec3 c = vec3(0.016, 0.03, 0.02) * (0.6 + 0.4 * n.y) + vec3(0.9, 0.6, 0.3) * L * 0.05 * max(-n.y + 0.4, 0.0) + vec3(0.02, 0.05, 0.03) * hash3(floor(vWP * 3000.0)) * (0.06 + 0.44 * min(L, 1.0));
          gl_FragColor = vec4(c * uIn, 1.0); }`,
    }), trees.length);
    trees.forEach(([x, z, s], i) => tm.setMatrixAt(i, M.compose(V(x, s * 1.1, z), Qn.identity(), V(s, s * 0.9, s))));
    tm.frustumCulled = false; group.add(tm);
  }

  /* the ground: streets with lane lines and crossings, pavements, pools of lamp light, parks,
     and the chip's edge (a seal ring and a row of gold contacts) */
  const parkList = [...parks].map((v) => new THREE.Vector2(Math.floor(v / NB), v % NB));
  while (parkList.length < 6) parkList.push(new THREE.Vector2(-9, -9));
  const gU = { ...lightU, ...common, uChip: { value: 0 }, uPads: { value: 0 }, uParks: { value: parkList } };
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1.34, 1.34), new THREE.ShaderMaterial({
    uniforms: gU,
    vertexShader: 'varying vec3 vWP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `${LIGHT_UNI} ${LIGHT_FN}
      uniform float uT, uFog, uChip, uPads; uniform vec2 uParks[6]; varying vec3 vWP;
      void main() {
        vec2 p = vWP.xz; float L = max(cityLight(p), 0.8 * wakeAt(p));   // (and the street lamps under them)
        vec2 q = (p + 0.5) * ${NB}.0, g = fract(q), gw = fwidth(q), id = floor(q);
        float sw = ${(ST / 2).toFixed(3)};
        float m = max(abs(p.x), abs(p.y)), fm = fwidth(m);
        float inside = 1.0 - smoothstep(0.5, 0.5 + fm, m);
        vec2 e = min(g, 1.0 - g);                                    // distance into the block from its edge
        float rx = 1.0 - smoothstep(sw - gw.x, sw + gw.x, e.x), ry = 1.0 - smoothstep(sw - gw.y, sw + gw.y, e.y);
        float road = max(rx, ry), xing = rx * ry;
        float park = 0.0; for (int i = 0; i < 6; i++) park = max(park, 1.0 - step(0.5, length(id - uParks[i])));
        vec3 c = vec3(0.014, 0.016, 0.022);
        // pavements: a slightly lighter strip round each block
        float pave = (1.0 - road) * (1.0 - smoothstep(sw + 0.035, sw + 0.035 + gw.x, min(e.x, e.y)));
        c += vec3(0.02, 0.02, 0.024) * pave;
        // parks: dark grass, a lit path
        c = mix(c, vec3(0.012, 0.022, 0.014), park * (1.0 - road) * (1.0 - pave));
        c += vec3(1.0, 0.7, 0.4) * park * L * 0.25 * (1.0 - smoothstep(0.0, 0.015 + gw.x, abs(g.x - 0.5)));
        // lane lines (dashed) and zebra crossings at every junction
        vec2 cl = abs(g - 0.5);
        float laneX = rx * (1.0 - ry) * (1.0 - smoothstep(0.0, gw.x * 1.2, abs(e.x))) * step(0.5, fract(q.y * 8.0));
        float laneY = ry * (1.0 - rx) * (1.0 - smoothstep(0.0, gw.y * 1.2, abs(e.y))) * step(0.5, fract(q.x * 8.0));
        float zx = rx * smoothstep(sw * 0.35, sw * 0.35 + gw.y, e.y) * (1.0 - smoothstep(sw - gw.y, sw, e.y)) * step(0.5, fract(q.x * 70.0));
        float zy = ry * smoothstep(sw * 0.35, sw * 0.35 + gw.x, e.x) * (1.0 - smoothstep(sw - gw.x, sw, e.x)) * step(0.5, fract(q.y * 70.0));
        c += vec3(0.5, 0.48, 0.42) * (laneX + laneY) * (0.05 + 0.25 * L) * inside;
        c += vec3(0.5, 0.5, 0.48) * (zx + zy) * (1.0 - xing) * (0.03 + 0.22 * L) * inside;
        // street lamps along each pavement edge, and the warm pools they throw
        float lampLine = max(1.0 - smoothstep(0.0, 0.02, abs(e.x - sw)), 1.0 - smoothstep(0.0, 0.02, abs(e.y - sw))) * (1.0 - xing);
        float spacing = abs(e.x - sw) < abs(e.y - sw) ? q.y : q.x;
        float ls = (fract(spacing * 4.0) - 0.5) * 6.0; float lamp = exp(-ls * ls);
        float pool = (1.0 - smoothstep(0.0, sw * 0.9, min(abs(e.x - sw), abs(e.y - sw)))) * (0.35 + 0.65 * lamp);
        c += vec3(1.0, 0.62, 0.3) * road * inside * L * (0.05 + 0.5 * pool);
        c += vec3(1.0, 0.78, 0.5) * inside * L * lampLine * lamp * 0.9;
        // the chip's border: a silver seal ring, then gold contacts all round
        float ring = smoothstep(0.508, 0.508 + fm, m) * (1.0 - smoothstep(0.522, 0.522 + fm, m));
        float band = smoothstep(0.545, 0.545 + fm, m) * (1.0 - smoothstep(0.6, 0.6 + fm, m));
        float along = abs(p.x) > abs(p.y) ? p.y : p.x;
        float pad = band * step(0.3, fract(along * 46.0)) * step(fract(along * 46.0), 0.78);
        float sx = (p.x + p.y) * 0.7 - (uChip * 2.6 - 1.3);
        float sweep = exp(-sx * sx * 30.0) * step(0.001, uChip);
        c += vec3(0.6, 0.64, 0.7) * ring * (0.05 + 0.25 * uChip + 0.6 * sweep);
        c += vec3(1.0, 0.74, 0.32) * pad * (0.08 + 0.12 * L + 0.55 * uChip + 1.2 * sweep + 0.75 * uPads);
        float f = 1.0 - exp(-length(vWP - cameraPosition) * uFog);
        c = mix(c, haze(), f);
        gl_FragColor = vec4(c * uIn, 1.0);
      }`,
  }));
  ground.rotation.x = -Math.PI / 2; group.add(ground);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.04, 1.34), new THREE.MeshBasicMaterial({ color: 0x07080b }));
  slab.position.y = -0.0202; group.add(slab);

  /* the headset's die, laid exactly over the city it is about to become (js/now/xray.js draws the
     same pattern): the X-ray hands over to this, framed the same, and it fades as the city rises
     out of it. So the join between the two is a dissolve, with no dark moment and no jump. */
  const DIE = 0.6369;                                      // the city's half-size on the die's own scale
  const dieU = { uA: { value: 0 } };
  const dieMesh = new THREE.Mesh(new THREE.PlaneGeometry(DIE * 2 * 0.92, DIE * 2 * 0.92), new THREE.ShaderMaterial({
    uniforms: dieU, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec2 vD; void main(){ vD = position.xy / ' + DIE.toFixed(4) + '; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uA; varying vec2 vD;
      void main() {
        vec2 d = vD, a = abs(d); float m = max(a.x, a.y);
        float pads = step(0.82, m) * step(m, 0.97) * step(0.45, fract((a.x > a.y ? d.y : d.x) * 9.0));
        vec2 g = fract(d * 5.5);
        float blocks = step(m, 0.74) * step(0.12, g.x) * step(g.x, 0.88) * step(0.12, g.y) * step(g.y, 0.88);
        float lit = fract(sin(dot(floor(d * 22.0), vec2(41.3, 17.7))) * 9137.0);
        vec3 c = vec3(1.0, 0.72, 0.36) * (0.045 + pads * 0.9 + blocks * step(0.86, lit) * 0.9) + vec3(0.32, 0.66, 1.0) * blocks * 0.06;
        gl_FragColor = vec4(c * uA, 1.0);
      }`,
  }));
  dieMesh.rotation.x = -Math.PI / 2; dieMesh.position.y = 0.002; dieMesh.renderOrder = 9; group.add(dieMesh);
  let fromDie = false;
  const setFromDie = (v) => { fromDie = v; };

  /* traffic: headlights one way, tail lights the other */
  const NC = coarse ? 500 : 1000;
  {
    const a = new Float32Array(NC * 4);
    for (let i = 0; i < NC; i++) a.set([Math.floor(rand(i * 1.7) * (NB - 1)) + 1, rand(i * 2.3) < 0.5 ? 0 : 1, rand(i * 3.1), (0.3 + rand(i * 4.7)) * (rand(i * 5.9) < 0.5 ? -1 : 1)], i * 4);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NC * 3), 3)); g.setAttribute('aC', new THREE.BufferAttribute(a, 4));
    const m = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: { ...lightU, ...common }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec4 aC; uniform float uT, uH; ${LIGHT_UNI} varying float vA; varying vec3 vC; ${LIGHT_FN} ${POINT_VS}
        void main() {
          float along = fract(aC.z + uT * aC.w * 0.04) - 0.5, lane = -0.5 + aC.x / ${NB}.0 + (aC.w > 0.0 ? 0.004 : -0.004);
          vec3 p = aC.y < 0.5 ? vec3(along, 0.002, lane) : vec3(lane, 0.002, along);
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          // cars fade in and out at the city's edge, rather than jumping from one side to the other
          vA = uIn * cityLight(p.xz) * (1.0 - smoothstep(0.46, 0.5, abs(along))); vC = aC.w > 0.0 ? vec3(1.0, 0.88, 0.66) : vec3(1.0, 0.2, 0.12);
          vA *= softPoint(min(0.0035 * projectionMatrix[1][1] * uH / -mv.z, 6.0), 0.42);
        }`,
      fragmentShader: `varying float vA; varying vec3 vC; ${POINT_FS} void main(){ float a = vA * softPointA(); if (a < 0.004) discard; gl_FragColor = vec4(vC * a * 1.4, 1.0); }`,
    }));
    m.frustumCulled = false; group.add(m);
  }

  /* the light it is made from: a warm cloud that comes down and becomes the buildings */
  const NR = coarse ? 8000 : 14000;
  const rainU = { uK: { value: 0 }, uA: { value: 1 }, uH: common.uH };
  const rain = (() => {
    const to = new Float32Array(NR * 3), from = new Float32Array(NR * 3), r = new Float32Array(NR);
    for (let i = 0; i < NR; i++) {
      const b = bld[i % bld.length], face = Math.floor(rand(i * 2.1) * 4), u = rand(i * 2.7) - 0.5;
      to.set([b.x + (face === 0 ? b.w / 2 : face === 1 ? -b.w / 2 : u * b.w), rand(i * 1.9) * b.h, b.z + (face === 2 ? b.d / 2 : face === 3 ? -b.d / 2 : u * b.d)], i * 3);
      const a = rand(i * 3.3) * Math.PI * 2, rr = Math.sqrt(rand(i * 4.4)) * 0.75;
      from.set([Math.cos(a) * rr, 0.42 + (rand(i * 5.5) - 0.5) * 0.12 * (1 - rr), Math.sin(a) * rr], i * 3);
      r[i] = Math.hypot(b.x, b.z) / 0.72 * 0.7 + rand(i * 6.6) * 0.3;
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(to, 3)); g.setAttribute('aFrom', new THREE.BufferAttribute(from, 3)); g.setAttribute('aR', new THREE.BufferAttribute(r, 1));
    const m = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: rainU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec3 aFrom; attribute float aR; uniform float uK, uA, uH; varying float vA; ${POINT_VS}
        void main() {
          float k = clamp(uK * 1.8 - aR * 0.8, 0.0, 1.0); float e = 1.0 - (1.0 - k) * (1.0 - k) * (1.0 - k);
          vec3 p = mix(aFrom, position, e); p.y += sin(e * 3.14159) * 0.04;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          vA = uA * (0.3 + 0.7 * (1.0 - e)) * (1.0 - smoothstep(0.85, 1.0, k) * 0.8);
          vA *= softPoint(min(0.0032 * projectionMatrix[1][1] * uH / -mv.z, 5.0), 0.42);
        }`,
      fragmentShader: `varying float vA; ${POINT_FS} void main(){ float a = vA * softPointA(); if (a < 0.003) discard; gl_FragColor = vec4(vec3(1.0, 0.84, 0.6) * a, 1.0); }`,
    }));
    m.frustumCulled = false; group.add(m); return m;
  })();
  await pause();

  /* ---------------- a fingertip ----------------
   * One surface, as a finger is: the nail is part of it, a domed plate about two thirds of the
   * finger's width that runs to the tip and ends in a pale free edge; the skin folds over its
   * base (the cuticle) and its sides. Lit like a studio photograph of a hand: a soft key from
   * above that runs a long highlight down the nail, a little fill, true skin and nail colours.
   * The knuckle below it has its folds, and the skin its fine criss-cross lines. The chip sits
   * small on the middle of the nail. It forms out of the dark with a fine dissolve. */
  const FS = 2.2;                                          // a fingertip is two to three times a big chip's width
  const RX = 1.0, RY = 0.8, CY = -0.11 - RY, TIP = 1.0, CAP = 0.95;
  const NW = 0.66, NCUT = -0.3, NEND = TIP + CAP * 0.78;   // the nail: half width, base, end
  const nailHalf = (z) => (z < TIP - 0.15 ? NW : NW * Math.sqrt(Math.max(0, 1 - ((z - TIP + 0.15) / (NEND - TIP + 0.15)) ** 2)));
  const cut = (x) => NCUT + 0.24 * (x / NW) ** 2;          // the cuticle, curved
  const nailAt = (x, z, y) => {                            // 0..1 inside the nail, and the fold just outside it
    if (y < CY + RY * 0.2) return [0, 0];
    const inside = z > NEND ? -1 : Math.min(nailHalf(z) - Math.abs(x), z - cut(x));
    const m = smooth(clamp(inside / 0.1 + 0.5));           // (its height; its edge is drawn per pixel, below)
    const fz = (inside + 0.03) / 0.028, fold = Math.exp(-fz * fz) * (z < NEND - 0.1 ? 1 : 0);
    return [m, fold];
  };
  const surf = (z, th) => {
    let sx = 1, sz = 0;
    if (z > TIP) { const u = Math.min(1, (z - TIP) / CAP); sx = Math.sqrt(Math.max(0, 1 - u * u)); sz = u; }
    const kn = Math.exp(-(((z + 2.0) / 0.45) ** 2));        // the knuckle, a little fuller
    const taper = 1 - 0.06 * smooth(seg(z, -2.4, 1.6)) + 0.03 * kn;
    const pad = Math.sin(th) < 0 ? 1 + 0.12 * Math.exp(-((z - 0.6) ** 2) * 1.2) : 1;
    return [RX * taper * sx * Math.cos(th), CY + RY * taper * sx * Math.sin(th) * pad, z, sx];
  };
  const fingerU = { uLite: { value: 0 }, uK: { value: 0 }, uGlow: { value: 0 }, uDim: { value: 0 }, uT: common.uT };
  const finger = new THREE.Group(); finger.scale.setScalar(FS); group.add(finger);
  // the nail's crown (-0.11 + 0.075 before scaling), at its middle, just under the chip
  const NMID = (NCUT + NEND) / 2 - 0.12;
  finger.position.set(0, -0.0402 + 0.035 * FS, -NMID * FS);
  {
    const NZ = coarse ? 140 : 220, NT = coarse ? 96 : 150, pos = [], nl = [], idx = [];
    // (a slow phone needs half a second for this: it stops for a frame every 10 ms)
    let since = performance.now();
    const breathe = () => new Promise((r) => requestAnimationFrame(() => setTimeout(() => { since = performance.now(); r(); }, 0)));
    for (let i = 0; i <= NZ; i++) {
      if (performance.now() - since > 10) await breathe();
      const u = i / NZ, z = lerp(-5.4, TIP + CAP * 0.99999, 1 - Math.pow(1 - u, 1.7));
      for (let j = 0; j <= NT; j++) {
        const th = (j / NT) * Math.PI * 2;
        const [x, y, zz, sx] = surf(z, th);
        const [m, fold] = nailAt(x, zz, y);
        // the nail plate is domed across; the skin is raised a little where it folds over the nail
        const hw = Math.max(0.05, nailHalf(zz));
        const lift = (0.022 + 0.055 * Math.max(0, 1 - (x / hw) ** 2)) * m * Math.min(1, sx * 2.5) + 0.014 * fold;
        const nx = x / (RX * RX), ny = (y - CY) / (RY * RY), nn = Math.hypot(nx, ny) || 1;
        pos.push(x + (nx / nn) * lift, y + (ny / nn) * lift, zz);
        nl.push(x, y, zz);
      }
    }
    // wound so the outside faces out (z runs along the finger, the angle round it)
    for (let i = 0; i < NZ; i++) for (let j = 0; j < NT; j++) { const a = i * (NT + 1) + j, b = a + NT + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    await breathe();
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aNail', new THREE.Float32BufferAttribute(nl, 3));
    g.setIndex(idx); g.computeVertexNormals(); await breathe();
    const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: fingerU,
      vertexShader: `attribute vec3 aNail; varying vec3 vWP; varying vec3 vN; varying vec3 vL; varying vec3 vNail;
        void main(){ vL = position; vNail = aNail; vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform float uK, uGlow, uDim, uT, uLite; varying vec3 vWP; varying vec3 vN; varying vec3 vL; varying vec3 vNail;
        // the nail's outline, worked out per pixel (the mesh alone left it saw-toothed): x inside it, y the fold round it
        vec2 nailAt(vec3 p) {
          float t = max(0.0, (p.z - ${(TIP - 0.15).toFixed(3)}) / ${(NEND - TIP + 0.15).toFixed(4)});
          float hw = ${NW.toFixed(2)} * sqrt(max(0.0, 1.0 - t * t)), cx = p.x / ${NW.toFixed(2)};
          float inside = min(hw - abs(p.x), p.z - (${NCUT.toFixed(2)} + 0.24 * cx * cx));
          inside = mix(inside, -1.0, step(${NEND.toFixed(4)}, p.z));
          float up = smoothstep(${(CY + RY * 0.16).toFixed(4)}, ${(CY + RY * 0.24).toFixed(4)}, p.y);
          float w = max(0.02, fwidth(p.x) + fwidth(p.z)), fz = (inside + 0.03) / 0.028;
          return vec2(smoothstep(-w, w, inside), exp(-fz * fz) * (1.0 - smoothstep(${(NEND - 0.2).toFixed(3)}, ${(NEND - 0.05).toFixed(3)}, p.z))) * up;
        }
        ${NOISE_FN}
        vec3 bump(vec3 n, float h) {
          vec3 dpx = dFdx(vWP), dpy = dFdy(vWP); float dhx = dFdx(h), dhy = dFdy(h);
          vec3 r1 = cross(dpy, n), r2 = cross(n, dpx); float det = dot(dpx, r1);
          return normalize(abs(det) * n - sign(det) * (dhx * r1 + dhy * r2));
        }
        float wrap(float x, float w) { return max(0.0, (x + w) / (1.0 + w)); }
        void main() {
          // comes out of the dark: light runs along it from the tip back
          float front = mix(3.2, -5.6, uK), reveal = smoothstep(front - 1.4, front, vL.z);
          // black is black: nothing to work out (unless a neighbour needs this pixel for its slopes)
          float live = reveal * smoothstep(-4.9, -2.7, vL.z);
          if (live <= 0.0 && fwidth(live) <= 0.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
          vec2 nf = nailAt(vNail); float nail = nf.x, fold = nf.y;
          vec3 n = normalize(vN), V = normalize(cameraPosition - vWP);
          float top = smoothstep(-0.6, -0.2, vL.y);
          // skin relief: fine criss-cross lines and pores; the knuckle's folds
          float aa = 1.0 - smoothstep(0.4, 1.2, fwidth(vL.z * 60.0));         // lines fade out before they would shimmer
          float kz = (vL.z + 2.0) / 0.34, kx = vL.x / 0.7;
          float knk = exp(-kz * kz - kx * kx) * top;
          // each noise only where it shows (they are most of this picture's cost): four on the skin, two on
          // the nail. On a slow phone the pores go where they are finer than a pixel, then one set of lines.
          float poreAA = 1.0 - smoothstep(0.4, 1.2, fwidth(vL.z * 300.0));
          float lines = 0.0, pores = 0.0, tone = 0.5, streak = 0.0, slow = 0.5;
          if (nail < 0.99) {
            lines = vnoise(vec3((vL.x + vL.z) * 130.0, (vL.x - vL.z) * 12.0, vL.y * 20.0));
            lines = uLite < 1.5 ? (lines + vnoise(vec3((vL.x - vL.z) * 130.0, (vL.x + vL.z) * 12.0, vL.y * 20.0 + 7.0))) * 0.35 : lines * 0.7;
            float show = uLite > 0.5 ? poreAA : 1.0;
            if (show > 0.01) pores = vnoise(vL * 300.0) * 0.25 * show;
            tone = vnoise(vL * 3.0);
          }
          if (nail > 0.01) streak = vnoise(vec3(vL.x * 80.0, vL.z * 3.0, 0.0));
          if (nail > 0.01 || knk > 0.004) slow = vnoise(vL * 6.0);
          float folds = sin(vL.z * 55.0 + sin(vL.x * 6.0) * 1.6 + slow * 2.5) * 0.5 + 0.5;
          float h = (lines * aa + pores) * (1.0 - nail)
                  - knk * (0.5 + 0.9 * folds * aa)
                  + streak * 0.1 * nail;
          n = bump(n, h * 0.0045);
          // colours: peach skin, pinker at the tip and round the nail; a pink nail bed,
          // its pale half-moon at the base and the white free edge at the tip
          vec3 skin = vec3(0.74, 0.43, 0.31) * (0.92 + 0.16 * tone);
          skin = mix(skin, vec3(0.74, 0.37, 0.3), fold * 0.7 + smoothstep(0.6, 1.6, vL.z) * 0.35);
          skin *= 1.0 - 0.12 * knk;
          float free = smoothstep(${(NEND - 0.24).toFixed(3)}, ${(NEND - 0.14).toFixed(3)}, vL.z);
          float moon = (1.0 - smoothstep(0.26, 0.32, length(vec2(vL.x / ${NW.toFixed(2)}, (vL.z - ${NCUT.toFixed(2)}) * 2.6)))) * (1.0 - free);
          vec3 plate = vec3(0.8, 0.47, 0.45) * (0.95 + 0.08 * slow);
          plate = mix(plate, vec3(0.86, 0.66, 0.63), moon * 0.7);
          plate = mix(plate, vec3(0.92, 0.85, 0.8), free);
          vec3 alb = mix(skin, plate, nail);
          // studio light: a soft key from above (warm white), a gentle fill, a faint rim; the chip's own glow
          vec3 K = normalize(vec3(-0.25, 0.9, 0.35)), F = normalize(vec3(0.85, 0.35, 0.2)), B = normalize(vec3(0.3, 0.4, -0.85));
          vec3 C = vec3(0.0, 0.03, 0.0) - vWP; float cd = length(C); C /= cd;
          float nk = dot(n, K);
          vec3 diff = vec3(wrap(nk, 0.5), wrap(nk, 0.26), wrap(nk, 0.18)) * vec3(1.0, 0.97, 0.93) * 0.6;
          diff += vec3(0.9, 0.95, 1.0) * wrap(dot(n, F), 0.3) * 0.16 + vec3(0.9, 0.95, 1.0) * 0.06;
          diff += vec3(1.0, 0.62, 0.32) * wrap(dot(n, C), 0.3) * uGlow * 0.3 / (1.0 + cd * cd * 3.0);
          vec3 c = alb * diff;
          float fr = 1.0 - max(dot(n, V), 0.0);
          c += vec3(0.85, 0.9, 1.0) * pow(fr, 3.0) * max(dot(n, B), 0.0) * 0.12;
          // skin: a soft sheen; the nail: glossy, with the long highlight of the key running down it
          vec3 R = reflect(-V, n); float rk = dot(R, K);
          c += vec3(1.0, 0.97, 0.94) * (1.0 - nail) * smoothstep(0.75, 0.98, rk) * 0.05;
          c += vec3(1.0, 0.98, 0.96) * nail * (smoothstep(0.985, 0.998, rk) * 0.42 + smoothstep(0.88, 0.99, rk) * 0.08 + pow(fr, 4.0) * 0.07);
          c += vec3(1.0, 0.65, 0.32) * nail * smoothstep(0.7, 0.95, dot(R, C)) * uGlow * 0.15;
          // the thin shadow where the skin tucks over the nail's edge
          c *= 1.0 - 0.45 * smoothstep(0.2, 0.7, fold) * (1.0 - smoothstep(0.1, 0.6, nail)) * (1.0 - smoothstep(0.75, 1.0, fold));
          c *= smoothstep(-4.9, -2.7, vL.z);                                      // into the dark, below the knuckle
          c *= reveal * (1.0 - 0.62 * uDim * smoothstep(0.62, 1.7, length(vWP.xz)));
          gl_FragColor = vec4(c, 1.0);
        }`,
    }));
    mesh.frustumCulled = false; finger.add(mesh);
  }
  await pause();

  /* ---------------- the clock ---------------- */
  let fog = 0;
  /* The visitor's undo. Touching the dark city starts it, and from there it runs on its own
     clock (t, seconds) while the scroll goes on moving the camera; whichever of the two is
     further along is what shows, so neither ever holds the other back. Going back up past the
     mistake lets it go (k falls to 0), ready to happen again. */
  const undo = { on: false, t: 0, k: 0, q0: 0, black: 1 };
  const storyT = pchip([0, 0.3, 1.3, 1.9, 2.5], [0.845, 0.855, 0.885, 0.905, 0.93]);     // the story: the rewind, and on
  const wordsT = pchip([0, 0.55, 1.6, 2.3], [0.845, 0.857, 0.859, 0.88]);                 // the words: after it, not before
  const ahead = (q, f) => q + Math.max(0, f(undo.t) - q) * undo.k;
  function tickUndo(q, dt) {
    if (undo.on && q < 0.765) undo.on = false;
    if (undo.on) { undo.t += dt; undo.k = 1; } else undo.k = Math.max(0, undo.k - dt / 0.6);
  }
  const spread = (q) => Math.max(smooth(clamp(undo.t / 3.4)), smooth(seg(q, undo.q0, 0.965)));
  const sick = pchip([0.728, 0.735, 0.741, 0.747, 0.753, 0.758, 0.764], [1, 0.3, 0.95, 0.12, 0.75, 0.6, 0]);
  function update(q0, T) {
    const q = ahead(q0, storyT);
    common.uT.value = T;
    // the city forms: light comes down, buildings rise from the middle out, lights follow
    // (the light no longer comes down as a floating cloud: the city now rises out of the headset's chip, js/now/xray.js)
    rain.visible = false;
    bU.uForm.value = seg(q, 0.0, 0.2);
    // (out of the headset's die it is already lit in the middle: the light only has to spread)
    lightU.uOn.value = fromDie ? 0.3 + 0.7 * seg(q, 0.0, 0.2) : seg(q, 0.04, 0.26);
    // at the handover only the die shows, exactly as the X-ray left it; the city then comes up
    // under it, and the die goes: a dissolve, with no frame that differs from the one before
    lightU.uIn.value = fromDie ? smooth(seg(q, 0.0, 0.075)) : 1;
    dieU.uA.value = fromDie ? 1 - smooth(seg(q, 0.03, 0.115)) : 0; dieMesh.visible = dieU.uA.value > 0.002;
    gU.uPads.value = fromDie ? 1 - smooth(seg(q, 0.03, 0.16)) : 0;
    // the mistake: one block's lights falter, catch, and die; then the dark runs out from it
    lightU.uSick.value = q < 0.8 ? sick(q) : smooth(seg(q, 0.88, 0.892));
    lightU.uBlack.value = seg(q, 0.768, 0.83) ** 1.35 * (1 - ease(seg(q, 0.855, 0.885)));
    lightU.uRe.value = ease(seg(q, 0.905, 0.98));
    if (undo.k > 0) {   // the dark stays where it was, and the light runs out over it from the finger
      const s = spread(q0);
      lightU.uRe.value = s * smooth(undo.k); lightU.uEdge.value = undo.k * (1 - smooth(seg(s, 0.75, 1)));
      lightU.uBlack.value = undo.on ? undo.black * (s < 1 ? 1 : 0) : seg(q0, 0.768, 0.83) ** 1.35;
    } else if (lightU.uJit.value) { lightU.uJit.value = 0; lightU.uEdge.value = 0; lightU.uReach.value = 0.97; lightU.uFrom.value.copy(lightU.uBad.value); }
    // (the whole city sags once as it goes, and catches: a brown-out, not a strobe)
    lightU.uFl.value = 1 - 0.3 * win(q, 0.76, 0.766, 0.768, 0.782);
    // the chip: its contacts catch a sweep of light while it is named
    gU.uChip.value = win(q, 0.44, 0.52, 0.6, 0.66);
    // the finger forms out of the dark as we pull up, and goes as we come back down
    fingerU.uK.value = smooth(seg(q, 0.335, 0.43)) * (1 - smooth(seg(q, 0.62, 0.68)));
    fingerU.uGlow.value = lightU.uOn.value;
    // as we come in to the chip the skin round it goes quiet, so the chip is the picture
    fingerU.uDim.value = win(q, 0.46, 0.55, 0.62, 0.68);
    finger.visible = fingerU.uK.value > 0.001;
    // haze only when we are low among the buildings
    fog = 1.6 * win(q, 0.08, 0.16, 0.27, 0.33) + 0.5 * win(q, 0.66, 0.72, 0.86, 0.95);
  }

  /* ---------------- the camera: one smooth path ----------------
   * Keys: [q, azimuth, elevation, log distance, target x, y, z], through pchip: it never stops or overshoots. */
  const KEYS = [
    [0.0, 0.85, 0.95, Math.log(1.75), 0, 0, 0],          // above, as the light comes down
    [0.1, 0.72, 0.42, Math.log(0.78), 0.03, 0.01, -0.03],
    [0.2, 0.32, 0.12, Math.log(0.45), 0.0, 0.03, -0.1],   // the flyover, low between the towers
    [0.27, 0.18, 0.2, Math.log(0.5), 0.0, 0.02, -0.08],
    [0.4, 0.5, 0.92, Math.log(13.5), 0.0, -1.1, -1.9],    // pulled right up: a fingertip
    [0.47, 0.45, 1.0, Math.log(11.0), 0.0, -0.9, -1.4],
    [0.55, 0.3, 1.32, Math.log(2.3), 0.0, 0.0, 0.0],      // from above: a chip
    [0.64, 0.42, 1.25, Math.log(2.1), 0.0, 0.0, 0.0],
    [0.71, 0.9, 0.62, Math.log(0.95), 0.03, 0.0, -0.02],  // back over the city
    [0.8, 0.95, 0.68, Math.log(0.62), 0.05, 0.01, -0.03],
    [0.9, 1.0, 0.7, Math.log(0.64), 0.05, 0.01, -0.03],
    [1.0, 1.1, 0.78, Math.log(0.92), 0.0, 0.0, 0.0],
    [1.14, 1.32, 1.0, Math.log(1.55), 0.0, 0.0, 0.0],     // rising over the whole lit city, to the end
  ];
  const ch = [1, 2, 3, 4, 5, 6].map((c) => pchip(KEYS.map((k) => k[0]), KEYS.map((k) => k[c])));
  const tgt = V(0, 0, 0);
  function cameraAt(q, cam, fov, aspect) {
    // as the visitor's light spreads the camera draws back to take it in (and the scroll meets it further on)
    if (undo.k > 0) q += 0.1 * smooth(clamp(undo.t / 3.9)) * smooth(undo.k) * (1 - seg(q, 0.85, 1));
    // narrow screens stand further back, so the whole city (and the finger) fits across
    const fit = Math.max(1, (1.25 / Math.max(0.3, aspect)) * Math.tan(THREE.MathUtils.degToRad(17)) / Math.tan(THREE.MathUtils.degToRad(fov) / 2));
    common.uFog.value = fog / lerp(1, fit, 0.85);   // (as clear on a phone, which stands further back, as on a wide screen)
    let logD = ch[2](q) + Math.log(lerp(1, fit, 0.85));
    tgt.set(ch[3](q), ch[4](q), ch[5](q));
    let az = ch[0](q), el = ch[1](q);
    if (fromDie && q < 0.14) {
      // it starts exactly where the dive into the die ended: square on, the same size on the
      // screen; then tips over into the flight above the city
      const k = 1 - smooth(seg(q, 0, 0.14)), d0 = 0.84 * DIE / Math.tan(THREE.MathUtils.degToRad(fov) / 2) + 0.002;
      logD = lerp(logD, Math.log(d0), k); az = lerp(az, 0, k); el = lerp(el, 1.5607, k); tgt.multiplyScalar(1 - k);
    }
    const dist = Math.exp(logD);
    cam.position.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(dist).add(tgt);
    cam.up.set(0, 1, 0); cam.lookAt(tgt);
    cam.near = Math.max(0.002, dist * 0.01); cam.far = dist * 40 + 10;
  }
  /* The visitor's light in the blackout. `at` is where they are on the screen (clip space) or
     null; `r` how far it reaches, in screen heights. It leaves a few places awake behind it,
     which drift back to sleep. */
  const wk = lightU.uWake.value, ray = new THREE.Raycaster(), floor = new THREE.Plane(V(0, 1, 0), -0.045), hit = V(0, 0, 0);
  let cur = 0;
  const canUndo = (q) => q > 0.829 && q < 0.872;
  function wake(q, cam, at, r, go, dt) {
    let live = -1;
    tickUndo(q, dt);
    if (go && at && !undo.on && undo.k === 0 && canUndo(q)) {
      ray.setFromCamera(at, cam);
      const o = lightU.uFrom.value; o.copy(lightU.uBad.value);
      if (ray.ray.intersectPlane(floor, hit)) o.set(clamp(hit.x, -0.46, 0.46), clamp(hit.z, -0.46, 0.46));
      lightU.uReach.value = Math.hypot(0.5 + Math.abs(o.x), 0.5 + Math.abs(o.y)) + 0.13; lightU.uJit.value = 1;
      Object.assign(undo, { on: true, t: 0, k: 1, q0: q, black: lightU.uBlack.value });
    }
    if (at && !undo.on && lightU.uBlack.value > 0.98) {
      ray.setFromCamera(at, cam);
      if (ray.ray.intersectPlane(floor, hit)) {
        const R = r * 2 * hit.distanceTo(cam.position) * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2);
        lightU.uWakeR.value = R;
        if (Math.hypot(wk[cur].x - hit.x, wk[cur].y - hit.z) > R * 0.45) {
          cur = wk.reduce((b, p, i) => (p.z < wk[b].z ? i : b), 0);   // the sleepiest place gives way
          wk[cur].set(hit.x, hit.z, 0);
        }
        live = cur;
      }
    }
    wk.forEach((p, i) => { p.z = i === live ? Math.min(1, p.z + dt / 0.45) : Math.max(0, p.z - dt / 3.6); });
  }
  function setSize(halfHeightPx) { common.uH.value = halfHeightPx; }
  const rewindAt = (q) => win(q, 0.845, 0.855, 0.885, 0.895);
  const tintAt = (q) => rewindAt(q) * (1 - undo.k);        // the visitor's light keeps its colour
  const iconAt = (q) => rewindAt(ahead(q, storyT)), wordsAt = (q) => ahead(q, wordsT);
  function showAll() { group.traverse((o) => { o.visible = true; }); fingerU.uK.value = 1; }
  const setLite = (n) => { fingerU.uLite.value = n; };
  return { group, update, cameraAt, setLite, wake, setSize, setFromDie, canUndo, tintAt, iconAt, wordsAt, brightAt, showAll };
}
