/* The world inside the lens: a city of light that turns out to be a microchip.
 *
 *   points of light settle into a city at night; a low flyover     "Imagine a city…"
 *   the camera pulls up: the whole city sits on a fingernail       "…smaller than your fingernail."
 *   from above: a square with gold contacts                        "It's a microchip."  "Your phone runs on one."
 *   back over the city                                             "Building them takes years of training."
 *   one block lands crooked; the lights go out from it             "One mistake, and the lights go out."
 *   a rewind; it lands straight; the lights come back              "In VR, you can undo it."
 *
 * Built the way the HiWi lab is: nothing to download (every building, window,
 * street, car and the fingertip is made here), one draw for the whole city,
 * and the motion done on the graphics card from a handful of numbers, so a
 * frame costs the page almost nothing. No scene lights are used (the shading
 * is in these shaders), so nothing here changes the headset's programs.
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

/* the words, each on its own stretch of q (now.js shows them) */
export const LINES = [
  [0.05, 0.09, 0.22, 0.27],       // Imagine a city…
  [0.33, 0.37, 0.44, 0.475],      // …smaller than your fingernail.
  [0.485, 0.51, 0.555, 0.575],    // It's a microchip.
  [0.585, 0.605, 0.645, 0.665],   // Your phone runs on one.
  [0.672, 0.692, 0.73, 0.748],    // Building them takes years of training.
  [0.755, 0.775, 0.83, 0.848],    // One mistake, and the lights go out.
  [0.895, 0.915, 0.985, 1.0],     // In VR, you can undo it.
];
// how bright the picture is behind the words (now.js darkens under them only when it needs to)
const brightAt = (q) => clamp(0.35 + 0.55 * win(q, 0.1, 0.18, 0.28, 0.34) + 0.35 * win(q, 0.66, 0.72, 0.77, 0.8) + 0.4 * smooth(seg(q, 0.92, 0.98)));

/* where everything shares its light from: the wave that turns the city on, the blackout and the relight */
const LIGHT_FN = `
  float cityLight(vec2 p) {
    float r = length(p), d = length(p - uBad);
    float on = smoothstep(r - 0.05, r + 0.03, uOn * 0.95);
    float off = smoothstep(d - 0.03, d + 0.03, uBlack);
    float re = smoothstep(d - 0.03, d + 0.03, uRe);
    return max(on * (1.0 - off), re * 1.1) * uFl;
  }
  float hash3(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }`;
const LIGHT_UNI = 'uniform float uOn, uBlack, uRe, uFl; uniform vec2 uBad;';

