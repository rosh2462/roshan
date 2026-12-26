/* Chapter 01 -> 02 · from the BMW to the Bosch display in one camera move.
 *
 * The car of the photograph, in 3D. The camera starts exactly where the BMW photograph was
 * taken from, goes round the car's left side in the dark, enters through the rear side window
 * and comes forward between the seats to where the cockpit photograph was taken from. Both
 * photographs' cameras were solved from their own features (headlamp rings and emblem; wheel,
 * instruments and display).
 *
 * Neither photograph is faded over the 3D car: each is projected onto it, from the place it was
 * taken from. The BMW's stays on the bodywork as the camera sets off, and gives way to the
 * car's own surfaces under way; the cockpit's settles on the dashboard while the camera is still
 * coming up to it. Seen from the photograph's own camera the two are the same picture, which is
 * when js/bmw/boot.js exchanges them.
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

// The photographs' cameras. f, cx and cy are in widths of the photograph.
const facing = (x, y, z, yaw, pitch, far) => ({
  at: V(x, y, z),
  to: V(x + Math.sin(yaw) * Math.cos(pitch) * far, y + Math.sin(pitch) * far, z + Math.cos(yaw) * Math.cos(pitch) * far),
});
const FRONT = { ...facing(0.16483, 0.72141, 5.80415, 3.17323, -0.03225, 4), f: 2.08608, cx: 0.49992, cy: 0.96024 };
const COCKPIT = { ...facing(-0.04259, 1.03681, -0.82821, 0.05873, -0.02733, 1.27), f: 1.09936, cx: 0.50459, cy: 0.83917 };
const GROUND = 0.012;
// the display's frame there, and the panel it is drawn on
const BEZEL = [[363, 710], [679, 710], [688, 893], [354, 893]], HOUSING = [[352, 699], [690, 699], [700, 904], [342, 904]];
const SEAT = 0.66;   // how tall the front seats are left
// The display's glass on the cockpit photograph (as in js/chapters.js), 941 wide.
const GLASS = [[371, 722], [668, 722], [683, 889], [359, 889]];

// The way round: [time, camera, what it looks at]. x is the car's left, z its front.
const KEYS = [
  [0.0, FRONT.at, FRONT.to],
  [0.05, FRONT.at, FRONT.to],
  [0.17, V(0.75, 0.76, 5.62), V(0.05, 0.62, 1.7)],
  [0.33, V(2.7, 0.92, 4.25), V(0.08, 0.62, 0.85)],
  [0.49, V(3.7, 1.08, 1.05), V(0.0, 0.7, -0.02)],
  [0.63, V(2.75, 1.19, -1.4), V(0.0, 0.92, 0.02)],
  [0.75, V(0.98, 1.2, -1.24), V(-0.04, 1.02, 0.42)],
  [0.835, V(0.13, 1.1, -1.02), V(-0.035, 1.0, 0.44)],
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

/* The photographs on the car, and the light of the photographs' frame: added to the end of every
   surface's own shader. The pictures are used as they are, past the lighting and tone mapping. */
