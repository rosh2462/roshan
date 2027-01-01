import * as THREE from 'three';
import { lerp, seg, smooth, track, hash } from './timeline.js';

/* The way out of the lab: into its monitor, through NeuroMaze's ring, and on into the dark.
 *
 * A second scene in the lab's own renderer, seen by the lab's own camera. It lies behind the glass
 * of the selected monitor: until the camera has passed that glass, nothing outside it is drawn
 * (`glass`), so the picture on the monitor is this very place, and there is nothing to change over
 * to on the way in. It is NeuroMaze's own room, with its ring of eight shards (the game's picture,
 * assets/works/neuromaze-room.webp, with the shards taken out of it and made as real shapes). The
 * ring is open: behind it there is only the dark, and a few stars far off.
 *
 *   fly    0 at the desk, 1 through the ring (js/story.js, WALK)
 *
 * Out of the ring's dark middle comes the star dust that becomes the games (js/dust/); where that
 * middle is on the screen is told in DustState.mouth.
 *
 * All colours here are what the screen shows: the shaders do their own tone. They write 0 into the
 * picture's alpha, by which the lab's last pass (post.js) knows to leave them alone. */

const GLASS = { w: 1.0, h: 0.6 };              // the monitor's picture
const RING = { z: -1.2, r: 0.32, back: -1.3 };   // (`back`: how deep its picture lies)

// The ring's shards, in pixels of the game's own picture (its middle: 960, 540; its radius: 370).
const SHARDS = [
  [[968, 180], [1028, 168], [1183, 268]], [[1218, 292], [1271, 323], [1311, 513]],
  [[1318, 545], [1332, 603], [1222, 778]], [[1211, 795], [1177, 849], [968, 895]],
  [[960, 898], [893, 912], [714, 797]], [[703, 790], [650, 752], [607, 556]],
  [[601, 531], [588, 473], [692, 312]], [[712, 278], [747, 230], [925, 190]],
];

const COMMON = /* glsl */ `
  uniform vec3 uEye;      // the camera, from the glass
  uniform vec4 uPortal;   // the glass: half its width and height, how far it is open, whether it still holds
  uniform sampler2D uRoom;
  void glass(vec3 p) {
    if (uPortal.w < 0.5) return;
    vec2 g = uEye.xy + (p.xy - uEye.xy) * (uEye.z / (uEye.z - p.z));
    if (abs(g.x) > uPortal.x || abs(g.y) > uPortal.y * uPortal.z) discard;
  }
  vec2 roomUv(vec2 p) { return vec2(0.5, 0.5) + p * vec2(${(370 / RING.r / 1920).toFixed(5)}, ${(370 / RING.r / 1080).toFixed(5)}); }
  // light as a lens and film would show it: the brightest parts go soft instead of flat
  vec3 film(vec3 c) { c = max(c, 0.0); return c * (1.0 + c * 0.16) / (1.0 + c * 0.86) * 1.02; }
`;
const OUT = /* glsl */ '#include <colorspace_fragment>';