export async function buildCity({ pause, coarse }) {
  const group = new THREE.Group(); group.visible = false;
  const lightU = { uOn: { value: 0 }, uBlack: { value: 0 }, uRe: { value: 0 }, uFl: { value: 1 }, uBad: { value: new THREE.Vector2() } };
  const common = { uT: { value: 0 }, uH: { value: 400 }, uFog: { value: 0 } };

  /* ---------------- the city: one draw ---------------- */
  const NB = coarse ? 9 : 11, CELL = 1 / NB, ST = 0.18;
  const bld = []; let seq = 0;
  for (let bi = 0; bi < NB; bi++) for (let bj = 0; bj < NB; bj++) {
    const x0 = -0.5 + bi * CELL + CELL * ST / 2, z0 = -0.5 + bj * CELL + CELL * ST / 2, s = CELL * (1 - ST);
    const kind = rand(bi * 31 + bj * 7), n = kind < 0.3 ? 2 : kind < 0.75 ? 3 : 4, cs = s / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const k = seq++, r = rand(k * 3.3 + 1);
      if (r < 0.06) continue;
      const x = x0 + (i + 0.5) * cs, z = z0 + (j + 0.5) * cs, centre = Math.hypot(x, z);
      const h = (0.012 + Math.pow(rand(k * 5.1), 2.2) * 0.07) * (1.25 - centre * 0.9);
      bld.push({ x, z, w: cs * (0.72 + rand(k * 7.7) * 0.18), d: cs * (0.72 + rand(k * 9.1) * 0.18), h, r });
    }
  }
  const BAD = bld.reduce((b, c, i) => (Math.hypot(c.x - 0.06, c.z + 0.04) < Math.hypot(bld[b].x - 0.06, bld[b].z + 0.04) ? i : b), 0);
  bld[BAD].h = 0.075; lightU.uBad.value.set(bld[BAD].x, bld[BAD].z);
  const box = new THREE.BoxGeometry(1, 1, 1); box.translate(0, 0.5, 0); box.deleteAttribute('uv');
  const aB = new Float32Array(bld.length * 4);
  bld.forEach((b, i) => aB.set([b.x, b.z, b.h, i === BAD ? -1 : b.r], i * 4));
  box.setAttribute('aB', new THREE.InstancedBufferAttribute(aB, 4));
  const bU = { ...lightU, ...common, uForm: { value: 0 }, uBadL: { value: 0 }, uBadH: { value: 0 } };
  const bMat = new THREE.ShaderMaterial({
    uniforms: bU,
    vertexShader: `attribute vec4 aB; uniform float uForm, uBadH;
      varying vec3 vWP; varying vec3 vN; varying float vR; varying float vBad;
      void main() {
        vec3 p = position;
        float r = length(aB.xy);
        float rise = clamp((uForm * 1.8 - (r / 0.72) * 0.8 - fract(abs(aB.w) * 7.31) * 0.15) / 0.35, 0.0, 1.0);
        rise = rise * rise * (3.0 - 2.0 * rise);
        vBad = step(aB.w, -0.5);
        p.y *= max(1e-4, mix(rise, uBadH, vBad));
        vec4 wp = modelMatrix * instanceMatrix * vec4(p, 1.0);
        vWP = wp.xyz; vN = normalize(mat3(modelMatrix * instanceMatrix) * normal); vR = aB.w;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: `${LIGHT_UNI} ${LIGHT_FN}
      uniform float uT, uFog, uBadL; varying vec3 vWP; varying vec3 vN; varying float vR; varying float vBad;
      void main() {
        vec3 n = normalize(vN);
        float L = mix(cityLight(vWP.xz), uBadL, vBad);
        float side = 1.0 - step(0.5, abs(n.y)), roof = (1.0 - side) * step(0.0, n.y);
        // facades: dark glass and concrete, a cool sky above and the warm street below
        vec3 c = vec3(0.028, 0.032, 0.045) * (0.7 + 0.3 * n.y) + vec3(0.05, 0.065, 0.1) * max(dot(n, normalize(vec3(-0.5, 0.8, 0.3))), 0.0) * 0.6;
        c += vec3(1.0, 0.6, 0.3) * L * 0.06 * (1.0 - smoothstep(0.0, 0.012, vWP.y)) * side;
        // windows: floors of them, most dark, some lit warm, a few cool
        float u = (abs(n.x) > 0.5 ? vWP.z : vWP.x) * 420.0, v = vWP.y * 520.0;
        float w = step(0.32, fract(u)) * step(fract(u), 0.7) * step(0.34, fract(v)) * step(fract(v), 0.7);
        float hw = hash3(vec3(floor(u), floor(v), vR * 91.0));
        vec3 warm = mix(vec3(1.0, 0.72, 0.4), vec3(0.72, 0.84, 1.0), step(0.93, hw));
        c += warm * w * step(0.6, hw) * side * L * (0.55 + 0.5 * fract(hw * 13.0));
        // rooftops: a few small lights
        vec2 rc = vWP.xz * 900.0;
        float rl = step(0.86, hash3(vec3(floor(rc), vR * 17.0))) * step(0.25, fract(rc.x)) * step(fract(rc.x), 0.75) * step(0.25, fract(rc.y)) * step(fract(rc.y), 0.75);
        c += vec3(1.0, 0.78, 0.5) * roof * L * (0.02 + rl * 0.8);
        // the haze of a city at night, seen low and far
        float f = 1.0 - exp(-length(vWP - cameraPosition) * uFog);
        c = mix(c, vec3(0.09, 0.07, 0.06) * (0.3 + 0.7 * uOn), f);
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
  const city = new THREE.InstancedMesh(box, bMat, bld.length); city.frustumCulled = false;
  const M = new THREE.Matrix4(), Qn = new THREE.Quaternion(), E = new THREE.Euler();
  bld.forEach((b, i) => city.setMatrixAt(i, M.compose(V(b.x, 0, b.z), Qn.identity(), V(b.w, b.h, b.d))));
  group.add(city);
  await pause();

  /* the ground: dark, glowing streets, and the chip's edge (a seal ring and a row of gold contacts) */
  const gU = { ...lightU, ...common, uChip: { value: 0 } };
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1.34, 1.34), new THREE.ShaderMaterial({
    uniforms: gU,
    vertexShader: 'varying vec3 vWP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `${LIGHT_UNI} ${LIGHT_FN}
      uniform float uT, uFog, uChip; varying vec3 vWP;
      void main() {
        vec2 p = vWP.xz; float L = cityLight(p);
        vec2 g = fract((p + 0.5) * ${NB}.0), gw = fwidth((p + 0.5) * ${NB}.0);
        float sw = ${(ST / 2).toFixed(3)};
        float av = 1.0 - smoothstep(0.0, sw + gw.x, min(g.x, 1.0 - g.x)) * smoothstep(0.0, sw + gw.y, min(g.y, 1.0 - g.y));
        float m = max(abs(p.x), abs(p.y)), fm = fwidth(m);
        float inside = 1.0 - smoothstep(0.5, 0.5 + fm, m);
        vec3 c = vec3(0.014, 0.016, 0.022);
        vec2 cl = abs(g - 0.5); float mid = max(smoothstep(0.5 - gw.x * 1.5, 0.5, cl.x), smoothstep(0.5 - gw.y * 1.5, 0.5, cl.y));
        float lamps = 0.5 + 0.5 * step(0.5, fract((p.x + p.y) * 160.0));
        c += vec3(1.0, 0.6, 0.28) * av * inside * L * (0.05 + 0.85 * mid * lamps);
        // the chip's border: a silver seal ring, then gold contacts all round
        float ring = smoothstep(0.508, 0.508 + fm, m) * (1.0 - smoothstep(0.522, 0.522 + fm, m));
        float band = smoothstep(0.545, 0.545 + fm, m) * (1.0 - smoothstep(0.6, 0.6 + fm, m));
        float along = abs(p.x) > abs(p.y) ? p.y : p.x;
        float pad = band * step(0.3, fract(along * 46.0)) * step(fract(along * 46.0), 0.78);
        float sx = (p.x + p.y) * 0.7 - (uChip * 2.6 - 1.3);
        float sweep = exp(-sx * sx * 30.0) * step(0.001, uChip);
        c += vec3(0.6, 0.64, 0.7) * ring * (0.05 + 0.25 * uChip + 0.6 * sweep);
        c += vec3(1.0, 0.74, 0.32) * pad * (0.08 + 0.12 * L + 0.55 * uChip + 1.2 * sweep);
        float f = 1.0 - exp(-length(vWP - cameraPosition) * uFog);
        c = mix(c, vec3(0.09, 0.07, 0.06) * (0.3 + 0.7 * uOn), f);
        gl_FragColor = vec4(c, 1.0);
      }`,
  }));
  ground.rotation.x = -Math.PI / 2; group.add(ground);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.04, 1.34), new THREE.MeshBasicMaterial({ color: 0x07080b }));
  slab.position.y = -0.0202; group.add(slab);

  /* traffic: headlights one way, tail lights the other */
  const NC = coarse ? 500 : 900;
  const cars = (() => {
    const a = new Float32Array(NC * 4);
    for (let i = 0; i < NC; i++) a.set([Math.floor(rand(i * 1.7) * (NB - 1)) + 1, rand(i * 2.3) < 0.5 ? 0 : 1, rand(i * 3.1), (0.3 + rand(i * 4.7)) * (rand(i * 5.9) < 0.5 ? -1 : 1)], i * 4);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NC * 3), 3)); g.setAttribute('aC', new THREE.BufferAttribute(a, 4));
    const m = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: { ...lightU, ...common }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec4 aC; uniform float uT, uH; ${LIGHT_UNI} varying float vA; varying vec3 vC; ${LIGHT_FN}
        void main() {
          float along = fract(aC.z + uT * aC.w * 0.04) - 0.5, lane = -0.5 + aC.x / ${NB}.0 + (aC.w > 0.0 ? 0.004 : -0.004);
          vec3 p = aC.y < 0.5 ? vec3(along, 0.002, lane) : vec3(lane, 0.002, along);
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          vA = cityLight(p.xz); vC = aC.w > 0.0 ? vec3(1.0, 0.88, 0.66) : vec3(1.0, 0.2, 0.12);
          gl_PointSize = clamp(0.0035 * projectionMatrix[1][1] * uH / -mv.z, 1.0, 6.0);
        }`,
      fragmentShader: 'varying float vA; varying vec3 vC; void main(){ vec2 d = gl_PointCoord - 0.5; float a = vA * exp(-dot(d,d)*14.0); if (a < 0.01) discard; gl_FragColor = vec4(vC * a * 1.4, 1.0); }',
    }));
    m.frustumCulled = false; group.add(m); return m;
  })();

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
      vertexShader: `attribute vec3 aFrom; attribute float aR; uniform float uK, uA, uH; varying float vA;
        void main() {
          float k = clamp(uK * 1.8 - aR * 0.8, 0.0, 1.0); float e = 1.0 - (1.0 - k) * (1.0 - k) * (1.0 - k);
          vec3 p = mix(aFrom, position, e); p.y += sin(e * 3.14159) * 0.04;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          vA = uA * (0.3 + 0.7 * (1.0 - e)) * (1.0 - smoothstep(0.85, 1.0, k) * 0.8);
          gl_PointSize = clamp(0.0032 * projectionMatrix[1][1] * uH / -mv.z, 1.0, 5.0);
        }`,
      fragmentShader: 'varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; float a = vA * exp(-dot(d,d)*14.0); if (a < 0.005) discard; gl_FragColor = vec4(vec3(1.0, 0.84, 0.6) * a, 1.0); }',
    }));
    m.frustumCulled = false; group.add(m); return m;
  })();
  await pause();

  /* ---------------- a fingertip, drawn in light (like the headset at the start) ----------------
   * Modelled directly: an elliptical finger with a rounded tip, a nail plate with its
   * cuticle, half-moon and free edge, and the crease of the last joint. The chip lies on the nail. */
  const NF = coarse ? 34000 : 60000;
  const finger = await (async () => {
    const RX = 1.0, RY = 0.78, CY = -0.11 - RY, TIP = 1.0, CAP = 0.95;
    const surf = (z, th) => {   // a point on the skin, and its normal
      let sx = 1, sz = 0;
      if (z > TIP) { const u = Math.min(1, (z - TIP) / CAP); sx = Math.sqrt(Math.max(0, 1 - u * u)); sz = u; }
      const taper = 1 - 0.05 * smooth(seg(z, -2.2, 1.0)) - 0.03 * Math.exp(-((z + 1.7) ** 2) * 6);  // narrower at the joint
      const pad = Math.sin(th) < 0 ? 1 + 0.08 * Math.exp(-((z - 0.5) ** 2) * 1.5) : 1;            // the soft pad underneath
      const x = RX * taper * sx * Math.cos(th), y = CY + RY * taper * sx * Math.sin(th) * pad;
      return [x, y, z, V(x / (RX * RX), (y - CY) / (RY * RY), sz * 1.2).normalize()];
    };
    const pos = new Float32Array(NF * 3), nor = new Float32Array(NF * 3), kind = new Float32Array(NF), sc = new Float32Array(NF * 3);
    const nailTop = (x, z) => surf(z, Math.acos(clamp(x / RX, -1, 1)))[1] + 0.06;
    const cuticle = (x) => -0.62 + 0.28 * (x / 0.74) ** 2;      // the nail's base, curved
    for (let i = 0; i < NF; i++) {
      const f = rand(i * 1.31);
      let x, y, z, nrm, k = 0;
      if (f < 0.66) {                       // skin
        z = lerp(-5.2, TIP + CAP, Math.pow(rand(i * 2.17), 0.7));
        [x, y, z, nrm] = surf(z, rand(i * 3.71) * Math.PI * 2);
        if (Math.abs(x) < 0.76 && y > CY + RY * 0.55 && z > cuticle(x) - 0.02 && z < TIP + CAP * 0.55) { y -= 0.01; k = 0.6; }   // under the nail
      } else if (f < 0.9) {                 // the nail plate
        x = (rand(i * 4.3) - 0.5) * 1.48; z = lerp(cuticle(x), TIP + 0.42, rand(i * 5.9));
        y = nailTop(x, Math.min(z, TIP + 0.4)); nrm = V(x * 0.4, 1, 0).normalize(); k = 1;
        if (z < cuticle(x) + 0.32 * (1 - (x / 0.74) ** 2)) k = 1.5;   // the half-moon
        if (z > TIP + 0.25) k = 1.7;                                 // the free edge, whiter
      } else if (f < 0.97) {                // its outline: cuticle and side folds
        const s = rand(i * 6.1);
        if (s < 0.55) { x = (rand(i * 7.3) - 0.5) * 1.48; z = cuticle(x); } else { x = (s < 0.78 ? -1 : 1) * 0.74; z = lerp(cuticle(x), TIP + 0.42, rand(i * 8.1)); }
        y = nailTop(x, Math.min(z, TIP + 0.4)) + 0.004; nrm = V(0, 1, 0); k = 2;
      } else {                              // the crease of the last joint
        const th = Math.PI * (0.2 + 0.6 * rand(i * 9.7));
        [x, y, z, nrm] = surf(-1.7 + (Math.floor(rand(i * 10.1) * 3) - 1) * 0.06 + Math.sin(th * 5) * 0.015, th); k = 2.4;
      }
      pos.set([x, y, z], i * 3); nor.set([nrm.x, nrm.y, nrm.z], i * 3); kind[i] = k;
      sc.set([(rand(i * 11.1) - 0.5) * 2.4, (rand(i * 12.7) - 0.3) * 2.4, (rand(i * 13.9) - 0.5) * 2.4], i * 3);
      if ((i & 8191) === 8191) await pause();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    g.setAttribute('aK', new THREE.BufferAttribute(kind, 1)); g.setAttribute('aS', new THREE.BufferAttribute(sc, 3));
    const u = { uA: { value: 0 }, uK: { value: 0 }, uH: common.uH };
    const m = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute float aK; attribute vec3 aS; uniform float uA, uK, uH; varying float vA; varying vec3 vC;
        void main() {
          float k = clamp(uK * 1.5 - fract(aS.x * 7.13 + aS.z) * 0.5, 0.0, 1.0); float e = 1.0 - (1.0 - k) * (1.0 - k) * (1.0 - k);
          vec3 p = position + aS * (1.0 - e);
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          vec3 nr = normalMatrix * normal; vec3 nn = length(nr) > 1e-6 ? normalize(nr) : vec3(0.0, 0.0, 1.0);
          float rim = 1.0 - abs(dot(nn, normalize(-mv.xyz))); rim *= rim;
          float fade = smoothstep(-5.2, -2.4, position.z);                         // the finger fades away from the tip
          float b = aK < 0.5 ? 0.1 + 0.85 * rim : aK < 0.9 ? 0.05 + 0.25 * rim : aK < 1.2 ? 0.16 + 0.4 * rim : aK < 1.6 ? 0.3 : aK < 1.8 ? 0.42 : aK < 2.2 ? 0.7 : 0.35;
          vA = uA * fade * b * smoothstep(0.0, 0.25, k);
          vC = aK < 0.9 ? mix(vec3(0.6, 0.72, 1.0), vec3(1.0, 0.9, 0.84), rim) : vec3(0.92, 0.95, 1.0);
          gl_PointSize = clamp(0.011 * projectionMatrix[1][1] * uH / -mv.z, 1.0, 3.0);
        }`,
      fragmentShader: 'varying float vA; varying vec3 vC; void main(){ vec2 d = gl_PointCoord - 0.5; float a = vA * exp(-dot(d,d)*14.0); if (a < 0.004) discard; gl_FragColor = vec4(vC * a, 1.0); }',
    }));
    // a real fingertip is about twice as wide as a large chip: the chip sits well inside the nail
    m.scale.setScalar(1.55); m.position.y = 0.038;   // the nail (top at -0.05 before scaling) just under the chip
    m.frustumCulled = false; group.add(m); return { m, u };
  })();
  await pause();

  /* sparks where the crooked block lands */
  const NS = 260;
  const sparkU = { uT: { value: 0 }, uP: { value: V(bld[BAD].x, 0, bld[BAD].z) }, uH: common.uH };
  const sparks = (() => {
    const v = new Float32Array(NS * 3); for (let i = 0; i < NS; i++) { const a = rand(i) * 6.283, s = 0.2 + rand(i + 3) * 0.6; v.set([Math.cos(a) * s, 0.4 + rand(i + 7) * 0.8, Math.sin(a) * s], i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NS * 3), 3)); g.setAttribute('aV', new THREE.BufferAttribute(v, 3));
    const m = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: sparkU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec3 aV; uniform float uT, uH; uniform vec3 uP; varying float vA;
        void main(){ float t = uT * (0.6 + 0.4 * fract(aV.x * 13.7)); vec3 p = uP + vec3(0.0, 0.03, 0.0) + aV * t * 0.12 - vec3(0.0, 1.0, 0.0) * t * t * 0.1;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; vA = (1.0 - t) * step(0.001, uT) * step(uT, 0.999);
          gl_PointSize = clamp(0.004 * projectionMatrix[1][1] * uH / -mv.z, 1.0, 6.0); }`,
      fragmentShader: 'varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; float a = vA * exp(-dot(d,d)*14.0); if (a < 0.005) discard; gl_FragColor = vec4(vec3(1.0, 0.5, 0.2) * a * 2.0, 1.0); }',
    }));
    m.frustumCulled = false; group.add(m); return m;
  })();

  /* ---------------- the clock ---------------- */
  const badM = new THREE.Matrix4(), b0 = bld[BAD];
  let lastBad = '';
  function update(q, T) {
    common.uT.value = T;
    // the city forms: light comes down, buildings rise from the middle out, lights follow
    rainU.uK.value = seg(q, 0.0, 0.2); rainU.uA.value = 1 - smooth(seg(q, 0.19, 0.27)); rain.visible = rainU.uA.value > 0.002;
    bU.uForm.value = seg(q, 0.0, 0.2);
    lightU.uOn.value = seg(q, 0.04, 0.26);
    // the mistake: the block arrives crooked, sparks, a flicker, and the dark spreads from it
    const drop = ease(seg(q, 0.72, 0.75)), back = ease(seg(q, 0.855, 0.885)), drop2 = ease(seg(q, 0.885, 0.905));
    lightU.uBlack.value = ease(seg(q, 0.77, 0.84)) * (1 - ease(seg(q, 0.855, 0.885)));
    lightU.uRe.value = ease(seg(q, 0.905, 0.98));
    lightU.uFl.value = q > 0.75 && q < 0.775 ? 0.55 + 0.45 * Math.sign(Math.sin(T * 9.0) + Math.sin(T * 23.0)) : 1;
    const crook = q < 0.885 ? 1 : 0, lift = q < 0.855 ? 1 - drop : q < 0.885 ? back : 1 - drop2;
    const key = `${lift.toFixed(5)}|${crook}`;
    if (key !== lastBad) {   // only when it moves
      lastBad = key;
      badM.compose(V(b0.x + 0.012 * crook, lift * 0.35, b0.z), Qn.setFromEuler(E.set(0, 0.45 * crook, 0)), V(b0.w, b0.h, b0.d));
      city.setMatrixAt(BAD, badM); city.instanceMatrix.clearUpdateRanges(); city.instanceMatrix.addUpdateRange(BAD * 16, 16); city.instanceMatrix.needsUpdate = true;
    }
    bU.uBadH.value = q < 0.715 ? 0 : 1;
    bU.uBadL.value = q < 0.72 ? 0 : q < 0.75 ? 0.4 : q < 0.905 ? 0 : smooth(seg(q, 0.905, 0.93)) * 1.1;
    sparkU.uT.value = seg(q, 0.745, 0.79); sparks.visible = q > 0.745 && q < 0.79;
    // the chip: its contacts catch a sweep of light while it is named
    gU.uChip.value = win(q, 0.44, 0.52, 0.6, 0.66);
    // the fingertip gathers as we pull up and lets go as we come back down
    finger.u.uK.value = seg(q, 0.29, 0.41); finger.u.uA.value = smooth(seg(q, 0.29, 0.37)) * (1 - smooth(seg(q, 0.62, 0.67)));
    finger.m.visible = finger.u.uA.value > 0.002;
    // haze only when we are low among the buildings
    common.uFog.value = 1.6 * win(q, 0.08, 0.16, 0.27, 0.33) + 0.5 * win(q, 0.66, 0.72, 0.86, 0.95);
  }

  /* ---------------- the camera: one smooth path ----------------
   * Keys: [q, azimuth, elevation, log distance, target x, y, z], through pchip: it never stops or overshoots. */
  const KEYS = [
    [0.0, 0.85, 0.95, Math.log(1.75), 0, 0, 0],          // above, as the light comes down
    [0.1, 0.72, 0.42, Math.log(0.78), 0.03, 0.01, -0.03],
    [0.2, 0.32, 0.12, Math.log(0.45), 0.0, 0.03, -0.1],   // the flyover, low between the towers
    [0.27, 0.18, 0.2, Math.log(0.5), 0.0, 0.02, -0.08],
    [0.4, 0.55, 0.62, Math.log(9.2), 0.0, -0.8, -1.4],    // pulled right up: a fingertip
    [0.47, 0.5, 0.75, Math.log(7.8), 0.0, -0.7, -1.0],
    [0.55, 0.3, 1.32, Math.log(2.3), 0.0, 0.0, 0.0],      // from above: a chip
    [0.64, 0.42, 1.25, Math.log(2.1), 0.0, 0.0, 0.0],
    [0.71, 0.9, 0.62, Math.log(0.95), 0.03, 0.0, -0.02],  // back over the city
    [0.8, 0.95, 0.68, Math.log(0.62), 0.05, 0.01, -0.03],
    [0.9, 1.0, 0.7, Math.log(0.64), 0.05, 0.01, -0.03],
    [1.0, 1.1, 0.78, Math.log(0.92), 0.0, 0.0, 0.0],
  ];
  const ch = [1, 2, 3, 4, 5, 6].map((c) => pchip(KEYS.map((k) => k[0]), KEYS.map((k) => k[c])));
  const tgt = V(0, 0, 0);
  function cameraAt(q, cam, fov, aspect) {
    const az = ch[0](q), el = ch[1](q);
    // narrow screens stand further back, so the whole city (and the finger) fits across
    const fit = Math.max(1, (1.25 / Math.max(0.3, aspect)) * Math.tan(THREE.MathUtils.degToRad(17)) / Math.tan(THREE.MathUtils.degToRad(fov) / 2));
    const dist = Math.exp(ch[2](q)) * lerp(1, fit, 0.85);
    tgt.set(ch[3](q), ch[4](q), ch[5](q));
    cam.position.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(dist).add(tgt);
    cam.up.set(0, 1, 0); cam.lookAt(tgt);
    cam.near = Math.max(0.002, dist * 0.01); cam.far = dist * 40 + 10;
  }
  function setSize(halfHeightPx) { common.uH.value = halfHeightPx; }
  const rewindAt = (q) => win(q, 0.845, 0.855, 0.885, 0.895);
  function showAll() { group.traverse((o) => { o.visible = true; }); }
  return { group, update, cameraAt, setSize, rewindAt, brightAt, showAll };
}
