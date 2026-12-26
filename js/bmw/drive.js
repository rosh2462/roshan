/* Chapter 01 -> 02 · from the BMW to the Bosch display in one camera move.
 *
 * One car, in 3D. The camera starts exactly where the BMW chapter's picture was taken from, goes
 * round the car's left side in the dark, enters through the rear side window and comes forward
 * between the seats to the dashboard, where the Bosch display is on.
 *
 * There is one cabin, the car's own, lit the same from the first sight of it to the last. The
 * Bosch chapter's picture is of this cabin, taken from where the camera stops (js/bmw/README.md:
 * how), so when js/bmw/boot.js exchanges the two there is nothing to see: they are the same.
 *
 * The BMW chapter's picture is of this car too (js/bmw/shoot-front.mjs), in the framing of the
 * photograph that was there before: that one's camera was solved from its headlamp rings and
 * emblem. In it the car is dark but for its lamps and what they and one bar of light overhead
 * show of its nose. The rest is not faded in: as the camera leaves, the bar travels to the car's
 * tail, long lights come on behind it, and the car is seen by what it mirrors of them. It stands
 * on a wet floor, which mirrors it in turn.
 *
 * Everything is a function of one number, 0..1, so scrolling back runs the move in reverse.
 * The car: "BMW M4 f82" by Black Snow, CC BY 4.0 (js/bmw/build-car.mjs).
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// The pictures' cameras. f, cx and cy are in widths of the picture.
const facing = (x, y, z, yaw, pitch, far) => ({
  at: V(x, y, z),
  to: V(x + Math.sin(yaw) * Math.cos(pitch) * far, y + Math.sin(pitch) * far, z + Math.cos(yaw) * Math.cos(pitch) * far),
});
export const FRONT = { ...facing(0.16483, 0.72141, 5.80415, 3.17323, -0.03225, 4), f: 2.08608, cx: 0.49992, cy: 0.96024 };
// (the camera's last place: between the front seats, a little to the driver's side, turned a little
// the way the dashboard's middle is)
const COCKPIT = { ...facing(0.06, 1.1, -0.62, -0.06, -0.03, 1), f: 0.772, cx: 0.49636, cy: 0.94434 };
const GROUND = 0.012;
// The daytime lights, two rings to a lamp: each ring's middle, its radius, how far below the middle
// its straight foot is, and that foot's slope. (As the model has them, but round.)
export const RINGS = [[0.5625, 0.658, 1.872, 0.0562, 0.0485, 0], [0.6925, 0.679, 1.796, 0.0605, 0.0523, 0.123]];
// The Bosch display stands where the car's own does, in the recess behind the vents, turned to the
// driver and leaning back as that one is, over the middle of the vents and as wide as they are:
// its middle, those two angles, and its picture's size.
const DISPLAY = { at: V(-0.0085, 1.084, 0.437), turn: 0.1305, lean: 0.22, w: 0.292, h: 0.157 };

// The way round: [time, camera, what it looks at]. x is the car's left, z its front.
const KEYS = [
  [0.0, FRONT.at, FRONT.to],
  [0.05, FRONT.at, FRONT.to],
  [0.17, V(0.75, 0.76, 5.62), V(0.05, 0.62, 1.7)],
  [0.33, V(2.7, 0.92, 4.25), V(0.08, 0.62, 0.85)],
  [0.49, V(3.7, 1.08, 1.05), V(0.0, 0.7, -0.02)],
  [0.63, V(2.75, 1.19, -1.4), V(0.0, 0.92, 0.02)],
  [0.75, V(0.98, 1.2, -1.24), V(-0.04, 1.02, 0.42)],
  [0.835, V(0.36, 1.15, -1.06), V(0.0, 1.03, 0.42)],
  [0.92, COCKPIT.at, COCKPIT.to],
  [1.0, COCKPIT.at, COCKPIT.to],
];

// A cubic through the keys, even in time.
function track(column) {
  const n = KEYS.length, t = KEYS.map((k) => k[0]), p = KEYS.map((k) => k[column]);
  const m = p.map((_, i) => {
    if (i < 2 || i >= n - 2) return V(0, 0, 0);
    const a = t[i] - t[i - 1], b = t[i + 1] - t[i];
    const l = p[i].clone().sub(p[i - 1]).divideScalar(a), r = p[i + 1].clone().sub(p[i]).divideScalar(b);
    return l.multiplyScalar(b / (a + b)).add(r.multiplyScalar(a / (a + b)));
  });
  return (time, out) => {
    let i = 0;
    while (i < n - 2 && time > t[i + 1]) i++;
    const h = t[i + 1] - t[i], s = clamp((time - t[i]) / h), s2 = s * s, s3 = s2 * s;
    return out.set(0, 0, 0).addScaledVector(p[i], 2 * s3 - 3 * s2 + 1).addScaledVector(m[i], (s3 - 2 * s2 + s) * h)
      .addScaledVector(p[i + 1], 3 * s2 - 2 * s3).addScaledVector(m[i + 1], (s3 - s2) * h);
  };
}
const cameraAt = track(1), lookAt = track(2);

/* What is mirrored of the lights overhead: a bar across the car, which travels, and a long light
   along either side, which comes on behind it. Worked out for every point of the car, so the
   reflections run over it as real ones do. */