const HEAD = `
uniform sampler2D uPhoto; uniform mat4 uFrom; uniform vec3 uEye; uniform vec4 uPart; uniform float uOn, uFrame;
uniform vec4 uWindow; uniform float uInside; uniform vec3 uTint; uniform vec2 uTone, uNight; uniform float uWave; varying vec3 vSpot;
// The grade: the car's greys take the photographs' balance and contrast, its colours keep theirs.
vec3 graded(vec3 c) {
  float most = max(c.r, max(c.g, c.b)), least = min(c.r, min(c.g, c.b)), l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float grey = 1.0 - smoothstep(0.25, 0.6, (most - least) / max(most, 0.004));
  // (less of it in the highlights, as in the photograph)
  vec3 tint = mix(uTint, mix(vec3(1.0), uTint, 0.4), smoothstep(0.2, 0.55, l));
  // (and what passes close by the lens, like the window's frame, falls into shadow)
  c *= mix(0.3, 1.0, smoothstep(0.15, 1.0, distance(vSpot, cameraPosition)));
  // (inside, only the dashboard is lit, by its own display: the rest of the 3D cabin, which is not
  // the photograph's, stays in the dark for the photograph to light)
  float off = length((vSpot - vec3(-0.03, 0.97, 0.42)) * vec3(0.5, 1.35, 1.0));
  // (the bodywork round the windows keeps its light until the camera is through them)
  float shell = max(smoothstep(0.68, 0.76, abs(vSpot.x)), smoothstep(1.27, 1.33, vSpot.y));
  c *= mix(1.0, mix(0.05, 1.0, smoothstep(0.6, 0.36, off)), mix(uNight.x, uNight.y, shell));
  return c * mix(vec3(1.0), tint, grey) * uTone.x * pow(max(l, 0.002), uTone.y - 1.0);
}
vec3 thePhoto(vec2 at) {   // (at: in widths of the photograph)
  vec2 uv = (at - uPart.xy) / uPart.zw;
  vec2 e = smoothstep(vec2(0.0), vec2(0.03), uv) * smoothstep(vec2(0.0), vec2(0.03), 1.0 - uv);
  return texture2D(uPhoto, vec2(uv.x, 1.0 - uv.y)).rgb * e.x * e.y;
}
vec3 thePhoto() { vec4 p = uFrom * vec4(vSpot, 1.0); return p.w > 0.0 ? thePhoto(p.xy / p.w) : vec3(0.0); }
// the cockpit photograph arrives as light does: from the display outwards
float theWave() {
  vec4 p = uFrom * vec4(vSpot, 1.0); vec2 at = p.xy / max(p.w, 0.001) - vec2(522.0, 806.0) / 941.0;
  // (to the console and the seats last: those stand nearer than the model's, and only fall into
  // place as the camera does)
  float r = length(at * vec2(0.7, 1.0)) + 0.66 * smoothstep(0.17, 0.4, at.y);
  return p.w > 0.0 ? smoothstep(0.0, 1.0, (uWave * 1.85 - r) / 0.42) : 0.0;
}
// how far inside a (four-sided, upright) part of the cockpit photograph this spot is seen, in its pixels
float within(vec4 top, vec4 bottom) {   // (left, right, y, -)
  vec4 p = uFrom * vec4(vSpot, 1.0); vec2 at = p.xy / p.w * 941.0;
  vec4 e = mix(top, bottom, (at.y - top.z) / (bottom.z - top.z));
  return p.w > 0.0 ? min(min(at.x - e.x, e.y - at.x), min(at.y - top.z, bottom.z - at.y)) : -99.0;
}
// the page lays its dark (--bg) over the photographs with "screen", which takes a little off them
const vec3 SCREEN = 1.0 - vec3(8.0, 9.0, 15.0) / 255.0;
float theFrame() {
  vec2 f = (gl_FragCoord.xy - uWindow.xy) / uWindow.zw;
  vec2 a = clamp(min(f, 1.0 - f) / vec2(0.06, 0.14), 0.0, 1.0);
  return a.x * a.y;
}`;
const quad = ([a, b, c, d]) => `vec4(${a[0]}.0, ${b[0]}.0, ${a[1]}.0, 0.0), vec4(${d[0]}.0, ${c[0]}.0, ${c[1]}.0, 0.0)`;
// what stands in front in the cockpit photograph, the display and the steering wheel, is not also
// drawn on what lies behind them (until the camera is there, and could not tell): behind the
// display the dashboard goes on from either side of it, behind the wheel the car's own shows
const BEHIND = `vec4 w = uFrom * vec4(vSpot, 1.0); vec2 at = w.xy / w.w * 941.0, hub = at - vec2(122.5, 855.0);
      float rest = uInside * (1.0 - pow(uOn, 8.0)), rim = length(hub / vec2(195.0, 182.0));
      on *= 1.0 - rest * smoothstep(0.26, 0.3, vSpot.z) * max(smoothstep(0.75, 0.79, rim) * smoothstep(1.05, 1.01, rim), smoothstep(86.0, 78.0, length(hub - vec2(5.5, 22.0))));
      float ahead = rest * smoothstep(-1.0, 3.0, within(${quad(HOUSING)}));
      if (ahead > 0.0) photo = mix(photo, mix(thePhoto(vec2(338.0, at.y) / 941.0), thePhoto(vec2(706.0, at.y) / 941.0), smoothstep(338.0, 706.0, at.x)), ahead);`;
