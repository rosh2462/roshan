/* Chapter 01 -> 02 · from the BMW to the Bosch display in one camera move.
 *
 * The car of the photograph, in 3D. The camera starts exactly where the BMW photograph was
 * taken from, goes round the car's left side in the dark, enters through the rear side window
 * and comes forward between the seats to the dashboard, where the Bosch display is on.
 *
 * There is one cabin, the car's own, lit the same from the first sight of it to the last. The
 * Bosch chapter's picture is of this cabin, taken from where the camera stops (js/bmw/README.md:
 * how), so when js/bmw/boot.js exchanges the two there is nothing to see: they are the same.
 *
 * The BMW photograph's camera was solved from its own features (headlamp rings and emblem). It is
 * not faded over the 3D car either: it is projected onto it, from the place it was taken from,
 * and gives way to the car's own surfaces under way.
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
const FRONT = { ...facing(0.16483, 0.72141, 5.80415, 3.17323, -0.03225, 4), f: 2.08608, cx: 0.49992, cy: 0.96024 };
// (the camera's last place: between the front seats, a little to the driver's side, turned a little
// the way the dashboard's middle is)
const COCKPIT = { ...facing(0.06, 1.1, -0.62, -0.06, -0.03, 1), f: 0.772, cx: 0.49636, cy: 0.94434 };
const GROUND = 0.012;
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

/* The BMW photograph on the car, the cabin's light, and the soft edge of the chapters' frame: added
   to the end of every surface's own shader. The picture is used as it is, past the lighting and
   tone mapping. */
const HEAD = `
uniform sampler2D uPhoto; uniform mat4 uFrom; uniform vec3 uEye; uniform vec4 uPart; uniform float uOn, uFrame;
uniform vec4 uWindow; uniform vec2 uFoot; uniform vec3 uTint; varying vec3 vSpot;
// The grade: the bodywork's greys take the photograph's balance, its colours keep theirs.
vec3 graded(vec3 c) {
  float most = max(c.r, max(c.g, c.b)), least = min(c.r, min(c.g, c.b)), l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float grey = 1.0 - smoothstep(0.25, 0.6, (most - least) / max(most, 0.004));
  // (less of it in the highlights, as in the photograph)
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
vec3 thePhoto(vec2 at) {   // (at: in widths of the photograph)
  vec2 uv = (at - uPart.xy) / uPart.zw;
  vec2 e = smoothstep(vec2(0.0), vec2(0.03), uv) * smoothstep(vec2(0.0), vec2(0.03), 1.0 - uv);
  return texture2D(uPhoto, vec2(uv.x, 1.0 - uv.y)).rgb * e.x * e.y;
}
vec3 thePhoto() { vec4 p = uFrom * vec4(vSpot, 1.0); return p.w > 0.0 ? thePhoto(p.xy / p.w) : vec3(0.0); }
// the page lays its dark (--bg) over the photographs with "screen", which takes a little off them
const vec3 SCREEN = 1.0 - vec3(8.0, 9.0, 15.0) / 255.0;
// (and the Bosch chapter's picture gets dark towards its foot, uFoot: where that is, and its height)
float theFrame() {
  vec2 f = (gl_FragCoord.xy - uWindow.xy) / uWindow.zw;
  vec2 a = clamp(min(f, 1.0 - f) / vec2(0.06, 0.14), 0.0, 1.0);
  return a.x * a.y * smoothstep(0.012, 0.09, (gl_FragCoord.y - uFoot.x) / uFoot.y);
}`;
// surfaces turned away from the photograph's camera only ever get a smear of it
const BODY = `vec3 across = normalize(cross(dFdx(vSpot), dFdy(vSpot)));
      on *= mix(smoothstep(0.05, 0.4, abs(dot(across, normalize(uEye - vSpot)))), 1.0, uOn * uOn * uOn);`;
