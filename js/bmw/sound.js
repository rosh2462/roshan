/* The sound at the driver's ear (js/bmw/drive.js): the measuring microphone that stands where the
 * driver's ear would be, and what it hears, as two lines on the car's display. */
import * as THREE from 'three';
import { LAND } from './road.js';

// The microphone: half an inch thick, as they are; its top is where the ear would be.
export const EAR = [0.218, 1.15, -0.50];
export function microphone(steel, black) {
  const group = new THREE.Group(), R = 0.00635;
  const tag = (g, dark = 0) => { g.setAttribute('_part', new THREE.Float32BufferAttribute(new Array(g.attributes.position.count).fill(0).flatMap(() => [0, dark]), 2)); return g; };
  // from its top down: [radius, height], in millimetres. Small bevels, so that its edges catch the light
  const turned = (list) => tag(new THREE.LatheGeometry(list.map(([r, y]) => new THREE.Vector2(r / 1000, y / 1000)), 72));
  const body = turned([[0, 0], [5.0, 0], [6.0, -0.35], [6.6, -1.2], [6.6, -9.6], [6.45, -9.9], [5.9, -10.0], [5.9, -10.7], [6.35, -10.9], [6.35, -15.4], [6.1, -15.7], [6.1, -16.5], [6.35, -16.8],
    [6.35, -84], [6.0, -85], [5.2, -86], [5.2, -89], [4.7, -90], [4.7, -98], [3.6, -100], [2.4, -112], [2.4, -114]].reverse());
  const mic = new THREE.Mesh(body, steel); group.add(mic);
  // the arm it stands on, bent round from the headrest, and the cable along it
  const path = new THREE.CatmullRomCurve3([[0, -0.108, 0], [0.0, -0.125, -0.001], [0.012, -0.145, -0.02], [0.05, -0.150, -0.06], [0.09, -0.150, -0.085], [0.13, -0.150, -0.09]].map((p) => new THREE.Vector3(...p)));
  group.add(new THREE.Mesh(tag(new THREE.TubeGeometry(path, 60, 0.0034, 14)), black));
  group.position.set(...EAR);
  return group;
}
// (its grid: slits round the cap and across its top, dark inside; a fine line of colour below it)
export const MIC_BASE = `
  {
    vec3 at = vHome - vec3(${EAR.map((v) => v.toFixed(4)).join(', ')}); float r = length(at.xz), a = atan(at.z, at.x), w;
    float turn = a / 6.2831853 * 26.0; w = fwidth(turn); w = w > 0.5 ? 0.06 : w;
    float slit = smoothstep(0.27 + w, 0.27 - w, abs(fract(turn) - 0.5)) * smoothstep(-0.0090, -0.0086, at.y) * smoothstep(-0.0018, -0.0022, at.y);
    float across = at.x / 0.0019; w = fwidth(across);
    float top = smoothstep(0.25 + w, 0.25 - w, abs(fract(across) - 0.5)) * smoothstep(0.0049, 0.0045, r) * step(-0.0006, at.y);
    float hole = max(slit, top), ring = smoothstep(0.0006, 0.0004, abs(at.y + 0.0205));
    diffuseColor.rgb = mix(mix(diffuseColor.rgb, vec3(0.05, 0.32, 0.95), ring), vec3(0.004), hole);
    metalnessFactor *= 1.0 - hole; roughnessFactor = mix(roughnessFactor, 0.9, hole);
  }
`;

/* What it hears, on the car's display: how loud it is from 50 to 120 km/h, as recorded in the wind
 * tunnel (a wide, pale track) and as the virtual microphone measures it (a fine blue line, which runs
 * along inside that track). Wind gets louder with about the third power of its speed, which gives the
 * lines their bend; the shape is only an example, and has no figures: they are not the study's. */