// surfaces turned away from the photograph's camera only ever get a smear of it
const BODY = `vec3 across = normalize(cross(dFdx(vSpot), dFdy(vSpot)));
      on *= mix(smoothstep(0.05, 0.4, abs(dot(across, normalize(uEye - vSpot)))), 1.0, uOn * uOn * uOn);
      ${BEHIND}`;
const ON = {
  body: BODY,
  // (the red light is the dashboard's: on the seats' edges it looked like lamps)
  seat: `gl_FragColor.r = min(gl_FragColor.r, gl_FragColor.b * 1.1); ${BODY}`,
  // (the badge's blue, as it is in both photographs)
  logo: `float blue = clamp((gl_FragColor.b - gl_FragColor.r) * 2.5, 0.0, 1.0);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(gl_FragColor.r, gl_FragColor.g + 0.1 * gl_FragColor.b, 0.86 * gl_FragColor.b), blue); ${BODY}`,
  // (far behind the dashboard: it only lines up with it once the camera is nearly there)
  backdrop: `on *= smoothstep(0.35, 1.0, uOn); ${BEHIND}`,
  display: '',
  // the display's frame is the photograph's from the first
  housing: `on = uInside * smoothstep(-1.0, 1.5, within(${quad(BEZEL)}));
      gl_FragColor.a = max(on, uOn * uOn * uOn); on = max(on, uOn);`,
};
const GRADED = { body: true, seat: true, logo: true };
function dress(material, shared, kind = 'body') {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared);
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSpot;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvSpot = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>' + HEAD)
      .replace('#include <dithering_fragment>', `#include <dithering_fragment>
      { float on = mix(uOn, max(theWave(), pow(uOn, 12.0)), uInside); vec3 photo = thePhoto(); ${GRADED[kind] ? 'gl_FragColor.rgb = graded(gl_FragColor.rgb);' : ''} ${ON[kind]}
        gl_FragColor.rgb = mix(gl_FragColor.rgb, photo, on) * mix(1.0, theFrame(), uFrame) * SCREEN; }`);
  };
  material.customProgramCacheKey = () => `drive-${kind}`;
  return material;
}

