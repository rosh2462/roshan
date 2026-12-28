/* Chapter 01 -> 02 · from the BMW to the Bosch display in one camera move.
 *
 * One car, in 3D. The camera starts exactly where the BMW chapter's picture was taken from, goes
 * round the car's left side in the dark, enters through the rear side window, stops behind the
 * driver's seat and comes forward between the seats to the dashboard, where the Bosch display is on.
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
import { LOW, MOVED, makeParts } from './parts.js';
import { PAINT_BASE, PAINT_HEAD, PAINT_LIT } from './paint.js';
import { BARE, PASS_HEAD, passes } from './passes.js';
import { GRAPH, MIC_BASE, microphone, signs } from './sound.js';
import { relief } from './road.js';
import { threads } from './wind.js';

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
// Then how the picture is framed, on a wide screen and on a tall one: [how much closer the lens is,
// how far right and down the middle of the view stands, in screens].
const KEYS = [
  [0.0, FRONT.at, FRONT.to, [1, 0, 0], [1, 0, 0]],
  [0.03, FRONT.at, FRONT.to, [1, 0, 0], [1, 0, 0]],
  [0.12, V(1.0, 0.8, 5.75), V(0.05, 0.62, 1.55), [1, 0.12, 0.03], [1, 0, 0.02]],
  [0.17, V(1.75, 0.92, 4.5), V(0.16, 0.64, 1.45), [1.04, 0.16, 0.05], [1.2, -0.01, 0.05]],
  [0.245, V(2.1, 1.1, 2.95), V(0.55, 0.7, 1.35), [0.99, 0.18, 0.09], [1.2, -0.02, 0.12]],
  [0.315, V(2.22, 1.13, 2.83), V(0.55, 0.7, 1.29), [0.99, 0.18, 0.09], [1.2, -0.02, 0.12]],
  [0.38, V(3.7, 1.35, 3.15), V(0.05, 0.66, 0.35), [0.95, 0.16, 0.05], [1.2, 0.0, 0.05]],
  [0.45, V(4.15, 1.75, 2.75), V(0.0, 0.72, 0.2), [0.86, 0.16, 0.04], [1.12, 0, 0.05]],
  [0.56, V(4.6, 1.6, 0.9), V(0.0, 0.68, 0.0), [0.86, 0.15, 0.04], [1.04, 0, 0.05]],
  [0.67, V(3.35, 1.35, -4.0), V(0.0, 0.5, -0.85), [1.03, 0.185, 0.04], [1.37, 0, 0.1]],
  [0.77, V(2.2, 1.6, -5.0), V(0.0, 0.42, -1.5), [1.1, 0.18, 0.06], [1.56, 0.03, 0.135]],
  [0.822, V(2.7, 1.22, -2.5), V(0.1, 0.95, -0.1), [1, 0, 0], [1, 0, 0]],
  [0.856, V(1.02, 1.2, -1.28), V(0.18, 1.05, 0.2), [1, 0, 0], [1.1, 0, 0]],
  [0.888, V(0.275, 1.2, -1.19), V(0.155, 1.085, 0.1), [1.25, 0.255, 0.1], [1.95, 0, 0.13]],
  [0.929, V(0.27, 1.198, -1.17), V(0.152, 1.084, 0.1), [1.25, 0.255, 0.1], [1.95, 0, 0.13]],
  [0.947, V(0.07, 1.13, -0.6), V(0.015, 1.07, 0.44), [1.36, 0.14, 0.14], [2.1, 0.0, 0.25]],
  [0.965, V(0.065, 1.128, -0.59), V(0.015, 1.07, 0.44), [1.36, 0.14, 0.14], [2.1, 0.0, 0.25]],
  [0.984, COCKPIT.at, COCKPIT.to, [1, 0, 0], [1, 0, 0]],
  [1.0, COCKPIT.at, COCKPIT.to, [1, 0, 0], [1, 0, 0]],
];
// What is told on the way, each in its own stretch of it: [from, to, how much of the scroll it gets
// on top of what the camera's move there takes]. In turn: what the work is for, the shaders, the
// parts, the sound in the wind tunnel, the same at the driver's ear, and the car's own display.
// (and where a hard swipe comes to rest, where that is not simply its middle: once the wind blows at
// its strongest, once both lines lie on each other. The last one waits until the seat and the
// microphone have gone by: on a wide screen they pass where its words stand)
export const MOMENTS = [[0.055, 0.155, 0.035], [0.185, 0.365, 0.15], [0.4, 0.6, 0.1], [0.655, 0.785, 0.12, [0.738, 0.755]], [0.868, 0.922, 0.11, [0.9055, 0.9115]], [0.947, 0.974, 0.1]];
const LAID = [0.212, 0.24];
// ... and one without words: the camera has arrived, and the red line opens into the Bosch picture.
const RESTS = [...MOMENTS, [0.976, 0.9935, 0.035]];

// A cubic through the keys, even in time.
function track(column) {
  const n = KEYS.length, t = KEYS.map((k) => k[0]), p = KEYS.map((k) => (Array.isArray(k[column]) ? V(...k[column]) : k[column]));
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
const cameraAt = track(1), lookAt = track(2), wideAt = track(3), tallAt = track(4);

/* What is mirrored of the lights overhead: a bar across the car, which travels, and a long light
   along either side, which comes on behind it. Worked out for every point of the car, so the
   reflections run over it as real ones do. */