/* The dark behind the ring, with a little of the ring's red light in the air before it. */
const DARK = {
  vertex: /* glsl */ `
    varying vec3 vP;
    void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragment: /* glsl */ `
    uniform float uNight;   // (as the page's own dark, #050507; the deeper in, the blacker)
    uniform float uVeil;
    varying vec3 vP;
    void main() {
      glass(vP);
      vec2 q = uEye.xy + (vP.xy - uEye.xy) * ((uEye.z - ${RING.back.toFixed(2)}) / (uEye.z - vP.z));
      vec3 air = texture2D(uRoom, roomUv(q)).rgb * uVeil * (1.0 - smoothstep(0.9, 1.1, length(q) / ${RING.r.toFixed(2)}));
      gl_FragColor = vec4(film(air) + vec3(0.00152, 0.00152, 0.00212) * uNight, 0.0);
      ${OUT}
    }`,
};

/* A few stars, far behind it. */
const STARS = {
  vertex: /* glsl */ `
    attribute float aBright;
    uniform float uDot;
    varying vec3 vP; varying float vBright;
    void main() {
      vP = position; vBright = aBright;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = uDot * (1.2 + 0.8 * aBright);
    }`,
  fragment: /* glsl */ `
    uniform float uStars;
    varying vec3 vP; varying float vBright;
    void main() {
      glass(vP);
      float r = length(gl_PointCoord - 0.5);
      gl_FragColor = vec4(vec3(0.94, 0.95, 1.0) * (1.0 - smoothstep(0.34, 0.5, r)) * (0.10 + 0.62 * vBright * vBright) * uStars, 0.0);
      ${OUT}
    }`,
};

/* The game's own room: its picture, as deep as the ring lies behind the glass, open in the middle. */
const ROOM = {
  vertex: /* glsl */ `
    varying vec3 vP;
    void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragment: /* glsl */ `
    uniform sampler2D uNoise;
    varying vec3 vP;
    void main() {
      glass(vP);
      vec2 q = vP.xy / ${RING.r.toFixed(2)};
      float r = length(q);
      float cover = smoothstep(0.90, 1.0, r);
      // (the picture is smaller than the room: past its edges it goes on with other parts of itself)
      vec2 p = vP.xy, a = abs(p), way = sign(p), ragged = (texture2D(uNoise, p * 0.9).gb - 0.5) * 0.24;
      vec3 c = texture2D(uRoom, roomUv(p)).rgb;
      c = mix(c, texture2D(uRoom, roomUv(vec2(0.05 - p.x * 0.93, way.y * (0.20 + abs(mod(a.y * 0.7 - 0.28, 0.48) - 0.24)))), 1.5).rgb * 0.55, smoothstep(0.34, 0.45, a.y + ragged.x * 0.5));
      c = mix(c, texture2D(uRoom, roomUv(vec2(way.x * (a.x * 0.6 - 1.17), 0.03 - p.y * 0.8)), 1.5).rgb * 0.8, smoothstep(0.62, 0.80, a.x + ragged.y * 0.5));
      c *= 0.92 + 0.16 * texture2D(uNoise, vP.xy * 9.0).r;
      c = c * (1.0 - 0.9 * smoothstep(1.5, 4.0, r)) + vec3(0.013, 0.0004, 0.0026) * (0.4 + 1.2 * texture2D(uNoise, p * 1.3).r);
      gl_FragColor = vec4(film(c * 1.35) * cover, cover);
      gl_FragColor = linearToOutputTexel(gl_FragColor);
    }`,
};