const OVERHEAD = `
float band(float x, float w, float s) { return smoothstep(w + s, w - s * 0.4, abs(x)) * w / (w + 0.35 * s); }
vec3 lights(vec3 from, vec3 r, vec2 soft) {
  if (r.y < 0.03) return vec3(0.0);
  float far = (2.9 - from.y) / r.y; vec2 at = from.xz + r.xz * far;
  vec2 s = soft.x + soft.y * far + 1.5 * fwidth(at);
  float bar = band(at.y - uBeam.x, 0.17, s.y) * smoothstep(2.1, 0.9, abs(at.x)) * uBeam.y;
  float rails = band(abs(at.x) - 1.3, 0.1, s.x) * smoothstep(uBeam.z - 0.5, uBeam.z + 1.2, at.y) * smoothstep(8.0, 4.0, at.y) * min(1.0, uBeam.y);
  return (vec3(0.93, 0.97, 1.0) * bar * 13.0 + vec3(1.0, 0.985, 0.96) * rails * 7.0) * smoothstep(0.03, 0.12, r.y);
}`;
// the page lays its dark (--bg) over the pictures with "screen", which takes a little off them
// (and the Bosch chapter's picture gets dark towards its foot, uFoot: where that is, and its height)
const FRAME = `
const vec3 SCREEN = 1.0 - vec3(8.0, 9.0, 15.0) / 255.0;
float theFrame() {
  vec2 f = (gl_FragCoord.xy - uWindow.xy) / uWindow.zw;
  vec2 a = clamp(min(f, 1.0 - f) / vec2(0.06, 0.14), 0.0, 1.0);
  return a.x * a.y * smoothstep(0.012, 0.09, (gl_FragCoord.y - uFoot.x) / uFoot.y);
}
float grain() { return (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0; }`;
/* The travelling light, the cabin's own, and the soft edge of the chapters' frame: added to every
   surface's own shader. */
const HEAD = `
uniform vec4 uBeam; uniform vec2 uFlank; uniform float uFrame;
uniform vec4 uWindow; uniform vec2 uFoot; uniform vec3 uTint; varying vec3 vSpot;
// How far the light has come: from the car's nose, where it waits, to its tail. (uBeam: where the
// bar of light overhead is, its power, how far the long lights behind it are on, and how far back
// the car is out of the dark.)
float arrived() { return smoothstep(uBeam.w - 0.75, uBeam.w + 0.35, vSpot.z); }
${OVERHEAD}
vec3 overhead(vec3 n, float rough) {
  vec3 i = normalize(vSpot - cameraPosition);
  float f = 0.045 + 0.955 * pow(1.0 - min(1.0, abs(dot(i, n))), 5.0);
  vec3 r = reflect(i, n), c = lights(vSpot, r, vec2(0.03, rough * rough * 1.1));
  // (and one along the car's side, which comes on from its nose to its tail as the camera passes)
  if (r.x > 0.05 && uFlank.y > 0.0) {
    float far = (4.6 - vSpot.x) / r.x; vec2 at = vSpot.yz + r.yz * far, s = 0.03 + rough * rough * 1.1 * far + 1.5 * fwidth(at);
    c += vec3(0.95, 0.975, 1.0) * band(at.x - 1.75, 0.07, s.x) * smoothstep(uFlank.x - 0.1, uFlank.x + 1.3, at.y) * smoothstep(7.0, 3.0, at.y) * uFlank.y * 9.0 * smoothstep(0.05, 0.2, r.x);
  }
  return c * f;
}
// The grade: the bodywork's greys are a little cool, its colours keep theirs.
vec3 graded(vec3 c) {
  float most = max(c.r, max(c.g, c.b)), least = min(c.r, min(c.g, c.b)), l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float grey = 1.0 - smoothstep(0.25, 0.6, (most - least) / max(most, 0.004));
  // (less of it in the highlights)
  vec3 tint = mix(uTint, mix(vec3(1.0), uTint, 0.4), smoothstep(0.2, 0.55, l));
  // (and what passes close by the lens, like the window's frame, falls into shadow)
  c *= mix(0.3, 1.0, smoothstep(0.15, 1.0, distance(vSpot, cameraPosition)));
  return c * mix(vec3(1.0), tint, grey);
}
// (the roof's middle and the mirror get less of the light: the chapter's title stands before them)
float reach() {
  float over = smoothstep(1.17, 1.3, vSpot.y), side = smoothstep(0.3, 0.6, abs(vSpot.x));
  float mirror = smoothstep(1.1, 1.16, vSpot.y) * smoothstep(0.41, 0.37, vSpot.z) * smoothstep(-0.1, 0.05, vSpot.z) * (1.0 - side);
  return mix(1.0, mix(0.35, 1.3, side), over) * mix(1.0, 0.45, mirror);
}
// The cabin at night: lit from the dashboard, darker the farther from it. It never changes.
vec3 cabined(vec3 c) {
  float off = length((vSpot - vec3(0.02, 0.95, 0.4)) * vec3(0.85, 0.95, 0.8));
  c *= mix(0.1, 1.0, smoothstep(1.15, 0.3, off)) * reach();
  c *= mix(0.3, 1.0, smoothstep(0.12, 0.6, distance(vSpot, cameraPosition)));
  return c * 1.75 * pow(max(dot(c, vec3(0.2126, 0.7152, 0.0722)), 0.002), 0.16);
}
${FRAME}`;
const LOOK = {
  body: 'gl_FragColor.rgb = graded(gl_FragColor.rgb) * arrived();',
  // (and the headliner, faintly, in what comes in by the windscreen: there is a roof overhead)
  cabin: `gl_FragColor.rgb = cabined(gl_FragColor.rgb);
      #ifdef STANDARD
        gl_FragColor.rgb += vec3(0.05, 0.055, 0.066) * smoothstep(1.17, 1.27, vSpot.y) * smoothstep(-0.75, 0.25, vSpot.z)
          * (0.3 + 0.7 * max(0.0, -inverseTransformDirection(normal, viewMatrix).y));
      #endif
      gl_FragColor.rgb *= arrived();`,
  light: 'gl_FragColor.rgb *= reach() * arrived();',
  lamp: '',
  // (the badges' blue)
  logo: `if (abs(vSpot.z) < 1.0) gl_FragColor.rgb = cabined(gl_FragColor.rgb); else gl_FragColor.rgb = graded(gl_FragColor.rgb);
      float blue = clamp((gl_FragColor.b - gl_FragColor.r) * 2.5, 0.0, 1.0);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(gl_FragColor.r, gl_FragColor.g + 0.1 * gl_FragColor.b, 0.86 * gl_FragColor.b), blue);`,
};
function dress(material, shared, kind = 'body') {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared);
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSpot;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvSpot = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>' + HEAD)
      // (the dials' figures and the buttons' signs are small: kept crisp)
      .replace('#include <map_fragment>', kind === 'light' ? THREE.ShaderChunk.map_fragment.replace('vMapUv )', 'vMapUv, -0.8 )') : '#include <map_fragment>')
      .replace('#include <opaque_fragment>', kind === 'body' && material.isMeshStandardMaterial
        ? 'outgoingLight += overhead(inverseTransformDirection(normal, viewMatrix), roughnessFactor) * (diffuseColor.a < 0.9 ? 1.5 : 1.0);\n#include <opaque_fragment>' : '#include <opaque_fragment>')
      .replace('#include <dithering_fragment>', `#include <dithering_fragment>
      { ${LOOK[kind]}
        gl_FragColor.rgb *= mix(1.0, theFrame(), uFrame) * SCREEN; }`);
  };
  material.customProgramCacheKey = () => `drive-${kind}`;
  return material;
}