const OVERHEAD = `
uniform vec2 uBar;   // (a second bar, which passes over while the shaders are shown: where, its power)
float band(float x, float w, float s) { return smoothstep(w + s, w - s * 0.4, abs(x)) * w / (w + 0.35 * s); }
vec3 lights(vec3 from, vec3 r, vec2 soft) {
  if (r.y < 0.03) return vec3(0.0);
  float far = (2.9 - from.y) / r.y; vec2 at = from.xz + r.xz * far;
  vec2 s = soft.x + soft.y * far + 1.5 * fwidth(at);
  // (the bar is short while it waits over the nose, where it would only show on one of the corners)
  float half_ = mix(2.1, 1.05, smoothstep(0.7, 1.7, uBeam.w)), bar = band(at.y - uBeam.x, 0.17, s.y) * smoothstep(half_, half_ * 0.43, abs(at.x)) * uBeam.y;
  bar += band(at.y - uBar.x, 0.15, s.y) * smoothstep(2.1, 0.9, abs(at.x)) * uBar.y;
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
uniform vec4 uWindow; uniform vec2 uFoot; uniform vec3 uTint; varying vec3 vSpot; uniform float uOpen, uTail, uEar; uniform vec2 uOn;
// How far the light has come: from the car's nose, where it waits, to its tail. (uBeam: where the
// bar of light overhead is, its power, how far the long lights behind it are on, and how far back
// the car is out of the dark.)
float arrived() { return smoothstep(uBeam.w - 0.75, uBeam.w + 0.35, vSpot.z); }
${OVERHEAD}
float fresnel(vec3 i, vec3 n) { return 0.045 + 0.955 * pow(1.0 - min(1.0, abs(dot(i, n))), 5.0); }
vec3 shine(vec3 n, float rough) {
  vec3 i = normalize(vSpot - cameraPosition);
  vec3 r = reflect(i, n), c = lights(vSpot, r, vec2(0.03, rough * rough * 1.1));
  // (and one along the car's side, which comes on from its nose to its tail as the camera passes)
  if (r.x > 0.05 && uFlank.y > 0.0) {
    float far = (4.6 - vSpot.x) / r.x; vec2 at = vSpot.yz + r.yz * far, s = 0.03 + rough * rough * 1.1 * far + 1.5 * fwidth(at);
    c += vec3(0.95, 0.975, 1.0) * band(at.x - 1.75, 0.07, s.x) * smoothstep(uFlank.x - 0.1, uFlank.x + 1.3, at.y) * smoothstep(7.0, 3.0, at.y) * uFlank.y * 9.0 * smoothstep(0.05, 0.2, r.x);
  }
  // (at the start a pair, one far out on either side: the car's two halves look the same)
  return c;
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
// (gaps, vents and hollows: the car keeps the light from them. Less so once it is open)
float hollow() { return mix(pow(max(0.0, 1.0 - vDark), 1.3), 1.0, 0.65 * uOpen); }
// The cabin at night: lit from the dashboard, darker the farther from it. It never changes.
vec3 cabined(vec3 c) {
  float off = length((vHome - vec3(0.02, 0.95, 0.4)) * vec3(0.85, 0.95, 0.8));
  // (and with the car open the lights overhead come in)
  c *= mix(0.1, 1.0, max(smoothstep(1.15, 0.3, off), 0.5 * uOpen)) * reach();
  c *= mix(0.3, 1.0, smoothstep(0.12, 0.6, distance(vSpot, cameraPosition)));
  return c * 1.75 * pow(max(dot(c, vec3(0.2126, 0.7152, 0.0722)), 0.002), 0.16);
}
// The driver's seat from behind: two tall soft lights to the left and right of whoever looks, in its shell
// and along its edges, and the display's own light round its rim.
vec3 seen_(vec3 n) {
  vec3 i = normalize(vSpot - cameraPosition), r = reflect(i, n); float a = atan(r.x, -r.z), up = smoothstep(-0.75, 0.35, r.y);
  float lights_ = 1.3 * exp(-pow((a - 0.95) / 0.26, 2.0)) + exp(-pow((a + 1.05) / 0.22, 2.0)) + 0.16;
  float rim = pow(1.0 - min(1.0, abs(dot(i, n))), 3.0) * smoothstep(-0.2, 0.7, dot(n, normalize(vec3(-0.0085, 1.084, 0.437) - vSpot)));
  return (vec3(0.80, 0.89, 1.0) * lights_ * up * (0.13 + 1.1 * fresnel(i, n)) + vec3(0.30, 0.50, 1.0) * rim * 0.8) * smoothstep(0.55, 0.95, vSpot.y);
}
${FRAME}
${PASS_HEAD}`;
// Carbon fibre: two sets of threads, each over two of the other and under two, under clear lacquer.
// Worked out thread by thread, so it is as sharp close by as one looks; evened out from afar.
const WEAVE = `
  float tone = 0.0;
  {
    vec2 at = vNormalMapUv * (vSeat > 0.5 ? 13.0 : 16.0), dx = dFdx(at) / 3.0, dy = dFdy(at) / 3.0;
    float far = smoothstep(0.3, 0.95, max(length(dx), length(dy))); vec3 mean = vec3(0.0);
    // (nine looks at every point, and their mean: from afar it neither crawls nor goes flat)
    for (int i = 0; i < 9; i++) {
      vec2 g = at + dx * float(i % 3 - 1) + dy * float(i / 3 - 1), c = floor(g), f = fract(g) - 0.5; float k = mod(c.x + c.y, 4.0);
      bool up = k < 2.0;
      float along = up ? k + f.y - 0.5 : k + f.x - 2.5, across = up ? f.x : f.y;
      mean += normalize(vec3(up ? vec2(across * 0.95, along * 0.3) : vec2(along * 0.3, across * 0.95), 1.0));
      tone += (up ? 1.3 : 0.78) * mix(0.3, 1.0, smoothstep(0.5, 0.38, abs(across)) * smoothstep(1.0, 0.84, abs(along)));
    }
    mean /= 9.0; tone = mix(tone / 9.0, 0.87, far);
    // (what the threads' slopes no longer show one by one, they still do to the shine: it is wider)
    float l = length(mean), spread = mix((1.0 - l) / l, 0.05, far);
    roughnessFactor = pow(pow(roughnessFactor, 4.0) + 2.0 * spread, 0.25);
    normal = normalize(tbn * normalize(vec3(mean.xy * (1.0 - far), mean.z)));
    diffuseColor.rgb *= tone;
  }
`;
const LOOK = {
  body: 'gl_FragColor.rgb = graded(gl_FragColor.rgb) * arrived();',
  // (and the headliner, faintly, in what comes in by the windscreen: there is a roof overhead)
  cabin: `gl_FragColor.rgb = cabined(gl_FragColor.rgb);
      #ifdef STANDARD
        gl_FragColor.rgb += vec3(0.05, 0.055, 0.066) * smoothstep(1.17, 1.27, vSpot.y) * smoothstep(-0.75, 0.25, vSpot.z)
          * (0.3 + 0.7 * max(0.0, -inverseTransformDirection(normal, viewMatrix).y));
        if (vSeat > 0.5 && uEar > 0.001) gl_FragColor.rgb += (0.85 * seen_(inverseTransformDirection(nonPerturbedNormal, viewMatrix)) + 0.4 * seen_(inverseTransformDirection(normal, viewMatrix))) * uEar * hollow();
      #endif
      gl_FragColor.rgb *= arrived();`,
  light: 'gl_FragColor.rgb *= reach() * arrived();',
  mic: 'gl_FragColor.rgb *= arrived();',
  // (a light guide: whitest where one looks straight into it)
  strip: `{ vec3 side = normalize(cross(dFdx(vSpot), dFdy(vSpot))); float face = abs(dot(side, normalize(vSpot - cameraPosition)));
        gl_FragColor.rgb = (gl_FragColor.rgb * mix(0.6, 1.0, face) + vec3(0.0, 0.06, 0.05) * pow(face, 6.0)) * reach() * arrived(); }`,
  lamp: '',
  // (the display: what the microphone hears; then the picture it has in the Bosch chapter)
  screen: `gl_FragColor.rgb = gl_FragColor.rgb * uOn.x + (uOn.y > 0.002 ? shown_(vMapUv) * uOn.y : vec3(0.0));
      gl_FragColor.rgb *= reach() * arrived();`,
  // (the tail lights: thin tilted blades of light, each brighter towards its edge)
  tail: `{ vec3 blade = normalize(cross(dFdx(vSpot), dFdy(vSpot))), look = normalize(vSpot - cameraPosition);
        float face = abs(dot(blade, look)), lit = mix(0.42, 1.2, pow(face, 2.5)) * (0.72 + 0.5 * pow(abs(look.z), 2.0));
        gl_FragColor.rgb = (vec3(0.045, 0.004, 0.004) * (0.4 + face) + vec3(1.0, 0.03 + 0.06 * face * face, 0.03) * uTail * lit) * arrived(); }`,
  // (the badges' blue)
  logo: `if (abs(vSpot.z) < 1.0) gl_FragColor.rgb = cabined(gl_FragColor.rgb); else gl_FragColor.rgb = graded(gl_FragColor.rgb);
      float blue = clamp((gl_FragColor.b - gl_FragColor.r) * 2.5, 0.0, 1.0);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(gl_FragColor.r, gl_FragColor.g + 0.1 * gl_FragColor.b, 0.86 * gl_FragColor.b), blue);`,
};
// (the studio, as a surface mirrors it: at the front, the same on the car's left as on its right)
const STUDIO = THREE.ShaderChunk.envmap_physical_pars_fragment.replace('vec3 getIBLIrradiance(', `uniform float uEven;
  vec4 studio(vec3 v, float rough) {
    vec4 c = textureCubeUV(envMap, envMapRotation * v, rough);
    return uEven > 0.0 ? mix(c, textureCubeUV(envMap, envMapRotation * vec3(-abs(v.x), v.yz), rough), uEven) : c;
  }
  vec3 getIBLIrradiance(`).replace('textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 )', 'studio(worldNormal, 1.0)').replace('textureCubeUV( envMap, envMapRotation * reflectVec, roughness )', 'studio(reflectVec, roughness)');