export const GRAPH = `${LAND}
uniform vec4 uRun; uniform sampler2D uSigns;   // (uRun: how far the run has got, 0..1; how much of the graph is on; how red the line is)
const float LINE = 0.291;   // (where the line in the Bosch picture is)
float loud(float x) { return 0.29 + 0.44 * log(1.0 + 1.4 * x) / 0.8755 + 0.012 * sin(x * 11.0 + 0.6) * sin(x * 5.0 + 1.0); }
// (as a ridge, later, it is as rough as a mountain's)
float virtual_(float x) { return loud(x) + 0.0045 * sin(x * 8.0 + 1.0) + (1.0 - uRun.y) * (0.0085 * sin(x * 23.0 + 0.95) * sin(x * 7.0 + 1.15) + 0.0055 * sin(x * 57.0 + 0.5) + 0.0035 * sin(x * 120.0)); }
float stroke(float y, float at, float slope, float w) { float d = abs(y - at) / sqrt(1.0 + slope * slope), a = max(fwidth(y), 0.0012); return smoothstep(w + a, w - a, d) * min(1.0, w / a + 0.35); }
// (what is on the display: that; later the land, with the line as its farthest ridge)
vec3 shown_(vec2 uv) {
  float x = (uv.x - 0.085) / 0.83, y = uv.y, inside = smoothstep(-0.002, 0.002, x) * smoothstep(1.002, 0.998, x), e = 0.004, only = uRun.y, px = fwidth(uv.y);
  vec3 c = vec3(0.012, 0.014, 0.019) + vec3(0.02, 0.026, 0.04) * exp(-dot(uv - vec2(0.5, 0.35), uv - vec2(0.5, 0.35)) * 5.0) * (1.0 - uLand.w);
  for (int k = 0; k < 4; k++) c += vec3(0.055, 0.06, 0.07) * stroke(y, 0.24 + 0.17 * float(k), 0.0, 0.0012) * inside * only;
  c += vec3(0.022, 0.034, 0.060) * exp(-abs(y - 0.40) * 5.0) * (1.0 - only) * (1.0 - uLand.w);   // (the sky, lightest above the land)
  float flat_ = uLand.w, far = clamp(x, -0.12, 1.12);
  float a = loud(x), b = mix(virtual_(far), LINE, flat_), sa = (loud(x + e) - a) / e / 0.83 / 1.859, sb = (virtual_(far + e) - virtual_(far)) / e / 0.83 / 1.859 * (1.0 - flat_);
  float all_ = mix(1.0, inside, only), gone = smoothstep(uRun.x + 0.002, uRun.x - 0.002, x) * inside * step(0.0005, uRun.x); gone = mix(1.0, gone, only);
  // (under the line that is being measured, a little of its light; as a ridge, a far mountain's side)
  c += vec3(0.03, 0.13, 0.36) * smoothstep(0.2, b, y) * step(y, b) * gone * 0.55 * only;
  float below = smoothstep(b + px, b - px, y);
  c = mix(c, vec3(0.020, 0.028, 0.045) * mix(0.5, 1.0, smoothstep(0.0, b, y)), below * (1.0 - only) * (1.0 - flat_));
  c = mix(c, vec3(0.62, 0.66, 0.73), stroke(y, a, sa, 0.0200) * inside * 0.50 * only);
  vec3 blue = mix(mix(vec3(0.16, 0.50, 1.0), vec3(0.20, 0.30, 0.46), (1.0 - only) * (1.0 - flat_)), vec3(1.0, 0.055, 0.03), uRun.z);
  c = mix(c, blue, stroke(y, b, sb, mix(0.0058, mix(0.0022, 0.004, flat_), 1.0 - only)) * gone);
  vec2 h = (uv - vec2(0.085 + 0.83 * uRun.x, virtual_(uRun.x))) * vec2(1.859, 1.0); float d = length(h);
  float on = smoothstep(0.0, 0.02, uRun.x) * only;
  c += (vec3(0.10, 0.34, 0.9) * exp(-d * d / 0.0035) * 0.8 + vec3(0.8, 0.92, 1.0) * smoothstep(0.017 + fwidth(d), 0.017 - fwidth(d), d)) * on;
  c += vec3(0.62, 0.66, 0.72) * texture2D(uSigns, uv).r * only;
  if (uLand.x > 0.001 && uLand.w < 0.999) { vec4 l = land(uv, px); c = mix(c, l.rgb, l.a * smoothstep(0.0, 0.12, uLand.x) * smoothstep(1.0, 0.8, uLand.w)); }
  return c;
}`;
// (its few signs)
export function signs() {
  const c = document.createElement('canvas'), W = 1024, H = 551; c.width = W; c.height = H;
  const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, W, H); x.fillStyle = '#fff';
  x.font = "500 72px 'Inter', sans-serif"; x.textBaseline = 'alphabetic';
  x.textAlign = 'left'; x.fillText('50', 87, 512); x.fillText('dB', 87, 100); x.textAlign = 'right'; x.fillText('120 km/h', 937, 512);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
}