const LOOK = {
  body: 'gl_FragColor.rgb = graded(gl_FragColor.rgb);',
  // (and the headliner, faintly, in what comes in by the windscreen: there is a roof overhead)
  cabin: `gl_FragColor.rgb = cabined(gl_FragColor.rgb);
      #ifdef STANDARD
        gl_FragColor.rgb += vec3(0.05, 0.055, 0.066) * smoothstep(1.17, 1.27, vSpot.y) * smoothstep(-0.75, 0.25, vSpot.z)
          * (0.3 + 0.7 * max(0.0, -inverseTransformDirection(normal, viewMatrix).y));
      #endif
`,
  light: 'gl_FragColor.rgb *= reach();',
  // (the badges' blue, as it is in the photograph)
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
      .replace('#include <dithering_fragment>', `#include <dithering_fragment>
      { ${LOOK[kind]} float on = uOn; vec3 photo = thePhoto(); ${BODY}
        gl_FragColor.rgb = mix(gl_FragColor.rgb, photo, on) * mix(1.0, theFrame(), uFrame) * SCREEN; }`);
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
  // (and a wide, faint one overhead: the graphite sheen the paint has in the photograph)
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

export function startBMWDrive({ canvas, state, model, display, photos, low = false, onFrame, onError, settle = () => Promise.resolve() }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.debug.checkShaderErrors = false;
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, 1, 0.03, 30);
  let disposed = false, active = false, raf = 0, q = state.progress, last = 0, built = false, dirty = true;
  let W = 1, H = 1, dpr = 1, slow = 0, fine = true, close = false;

  const std = (color, roughness, metalness = 0, more = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...more });
  const glow = (color, power) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), toneMapped: false });
  const picture = (c) => { const t = new THREE.CanvasTexture(c); t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t; };
  // the photograph: its picture, which part of the whole it is, and the camera it was taken with
  const view = (() => {
    const v = FRONT, photo = photos.front;
    const cam = new THREE.PerspectiveCamera(); cam.position.copy(v.at); cam.lookAt(v.to); cam.updateMatrixWorld(true);
    // world -> (x, y) in widths of the photograph, y down
    const m = new THREE.Matrix4().set(v.f, 0, -v.cx, 0, 0, -v.f, -v.cy, 0, 0, 0, 1, 0, 0, 0, -1, 0);
    return { from: m.multiply(cam.matrixWorldInverse), eye: v.at, map: picture(photo.canvas), part: new THREE.Vector4(...photo.part) };
  })();
  const shared = { uPhoto: { value: view.map }, uFrom: { value: view.from }, uEye: { value: view.eye }, uPart: { value: view.part },
    uOn: { value: 1 }, uFrame: { value: 0 }, uWindow: { value: new THREE.Vector4(0, 0, 1, 1) }, uFoot: { value: new THREE.Vector2(-1e5, 1) }, uTint: { value: new THREE.Vector3(1, 1, 1) } };
  const M = {
    paint: std(0x0c0c0c, 0.2, 0.55, { side: THREE.DoubleSide }),
    carbon: std(0x080808, 0.28, 0.3, { side: THREE.DoubleSide }),
    trim: std(0x070707, 0.5, 0.1, { side: THREE.DoubleSide }),
    metal: std(0x939393, 0.26, 1, { side: THREE.DoubleSide }),
    rim: std(0x181818, 0.3, 0.8, { side: THREE.DoubleSide }),
    tyre: std(0x050505, 0.85, 0, { side: THREE.DoubleSide }),
    caliper: std(0x7a0f0f, 0.4, 0.2),
    glass: std(0x070707, 0.28, 0.2, { transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide }),
    halo: glow(0xddf5ff, 1), brow: glow(0xddf5ff, 0.8),
  };
  const all = (kind, set) => { for (const m of Object.values(set)) { dress(m, shared, kind); m.side = THREE.DoubleSide; } return set; };
  all('body', M);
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
    // the lens: the first photograph's, one for the way round, the second photograph's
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
     so that the picture moves at an even pace. The ends stay exactly the photographs'. */
  const N = 480, marks = []; let way = null;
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
    const n = camera.near, k = n / Math.exp(v[6]);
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
    // the grade, the photograph's at first
    const later = smooth(0.2, 0.75, t);
    shared.uTint.value.set(mix(0.95, 1, later), 1, mix(0.94, 1, later));
    shared.uOn.value = 1 - smooth(0.09, 0.27, t);
    // the soft edges of the BMW chapter's frame, gone as the camera leaves. The Bosch chapter's
    // picture has none, it only gets dark at its foot, below most screens
    shared.uFrame.value = Math.max(1 - smooth(0.05, 0.16, t), smooth(0.8, 0.95, t));
    const r = state.sourceFrame;
    if (t >= 0.5) shared.uWindow.value.set(-1e5, -1e5, 2e5, 2e5);
    else if (r) shared.uWindow.value.set(r.x * dpr, (H - r.y - r.height) * dpr, r.width * dpr, r.height * dpr);
    if (t < 0.5) shared.uFoot.value.set(-1e5, 1); else shared.uFoot.value.set((H - state.target.y - state.target.height) * dpr, state.target.height * dpr);
    // the lamps' glow in the air, fullest face on; and the ground
    for (const g of glows) {
      const d = g.position.distanceTo(camera.position), ahead = (camera.position.z - g.position.z) / d;
      g.material.opacity = mix(0.27, 0.62, smooth(0.05, 0.22, t)) * smooth(0.25, 0.97, ahead);
      g.visible = g.material.opacity > 0.004;
    }
    ground.material.uniforms.uLight.value = smooth(0.08, 0.32, t) * (1 - smooth(0.62, 0.78, t));
    ground.visible = ground.material.uniforms.uLight.value > 0.002;
    night.material.uniforms.uLight.value = smooth(0.64, 0.84, t); night.visible = t > 0.64;
  }

  /* the lamps' glow */
  const glows = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (const [k, a] of [[0, 0.5], [0.12, 0.38], [0.2, 0.29], [0.28, 0.2], [0.36, 0.125], [0.45, 0.065], [0.55, 0.026], [0.7, 0.006], [1, 0]]) r.addColorStop(k, `rgba(198,222,255,${a})`);
    g.fillStyle = r; g.fillRect(0, 0, 128, 128);
    const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
    return [-0.63, 0.63].map((x) => {
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, toneMapped: false }));
      m.position.set(x, 0.69, 1.8); m.scale.set(1.1, 0.92, 1); m.renderOrder = 3; scene.add(m); return m;
    });
  })();

  /* the ground: a faint floor the car stands on, lit by the lamps ahead of it and the long light
     above, dark beneath the car, and gone before it has an edge */
  const ground = (() => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), new THREE.ShaderMaterial({
      uniforms: { uLight: { value: 0 } }, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec2 g; void main() { vec4 p = modelMatrix * vec4(position, 1.0); g = p.xz; gl_Position = projectionMatrix * viewMatrix * p; }',
      fragmentShader: `varying vec2 g; uniform float uLight;
        float noise(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main() {
          vec2 q = abs(g - vec2(0.0, -0.05)) - vec2(0.62, 1.95);
          float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
          float shade = smoothstep(-0.12, 1.0, d);
          float room = exp(-dot(g * vec2(0.36, 0.27), g * vec2(0.36, 0.27)));
          vec2 h = g - vec2(0.0, 3.3); float beam = exp(-dot(h * vec2(0.62, 0.5), h * vec2(0.62, 0.5)));
          vec3 c = vec3(0.052, 0.055, 0.056) * room + vec3(0.049, 0.055, 0.063) * beam;
          gl_FragColor = vec4(c * shade * uLight + (noise(gl_FragCoord.xy) - 0.5) / 255.0 * uLight, 1.0);
        }`,
    }));
    m.rotation.x = -Math.PI / 2; m.position.y = GROUND; m.renderOrder = -1; scene.add(m); return m;
  })();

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
  // Close to the dashboard, where the camera slows down, a phone draws every pixel it has: the
  // dials are as sharp as in the chapter's picture before it stops, not from the moment it takes
  // over. (No more than four million: a large tablet has enough already.)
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
    close = t > (close ? 0.7 : 0.76);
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
    pose(u); light(u);
    renderer.render(scene, camera);
    // What is drawn is added to the page, like the photographs are (their black is the page's
    // own dark): the colours stay, their cover is taken away.
    const gl = renderer.getContext();
    gl.colorMask(false, false, false, true); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.colorMask(true, true, true, true);
    renderer.state.reset(); renderer.setClearColor(0x000000, 0);
  }

  // The camera follows the scroll with a little weight, so a mouse wheel's steps don't show.
  // A jump (a link, the dial) is not followed: it is simply there.
  let late = 0, frames = 0, speed = 0, doubt = '', judging = false, drawn = 0;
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
    const dt = Math.min(64, now - last || 16); last = now;
    if (!slow) { frames++; if (dt > 30) late++; if (frames > 40) { if (late > 20) doubt ||= dpr > Math.min(devicePixelRatio || 1, low ? 1.75 : 2) ? 'close' : 'all'; frames = late = 0; } }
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
    if (q !== state.progress) raf = requestAnimationFrame(frame); else { last = 0; frames = late = 0; if (doubt) judge(); }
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
    draw, scene, camera, screen, uniforms: shared, stats: () => ({ q, dpr, slow, triangles: renderer.info.render.triangles, calls: renderer.info.render.calls }),
    dispose() {
      if (disposed) return; disposed = true;
      if (raf) cancelAnimationFrame(raf);
      scene.traverse((o) => { o.geometry?.dispose(); for (const m of [].concat(o.material || [])) { m.map?.dispose(); m.dispose(); } });
      view.map.dispose();
      scene.environment?.dispose(); renderer.dispose(); renderer.forceContextLoss();
    },
  };
}