/* the studio: darkness with a few long lights, which slide along the bodywork as the camera goes */
function studio(renderer) {
  const room = new THREE.Scene();
  const light = (w, h, x, y, z, power, color = 0xe8e8e8) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m);
  };
  light(0.7, 11, 2.6, 5, 0, 9);
  light(0.35, 9, -3.4, 4.6, 0, 5);
  light(9, 0.3, 7, 1.5, 0, 4.5, 0xcacaca);
  light(5, 0.35, 0, 2.6, -7, 5);
  // (and a wide, faint one overhead: the graphite sheen the paint has in the photograph)
  light(5, 12, 0, 6, 1, 0.5);
  light(7, 2.4, 0, 3.4, 8, 0.32);
  light(2.4, 0.22, 2.2, 2.2, 7, 3, 0xcacaca);
  const pm = new THREE.PMREMGenerator(renderer), map = pm.fromScene(room, 0.012).texture;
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
  let W = 1, H = 1, dpr = 1, slow = 0;

  const std = (color, roughness, metalness = 0, more = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...more });
  const glow = (color, power) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), toneMapped: false });
  const picture = (c) => { const t = new THREE.CanvasTexture(c); t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t; };
  // each photograph: its picture, which part of the whole it is, and the camera it was taken with
  const views = [[FRONT, photos.front], [COCKPIT, photos.cockpit]].map(([v, photo]) => {
    const cam = new THREE.PerspectiveCamera(); cam.position.copy(v.at); cam.lookAt(v.to); cam.updateMatrixWorld(true);
    // world -> (x, y) in widths of the photograph, y down
    const m = new THREE.Matrix4().set(v.f, 0, -v.cx, 0, 0, -v.f, -v.cy, 0, 0, 0, 1, 0, 0, 0, -1, 0);
    return { from: m.multiply(cam.matrixWorldInverse), eye: v.at, map: picture(photo.canvas), part: new THREE.Vector4(...photo.part) };
  });
  const shared = { uPhoto: { value: views[0].map }, uFrom: { value: views[0].from }, uEye: { value: views[0].eye },
    uPart: { value: views[0].part }, uOn: { value: 1 }, uFrame: { value: 0 }, uWindow: { value: new THREE.Vector4(0, 0, 1, 1) },
    uInside: { value: 0 }, uNight: { value: new THREE.Vector2() }, uWave: { value: 0 }, uTint: { value: new THREE.Vector3(1, 1, 1) }, uTone: { value: new THREE.Vector2(1, 1) } };
  const M = {
    paint: std(0x0c0c0c, 0.2, 0.55, { side: THREE.DoubleSide }),
    carbon: std(0x080808, 0.28, 0.3, { side: THREE.DoubleSide }),
    trim: std(0x070707, 0.5, 0.1, { side: THREE.DoubleSide }),
    metal: std(0x939393, 0.26, 1, { side: THREE.DoubleSide }),
    rim: std(0x181818, 0.3, 0.8, { side: THREE.DoubleSide }),
    tyre: std(0x050505, 0.85, 0, { side: THREE.DoubleSide }),
    caliper: std(0x7a0f0f, 0.4, 0.2),
    cabin: std(0x0f0f0f, 0.5, 0, { side: THREE.DoubleSide }),
    seat: std(0x0c0c0c, 0.55, 0, { side: THREE.DoubleSide }),
    marks: std(0x2d2d2d, 0.5, 0, { side: THREE.DoubleSide }),
    glass: std(0x070707, 0.28, 0.2, { transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide }),
    halo: glow(0xddf5ff, 1), brow: glow(0xddf5ff, 0.8),
    screen: std(0x020202, 0.3),
  };
  for (const m of Object.values(M)) dress(m, shared, m === M.seat ? 'seat' : 'body');
  const lamp = new THREE.PointLight(0xe9f2ff, 0, 3, 2); lamp.position.set(0, 0.55, 2.7);
  // the cabin's own light: the display, and the red strips low at the sides
  const glowing = new THREE.PointLight(0xff5c4c, 0, 1.2, 1.8); glowing.position.set(-0.03, 1.02, -0.02);
  const strip = new THREE.PointLight(0xd42121, 0, 1.1, 2); strip.position.set(-0.05, 0.55, 0.1);
  const above = new THREE.HemisphereLight(0xd2d2d2, 0x161616, 0);
  scene.add(lamp, glowing, strip, above);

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
    const outside = smooth(0.05, 0.3, t), inside = smooth(0.6, 0.82, t);
    scene.environmentIntensity = mix(mix(0.6, 3.6, outside), 1.1, inside);
    scene.environmentRotation.y = M.cabin.envMapRotation.y = M.glass.envMapRotation.y = mix(-0.5, 0.45, smooth(0.0, 0.72, t));
    M.glass.opacity = mix(0.34, 0, smooth(0.6, 0.72, t));
    M.glass.visible = M.glass.opacity > 0.01; M.glass.envMapIntensity = 0.45 * scene.environmentIntensity;
    lamp.intensity = 0.7 * (1 - inside);
    glowing.intensity = 0.07 * inside; strip.intensity = 0.05 * inside; above.intensity = 0.9 * inside;
    M.cabin.envMapIntensity = mix(scene.environmentIntensity, 1.15, inside);
    // the grade, from the first photograph's to the second's
    const later = smooth(0.2, 0.75, t);
    shared.uTint.value.set(mix(0.95, 1, later), 1, mix(0.94, 1, later));
    shared.uTone.value.set(mix(1, 1.5, inside), mix(1, 1.25, inside));
    // the photographs
    const front = 1 - smooth(0.09, 0.27, t), cockpit = smooth(0.8, 0.94, t), v = views[t < 0.5 ? 0 : 1];
    shared.uPhoto.value = v.map; shared.uFrom.value = v.from; shared.uEye.value = v.eye; shared.uPart.value = v.part;
    shared.uInside.value = t < 0.5 ? 0 : 1;
    shared.uNight.value.set(smooth(0.5, 0.68, t), smooth(0.69, 0.8, t)); shared.uWave.value = smooth(0.64, 0.985, t);
    shared.uOn.value = Math.max(front, cockpit);
    // the soft edges of the photographs' frame: gone as the camera leaves, back before it arrives
    shared.uFrame.value = Math.max(1 - smooth(0.05, 0.16, t), smooth(0.8, 0.95, t));
    const r = t < 0.5 ? state.sourceFrame : state.targetFrame;
    if (r) shared.uWindow.value.set(r.x * dpr, (H - r.y - r.height) * dpr, r.width * dpr, r.height * dpr);
    backdrop.visible = cockpit > 0;
    // the lamps' glow in the air, fullest face on; and the ground
    for (const g of glows) {
      const d = g.position.distanceTo(camera.position), ahead = (camera.position.z - g.position.z) / d;
      g.material.opacity = mix(0.27, 0.62, smooth(0.05, 0.22, t)) * smooth(0.25, 0.97, ahead);
      g.visible = g.material.opacity > 0.004;
    }
    ground.material.uniforms.uLight.value = smooth(0.08, 0.32, t) * (1 - smooth(0.62, 0.78, t));
    ground.visible = ground.material.uniforms.uLight.value > 0.002;
  }

  /* where the cockpit photograph shows something and the 3D cabin has nothing: far ahead */
  const backdrop = (() => {
    const forward = COCKPIT.to.clone().sub(COCKPIT.at).normalize();
    const m = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), dress(new THREE.MeshBasicMaterial({ color: 0x000000 }), shared, 'backdrop'));
    m.position.copy(COCKPIT.at).addScaledVector(forward, 2.6); m.lookAt(COCKPIT.at); m.visible = false;
    scene.add(m); return m;
  })();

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

  /* the display, exactly where the cockpit photograph has it: its corners, seen from the
     photograph's camera, just clear of the model's air vents */
  function screenPanel() {
    const forward = COCKPIT.to.clone().sub(COCKPIT.at).normalize();
    const right = forward.clone().cross(V(0, 1, 0)).normalize(), up = right.clone().cross(forward);
    const corner = ([x, y]) => forward.clone().addScaledVector(right, (x / 941 - COCKPIT.cx) / COCKPIT.f)
      .addScaledVector(up, (COCKPIT.cy - y / 941) / COCKPIT.f).multiplyScalar(1.09).add(COCKPIT.at);
    const [a, b, c, d] = GLASS.map(corner), g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([a, b, c, d].flatMap((v) => v.toArray()), 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(GLASS.flatMap(([x, y]) => [(x - 359) / 324, 1 - (y - 722) / 167]), 2));
    g.setIndex([0, 3, 1, 1, 3, 2]);
    // (display: that part of the photograph, 359..683 x 722..889)
    const map = new THREE.CanvasTexture(display); map.colorSpace = THREE.SRGBColorSpace; map.needsUpdate = true;
    scene.add(new THREE.Mesh(g, dress(new THREE.MeshBasicMaterial({ map, toneMapped: false }), shared, 'display')));
    // its housing, a little larger, just behind it
    const back = g.clone(), e = back.attributes.position;
    HOUSING.forEach((p, i) => { const v = corner(p).addScaledVector(forward, 0.004); e.setXYZ(i, v.x, v.y, v.z); });
    scene.add(new THREE.Mesh(back, dress(new THREE.MeshBasicMaterial({ color: 0x050505, side: THREE.DoubleSide, transparent: true }), shared, 'housing')));
  }

  let released = false;
  function resize() {
    released = false; way = null;
    W = Math.max(1, state.viewport.width); H = Math.max(1, state.viewport.height);
    dpr = Math.min(devicePixelRatio || 1, low ? 1.75 : 2) * (slow ? 0.7 : 1);
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
    dirty = true; wake();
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
  let late = 0, frames = 0, speed = 0, doubt = false, judging = false;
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
      judging = doubt = false;
      if (gaps.sort((a, b) => a - b)[4] < 26) { slow = 1; resize(); }
    };
    requestAnimationFrame(tick);
  }
  function frame(now) {
    raf = 0;
    if (!active || !built || disposed) return;
    const dt = Math.min(64, now - last || 16); last = now;
    if (!slow) { frames++; if (dt > 30) late++; if (frames > 40) { doubt ||= late > 20; frames = late = 0; } }
    // a spring that never swings: it gathers speed and lets it go again, with no jerk at either
    const goal = state.progress, w = 15, h = dt / 1000, x = q - goal, e = Math.exp(-w * h), c = (speed + w * x) * h;
    let next = goal + (x + c) * e;
    speed = (speed - w * c) * e;
    if (Math.abs(x) > 0.5 || (next - goal) * x <= 0 || (Math.abs(next - goal) < 0.0004 && Math.abs(speed) < 0.02)) { next = goal; speed = 0; }
    const moved = next !== q; q = next;
    if (moved || dirty) { dirty = false; draw(q); onFrame?.(q); }
    if (q !== state.progress) raf = requestAnimationFrame(frame); else { last = 0; frames = late = 0; if (doubt) judge(); }
  }
  function wake() { if (active && built && !raf && !disposed) raf = requestAnimationFrame(frame); }

  const ready = (async () => {
    scene.environment = M.cabin.envMap = M.glass.envMap = studio(renderer);
    await settle();
    const gltf = await new Promise((res, rej) => new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parse(model, '', res, rej));
    if (disposed) return;
    let seat = null;
    gltf.scene.updateMatrixWorld(true);
    gltf.scene.traverse((o) => {
      if (!o.isMesh) return;
      const kind = [o.name, o.parent?.name].find((n) => n === 'logo' || M[n]);
      if (kind === 'logo') o.material = dress(std(0xffffff, 0.35, 0, { map: o.material.map }), shared, 'logo');
      else o.material = M[kind] || M.trim;
      if (kind === 'glass') o.renderOrder = 2;
      const points = o.geometry.attributes.position, step = Math.max(1, Math.floor(points.count / 14));
      if (points.count > 300) for (let i = 0; i < points.count; i += step) marks.push(V(0, 0, 0).fromBufferAttribute(points, i).applyMatrix4(o.matrixWorld));
      // the model's racing buckets stand between the camera and the dashboard: lower ones here,
      // as in the photograph
      if (kind === 'seat') seat = o;
    });
    scene.add(gltf.scene);
    if (seat) { const s = new THREE.Group(); s.position.y = 0.35 * (1 - SEAT); s.scale.y = SEAT; scene.add(s); gltf.scene.updateMatrixWorld(true); const m = seat.matrixWorld.clone(); seat.removeFromParent(); m.decompose(seat.position, seat.quaternion, seat.scale); s.add(seat); }
    screenPanel();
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
    draw, scene, camera, uniforms: shared, stats: () => ({ q, dpr, slow, triangles: renderer.info.render.triangles, calls: renderer.info.render.calls }),
    dispose() {
      if (disposed) return; disposed = true;
      if (raf) cancelAnimationFrame(raf);
      scene.traverse((o) => { o.geometry?.dispose(); for (const m of [].concat(o.material || [])) { m.map?.dispose(); m.dispose(); } });
      for (const v of views) v.map.dispose();
      scene.environment?.dispose(); renderer.dispose(); renderer.forceContextLoss();
    },
  };
}