/* the studio: darkness with a few long lights, which slide along the bodywork as the camera goes */
const OUTSIDE = [
  [0.7, 11, 2.6, 5, 0, 9],
  [0.35, 9, -3.4, 4.6, 0, 5],
  [9, 0.3, 7, 1.5, 0, 4.5, 0xcacaca],
  [5, 0.35, 0, 2.6, -7, 5],
  // (and a wide, faint one overhead, for a graphite sheen on the paint)
  [5, 12, 0, 6, 1, 0.5],
  [7, 2.4, 0, 3.4, 8, 0.32],
  [2.4, 0.22, 2.2, 2.2, 7, 3, 0xcacaca],
];
/* what the cabin's surfaces see: a soft light over the windscreen, one along either side */
const CABIN = [
  [7, 1.1, 0, 3.4, 2.2, 3.2],
  [0.35, 5, -4.2, 2.4, 1.5, 6],
  [0.35, 5, 4.2, 2.4, 1.5, 6],
  [6, 5, 0, 4, -2.5, 0.8],
  [8, 1.2, 0, 0.7, -5, 1],
];
function studio(renderer, lights, blur, dark = 0) {
  const room = new THREE.Scene();
  room.background = new THREE.Color(dark, dark, dark);
  for (const [w, h, x, y, z, power, color = 0xe8e8e8] of lights) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m);
  }
  const pm = new THREE.PMREMGenerator(renderer), map = pm.fromScene(room, blur).texture;
  pm.dispose();
  room.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  return map;
}

