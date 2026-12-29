/* The AI character, on the car's own display (js/bmw/drive.js): somebody asks it something, and it
 * answers. The words come one after the other, as they are said; below them is the voice itself,
 * a line that swings with it, white while it listens and red, like the light along the dashboard,
 * while it speaks. Then it falls silent, and what is left is the red line of the Bosch picture. */
import * as THREE from 'three';

// What is said. (As long as the display is wide, and no longer: it is read on a phone.)
const SAID = [['What am I hearing?', 'The wind, at 120 km/h.'], ['Who built you?', 'Roshan did.']];
const clamp = (v) => Math.min(1, Math.max(0, v));

// All of it as one picture, a page for each question and its answer: the question in red, the answer
// in green. And where across the display each of the words ends, for writing them one by one.
export function words() {
  const c = document.createElement('canvas'), W = 1280, H = 689; c.width = W; c.height = H * SAID.length;
  const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, W, c.height);
  x.textBaseline = 'alphabetic'; x.textAlign = 'left'; x.globalCompositeOperation = 'lighter';
  const ends = SAID.map((pair, page) => pair.map((line, k) => {
    x.font = `${k ? 600 : 500} ${k ? 104 : 70}px 'Space Grotesk', 'Inter', sans-serif`; x.fillStyle = k ? '#0f0' : '#f00';
    const from = (W - x.measureText(line).width) / 2; x.fillText(line, from, page * H + (k ? 352 : 196));
    return [from, ...line.split(' ').map((_, i, all) => from + x.measureText(all.slice(0, i + 1).join(' ')).width + (i < all.length - 1 ? 12 : 42))]   // (past its last letter by as much as the edge below is soft)
     .map((v) => v / W);
  }));
  const map = new THREE.CanvasTexture(c); map.anisotropy = 4;
  // how far across the display a line is written, once this much of it is said
  const written = (page, k, said) => { const at = ends[page][k], n = clamp(said) * (at.length - 1), i = Math.min(at.length - 2, Math.floor(n)), f = n - i; return said <= 0 ? -1 : at[i] + (at[i + 1] - at[i]) * f * f * (3 - 2 * f); };
  return { map, written };
}

export const VOICE = `
uniform vec4 uSaid[${SAID.length}]; uniform sampler2D uWords;   // (uSaid, for each question: how far across the display it is written, and its answer; how far both have gone, up and out of the display)
const float LINE = 0.291;   // (where the line in the Bosch picture is)
// (one of the voice's strands: its height at x; and a stroke along it, as thick wherever it goes)
float strand(float x, float k) {
  float t = uVoice.y, on = smoothstep(0.02, 0.5, x) * smoothstep(0.98, 0.5, x);
  float swing = sin(x * (13.0 + 3.7 * k) - t * (5.2 + 0.9 * k) + k * 1.7) * (0.62 + 0.38 * sin(x * 5.3 + t * (1.7 + 0.35 * k) + k * 2.9));
  return LINE + uVoice.x * on * on * (0.19 - 0.034 * k) * swing;
}
float stroke(float y, float at, float slope, float w) { float d = abs(y - at) / sqrt(1.0 + slope * slope), a = max(fwidth(y), 0.0012); return smoothstep(w + a, w - a, d) * min(1.0, w / a + 0.35); }
vec3 shown_(vec2 uv) {
  vec3 pale = mix(vec3(0.60, 0.68, 0.84), vec3(1.0, 0.055, 0.03), uVoice.z);
  vec2 from = uv - vec2(0.5, LINE); from.x *= 0.62;
  vec3 c = vec3(0.012, 0.014, 0.019) * (1.0 - uVoice.w) + pale * exp(-dot(from, from) * 26.0) * 0.16 * uVoice.x;
  for (int k = 4; k >= 0; k--) {
    float n = float(k), y = strand(uv.x, n), slope = (strand(uv.x + 0.003, n) - y) / 0.003 / 1.859, there = k == 0 ? 1.0 : smoothstep(0.0, 0.12, uVoice.x) * (0.62 - 0.11 * n);
    float d = abs(uv.y - y) / sqrt(1.0 + slope * slope);
    c += pale * (stroke(uv.y, y, slope, k == 0 ? 0.004 : 0.0026) + exp(-d / 0.014) * 0.34 * smoothstep(0.0, 0.2, uVoice.x)) * there;
    if (k == 0) c += vec3(0.75, 0.62, 0.62) * stroke(uv.y, y, slope, 0.0022) * smoothstep(0.05, 0.4, uVoice.x);
  }
  vec2 dx = dFdx(uv) * vec2(0.7, ${(0.7 / SAID.length).toFixed(3)}), dy = dFdy(uv) * vec2(0.7, ${(0.7 / SAID.length).toFixed(3)});   // (a little sharper than usual)
  for (int k = 0; k < ${SAID.length}; k++) {
    vec4 s = uSaid[k]; if (s.x < 0.0 || s.z > 0.999) continue;
    float y = uv.y - 0.72 * s.z; if (y < 0.36) continue;
    vec2 at = vec2(uv.x, (y + float(${SAID.length - 1} - k)) / ${SAID.length}.0);
    vec2 w = textureGrad(uWords, at, dx, dy).rg;
    w *= vec2(smoothstep(s.x, s.x - 0.03, uv.x), smoothstep(s.y, s.y - 0.03, uv.x)) * smoothstep(0.985, 0.955, uv.y);
    c += vec3(0.66, 0.70, 0.78) * w.x + vec3(0.95, 0.96, 1.0) * w.y;
  }
  return c;
}`;