const OUTDOORS = new Set(['body', 'paint', 'tail', 'logo', 'lamp']);
function dress(material, shared, kind = 'body') {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared);
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSpot, vHome; flat varying vec3 vCorner; varying float vDark, vSeat;' + MOVED)
      .replace('#include <project_vertex>', `vHome = seated((modelMatrix * vec4(transformed, 1.0)).xyz); vCorner = vHome; vSpot = moved(vHome); vDark = _part.y / 255.0; vSeat = step(28.5, _part.x);
        vec4 mvPosition = viewMatrix * vec4(vSpot, 1.0); gl_Position = projectionMatrix * mvPosition;
        #ifdef STANDARD
          vNormal = normalize(mat3(viewMatrix) * turned(uTurn[int(_part.x + 0.5)], transpose(mat3(viewMatrix)) * vNormal));
        #endif`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vHome; varying float vDark, vSeat;' + HEAD + (kind === 'paint' ? PAINT_HEAD : kind === 'screen' ? GRAPH : ''))
      .replace('#include <envmap_physical_pars_fragment>', STUDIO)
      .replace('#include <normal_fragment_maps>', kind === 'weave' ? WEAVE : '#include <normal_fragment_maps>' + (kind === 'paint' ? BARE + PAINT_BASE : kind === 'mic' ? MIC_BASE : kind === 'body' && material.isMeshStandardMaterial ? BARE : ''))
      // (the dials' figures and the buttons' signs are small: kept crisp)
      .replace('#include <map_fragment>', kind === 'light' || kind === 'screen' ? THREE.ShaderChunk.map_fragment.replace('vMapUv )', 'vMapUv, -0.8 )') : kind === 'sign' ? `vec4 sign = texture2D(map, vMapUv, -0.7); float half_ = 0.6 * fwidth(sign.a);
        diffuseColor *= vec4(sign.rgb, smoothstep(0.42 - half_ - 0.02, 0.42 + half_ + 0.02, sign.a));` : '#include <map_fragment>')
      .replace('#include <opaque_fragment>', (kind === 'paint' ? PAINT_LIT : kind === 'body' && material.isMeshStandardMaterial
        ? `{ vec3 n = inverseTransformDirection(normal, viewMatrix);
            vec3 f = mix(vec3(fresnel(normalize(vSpot - cameraPosition), n)), diffuseColor.rgb, metalnessFactor * metalnessFactor);
            outgoingLight += shine(n, roughnessFactor) * f * (diffuseColor.a < 0.9 ? 1.5 : hollow()); outgoingLight *= hollow(); }`
        : kind === 'weave' ? `outgoingLight = (outgoingLight * mix(1.0, tone, 0.8) + getIBLRadiance(normalize(vViewPosition), nonPerturbedNormal, 0.16) * 0.03) * mix(1.0, hollow(), 0.6);`
        : kind === 'cabin' && material.isMeshStandardMaterial ? 'outgoingLight *= mix(1.0, hollow(), 0.3);' : '') + '\n#include <opaque_fragment>')
      .replace('#include <dithering_fragment>', `#include <dithering_fragment>
      { ${LOOK[{ paint: 'body', weave: 'cabin', sign: 'cabin' }[kind] || kind]}
        ${OUTDOORS.has(kind) ? passes(kind === 'paint' ? 'coatN' : material.isMeshStandardMaterial ? 'inverseTransformDirection(normal, viewMatrix)' : 'facet(vSpot)') : ''}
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
  const shared = { uBeam: { value: new THREE.Vector4(3, 1, 9, 1.8) }, uFlank: { value: new THREE.Vector2(7, 0) }, uFrame: { value: 0 }, uEven: { value: 0 },
    uWindow: { value: new THREE.Vector4(0, 0, 1, 1) }, uFoot: { value: new THREE.Vector2(-1e5, 1) }, uTint: { value: new THREE.Vector3(1, 1, 1) },
    uFlake: { value: 0.008 }, uLayer: { value: new THREE.Vector4(9, 9, 9, 9) }, uWet: { value: new THREE.Vector3(9, 9, 0) }, uBar: { value: new THREE.Vector2(0, 0) }, uOpen: { value: 0 }, uTail: { value: 0 }, uTurn: { value: null }, uMove: { value: null }, uSeat: { value: LOW }, uEar: { value: 0 },
    uOn: { value: new THREE.Vector2(1, 0) }, uRun: { value: new THREE.Vector4(0, 1, 0, 0) }, uLand: { value: new THREE.Vector4(0, 0, 0, 0) }, uRelief: { value: relief() }, uAir: { value: new THREE.Vector4(9, 9, 0, 0) }, uSigns: { value: signs() } };
  const parts = makeParts(); parts.pose(0, 0); shared.uTurn.value = parts.turns; shared.uMove.value = parts.moves;
  let ear = null;             // (the microphone at the driver's ear)
  const indoors = [];         // (what the floor never mirrors)
  let sound = 0, sweep = 0, clock = 0, travelled = 3, blown = 0;
  // How fast it goes, in km/h: in the wind tunnel from 50 to 120; the same once more inside, where the
  // car's own needle shows it; then on at that speed, until the end
  const wind = (t) => 50 + 70 * smooth(0.698, 0.742, t);
  const speed = (t) => (50 * smooth(0.862, 0.882, t) + 70 * smooth(0.886, 0.905, t)) * (1 - smooth(0.966, 0.982, t));   // (how strong the exhaust's note is, and its time)
  const M = {
    carbon: std(0x080808, 0.28, 0.3, { side: THREE.DoubleSide }),
    trim: std(0x070707, 0.5, 0.1, { side: THREE.DoubleSide }),
    metal: std(0x939393, 0.26, 1, { side: THREE.DoubleSide }),
    rim: std(0x232324, 0.3, 0.85, { side: THREE.DoubleSide }),
    tyre: std(0x050505, 0.85, 0, { side: THREE.DoubleSide }),
    caliper: std(0x7a0f0f, 0.4, 0.2),
    glass: std(0x070707, 0.28, 0.2, { transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide }),
    brow: std(0x0b0c0e, 0.22, 0.2),
    // the tail lights' smoked glass; and what is under the bonnet and the floor
    lens: std(0x060202, 0.12, 0.1, { transparent: true, opacity: 0.42, depthWrite: false }),
    plastic: std(0x0d0d0e, 0.46, 0.1), alloy: std(0x77797c, 0.42, 0.95), under: std(0x111213, 0.55, 0.6),
  };
  const all = (kind, set) => { for (const m of Object.values(set)) { dress(m, shared, kind); m.side = THREE.DoubleSide; } return set; };
  all('body', M);
  Object.assign(M, all('paint', { paint: std(0x0c0c0c, 0.2, 0.55) }), all('tail', { tail: glow(0xffffff, 1) }));
  M.halo = glow(0xe4f3ff, 1); all('lamp', { halo: M.halo });
  // the cabin: black leather and carbon, steel, and what is lit
  const cabin = all('cabin', {
    cabin: std(0x0d0d0d, 0.6), leather: std(0x0e0e0e, 0.52), soft: std(0x0a0a0a, 0.8), gloss: std(0x0a0a0a, 0.36),
    steel: std(0x7c7c7c, 0.3, 1), mirror: std(0x101012, 0.35, 0.6), stitch: std(0x7a1c1c, 0.7, 0, { transparent: true, depthWrite: false }),
  });
  Object.assign(cabin, all('weave', { weave: std(0x121213, 0.32, 0.35) }), all('sign', { symbols: new THREE.MeshBasicMaterial({ color: 0xb4b4b4, toneMapped: false, transparent: true, depthWrite: false }) }));
  Object.assign(M, cabin, all('light', { needle: glow(0xe0261a, 1) }), all('strip', { strip: glow(0xff2a1c, 1) }));
  const lamp = new THREE.PointLight(0xe9f2ff, 0, 3, 2); lamp.position.set(0, 0.55, 2.7);
  // the cabin's own light, always on: the display's, and the red strip's along the dashboard
  const inside = [[0xff6a5c, 0.022, 0.42, -0.012, 0.99, 0.2], [0xd42121, 0.05, 0.9, -0.05, 0.5, 0.1]];
  for (const x of [-0.5, -0.28, 0.42]) inside.push([0xe01f1a, 0.012, 0.42, x, 0.88, 0.24]);
  for (const [color, power, reach, x, y, z] of inside) { const l = new THREE.PointLight(color, power, reach, 2); l.position.set(x, y, z); scene.add(l); }
  scene.add(lamp);

  const at = V(0, 0, 0), to = V(0, 0, 0), framed = V(1, 0, 0);
  // Everything about the camera at one moment: where it is, what it looks at, its lens (the log of
  // its focal length, and its middle, in pixels).
  function plan(t) {
    const a = state.source, b = state.target, tall = H > W;
    cameraAt(t, at); lookAt(t, to);
    // farther out on the way round where the view is narrow, so the car still reads as a whole
    const out = smooth(0.06, tall ? 0.24 : 0.2, t) * (1 - smooth(0.775, 0.84, t));
    // (but not where it leans in to the paint)
    const lean = smooth(0.17, 0.245, t) * (1 - smooth(0.315, 0.4, t));
    const away = 1 + (tall ? 0.42 : 0.12) * out * (1 - lean);
    (tall ? tallAt : wideAt)(t, framed);
    // (lower down on a short screen, where the words reach farther into it)
    framed.z += W < 600 && tall ? 0.11 * clamp((2 - H / W) / 0.3, 0, 1.5) : H < 500 ? 0.07 : 0;
    // the lens: the first picture's, one for the way round, the second picture's
    const between = (tall ? W * 1.02 : Math.min(H * 1.3, W * 0.8)) * framed.x;
    const leave = smooth(0.03, tall ? 0.24 : 0.2, t), arrive = smooth(0.962, 0.984, t);
    const lens = (p, q1, q2) => mix(mix(p, q1, leave), q2, arrive);
    return [at.x * away, at.y * (1 + 0.12 * (tall ? out * (1 - lean) : 0)), at.z * away, to.x, to.y, to.z,
      lens(Math.log(FRONT.f * a.width), Math.log(between), Math.log(COCKPIT.f * b.width)),
      lens(a.x + FRONT.cx * a.width, W * (0.5 + framed.y), b.x + COCKPIT.cx * b.width),
      lens(a.y + FRONT.cy * a.width, H * (0.5 + framed.z), b.y + COCKPIT.cy * b.width)];
  }
  /* The whole move worked out once per layout, then evened out: each moment is the average of the
     ones around it, so no turn, lens change or stop has a corner in it; and the time is shared out
     so that the picture moves at an even pace. The ends stay exactly the pictures'. */
  const N = 960, marks = []; let way = null, lens = 1;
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
    const n = level.length - 1, gone = [0], cost = level.map((x) => Math.max(x, most * 0.004) ** 0.92), whole = cost.reduce((a, b) => a + b);
    const extra = RESTS.reduce((a, m) => a + m[2], 0);
    for (const [from, to, share] of RESTS) {
      const w = cost.map((_, i) => smooth(from, mix(from, to, 0.35), i / n) * (1 - smooth(mix(from, to, 0.65), to, i / n))), sum = w.reduce((a, b) => a + b);
      w.forEach((x, i) => { cost[i] += x / sum * whole * share / (1 - extra); });
    }
    for (let i = 1; i <= n; i++) gone.push(gone[i - 1] + cost[i]);
    const ease = (q) => smooth(-0.02, 0.08, q) * (1 - 0.6 * smooth(0.9, 1.03, q));
    const M1 = 800, run = [0];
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
  /* The shader's layers: their edges set out from the nose one after the other, stand on the car side by
     side while it is told about them, and leave over the tail; last the water dries off. */
  function layers(t) {   // (LAID: when the first one comes and stands)
    const k = H > W ? 1 : 0.6 * clamp((1.85 - W / H) / 0.5), rest = [-3.9, mix(0.52, 0.35, k), mix(0.95, 1.0, k), mix(1.33, 1.35, k), mix(1.72, 1.75, k)];
    const edge = (k) => (t < 0.28 ? mix(3.1, rest[k], smooth(LAID[0] + 0.009 * k, LAID[1] + 0.0085 * k, t)) : mix(rest[k], -3.9, smooth(0.316 + 0.004 * k, 0.348 + 0.005 * k, t)));
    if (t < 0.18) shared.uLayer.value.set(9, 9, 9, 9); else if (t > 0.37) shared.uLayer.value.set(-9, -9, -9, -9);
    else shared.uLayer.value.set(edge(0), edge(1), edge(2), edge(3));
    shared.uWet.value.set(edge(4), mix(3.6, -3.9, smooth(0.358, 0.392, t)), t > 0.2 && t < 0.392 ? 1 : 0);
    sweep = smooth(0.205, 0.235, t) * (1 - smooth(0.33, 0.365, t));
    // (one light passes over them all, from the nose to the windscreen, and after a pause once more)
    const pass = (clock % 4.6) / 3.1;
    shared.uBar.value.set(mix(3.1, -1.3, pass), pass < 1 ? 1.1 * sweep * smooth(0, 0.12, pass) * (1 - smooth(0.85, 1, pass)) : 0);
  }
  function light(t) {
    const within = smooth(0.78, 0.87, t);
    scene.environmentIntensity = mix(mix(0.6, 3.6, smooth(0.04, 0.2, t)), 1.1, within);
    // (seen from the front, both sides of the car mirror the same side of the studio)
    shared.uEven.value = 1 - smooth(0.06, 0.2, t);
    scene.environmentRotation.y = M.glass.envMapRotation.y = mix(-0.5, 0.45, smooth(0.0, 0.82, t));
    M.glass.opacity = mix(0.34, 0, smooth(0.79, 0.832, t));
    M.glass.visible = M.glass.opacity > 0.01; M.glass.envMapIntensity = 0.45 * scene.environmentIntensity;
    lamp.intensity = 0.7 * (1 - within);
    // the grade, a little cooler at first
    const later = smooth(0.15, 0.85, t);
    shared.uTint.value.set(mix(0.95, 1, later), 1, mix(0.94, 1, later));
    shared.uBeam.value.set(mix(3, -6, smooth(0.02, 0.21, t)), 1 - smooth(0.785, 0.845, t), mix(9, -9, smooth(0.045, 0.27, t)), mix(1.75, -3.4, smooth(0.03, 0.19, t)));
    shared.uFlank.value.set(mix(6, -8, smooth(0.13, 0.36, t)), smooth(0.12, 0.17, t) * (1 - smooth(0.775, 0.825, t)));
    layers(t);
    // the car comes apart and together; behind it the tail lights come on, and the sound
    const open = smooth(0.375, 0.5, t) * (1 - smooth(0.52, 0.64, t));
    shared.uOpen.value = open;
    // (the driver's seat gets its height while the car is seen from behind, and loses it again out of sight)
    shared.uEar.value = smooth(0.85, 0.88, t) * (1 - smooth(0.932, 0.95, t));
    shared.uSeat.value = mix(LOW, 1, smooth(0.7, 0.76, t) * (1 - smooth(0.938, 0.96, t)));
    parts.pose(mix(0, 1, smooth(0.365, 0.49, t)) * (t < 0.52 ? 1 : 1 - smooth(0.525, 0.645, t)), speed(t));
    // the display: the run is measured; its line becomes the land's farthest ridge; that lies down again
    shared.uRun.value.set(smooth(0.886, 0.905, t), 1 - smooth(0.927, 0.937, t), smooth(0.975, 0.982, t), 0);
    shared.uLand.value.set(smooth(0.93, 0.944, t), 2.5 + 40 * smooth(0.944, 0.974, t) ** 1.5, travelled, smooth(0.968, 0.981, t));
    shared.uTail.value = smooth(0.6, 0.665, t) * (1 - smooth(0.785, 0.83, t));
    shared.uOn.value.set(smooth(0.982, 0.99, t), smooth(0.785, 0.815, t) * (1 - smooth(0.982, 0.99, t)));
    sound = smooth(0.665, 0.7, t) * (1 - smooth(0.765, 0.8, t));
    // the wind: its smoke comes over the car from ahead, and ends the same way
    shared.uAir.value.set(mix(8.4, -5, smooth(0.625, 0.705, t)), mix(9.2, -5, smooth(0.755, 0.81, t)), blown, (wind(t) - 50) / 70);
    smoke.material.uniforms.uFrom.value = H > W ? 8.2 : 4.4;
    smoke.visible = t > 0.625 && t < 0.81;
    // the soft edges of the BMW chapter's frame, gone as the camera leaves. The Bosch chapter's
    // picture has none, it only gets dark at its foot, below most screens
    shared.uFrame.value = Math.max(1 - smooth(0.035, 0.11, t), smooth(0.955, 0.98, t));
    const r = state.sourceFrame;
    if (t >= 0.5) shared.uWindow.value.set(-1e5, -1e5, 2e5, 2e5);
    else if (r) shared.uWindow.value.set(r.x * dpr, (H - r.y - r.height) * dpr, r.width * dpr, r.height * dpr);
    if (t < 0.5) shared.uFoot.value.set(-1e5, 1); else shared.uFoot.value.set((H - state.target.y - state.target.height) * dpr, state.target.height * dpr);
    // the lamps' glow, fullest face on; and the ground
    for (const g of glows) {
      const d = g.position.distanceTo(camera.position), ahead = (camera.position.z - g.position.z) / d;
      // (the far one goes sooner: the car's nose comes before it)
      const on = g.material.uniforms.uGlow; on.value = smooth(g.position.x * camera.position.x < 0 ? 0.55 : 0.1, 0.95, ahead) * (1 - smooth(0.02, 0.3, open));
      g.visible = on.value > 0.004;
    }
    for (const g of embers) {
      const d = g.position.distanceTo(camera.position), behind = (g.position.z - camera.position.z) / d;
      const on = g.material.uniforms.uGlow; on.value = shared.uTail.value * smooth(g.position.x * camera.position.x < 0 ? 0.6 : 0.15, 0.95, behind);
      g.visible = on.value > 0.004;
    }
    const wet = ground.material.uniforms;
    wet.uLight.value = smooth(0.04, 0.2, t);
    wet.uClear.value = 1 - smooth(0.785, 0.82, t); wet.uSound.value = sound; wet.uTime.value = clock; wet.uTail.value = shared.uTail.value;
    ground.visible = t < 0.82; if (ear) ear.visible = t > 0.66;
    night.material.uniforms.uLight.value = smooth(0.79, 0.875, t); night.visible = t > 0.79;
  }

  /* the lamps: their rings, whitest in the middle of the light, and the glow they have in the lens */
  const rings = (() => {
    const at = [], tint = [], part = [], index = [], M1 = 96;
    const across = [[-0.0062, 0.36, 0.62, 1], [-0.0034, 0.82, 0.94, 1], [0, 1, 1, 1], [0.0034, 0.82, 0.94, 1], [0.0062, 0.36, 0.62, 1]];
    for (const side of [-1, 1]) for (const [cx, cy, cz, r, foot, slope] of RINGS) {
      const first = at.length / 3, lean = Math.atan(slope);
      for (let i = 0; i <= M1; i++) {
        const a = (i / M1) * Math.PI * 2, down = Math.cos(a - lean), flat = down > 0.05 ? foot / down : 9;
        const h = Math.max(0.007 - Math.abs(r - flat), 0) / 0.007, d = Math.min(r, flat) - h * h * 0.007 / 4;
        for (const [w, ...c] of across) { at.push(side * (cx + Math.sin(a) * (d + w)), cy - Math.cos(a) * (d + w), cz + 0.0016); tint.push(...c); part.push(side > 0 ? 20 : 21, 0); }
      }
      for (let i = 0; i < M1; i++) for (let j = 0; j < 4; j++) {
        const v = first + i * 5 + j;
        // (the rings end at the light above them)
        if (at[v * 3 + 1] < 0.701 + 0.157 * (Math.abs(at[v * 3]) - 0.547)) index.push(v, v + 1, v + 5, v + 1, v + 6, v + 5);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(tint, 3)); g.setAttribute('_part', new THREE.Float32BufferAttribute(part, 2)); g.setIndex(index);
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

  // the number plate
  {
    const c = document.createElement('canvas'); c.width = 1040; c.height = 224;
    const x = c.getContext('2d'); x.fillStyle = '#08090b'; x.fillRect(0, 0, 1040, 224);
    x.strokeStyle = '#8d9198'; x.lineWidth = 6; x.beginPath(); x.roundRect(12, 12, 1016, 200, 20); x.stroke();
    x.fillStyle = '#e9ebee'; x.font = "600 138px 'Space Grotesk', 'Inter', sans-serif"; x.textAlign = 'center'; x.textBaseline = 'middle';
    const word = 'ROSHAN', gap = 22, wide = [...word].map((l) => x.measureText(l).width + gap);
    let at = 520 - (wide.reduce((a, b) => a + b) - gap) / 2;
    [...word].forEach((l, i) => { x.fillText(l, at + (wide[i] - gap) / 2, 120); at += wide[i]; });
    const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
    const g = new THREE.PlaneGeometry(0.52, 0.112).rotateY(Math.PI).rotateX(0.27).translate(0, 0.838, -2.424);
    g.setAttribute('_part', new THREE.Float32BufferAttribute(new Array(g.attributes.position.count).fill(0).flatMap(() => [4, 0]), 2));
    const m = new THREE.Mesh(g, dress(std(0xffffff, 0.35, 0, { map }), shared, 'body')); scene.add(m);
  }

  // the tail lights' glow in the lens
  const embers = [-1, 1].map((side) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.9), new THREE.ShaderMaterial({
      uniforms: { uGlow: { value: 0 }, uSide: { value: side } }, depthWrite: false, depthTest: false, transparent: true, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: 'varying vec2 q; void main() { q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec2 q; uniform float uGlow, uSide;
        void main() {
          vec2 p = vec2(q.x * uSide, q.y); vec2 a = vec2(-0.17, -0.012), b = vec2(0.14, 0.008), l = b - a;
          float d = length(p - a - l * clamp(dot(p - a, l) / dot(l, l), 0.0, 1.0));
          float edge = smoothstep(1.0, 0.4, length(q / vec2(0.85, 0.45)));
          gl_FragColor = vec4((vec3(1.0, 0.07, 0.04) * exp(-d / 0.03) * 0.3 + vec3(0.9, 0.05, 0.035) * exp(-d / 0.12) * 0.26) * edge * uGlow, 1.0);
        }`,
    }));
    m.position.set(side * 0.6, 0.865, -2.36); m.renderOrder = 3; scene.add(m); return m;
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
      uniforms: { ...shared, uLight: { value: 0 }, uPool: { value: pool.texture }, uClouds: { value: clouds }, uSize: { value: new THREE.Vector2(1, 1) }, uFocal: { value: 1 }, uClear: { value: 1 }, uSound: { value: 0 }, uTime: { value: 0 }, uTail: { value: 0 } },
      depthWrite: false, transparent: true, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec3 vSpot; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
      fragmentShader: `varying vec3 vSpot; uniform float uLight, uFocal, uFrame, uClear, uSound, uTime, uTail; uniform sampler2D uPool, uClouds; uniform vec2 uSize, uFoot; uniform vec4 uBeam, uWindow, uAir;
        ${FRAME}
        ${OVERHEAD}
        float dot2(vec2 v) { return dot(v, v); }
        // The sound of the wind, in the water the car stands in: a wave from either side of its tail, where the
        // air tears off, in breaths, weaker the farther it gets; where the two meet, they add up or cancel
        // out. One from either mirror, above the water: wide at first, and narrower farther out.
        // The faster the wind, the higher they are and the closer together, and the more a finer one shows
        // on them, as wind sounds louder and brighter then. (Their slope, and their height.)
        vec3 waves(vec2 g) {
          vec3 sum = vec3(0.0);
          for (int k = 0; k < 4; k++) {
            bool tail = k < 2; float side = k == 0 || k == 2 ? 1.0 : -1.0, h = tail ? 0.0 : 0.4;
            vec2 d = g - vec2(side * (tail ? 0.36 : 0.98), tail ? -2.5 : 0.3); float r = length(d), l = sqrt(r * r + h * h);
            float breath = 0.6 + 0.4 * sin(l * 2.4 - uTime * 1.9), far = exp(-l * 0.24) / sqrt(0.3 + l) * (tail ? 0.9 : 0.8), seen = fwidth(l) * 19.0 / 6.283;
            float on = breath * far * (tail ? smoothstep(0.02, 0.3, r) : 1.0) * smoothstep(0.4, 0.15, seen), fine = 0.42 * smoothstep(0.25, 1.0, uAir.w) * smoothstep(0.22, 0.08, seen);
            float p = l * 19.0 - uTime * 6.0, p2 = l * 41.0 - uTime * 11.0, p0 = l * 10.0 - uTime * 3.6, quick = smoothstep(0.0, 0.75, uAir.w);
            sum.xy += d / max(l, 0.05) * (mix(0.62 * cos(p0), cos(p), quick) + fine * cos(p2)) * on;
            sum.z += (mix(sin(p0), sin(p), quick) + 0.46 * fine * sin(p2)) * on;
          }
          return sum * uSound * mix(0.6, 1.12, uAir.w);
        }
        void main() {
          vec2 g = vSpot.xz; vec3 i = vSpot - cameraPosition; float away = length(i); i /= away;
          // how far the car is from here, and so how high up it is mirrored
          vec2 q = abs(g - vec2(0.0, -0.05)) - vec2(0.8, 2.15);
          float d = length(max(q, 0.0)), rise = d / max(0.05, length(i.xz));
          float wet = texture2D(uClouds, g / 12.2 + 0.31).r, ripple = texture2D(uClouds, g / 1.55).g;
          float f = 0.025 + 0.975 * pow(1.0 - min(1.0, -i.y), 5.0);
          // the mirrored car, blurred up and down more than sideways, as on wet ground
          // (in the wind tunnel it stands in clear water: a sharp mirror)
          wet = mix(wet, 1.0, 0.85 * uSound); ripple = mix(ripple, 0.5, 0.8 * uSound);
          float blur = uFocal * (0.009 + 0.05 * rise * mix(1.5, 0.8, wet)) * mix(1.0, 0.5, uSound) / away;
          vec2 at = vec2(1.0 - gl_FragCoord.x / uSize.x, gl_FragCoord.y / uSize.y);
          at.y += (ripple - 0.5) * blur * 0.55 / uSize.y * 2.0;
          vec3 wave = uSound > 0.0 ? waves(g) : vec3(0.0); vec2 w = wave.xy, ahead = normalize(i.xz);
          // (a slope of the water turns what is mirrored there by twice as much)
          at += vec2(-dot(w, vec2(-ahead.y, ahead.x)), dot(w, ahead)) * 0.2 * uFocal * 2.0 * min(1.2, 0.25 + rise) / away / uSize;
          vec4 c = vec4(0.0); float sum = 0.0, lod = log2(max(1.0, blur * 0.55));
          for (int k = -2; k <= 2; k++) { float w = exp(-0.4 * float(k * k)); c += w * textureLod(uPool, at + vec2(0.0, float(k) * blur * 0.8 / uSize.y * 2.0), lod); sum += w; }
          c /= sum;
          vec3 mirrored = c.rgb * c.rgb * (0.6 + 0.4 * c.rgb);
          vec3 up = lights(vSpot, reflect(i, vec3(0.0, 1.0, 0.0)), vec2(0.28)) * 0.03 * (1.0 - c.a) * exp(-dot2(g * vec2(0.17, 0.13)));
          if (uSound > 0.0) up += lights(vSpot, reflect(i, normalize(vec3(-w.x * 0.2, 1.0, -w.y * 0.2))), vec2(0.05, 0.03)) * 0.12 * (1.0 - c.a) * min(1.0, length(w) * 2.5) * exp(-dot2((g - vec2(0.0, -2.6)) * vec2(0.3, 0.3)));
          // (and the crests catch the light: white from overhead, red close to the tail lights)
          if (uSound > 0.0) {
            float crest = max(0.0, dot(w, ahead)), d = length(g - vec2(0.0, -2.5)); crest *= mix(0.75, 1.15, smoothstep(0.1, 0.9, crest));
            up += crest * crest * (0.6 + 0.4 * wet) * (vec3(0.13, 0.155, 0.2) * exp(-d * 0.3) * 1.25 + vec3(0.5, 0.02, 0.012) * uTail * exp(-d * 0.75) * 0.62) * smoothstep(-1.4, -2.6, g.y + 0.35 * abs(g.x));
          }
          // What is under the water: the wind tunnel's turntable, dark steel, its rim and its marks. One looks
          // at it through the waves, so it wavers; and they gather the light on it, in bright lines.
          vec3 below = vec3(0.0);
          if (uSound > 0.0) {
            vec3 r = refract(i, normalize(vec3(-w.x * 0.2, 1.0, -w.y * 0.2)), 0.75); vec2 b = g + r.xz / max(0.2, -r.y) * 0.13;
            float R = length(b), a = atan(b.x, b.y) / 6.2831853, e = fwidth(R) + 0.002, turn = fwidth(a * 72.0);
            float groove = smoothstep(0.012 + e, 0.012, abs(R - 2.72)) * min(1.0, 0.024 / e) + 0.5 * smoothstep(0.004 + e, 0.004, abs(R - 2.50)) * min(1.0, 0.012 / e);
            float mark = smoothstep(0.03 + turn, 0.03, abs(fract(a * 72.0) - 0.5)) * step(turn, 0.6) * smoothstep(2.50, 2.50 + e, R) * smoothstep(2.72, 2.72 - e, R);
            float brushed = 0.75 + 0.5 * texture2D(uClouds, vec2(R * 2.3, a * 3.0)).g;
            float gather = pow(clamp(0.52 + 0.62 * wave.z, 0.0, 1.3), 3.0) * 3.4;
            float near = exp(-dot2((b - vec2(0.0, -1.4)) * vec2(0.24, 0.24)));
            float plate = mix(0.42, 1.0, smoothstep(2.72 + e, 2.72 - e, R));
            vec3 here = 2.6 * vec3(0.0036, 0.0044, 0.0058) + vec3(0.0105, 0.0006, 0.0004) * uTail * exp(-dot2((b - vec2(0.0, -2.9)) * vec2(0.8, 1.1)));
            below = here * (plate * brushed * (0.3 + 0.7 * gather) + (groove + mark * 0.35) * 1.3) * near * uSound * (1.0 - f);
          }
          // and each lamp's long streak towards whoever looks
          float streak = 0.0;
          if (cameraPosition.z > 1.95) for (int k = 0; k < 4; k++) {
            vec2 l = vec2((k < 2 ? 1.0 : -1.0) * (k == 0 || k == 2 ? 0.5625 : 0.6925), 1.85), t = cameraPosition.xz - l; float n = length(t); t /= n;
            float along = dot(g - l, t) / n, off = abs(dot(g - l, vec2(-t.y, t.x)));
            float w = 0.03 + 0.045 * along * n * 0.5, best = along - 0.64 / (0.64 + cameraPosition.y);
            streak += exp(-off * off / (w * w)) * exp(-best * best / (best < 0.0 ? 0.09 : 0.03)) * smoothstep(0.02, 0.16, along) * smoothstep(0.35, 0.85, t.y);
          }
          vec3 lamps = vec3(0.30, 0.46, 0.85) * streak * 0.1 * (0.82 + 0.36 * texture2D(uClouds, g / vec2(1.9, 3.5)).g);
          // (and the tail lights', red, trembling with the sound)
          if (uTail > 0.0 && cameraPosition.z < -1.0) {
            // how near the look, thrown back by the water here, passes by each of them
            vec3 r = reflect(i, normalize(vec3(-w.x * 0.2, 1.0, -w.y * 0.2)));
            for (int k = 0; k < 2; k++) {
              vec3 to = vec3(k == 0 ? 0.6 : -0.6, 0.865, -2.38) - vSpot; float n = max(dot(to, r), 0.0);
              vec3 by = (to - r * n) * vec3(0.55, mix(0.36, 0.75, min(1.0, uSound)), 0.5); float d = dot(by, by), size = 0.007 + 0.0022 * n;
              lamps += vec3(0.95, 0.04, 0.025) * (exp(-d / size) * 0.34 + exp(-d / (size * 7.0)) * 0.05) * uTail * step(0.001, n) * smoothstep(-2.3, -2.7, g.y);
            }
          }
          vec3 wide = (mirrored * 1.5 + lamps + up) * f * mix(0.45, 1.0, wet) * uClear;
          float under = smoothstep(-0.25, 0.7, length(max(abs(g - vec2(0.0, -0.05)) - vec2(0.62, 1.95), 0.0))); wide += below * mix(0.25, 1.0, under) * uClear;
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
  const smoke = threads(shared.uAir, clouds);   // (on a wide screen it begins nearer to the car, clear of the words)
  scene.add(smoke);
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
    const lit = all('screen', { picture: new THREE.MeshBasicMaterial({ map, toneMapped: false }) });
    put(new THREE.PlaneGeometry(w, h), lit.picture, 0.0012).name = 'picture';
    // (facing the back of the car)
    screen.position.copy(DISPLAY.at); screen.rotation.set(-DISPLAY.lean, Math.PI - DISPLAY.turn, 0, 'YXZ');
    scene.add(screen);
  }

  let released = false;
  // At either end, where the camera is slow, a phone draws every pixel it has: the lamps and the
  // dials are as sharp as in the chapters' pictures, and not from the moment these take over.
  // (No more than four million: a large tablet has enough already.)
  const usual = () => Math.min(devicePixelRatio || 1, low ? (fine ? Math.max(1.75, Math.min(2.25, Math.sqrt(2.4e6 / (W * H)))) : 1.75) : 2);
  function sharpness() {
    const all = devicePixelRatio || 1;
    if (slow) return Math.min(all, low ? 1.75 : 2) * 0.7;
    return close && fine ? Math.max(usual(), Math.min(all, 3, Math.sqrt(4e6 / (W * H)))) : usual();
  }
  function resize() {
    released = false; way = null;
    W = Math.max(1, state.viewport.width); H = Math.max(1, state.viewport.height);
    dpr = sharpness();
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
    dirty = true; wake();
  }
  function approach(t) {
    if (!way) survey();
    const u = moment(t); close = u > (close ? 0.83 : 0.86) || u < (close ? 0.07 : 0.05);
    if (Math.abs(sharpness() - dpr) > 0.01) { dpr = sharpness(); renderer.setPixelRatio(dpr); dirty = true; }
  }
  // The camera has stopped, and nothing changes any more until the chapter takes over.
  function still(t) {
    if (!way.rest) {
      const end = way.soft[N]; let i = N;
      while (i > 0.95 * N && way.soft[i - 1].every((v, c) => Math.abs(v - end[c]) < (c > 6 ? 0.01 : 1e-5))) i--;
      way.rest = Math.max(i / N, 0.992);
    }
    return moment(t) >= way.rest;
  }
  function draw(t, place, aim) {        // (aim: another camera, for trying out places)
    if (!state.source || !state.target) return;
    if (!way) survey();
    const u = place ?? moment(t);
    pose(u); aim?.(camera); light(u); reflect(u);
    renderer.render(scene, camera);
    // What is drawn is added to the page, like the chapters' pictures are (their black is the page's
    // own dark): the colours stay, their cover is taken away.
    const gl = renderer.getContext();
    gl.colorMask(false, false, false, true); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.colorMask(true, true, true, true);
    renderer.state.reset(); renderer.setClearColor(0x000000, 0);
  }

  // The camera follows the scroll with a little weight, so a mouse wheel's steps don't show.
  // A jump (a link, the dial) is not followed: it is simply there.
  let late = 0, frames = 0, span = 0, pace = 0, doubt = '', judging = false, saving = -1e9, drawn = 0, rate = 0, timed = 0;
  const gaps = [];
  // A device that can't keep up draws fewer pixels, once and for good. But a phone saving its
  // battery shows 30 pictures a second whatever is drawn, and keeps its sharpness. So when the
  // pictures came late, a few with nothing drawn are timed at the next rest: late as well, it is
  // the phone's own pace.
  function judge() {
    if (judging) return;
    judging = true;
    const pauses = []; let was = 0;
    const tick = (now) => {
      if (raf || !active || disposed) { judging = false; return; }   // (moving again: at the next rest)
      if (was) pauses.push(now - was);
      was = now;
      if (pauses.length < 9) { requestAnimationFrame(tick); return; }
      const which = doubt; judging = false; doubt = '';
      if (pauses.sort((a, b) => a - b)[4] < 26) { fine = false; if (which !== 'close') slow = 1; resize(); } else saving = now;
      if (alive()) wake();
    };
    requestAnimationFrame(tick);
  }
  const alive = () => sound > 0.004 || sweep > 0.004 || (shared.uOn.value.y > 0.004 && shared.uLand.value.x > 0.001 && shared.uLand.value.w < 0.999);
  function frame(now) {
    raf = 0;
    if (!active || !built || disposed) return;
    const was = last, gap = was ? now - was : 16, dt = Math.min(64, gap || 16); last = now;
    // (how many pictures a second this device draws, in the middle of the last ones; said only where
    // it is one of a screen's usual speeds, and where hardly one was missed)
    if (was && gap > 2) {
      gaps.push(gap); if (gaps.length > 90) gaps.shift();
      if (gaps.length > 45 && now - timed > 1000) {
        timed = now; const r = 1000 / [...gaps].sort((a, b) => a - b)[gaps.length >> 1], mean = gaps.length * 1000 / gaps.reduce((a, b) => a + b);
        rate = [60, 75, 80, 90, 120, 144].find((x) => Math.abs(r / x - 1) < 0.05 && mean > 0.95 * x) || 0;
      }
    }
    // (over some time, not some number of pictures: the slowest device shows the fewest)
    if (!slow) { frames++; span += gap; if (gap > 30) late++; if (span > 700 && frames > 5) { if (late > frames / 2) doubt ||= dpr > Math.min(devicePixelRatio || 1, low ? 1.75 : 2) + 0.01 ? 'close' : 'all'; frames = late = span = 0; } }
    // a spring that never swings: it gathers speed and lets it go again, with no jerk at either
    const goal = state.progress, w = 15, h = dt / 1000, x = q - goal, e = Math.exp(-w * h), c = (pace + w * x) * h;
    let next = goal + (x + c) * e;
    pace = (pace - w * c) * e;
    if (Math.abs(x) > 0.5 || (next - goal) * x <= 0 || (Math.abs(next - goal) < 0.0004 && Math.abs(pace) < 0.02)) { next = goal; pace = 0; }
    const moved = next !== q; q = next;
    approach(q);
    // (what moves by itself goes on while the page rests: the light over the paint, the water, the wind, the land)
    const heard = alive();
    if (heard) { clock += dt / 1000; blown += dt / 1000 * wind(moment(q)) / 34; travelled += dt / 1000 * speed(moment(q)) / 72; }
    if (moved || dirty || heard) {
      if (dirty || heard || !still(q) || !still(drawn)) { dirty = false; draw(q); drawn = q; }
      onFrame?.(q);
    }
    // (what moves by itself holds still for that moment)
    if (q !== state.progress || (alive() && !(doubt && !judging && now - saving > 20000))) raf = requestAnimationFrame(frame); else { last = 0; frames = late = span = 0; if (doubt) judge(); }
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
    const mic = all('mic', { steel: std(0xa9adb2, 0.24, 1), black: std(0x0a0a0b, 0.5) }); mic.steel.envMap = mic.black.envMap = room; mic.steel.envMapIntensity = 2.2;
    ear = microphone(mic.steel, mic.black); indoors.push(ear); scene.add(ear);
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
    // the place on the way that is shown; and the moment of the scroll a place is reached at
    get place() { if (!way) survey(); return moment(q); },
    when(u) { if (!way) survey(); let a = 0, b = 1; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; if (moment(m) < u) a = m; else b = m; } return (a + b) / 2; },
    moments: MOMENTS, wind,
    // how far each of the shader's layers has come, from the first (the triangles) to the last (the water)
    laid: (u) => [0, 1, 2, 3, 4].map((k) => smooth(LAID[0] + 0.009 * k + 0.012, LAID[1] + 0.0085 * k, u)),
    snap(t) { q = t; pace = 0; dirty = true; wake(); },
    setActive(on) { if (on === active) { if (on) wake(); return; } active = on; if (on) { if (released) resize(); dirty = true; last = 0; wake(); } else if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    // its screen-size buffers given back while another scene needs the room (js/scene-idle.js)
    release() { if (active || released) return; released = true; renderer.setSize(1, 1, false); },
    draw, stand(u) { if (!way) survey(); pose(u); light(u); }, scene, camera, screen, indoors, uniforms: shared, stats: () => ({ q, dpr, slow, rate, triangles: renderer.info.render.triangles, calls: renderer.info.render.calls }),
    dispose() {
      if (disposed) return; disposed = true;
      if (raf) cancelAnimationFrame(raf);
      scene.traverse((o) => { o.geometry?.dispose(); for (const m of [].concat(o.material || [])) { m.map?.dispose(); m.dispose(); } });
      pool.dispose(); shared.uSigns.value.dispose(); shared.uRelief.value.dispose(); clouds.dispose(); scene.environment?.dispose(); renderer.dispose(); renderer.forceContextLoss();
    },
  };
}