export function startBMWDrive({ canvas, state, model, display, low = false, onFrame, onError, settle = () => Promise.resolve() }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.debug.checkShaderErrors = false;
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, 1, 0.03, 30);
  let disposed = false, active = false, raf = 0, q = state.progress, last = 0, built = false, dirty = true;
  let W = 1, H = 1, dpr = 1, slow = 0, fine = true, close = true;

  const std = (color, roughness, metalness = 0, more = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...more });
  const glow = (color, power) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), toneMapped: false });
  const picture = (c) => { const t = new THREE.CanvasTexture(c); t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t; };
  const shared = { uBeam: { value: new THREE.Vector4(3, 1, 9, 1.8) }, uFlank: { value: new THREE.Vector2(7, 0) }, uFrame: { value: 0 },
    uWindow: { value: new THREE.Vector4(0, 0, 1, 1) }, uFoot: { value: new THREE.Vector2(-1e5, 1) }, uTint: { value: new THREE.Vector3(1, 1, 1) } };
  const indoors = [];         // (what the floor never mirrors)
  const M = {
    paint: std(0x0c0c0c, 0.2, 0.55, { side: THREE.DoubleSide }),
    carbon: std(0x080808, 0.28, 0.3, { side: THREE.DoubleSide }),
    trim: std(0x070707, 0.5, 0.1, { side: THREE.DoubleSide }),
    metal: std(0x939393, 0.26, 1, { side: THREE.DoubleSide }),
    rim: std(0x181818, 0.3, 0.8, { side: THREE.DoubleSide }),
    tyre: std(0x050505, 0.85, 0, { side: THREE.DoubleSide }),
    caliper: std(0x7a0f0f, 0.4, 0.2),
    glass: std(0x070707, 0.28, 0.2, { transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide }),
    brow: std(0x0b0c0e, 0.22, 0.2),
  };
  const all = (kind, set) => { for (const m of Object.values(set)) { dress(m, shared, kind); m.side = THREE.DoubleSide; } return set; };
  all('body', M);
  M.halo = glow(0xe4f3ff, 1); all('lamp', { halo: M.halo });
  // the cabin: black leather and carbon, steel, and what is lit
  const cabin = all('cabin', {
    cabin: std(0x0d0d0d, 0.6), leather: std(0x0e0e0e, 0.52), soft: std(0x0a0a0a, 0.8), gloss: std(0x0a0a0a, 0.36),
    weave: std(0x161616, 0.3, 0.35), steel: std(0x7c7c7c, 0.3, 1), mirror: std(0x101012, 0.35, 0.6), stitch: std(0x7a1c1c, 0.7, 0, { transparent: true, depthWrite: false }),
    symbols: new THREE.MeshBasicMaterial({ color: 0xb4b4b4, toneMapped: false, transparent: true, depthWrite: false }),
  });
  Object.assign(M, cabin, all('light', { needle: glow(0xe0261a, 1), strip: glow(0xff2a1c, 1) }));
  const lamp = new THREE.PointLight(0xe9f2ff, 0, 3, 2); lamp.position.set(0, 0.55, 2.7);
  // the cabin's own light, always on: the display's, and the red strip's along the dashboard
  const inside = [[0xff6a5c, 0.022, 0.42, -0.012, 0.99, 0.2], [0xd42121, 0.05, 0.9, -0.05, 0.5, 0.1]];
  for (const x of [-0.5, -0.28, 0.42]) inside.push([0xe01f1a, 0.012, 0.42, x, 0.88, 0.24]);
  for (const [color, power, reach, x, y, z] of inside) { const l = new THREE.PointLight(color, power, reach, 2); l.position.set(x, y, z); scene.add(l); }
  scene.add(lamp);

  const at = V(0, 0, 0), to = V(0, 0, 0);
  // Everything about the camera at one moment: where it is, what it looks at, its lens (the log of
  // its focal length, and its middle, in pixels).
  function plan(t) {
    const a = state.source, b = state.target, tall = H > W;
    cameraAt(t, at); lookAt(t, to);
    // farther out on the way round where the view is narrow, so the car still reads as a whole
    const out = smooth(tall ? 0.2 : 0.08, tall ? 0.5 : 0.36, t) * (1 - smooth(0.51, 0.74, t));
    const away = 1 + (tall ? 0.42 : 0.12) * out;
    // the lens: the first picture's, one for the way round, the second picture's
    const between = tall ? W * 1.02 : Math.min(H * 1.3, W * 0.8);
    const leave = smooth(0.06, tall ? 0.46 : 0.38, t), arrive = smooth(0.64, 0.92, t);
    const lens = (p, q1, q2) => mix(mix(p, q1, leave), q2, arrive);
    return [at.x * away, at.y * (1 + 0.12 * (tall ? out : 0)), at.z * away, to.x, to.y, to.z,
      lens(Math.log(FRONT.f * a.width), Math.log(between), Math.log(COCKPIT.f * b.width)),
      lens(a.x + FRONT.cx * a.width, W / 2, b.x + COCKPIT.cx * b.width),
      lens(a.y + FRONT.cy * a.width, H * 0.5, b.y + COCKPIT.cy * b.width)];
  }
  /* The whole move worked out once per layout, then evened out: each moment is the average of the
     ones around it, so no turn, lens change or stop has a corner in it; and the time is shared out
     so that the picture moves at an even pace. The ends stay exactly the pictures'. */
  const N = 480, marks = []; let way = null, lens = 1;
  function survey() {
    const raw = Array.from({ length: N + 1 }, (_, i) => plan(i / N));
    const even = (list, r) => list.map((_, i) => {
      const w0 = Math.min(r, i, list.length - 1 - i); let sum = 0; const out = new Array(list[0].length).fill(0);
      for (let j = -w0; j <= w0; j++) { const w = Math.cos((j / (w0 + 1)) * Math.PI / 2) ** 2; sum += w; const v = list[i + j]; for (let c = 0; c < out.length; c++) out[c] += v[c] * w; }
      return out.map((v) => v / sum);
    });
    const soft = even(raw, 26);
    // the pace: how far the picture moves in each step, measured on points of the car itself
    const v = V(0, 0, 0), moves = [0]; let was = null;
    way = { soft };
    for (let i = 0; i <= N; i += 4) {
      pose(i / N); camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
      const now = marks.map((m) => {
        v.copy(m).applyMatrix4(camera.matrixWorldInverse);
        if (v.z > -0.12) return null;
        v.applyMatrix4(camera.projectionMatrix);
        return Math.abs(v.x) < 1 && Math.abs(v.y) < 1 ? [v.x, v.y * H / W] : null;
      });
      if (was) {
        const d = now.map((p, j) => (p && was[j] ? Math.hypot(p[0] - was[j][0], p[1] - was[j][1]) : -1)).filter((x) => x >= 0).sort((x, y) => x - y);
        moves.push(d.length ? d[d.length >> 1] : 0);
      }
      was = now;
    }
    const level = even(moves.map((x) => [x]), 5).map((x) => x[0]), most = Math.max(...level);
    // (the travelled way, as the eye sees it; shared out evenly over the scroll, with a slow start
    // and a slow arrival)
    const n = level.length - 1, gone = [0];
    for (let i = 1; i <= n; i++) gone.push(gone[i - 1] + Math.max(level[i], most * 0.004) ** 0.92);
    const ease = (q) => smooth(-0.02, 0.2, q) * (1 - smooth(0.74, 1.03, q));
    const M1 = 400, run = [0];
    for (let i = 1; i <= M1; i++) run.push(run[i - 1] + ease((i - 0.5) / M1));
    const when = [];             // for each moment of the scroll, the place on the way
    for (let i = 0, j = 0; i <= M1; i++) {
      const goal = run[i] / run[M1] * gone[n];
      while (j < n - 1 && gone[j + 1] < goal) j++;
      when.push([(j + clamp((goal - gone[j]) / (gone[j + 1] - gone[j]))) / n]);
    }
    const eased = even(when, 8).map((x) => x[0]);
    way = { soft, when: eased };
  }
  function moment(t) {        // the place on the way, 0..1, for a moment of the scroll
    const x = clamp(t) * (way.when.length - 1), i = Math.min(way.when.length - 2, Math.floor(x));
    return mix(way.when[i], way.when[i + 1], x - i);
  }
  function pose(u) {
    const x = clamp(u) * N, i = Math.min(N - 1, Math.floor(x)), f = x - i, a = way.soft[i], b = way.soft[i + 1];
    const v = a.map((p, c) => p + (b[c] - p) * f);
    camera.position.set(v[0], v[1], v[2]); camera.lookAt(v[3], v[4], v[5]); camera.updateMatrixWorld(true);
    lens = Math.exp(v[6]);
    const n = camera.near, k = n / lens;
    camera.projectionMatrix.makePerspective(-v[7] * k, (W - v[7]) * k, v[8] * k, -(H - v[8]) * k, n, camera.far);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  }
  function light(t) {
    const outside = smooth(0.05, 0.3, t), within = smooth(0.6, 0.82, t);
    scene.environmentIntensity = mix(mix(0.6, 3.6, outside), 1.1, within);
    scene.environmentRotation.y = M.glass.envMapRotation.y = mix(-0.5, 0.45, smooth(0.0, 0.72, t));
    M.glass.opacity = mix(0.34, 0, smooth(0.6, 0.72, t));
    M.glass.visible = M.glass.opacity > 0.01; M.glass.envMapIntensity = 0.45 * scene.environmentIntensity;
    lamp.intensity = 0.7 * (1 - within);
    // the grade, a little cooler at first
    const later = smooth(0.2, 0.75, t);
    shared.uTint.value.set(mix(0.95, 1, later), 1, mix(0.94, 1, later));
    shared.uBeam.value.set(mix(3, -6, smooth(0.03, 0.34, t)), 1 - smooth(0.58, 0.74, t), mix(9, -9, smooth(0.06, 0.42, t)), mix(1.75, -3.4, smooth(0.04, 0.3, t)));
    shared.uFlank.value.set(mix(6, -8, smooth(0.2, 0.52, t)), smooth(0.18, 0.24, t) * (1 - smooth(0.5, 0.62, t)));
    // the soft edges of the BMW chapter's frame, gone as the camera leaves. The Bosch chapter's
    // picture has none, it only gets dark at its foot, below most screens
    shared.uFrame.value = Math.max(1 - smooth(0.05, 0.16, t), smooth(0.8, 0.95, t));
    const r = state.sourceFrame;
    if (t >= 0.5) shared.uWindow.value.set(-1e5, -1e5, 2e5, 2e5);
    else if (r) shared.uWindow.value.set(r.x * dpr, (H - r.y - r.height) * dpr, r.width * dpr, r.height * dpr);
    if (t < 0.5) shared.uFoot.value.set(-1e5, 1); else shared.uFoot.value.set((H - state.target.y - state.target.height) * dpr, state.target.height * dpr);
    // the lamps' glow, fullest face on; and the ground
    for (const g of glows) {
      const d = g.position.distanceTo(camera.position), ahead = (camera.position.z - g.position.z) / d;
      // (the far one goes sooner: the car's nose comes before it)
      const on = g.material.uniforms.uGlow; on.value = smooth(g.position.x * camera.position.x < 0 ? 0.55 : 0.1, 0.95, ahead);
      g.visible = on.value > 0.004;
    }
    ground.material.uniforms.uLight.value = smooth(0.06, 0.3, t);
    ground.material.uniforms.uClear.value = 1 - smooth(0.58, 0.68, t);
    ground.visible = t < 0.68;
    night.material.uniforms.uLight.value = smooth(0.64, 0.84, t); night.visible = t > 0.64;
  }

  /* the lamps: their rings, whitest in the middle of the light, and the glow they have in the lens */
  const rings = (() => {
    const at = [], tint = [], index = [], M1 = 96;
    const across = [[-0.0062, 0.36, 0.62, 1], [-0.0034, 0.82, 0.94, 1], [0, 1, 1, 1], [0.0034, 0.82, 0.94, 1], [0.0062, 0.36, 0.62, 1]];
    for (const side of [-1, 1]) for (const [cx, cy, cz, r, foot, slope] of RINGS) {
      const first = at.length / 3, lean = Math.atan(slope);
      for (let i = 0; i <= M1; i++) {
        const a = (i / M1) * Math.PI * 2, down = Math.cos(a - lean), flat = down > 0.05 ? foot / down : 9;
        const h = Math.max(0.007 - Math.abs(r - flat), 0) / 0.007, d = Math.min(r, flat) - h * h * 0.007 / 4;
        for (const [w, ...c] of across) { at.push(side * (cx + Math.sin(a) * (d + w)), cy - Math.cos(a) * (d + w), cz + 0.0016); tint.push(...c); }
      }
      for (let i = 0; i < M1; i++) for (let j = 0; j < 4; j++) {
        const v = first + i * 5 + j;
        // (the rings end at the light above them)
        if (at[v * 3 + 1] < 0.701 + 0.157 * (Math.abs(at[v * 3]) - 0.547)) index.push(v, v + 1, v + 5, v + 1, v + 6, v + 5);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(tint, 3)); g.setIndex(index);
    const m = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
    all('lamp', { m });
    const o = new THREE.Mesh(g, m); scene.add(o); return o;
  })();
  const glows = [-1, 1].map((side) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.5), new THREE.ShaderMaterial({
      uniforms: { ...shared, uGlow: { value: 1 }, uSide: { value: side } }, depthWrite: false, depthTest: false, transparent: true, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: 'varying vec2 q; varying vec3 vSpot; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; q = position.xy; gl_Position = projectionMatrix * viewMatrix * p; }',
      fragmentShader: `varying vec2 q; varying vec3 vSpot; uniform float uGlow, uSide, uFrame; uniform vec4 uWindow; uniform vec2 uFoot;
        ${FRAME}
        float ring(vec2 p, float r) { return abs(length(p) - r); }
        void main() {
          vec2 p = vec2(q.x * uSide, q.y);
          vec2 a = p - vec2(-0.0675, -0.012), b = p - vec2(0.0625, 0.009);
          float d1 = ring(a, 0.056), d2 = ring(b, 0.0605);
          vec2 e = p - vec2(-0.075, 0.034), f = vec2(0.215, 0.038); float d3 = length(e - f * clamp(dot(e, f) / dot(f, f), 0.0, 1.0));
          float near = (exp(-d1 / 0.011) + exp(-d2 / 0.011)) * smoothstep(0.012, -0.012, p.y - 0.045 - 0.157 * p.x) + 0.6 * exp(-d3 / 0.011);
          float d = length(p * vec2(0.86, 1.0)), wide = exp(-d * d / 0.022) * 0.2 + exp(-d / 0.13) * 0.17;
          // (gone before the edge of the chapter's picture)
          float edge = smoothstep(1.0, 0.45, length(q / vec2(1.15, 0.75))) * smoothstep(0.262, 0.1, p.x);
          vec3 c = vec3(0.42, 0.62, 1.0) * near * 0.34 + vec3(0.36, 0.54, 0.95) * wide;
          gl_FragColor = vec4(c * edge * uGlow * mix(1.0, theFrame(), uFrame) * SCREEN + grain() * edge, 1.0);
        }`,
    }));
    m.position.set(side * 0.63, 0.67, 1.84); m.renderOrder = 3; scene.add(m); return m;
  });

  /* the ground: a wet, dark floor. The car stands in it upside down, soft, the softer the farther
     from it, with the long lights overhead beside it; the lamps throw a little light ahead. */
  const mirror = new THREE.PerspectiveCamera();
  const pool = new THREE.WebGLRenderTarget(4, 4, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, colorSpace: THREE.SRGBColorSpace });
  // (drawn with the very same shaders as the car itself: no others to make ready)
  pool.isXRRenderTarget = true;
  // where the floor is wetter and where less (red), and its ripples (green): clouds that repeat
  const clouds = (() => {
    const n = 256, data = new Uint8Array(n * n * 4);
    const cloud = (cells, seed) => {
      const at = (x, y) => { const v = Math.sin((x % cells) * 127.1 + (y % cells) * 311.7 + seed) * 43758.5453; return v - Math.floor(v); };
      return (x, y) => {
        const u = x * cells / n, v = y * cells / n, i = Math.floor(u), j = Math.floor(v), a = smooth(0, 1, u - i), b = smooth(0, 1, v - j);
        return mix(mix(at(i, j), at(i + 1, j), a), mix(at(i, j + 1), at(i + 1, j + 1), a), b);
      };
    };
    const broad = cloud(14, 1), fine = cloud(38, 2), ripple = cloud(32, 3);
    for (let y = 0, k = 0; y < n; y++) for (let x = 0; x < n; x++, k += 4) {
      data[k] = 255 * smooth(0.22, 0.72, 0.65 * broad(x, y) + 0.35 * fine(x, y)); data[k + 1] = 255 * ripple(x, y); data[k + 3] = 255;
    }
    const t = new THREE.DataTexture(data, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
    return t;
  })();
  const ground = (() => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShaderMaterial({
      uniforms: { ...shared, uLight: { value: 0 }, uPool: { value: pool.texture }, uClouds: { value: clouds }, uSize: { value: new THREE.Vector2(1, 1) }, uFocal: { value: 1 }, uClear: { value: 1 } },
      depthWrite: false, transparent: true, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec3 vSpot; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
      fragmentShader: `varying vec3 vSpot; uniform float uLight, uFocal, uFrame, uClear; uniform sampler2D uPool, uClouds; uniform vec2 uSize, uFoot; uniform vec4 uBeam, uWindow;
        ${FRAME}
        ${OVERHEAD}
        float dot2(vec2 v) { return dot(v, v); }
        void main() {
          vec2 g = vSpot.xz; vec3 i = vSpot - cameraPosition; float away = length(i); i /= away;
          // how far the car is from here, and so how high up it is mirrored
          vec2 q = abs(g - vec2(0.0, -0.05)) - vec2(0.8, 2.15);
          float d = length(max(q, 0.0)), rise = d / max(0.05, length(i.xz));
          float wet = texture2D(uClouds, g / 12.2 + 0.31).r, ripple = texture2D(uClouds, g / 1.55).g;
          float f = 0.025 + 0.975 * pow(1.0 - min(1.0, -i.y), 5.0);
          // the mirrored car, blurred up and down more than sideways, as on wet ground
          float blur = uFocal * (0.009 + 0.05 * rise * mix(1.5, 0.8, wet)) / away;
          vec2 at = vec2(1.0 - gl_FragCoord.x / uSize.x, gl_FragCoord.y / uSize.y);
          at.y += (ripple - 0.5) * blur * 0.55 / uSize.y * 2.0;
          vec4 c = vec4(0.0); float sum = 0.0, lod = log2(max(1.0, blur * 0.55));
          for (int k = -2; k <= 2; k++) { float w = exp(-0.4 * float(k * k)); c += w * textureLod(uPool, at + vec2(0.0, float(k) * blur * 0.8 / uSize.y * 2.0), lod); sum += w; }
          c /= sum;
          vec3 mirrored = c.rgb * c.rgb * (0.6 + 0.4 * c.rgb);
          vec3 up = lights(vSpot, reflect(i, vec3(0.0, 1.0, 0.0)), vec2(0.28)) * 0.03 * (1.0 - c.a) * exp(-dot2(g * vec2(0.17, 0.13)));
          // and each lamp's long streak towards whoever looks
          float streak = 0.0;
          if (cameraPosition.z > 1.95) for (int k = 0; k < 4; k++) {
            vec2 l = vec2((k < 2 ? 1.0 : -1.0) * (k == 0 || k == 2 ? 0.5625 : 0.6925), 1.85), t = cameraPosition.xz - l; float n = length(t); t /= n;
            float along = dot(g - l, t) / n, off = abs(dot(g - l, vec2(-t.y, t.x)));
            float w = 0.03 + 0.045 * along * n * 0.5, best = along - 0.64 / (0.64 + cameraPosition.y);
            streak += exp(-off * off / (w * w)) * exp(-best * best / (best < 0.0 ? 0.09 : 0.03)) * smoothstep(0.02, 0.16, along) * smoothstep(0.35, 0.85, t.y);
          }
          vec3 lamps = vec3(0.30, 0.46, 0.85) * streak * 0.1 * (0.82 + 0.36 * texture2D(uClouds, g / vec2(1.9, 3.5)).g);
          vec3 wide = (mirrored * 1.5 + lamps + up) * f * mix(0.45, 1.0, wet) * uClear;
          // the room's light and the lamps' on the ground itself, and the car's shadow
          float shade = smoothstep(-0.12, 1.0, length(max(abs(g - vec2(0.0, -0.05)) - vec2(0.62, 1.95), 0.0)));
          float room = exp(-dot2(g * vec2(0.3, 0.24)));
          vec2 h = g - vec2(0.0, 3.1); float beam = exp(-dot2(h * vec2(0.62, 0.55)));
          vec3 lit = (vec3(0.0030, 0.0033, 0.0036) * room + vec3(0.0022, 0.0029, 0.0042) * beam) * shade * mix(1.15, 0.7, wet) * uLight;
          vec3 o = pow(wide + lit, vec3(1.0 / 2.2));
          // (and it ends softly above the foot of the page, where a phone's browser has its bar)
          // (at first, above the foot of the chapter's picture, which on a phone ends before the page does)
          float near = smoothstep(0.40, 0.24, ${(FRONT.at.y - GROUND).toFixed(5)} / max(0.1, ${FRONT.at.z.toFixed(5)} - g.y));
          float end = smoothstep(17.0, 8.0, length(g)) * mix(smoothstep(0.0, 0.17, gl_FragCoord.y / uSize.y), near, uFrame);
          gl_FragColor = vec4((o * end * mix(1.0, theFrame(), uFrame)) * SCREEN + grain() * end, 1.0);
        }`,
    }));
    m.rotation.x = -Math.PI / 2; m.position.y = GROUND; m.renderOrder = -1; scene.add(m); return m;
  })();
  // The car as the floor shows it: seen from as far below the floor as the camera is above it. That
  // camera stands on its head, so the picture is the right way round for the graphics, and is read
  // from right to left.
  function reflect(u) {
    const on = ground.visible; if (!on) return;
    const e = camera.matrixWorld.elements, m = mirror.matrix.elements;
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) m[c * 4 + r] = e[c * 4 + r] * (r === 1 ? -1 : 1) * (c === 0 ? -1 : 1);
    m[13] += 2 * GROUND;
    mirror.matrixAutoUpdate = false; mirror.matrixWorldNeedsUpdate = true; mirror.near = camera.near; mirror.far = camera.far;
    mirror.projectionMatrix.copy(camera.projectionMatrix); mirror.projectionMatrix.elements[8] *= -1;
    mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
    const k = 0.5, w = Math.max(4, Math.round(W * dpr * k)), h = Math.max(4, Math.round(H * dpr * k));
    if (pool.width !== w || pool.height !== h) pool.setSize(w, h);
    ground.material.uniforms.uSize.value.set(W * dpr, H * dpr);
    ground.material.uniforms.uFocal.value = lens * dpr * k;
    const frame = shared.uFrame.value, hidden = [ground, night, ...indoors].filter((o) => o.visible);
    shared.uFrame.value = 0; for (const o of hidden) o.visible = false;
    renderer.setRenderTarget(pool); renderer.clear(); renderer.render(scene, mirror); renderer.setRenderTarget(null);
    shared.uFrame.value = frame; for (const o of hidden) o.visible = true;
  }

  /* the night beyond the windscreen: hardly there, but the dashboard and the pillars stand out from it */
  const night = (() => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(60, 14), new THREE.ShaderMaterial({
      uniforms: { uLight: { value: 0 } }, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec2 g; void main() { vec4 p = modelMatrix * vec4(position, 1.0); g = p.xy; gl_Position = projectionMatrix * viewMatrix * p; }',
      fragmentShader: `varying vec2 g; uniform float uLight;
        void main() {
          float up = g.y - 0.6;
          float haze = exp(-abs(up) * (up > 0.0 ? 0.62 : 2.0)) * exp(-g.x * g.x * 0.012);
          gl_FragColor = vec4(vec3(0.052, 0.066, 0.098) * haze * uLight, 1.0);
        }`,
    }));
    m.rotation.y = Math.PI; m.position.set(0, 6, 9); m.renderOrder = -2; scene.add(m); return m;
  })();

  /* the Bosch display, standing on the dashboard */
  const screen = new THREE.Group();
  function screenPanel() {
    const { w, h } = DISPLAY;
    const plate = (width, height, radius, depth) => {
      const s = new THREE.Shape(), x = width / 2, y = height / 2, r = radius;
      s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2);
      s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
      return depth ? new THREE.ExtrudeGeometry(s, { depth, bevelThickness: 0.0016, bevelSize: 0.0016, bevelSegments: 3, curveSegments: 10 }) : new THREE.ShapeGeometry(s, 10);
    };
    const put = (g, m, z) => { const o = new THREE.Mesh(g, m); o.position.z = z; screen.add(o); return o; };
    const frame = all('cabin', { rim: std(0x5e5e5e, 0.4, 1), glass: std(0x020202, 0.3) });
    put(plate(w + 0.022, h + 0.022, 0.011, 0.012), frame.rim, -0.014);
    put(plate(w + 0.018, h + 0.018, 0.0095), frame.glass, 0.0004);
    // (its foot, down into the recess, over what is left of the car's own)
    put(plate(0.27, 0.05, 0.004, 0.006), M.gloss, -0.02).position.y = -h / 2 - 0.022;
    const map = new THREE.CanvasTexture(display); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
    const lit = all('light', { picture: new THREE.MeshBasicMaterial({ map, toneMapped: false }) });
    put(new THREE.PlaneGeometry(w, h), lit.picture, 0.0012).name = 'picture';
    // (facing the back of the car)
    screen.position.copy(DISPLAY.at); screen.rotation.set(-DISPLAY.lean, Math.PI - DISPLAY.turn, 0, 'YXZ');
    scene.add(screen);
  }

  let released = false;
  // At either end, where the camera is slow, a phone draws every pixel it has: the lamps and the
  // dials are as sharp as in the chapters' pictures, and not from the moment these take over.
  // (No more than four million: a large tablet has enough already.)
  function sharpness() {
    const all = devicePixelRatio || 1, usual = Math.min(all, low ? 1.75 : 2);
    if (slow) return usual * 0.7;
    return close && fine ? Math.max(usual, Math.min(all, 3, Math.sqrt(4e6 / (W * H)))) : usual;
  }
  function resize() {
    released = false; way = null;
    W = Math.max(1, state.viewport.width); H = Math.max(1, state.viewport.height);
    dpr = sharpness();
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
    dirty = true; wake();
  }
  function approach(t) {
    close = t > (close ? 0.7 : 0.76) || t < (close ? 0.12 : 0.08);
    if (Math.abs(sharpness() - dpr) > 0.01) { dpr = sharpness(); renderer.setPixelRatio(dpr); dirty = true; }
  }
  // The camera has stopped, and nothing changes any more until the chapter takes over.
  function still(t) {
    if (!way.rest) {
      const end = way.soft[N]; let i = N;
      while (i > 0.95 * N && way.soft[i - 1].every((v, c) => Math.abs(v - end[c]) < (c > 6 ? 0.01 : 1e-5))) i--;
      way.rest = i / N;
    }
    return moment(t) >= way.rest;
  }
  function draw(t) {
    if (!state.source || !state.target) return;
    if (!way) survey();
    const u = moment(t);
    pose(u); light(u); reflect(u);
    renderer.render(scene, camera);
    // What is drawn is added to the page, like the chapters' pictures are (their black is the page's
    // own dark): the colours stay, their cover is taken away.
    const gl = renderer.getContext();
    gl.colorMask(false, false, false, true); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.colorMask(true, true, true, true);
    renderer.state.reset(); renderer.setClearColor(0x000000, 0);
  }

  // The camera follows the scroll with a little weight, so a mouse wheel's steps don't show.
  // A jump (a link, the dial) is not followed: it is simply there.
  let late = 0, frames = 0, span = 0, speed = 0, doubt = '', judging = false, drawn = 0;
  // A device that can't keep up draws fewer pixels, once and for good. But a phone saving its
  // battery shows 30 pictures a second whatever is drawn, and keeps its sharpness. So when the
  // pictures came late, a few with nothing drawn are timed at the next rest: late as well, it is
  // the phone's own pace.
  function judge() {
    if (judging) return;
    judging = true;
    const gaps = []; let was = 0;
    const tick = (now) => {
      if (raf || !active || disposed) { judging = false; return; }   // (moving again: at the next rest)
      if (was) gaps.push(now - was);
      was = now;
      if (gaps.length < 9) { requestAnimationFrame(tick); return; }
      const which = doubt; judging = false; doubt = '';
      if (gaps.sort((a, b) => a - b)[4] < 26) { fine = false; if (which !== 'close') slow = 1; resize(); }
    };
    requestAnimationFrame(tick);
  }
  function frame(now) {
    raf = 0;
    if (!active || !built || disposed) return;
    const gap = last ? now - last : 16, dt = Math.min(64, gap || 16); last = now;
    // (over some time, not some number of pictures: the slowest device shows the fewest)
    if (!slow) { frames++; span += gap; if (gap > 30) late++; if (span > 700 && frames > 5) { if (late > frames / 2) doubt ||= dpr > Math.min(devicePixelRatio || 1, low ? 1.75 : 2) ? 'close' : 'all'; frames = late = span = 0; } }
    // a spring that never swings: it gathers speed and lets it go again, with no jerk at either
    const goal = state.progress, w = 15, h = dt / 1000, x = q - goal, e = Math.exp(-w * h), c = (speed + w * x) * h;
    let next = goal + (x + c) * e;
    speed = (speed - w * c) * e;
    if (Math.abs(x) > 0.5 || (next - goal) * x <= 0 || (Math.abs(next - goal) < 0.0004 && Math.abs(speed) < 0.02)) { next = goal; speed = 0; }
    const moved = next !== q; q = next;
    approach(q);
    if (moved || dirty) {
      if (dirty || !still(q) || !still(drawn)) { dirty = false; draw(q); drawn = q; }
      onFrame?.(q);
    }
    if (q !== state.progress) raf = requestAnimationFrame(frame); else { last = 0; frames = late = span = 0; if (doubt) judge(); }
  }
  function wake() { if (active && built && !raf && !disposed) raf = requestAnimationFrame(frame); }

  const ready = (async () => {
    scene.environment = M.glass.envMap = studio(renderer, OUTSIDE, 0.012);
    const room = studio(renderer, CABIN, 0.04, 0.02);
    await settle();
    const gltf = await new Promise((res, rej) => new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parse(model, '', res, rej));
    if (disposed) return;
    gltf.scene.updateMatrixWorld(true);
    gltf.scene.traverse((o) => {
      if (!o.isMesh) return;
      const kind = [o.name, o.parent?.name].find((n) => n === 'logo' || M[n]);
      const { map, normalMap } = o.material;
      if (kind === 'logo') o.material = dress(std(0xffffff, 0.35, 0, { map }), shared, 'logo');
      else {
        o.material = M[kind] || M.trim;
        for (const t of [map, normalMap]) if (t) t.anisotropy = 8;
        if (map) o.material.map = map;
        if (normalMap) o.material.normalMap = normalMap;
      }
      if (kind === 'symbols' || kind === 'stitch') o.renderOrder = 1;
      if (kind === 'glass') o.renderOrder = 2;
      const points = o.geometry.attributes.position, step = Math.max(1, Math.floor(points.count / 14));
      if (points.count > 300) for (let i = 0; i < points.count; i += step) marks.push(V(0, 0, 0).fromBufferAttribute(points, i).applyMatrix4(o.matrixWorld));
    });
    scene.add(gltf.scene);
    gltf.scene.traverse((o) => { if (o.isMesh && Object.values(cabin).includes(o.material)) indoors.push(o); });
    // (behind the grille it is dark: there is no engine in there, and the cabin's light came through)
    const black = new THREE.MeshBasicMaterial({ color: 0 });
    for (const [x, y, z, w, h] of [[0, 0.45, 1.74, 0.92, 0.56], [-0.64, 0.33, 1.76, 0.36, 0.34], [0.64, 0.33, 1.76, 0.36, 0.34]]) {
      const back = new THREE.Mesh(new THREE.PlaneGeometry(w, h), black); back.position.set(x, y, z); scene.add(back);
    }
    // (and beneath the car, which the floor would show)
    for (const [w, l] of [[1.3, 3.9], [1.5, 3.3]]) {
      const under = new THREE.Mesh(new THREE.PlaneGeometry(w, l), black); under.rotation.x = Math.PI / 2; under.position.set(0, 0.2, 0); scene.add(under);
    }
    indoors.push(screen);
    screenPanel();
    scene.traverse((o) => { const m = o.material; if (m?.isMeshStandardMaterial && (Object.values(cabin).includes(m) || o.parent === screen)) { m.envMap = room; m.envMapIntensity = 1.45; } });
    await settle();
    resize();
    await renderer.compileAsync(scene, camera);
    if (disposed) return;
    await settle(true);
    // drawn once unseen, so the buffers are up before it is needed
    draw(0.5); draw(0);
    built = true; wake();
  })();
  ready.catch((error) => { if (!disposed) onError?.(error); });

  return {
    ready, resize, wake,
    get shown() { return q; },
    snap(t) { q = t; speed = 0; dirty = true; wake(); },
    setActive(on) { if (on === active) { if (on) wake(); return; } active = on; if (on) { if (released) resize(); dirty = true; last = 0; wake(); } else if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    // its screen-size buffers given back while another scene needs the room (js/scene-idle.js)
    release() { if (active || released) return; released = true; renderer.setSize(1, 1, false); },
    draw, scene, camera, screen, indoors, uniforms: shared, stats: () => ({ q, dpr, slow, triangles: renderer.info.render.triangles, calls: renderer.info.render.calls }),
    dispose() {
      if (disposed) return; disposed = true;
      if (raf) cancelAnimationFrame(raf);
      scene.traverse((o) => { o.geometry?.dispose(); for (const m of [].concat(o.material || [])) { m.map?.dispose(); m.dispose(); } });
      pool.dispose(); clouds.dispose(); scene.environment?.dispose(); renderer.dispose(); renderer.forceContextLoss();
    },
  };
}