/* The eight shards: cut glass with the light inside it. */
const SHARD = {
  vertex: /* glsl */ `
    attribute vec3 aEdge; attribute float aFace;   // (aEdge: how far from each of its three edges, or how far up the cut; aFace: 0 side, 1 cut edge, 2 front)
    varying vec3 vP; varying vec3 vN; varying vec3 vEdge; varying float vFace;
    void main() { vP = position; vN = normal; vEdge = aEdge; vFace = aFace; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragment: /* glsl */ `
    uniform sampler2D uNoise;
    varying vec3 vP; varying vec3 vN; varying vec3 vEdge; varying float vFace;
    // what the glass mirrors: the red room, and in it the other shards as bright bars
    vec3 around(vec3 r) {
      float a = atan(r.y, r.x) * ${(8 / (2 * Math.PI)).toFixed(4)}, bar = abs(fract(a + 0.18) - 0.5);
      float low = smoothstep(0.98, 0.25, abs(r.z));
      return vec3(0.16, 0.002, 0.022) + vec3(1.0, 0.40, 0.66) * smoothstep(0.30, 0.12, bar) * low;
    }
    void main() {
      glass(vP);
      vec3 view = normalize(vP - uEye), n = normalize(vN), r = reflect(view, n);
      float cosine = abs(dot(n, view)), fresnel = 0.05 + 0.95 * pow(1.0 - cosine, 5.0);
      float deep = clamp((${(RING.z + 0.062).toFixed(3)} - vP.z) / 0.15, 0.0, 1.0);
      vec2 out2 = normalize(vP.xy), side = vec2(-out2.y, out2.x);
      // fine threads in the glass, along the ring
      float away = length(vP.xy), thread = mix(texture2D(uNoise, vec2(dot(vP.xy, side) * 1.1 + 0.3, away * 23.0)).r, 0.5, smoothstep(0.0006, 0.002, fwidth(away)));
      vec3 c;
      if (vFace > 1.5) {
        // looked into from the front: the light sits in the middle of the slab, behind clear glass,
        // and moves in it as the eye does
        vec3 into = refract(view, n, 0.66);
        vec2 q = vP.xy + into.xy / max(-into.z, 0.3) * 0.05;
        float rim = min(vEdge.x, min(vEdge.y, vEdge.z)) - dot(q - vP.xy, out2) * 0.35;
        float core = smoothstep(-0.002, 0.007, rim), hot = smoothstep(0.003, 0.015, rim);
        c = mix(vec3(0.42, 0.004, 0.09), vec3(1.0, 0.13, 0.44), core) + vec3(0.40, 0.62, 0.55) * hot * (0.35 + 0.95 * thread);
        c *= 0.78 + 0.45 * thread;
      } else if (vFace > 0.5) {
        // the cut round it: a bright edge where it meets the side, and each of them catches something else
        float t = vEdge.x, near = 1.0 - smoothstep(0.1, 0.45, fwidth(t)), toward = max(dot(n.xy, -out2), 0.0);
        c = mix(vec3(0.95, 0.10, 0.36), vec3(0.50, 0.012, 0.12), smoothstep(0.0, 0.8, t)) * (0.7 + 0.6 * thread);
        c += vec3(0.9, 0.42, 0.66) * toward * (0.35 + 0.65 * exp(-t * 5.0)) * (0.35 + 1.1 * thread);
        c = mix(vec3(0.9, 0.14, 0.40), c + vec3(0.6, 0.5, 0.55) * smoothstep(0.82, 1.0, t), near);   // (from afar the cut is too thin for that)
      } else {
        // its sides: deep red, clearer toward the back, with the light from within along the front
        vec3 into = refract(view, n, 0.66), q = vP + into * ((${RING.back.toFixed(2)} - vP.z) / min(into.z, -0.12));
        c = texture2D(uRoom, roomUv(q.xy * 0.9), 1.5).rgb * vec3(0.9, 0.35, 0.45) * (0.35 + 0.65 * deep);
        c += vec3(1.0, 0.045, 0.24) * exp(-deep * 5.0) * (0.55 + 0.7 * thread) + vec3(1.0, 0.45, 0.72) * exp(-deep * 26.0);
        c += vec3(0.75, 0.03, 0.18) * smoothstep(0.90, 1.0, deep);   // (and again where it leaves at the back)
      }
      c = mix(c, around(r), min(fresnel * (vFace > 1.5 ? 1.0 : 1.5), 1.0));
      gl_FragColor = vec4(c, 0.0);
      ${OUT}
    }`,
};

/* The nerves that light the way to the ring: short bent threads, near and far. They are drawn as
 * ribbons that face the camera; one that passes close by goes out of focus. */
const NERVES = {
  vertex: /* glsl */ `
    attribute vec3 aNext; attribute vec3 aAt;   // (aAt: side, how far along, chance)
    uniform vec3 uEye; uniform vec2 uView;
    varying vec3 vP; varying vec3 vAt; varying float vSoft;
    void main() {
      vP = position;
      vec4 a = modelViewMatrix * vec4(position, 1.0), b = modelViewMatrix * vec4(aNext, 1.0);
      vec2 along = normalize(b.xy / max(-b.z, 0.01) - a.xy / max(-a.z, 0.01) + 1e-6);
      float dist = max(-a.z, 0.02);
      float w = 0.0010 + 0.0024 * aAt.z * aAt.z, blur = 0.0090 * max(0.60 - dist, 0.0) + 0.9 * dist / uView.y;
      vSoft = w / (w + blur); vAt = aAt;
      a.xy += vec2(-along.y, along.x) * aAt.x * (w * 2.2 + blur);
      gl_Position = projectionMatrix * a;
    }`,
  fragment: /* glsl */ `
    uniform sampler2D uNoise;
    varying vec3 vP; varying vec3 vAt; varying float vSoft;
    void main() {
      glass(vP);
      float x = abs(vAt.x), ends = smoothstep(0.0, 0.3, vAt.y) * smoothstep(0.0, 0.3, 1.0 - vAt.y);
      ends *= 0.25 + 1.5 * texture2D(uNoise, vP.xy * 2.3).r * texture2D(uNoise, vP.yx * 5.1).r;
      float core = exp(-x * x * mix(3.0, 9.0, vSoft)), glow = exp(-x * 3.2) * 0.35;
      float near = exp(-(length(vP.xy) - ${RING.r}) * 1.3) * mix(1.1, 0.7, clamp(1.0 + vP.z / 1.2, 0.0, 1.0));
      vec3 c = (vec3(1.0, 0.035, 0.13) * core + vec3(0.7, 0.0, 0.06) * glow) * (1.0 - x) * ends * vSoft * near * (0.45 + 1.3 * vAt.z * vAt.z);
      gl_FragColor = vec4(c, 0.0);
      ${OUT}
    }`,
};

const NOISE = 256;
function noiseTexture() {
  // four soft layers of chance, each finer than the one before
  const data = new Uint8Array(NOISE * NOISE * 4);
  const layer = (cells, seed) => {
    const at = (x, y) => hash(((x % cells) + cells) % cells + (((y % cells) + cells) % cells) * 57.3 + seed);
    return (x, y) => {
      const u = x * cells / NOISE, v = y * cells / NOISE, i = Math.floor(u), j = Math.floor(v);
      const f = smooth(u - i), g = smooth(v - j);
      return lerp(lerp(at(i, j), at(i + 1, j), f), lerp(at(i, j + 1), at(i + 1, j + 1), f), g);
    };
  };
  const soft = [layer(6, 3), layer(17, 11), layer(43, 29)], left = [layer(19, 71), layer(47, 83)], up = [layer(19, 97), layer(47, 113)];
  for (let y = 0, k = 0; y < NOISE; y++) for (let x = 0; x < NOISE; x++, k += 4) {
    data[k] = 255 * (soft[0](x, y) * 0.5 + soft[1](x, y) * 0.3 + soft[2](x, y) * 0.2);
    data[k + 1] = 255 * (left[0](x, y) * 0.6 + left[1](x, y) * 0.4);
    data[k + 2] = 255 * (up[0](x, y) * 0.6 + up[1](x, y) * 0.4);
    data[k + 3] = 255 * hash(x * 1.7 + y * 311.3);
  }
  const t = new THREE.DataTexture(data, NOISE, NOISE);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}

const geometry = (parts, index) => {
  const g = new THREE.BufferGeometry();
  for (const [name, [values, size]] of Object.entries(parts)) g.setAttribute(name, new THREE.Float32BufferAttribute(values, size));
  if (index) g.setIndex(index);
  return g;
};

function shardGeometry() {
  const pos = [], nor = [], edge = [], face = [];
  const k = RING.r / 370, front = RING.z + 0.062, brim = RING.z + 0.05, back = RING.z - 0.09, cut = 0.005;
  const put = (p, n, e, f) => { pos.push(...p); nor.push(...n); edge.push(...e); face.push(f); };
  const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  for (const shard of SHARDS) {
    let P = shard.map(([x, y]) => [(x - 960) * k, (540 - y) * k]);
    if ((P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[1][1] - P[0][1]) * (P[2][0] - P[0][0]) < 0) P = [P[0], P[2], P[1]];
    const area = Math.abs((P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[1][1] - P[0][1]) * (P[2][0] - P[0][0]));
    // (all is measured from the middle of the circle that touches its three edges)
    const l = [len(P[1], P[2]), len(P[2], P[0]), len(P[0], P[1])], round = l[0] + l[1] + l[2], reach = area / round;
    const c = [0, 1].map((d) => (l[0] * P[0][d] + l[1] * P[1][d] + l[2] * P[2][d]) / round);
    const toward = (p, t) => [lerp(p[0], c[0], t), lerp(p[1], c[1], t)], inner = cut / reach;
    P.forEach((p, i) => { const e = [0, 0, 0].map(() => reach * inner); e[i] = area / l[i] * (1 - inner) + reach * inner; put([...toward(p, inner), front], [0, 0, 1], e, 2); });
    for (let i = 0; i < 3; i++) {
      const a = P[i], b = P[(i + 1) % 3], m = len(a, b), n = [(b[1] - a[1]) / m, -(b[0] - a[0]) / m];
      const quad = (q, normal, f) => { for (const j of [0, 1, 2, 0, 2, 3]) put(q[j], normal, [j % 3 ? 0 : 1, 1, 1], f); };   // (how far up the cut)
      quad([[...toward(a, inner), front], [...a, brim], [...b, brim], [...toward(b, inner), front]], [n[0] * 0.88, n[1] * 0.88, 0.475], 1);
      // (a little narrower at the back, as if cut toward it)
      quad([[...a, brim], [...toward(a, 0.12), back], [...toward(b, 0.12), back], [...b, brim]], [...n, 0], 0);
    }
  }
  return geometry({ position: [pos, 3], normal: [nor, 3], aEdge: [edge, 3], aFace: [face, 1] });
}

function nerveGeometry(count) {
  const pos = [], next = [], at = [], index = [];
  let seed = 1;
  const chance = () => hash(seed++ * 1.37);
  for (let i = 0; i < count; i++) {
    const a = chance() * Math.PI * 2, r = RING.r * (1.12 + 2.6 * chance() ** 1.6), z = lerp(-0.12, RING.z + 0.06, chance() ** 0.8), c = chance();
    let x = Math.cos(a) * r, y = Math.sin(a) * r, zz = z, turn = a + Math.PI / 2 + (chance() - 0.5) * 1.4;
    const n = 4 + Math.floor(chance() * 6), step = 0.007 + 0.016 * chance() ** 2, pts = [];
    for (let k = 0; k <= n; k++) {
      pts.push([x, y, zz]);
      turn += (chance() - 0.5) * 2.1;
      x += Math.cos(turn) * step; y += Math.sin(turn) * step; zz += (chance() - 0.5) * step;
    }
    const line = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))).getPoints(n * 3);
    line.forEach((p, k) => {
      const q = k < line.length - 1 ? line[k + 1] : p.clone().multiplyScalar(2).sub(line[k - 1]);
      for (const side of [-1, 1]) { pos.push(p.x, p.y, p.z); next.push(q.x, q.y, q.z); at.push(side, k / (line.length - 1), c); }
      if (k) { const m = pos.length / 3; index.push(m - 4, m - 3, m - 2, m - 2, m - 3, m - 1); }
    });
  }
  return geometry({ position: [pos, 3], aNext: [next, 3], aAt: [at, 3] }, index);
}

function starGeometry(count) {
  const pos = [], bright = [];
  for (let i = 0; i < count; i++) {
    const z = -lerp(9, 19, hash(i * 2.13 + 5)), far = -z / 12;
    pos.push((hash(i * 1.37 + 9) - 0.5) * 18 * far, (hash(i * 3.91 + 2) - 0.5) * 11 * far, z);
    bright.push(hash(i * 5.7 + 1) ** 1.6);
  }
  return geometry({ position: [pos, 3], aBright: [bright, 1] });
}

// (light laid over light; the picture's alpha stays as it is)
const over = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor };
// (the brighter of the two: a thread that crosses itself is not twice as bright there)
const brighter = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor };

export function createRing({ renderer, glass, coarse = false, picture, onPicture = () => {} }) {
  const scene = new THREE.Scene();
  scene.matrixWorldAutoUpdate = false;

  // ---- the game's picture of its room
  const uRoom = new THREE.Texture();
  uRoom.colorSpace = THREE.SRGBColorSpace; uRoom.anisotropy = 8; uRoom.generateMipmaps = true; uRoom.minFilter = THREE.LinearMipmapLinearFilter;
  uRoom.wrapS = uRoom.wrapT = THREE.MirroredRepeatWrapping;
  const load = (src) => new Promise((resolve) => {
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => resolve(image); image.onerror = () => resolve(null);
    image.src = src;
  });
  const ready = Promise.resolve(picture()).then((src) => src && load(src)).then((image) => {
    if (image) { uRoom.image = image; uRoom.needsUpdate = true; }
    onPicture();
  });

  const uniforms = {
    uEye: { value: new THREE.Vector3(0, 0, 3) }, uPortal: { value: new THREE.Vector4(GLASS.w / 2, GLASS.h / 2, 0, 1) },
    uVeil: { value: 1 }, uNight: { value: 1 }, uStars: { value: 1 }, uDot: { value: 1 },
    uRoom: { value: uRoom }, uNoise: { value: noiseTexture() }, uView: { value: new THREE.Vector2(1, 1) },
  };
  const material = ({ vertex, fragment }, more = {}) => new THREE.ShaderMaterial({ uniforms, vertexShader: vertex, fragmentShader: COMMON + fragment, toneMapped: false, ...more });
  const put = (o, order) => { o.frustumCulled = false; o.renderOrder = order; scene.add(o); return o; };

  const dark = put(new THREE.Mesh(new THREE.PlaneGeometry(9, 8).translate(0, 0, RING.back - 0.4), material(DARK, { depthWrite: false })), 1);
  put(new THREE.Points(starGeometry(210), material(STARS, over)), 2);
  const room = [
    put(new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.2).translate(0, 0, RING.back), material(ROOM, over)), 3),
    put(new THREE.Mesh(shardGeometry(), material(SHARD)), 4),
    put(new THREE.Mesh(nerveGeometry(coarse ? 380 : 460), material(NERVES, { ...brighter, side: THREE.DoubleSide })), 5),
  ];
  // the black border every screen has round its picture: it also covers the cut edge of ours
  const border = new THREE.Shape([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => new THREE.Vector2(x * (GLASS.w / 2 + 0.012), y * (GLASS.h / 2 + 0.012))));
  border.holes.push(new THREE.Path([[-1, -1], [-1, 1], [1, 1], [1, -1]].map(([x, y]) => new THREE.Vector2(x * (GLASS.w / 2 - 0.004), y * (GLASS.h / 2 - 0.004)))));
  const rim = put(new THREE.Mesh(new THREE.ShapeGeometry(border), new THREE.ShaderMaterial({ vertexShader: 'void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: `void main() { gl_FragColor = vec4(0.0012, 0.0012, 0.0016, 0.0);\n${OUT}\n}`, toneMapped: false })), 6);
  // what the monitor writes over the game: REC, its name, the play button (preview.js)
  if (glass) put(glass.mesh, 7);

  // ---- the camera's way (`open`: how near the glass its frame has left the screen)
  const place = { W: 1180, H: 770, open: 0.8 };
  let way = () => 1;
  function layout(W, H, fov, dist) {
    const f = H / 2 / Math.tan(fov * Math.PI / 360);
    Object.assign(place, { W, H, open: Math.min(GLASS.w * f / W, GLASS.h * f / H) * 0.985 });
    way = track([[0, dist], [0.2857, lerp(place.open, dist, 0.72)], [0.5714, place.open * 0.98], [0.7571, 0.02], [0.8857, RING.z + 0.28], [1, RING.z - 0.35], [1.4286, RING.z - 0.4]]);
    uniforms.uView.value.set(W, H);
  }

  /* `z`: how far before the glass the camera is (after it: behind); `lean`: how far it has left the
   * lab's own path for the straight line to the glass (camera-rig.js); `near`: what is too close to be seen. */
  const cam = { z: 0, lean: 0, near: 0.5 };
  function view({ fly = 0 }) {
    cam.z = way(fly);
    cam.lean = smooth(seg(fly, 0.029, 0.3));   // (the words go first)
    cam.near = lerp(0.5, 0.02, smooth(seg(fly, 0.071, 0.43)));
    return cam;
  }

  // Everything for one picture, seen by the lab's camera (`from`; `at`: the middle of the glass)
  const camera = new THREE.PerspectiveCamera(), slant = new THREE.Matrix4(), point = new THREE.Vector3();
  const mouth = { x: 0, y: 0, r: 0 };
  camera.matrixAutoUpdate = camera.matrixWorldAutoUpdate = false;
  function update({ fly = 0 }, from, at, open) {
    view({ fly });
    const u = uniforms;
    // the glass holds the picture until its frame has left the screen
    const held = cam.z > place.open;
    const seen = u.uEye.value.setFromMatrixPosition(from.matrixWorld).sub(at);
    camera.matrixWorld.copy(from.matrixWorld).setPosition(seen);
    // (while the camera still looks at the glass from above, the place behind it leans to meet its
    // look, or the ring would be cut off by the glass's upper edge)
    const meet = 0.92 / Math.max(seen.z, 0.5) * (held ? 1 : 0);
    slant.set(1, 0, seen.x * meet, 0, 0, 1, seen.y * meet, 0, 0, 0, 1, 0, 0, 0, 0, 1);
    camera.matrixWorldInverse.copy(camera.matrixWorld).invert().multiply(slant);
    camera.matrixWorld.copy(camera.matrixWorldInverse).invert();
    seen.setFromMatrixPosition(camera.matrixWorld);
    camera.projectionMatrix.copy(from.projectionMatrix);
    camera.projectionMatrixInverse.copy(from.projectionMatrixInverse);
    u.uPortal.value.z = open; u.uPortal.value.w = held ? 1 : 0;
    for (const o of room) o.visible = cam.z > RING.back;
    dark.visible = cam.z > RING.z;
    rim.visible = held && open > 0.99;
    if (glass) { glass.mesh.visible = cam.z > 0.1; glass.fade(1 - smooth(seg(fly, 0.086, 0.343))); }
    u.uVeil.value = smooth(seg(cam.z, RING.z + 0.05, RING.z + 1.2)) * 0.6;
    // (it ends as black as chapter 03's star sky, and the dust brings stars of its own)
    u.uNight.value = 1 - smooth(seg(fly, 0.55, 0.9));
    u.uStars.value = 1 - smooth(seg(fly, 0.84, 1));
    u.uDot.value = renderer.getPixelRatio();
    scene.updateMatrixWorld();
    if (window.DustState) tell(window.DustState);
    return held;
  }
  // where the ring's middle is on the screen, and how large (once we are in it: wider than the screen, so its
  // edge, which is soft, takes nothing away from the corners)
  function tell(dust) {
    const { W, H } = place, all = Math.hypot(W, H);
    Object.assign(mouth, { x: W / 2, y: H / 2, r: all });
    if (cam.z > RING.z + 0.05) {
      point.set(0, 0, RING.z).project(camera);
      mouth.x = (0.5 + point.x / 2) * W; mouth.y = (0.5 - point.y / 2) * H;
      point.set(RING.r * 0.9, 0, RING.z).project(camera);
      mouth.r = Math.min(all, (0.5 + point.x / 2) * W - mouth.x);
    }
    dust.mouth = mouth;
  }

  return {
    scene, camera, place, ready, layout, view, update,
    get night() { return uniforms.uNight.value; },
    // (for the desk before the monitor, which mirrors it: components/desk-glow.js)
    pictures: { room: uRoom, noise: uniforms.uNoise.value, back: RING.back, scale: 370 / RING.r / 1920 },
    textures: () => [uRoom, uniforms.uNoise.value, ...(glass ? glass.textures : [])],
    dispose() {
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
      for (const t of this.textures()) t.dispose();
    },
  };
}
