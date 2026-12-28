/* The land on the car's own display (js/bmw/drive.js): a valley at night with one road through it,
 * drawn live, the way such a display draws its map. There is no model of it: for every pixel, a ray
 * is followed over a small field of heights until it meets the ground.
 *
 * It grows out of what was there before. The line of the sound becomes the ridge of the farthest
 * mountains; the land comes up below it, in large flat triangles first, and the detail runs ahead
 * along the road. In the end it all lies down again, to the one red line the Bosch picture has. */
import * as THREE from 'three';

// The field of heights: ridges, with smaller ones on their sides. (It repeats, with no seam.)
export function relief() {
  const n = 256, data = new Uint16Array(n * n);
  const noise = (cells, seed) => {
    const table = Float32Array.from({ length: cells * cells }, (_, i) => { const v = Math.sin((i % cells) * 127.1 + Math.floor(i / cells) * 311.7 + seed * 74.7) * 43758.5453; return v - Math.floor(v); });
    return (x, y) => {
      const u = x * cells / n, v = y * cells / n, i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j;
      const a = f * f * f * (f * (f * 6 - 15) + 10), b = g * g * g * (g * (g * 6 - 15) + 10), i1 = (i + 1) % cells, j1 = (j + 1) % cells;
      const top = table[j * cells + i] * (1 - a) + table[j * cells + i1] * a, low = table[j1 * cells + i] * (1 - a) + table[j1 * cells + i1] * a;
      return top * (1 - b) + low * b;
    };
  };
  const layers = [5, 11, 23, 47, 91].map((cells, i) => noise(cells, i + 1));
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let sum = 0, size = 0.5, before = 1;
    for (const l of layers) { const r = 1 - Math.abs(2 * l(x, y) - 1), ridge = r * r; sum += ridge * size * before; before = Math.min(1, ridge * 1.6); size *= 0.48; }
    data[y * n + x] = THREE.DataUtils.toHalfFloat(sum);
  }
  const t = new THREE.DataTexture(data, n, n, THREE.RedFormat, THREE.HalfFloatType);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}

export const LAND = `
uniform vec4 uLand; uniform sampler2D uRelief;   // (uLand: how far it has come up; how far ahead it has its detail; how far we have come; how far it lies flat again)
const float HORIZON = 0.42;
float bend(float z) { return 0.85 * sin(z * 0.21) + 0.45 * sin(z * 0.47 + 1.0); }
float height(vec2 p) {
  float off = abs(p.x - bend(p.y)), a = textureLod(uRelief, p / 21.0, 0.0).r, b = textureLod(uRelief, p / 5.7 + 0.37, 0.0).r;
  b = mix(0.35, b, exp(-0.09 * max(0.0, p.y - uLand.z - 3.0)));   // (far off, no finer than a pixel shows)
  return (a * 3.1 + b * 0.55 * (0.3 + a)) * smoothstep(0.1, 5.2, off) + 0.03 * b;
}
// (in large triangles: the height at their corners, and flat in between)
float rough_(vec2 p) {
  const float C = 0.85; vec2 g = floor(p / C), f = p / C - g; float d = height((g + vec2(1.0, 0.0)) * C), e = height((g + vec2(0.0, 1.0)) * C);
  return f.x + f.y < 1.0 ? mix(mix(height(g * C), d, f.x / max(1e-4, 1.0 - f.y)), e, f.y) : mix(mix(height((g + 1.0) * C), e, (1.0 - f.x) / max(1e-4, f.y)), d, 1.0 - f.y);
}
float ground(vec2 p) { return (p.y - uLand.z > uLand.y ? rough_(p) : height(p)) * uLand.x * (1.0 - uLand.w); }
// (its colour; and how much of the pixel it covers)
vec4 land(vec2 uv, float px) {
  float z0 = uLand.z; vec3 o = vec3(bend(z0 + 0.6), 0.62, z0);
  float turn = (bend(z0 + 4.2) - o.x) / 4.2 * 0.8;
  vec3 d = normalize(vec3((uv.x - 0.5) * 1.859 * 1.12, (uv.y - HORIZON) * 1.12, 1.0)); d = vec3(d.x + d.z * turn, d.y, d.z - d.x * turn); d /= length(d);
  float t = 0.35, was = 0.35, gap = 1.0, near = 1e3; bool hit = false;
  for (int k = 0; k < 64; k++) {
    vec3 p = o + d * t; gap = p.y - ground(p.xz); near = min(near, gap / t);
    if (gap < 0.0) { hit = true; break; }
    was = t; t += max(0.024 * t, gap * 0.42); if (t > 34.0) break;
  }
  if (!hit) return vec4(vec3(0.016, 0.022, 0.036), 1.0 - smoothstep(0.0, px * 1.3, near));   // (a ridge's edge, softly)
  for (int k = 0; k < 6; k++) { float m = 0.5 * (was + t); vec3 p = o + d * m; if (p.y < ground(p.xz)) t = m; else was = m; }
  vec3 p = o + d * t; float e = 0.03 + 0.013 * t; bool plain = p.z - uLand.z > uLand.y;
  vec3 n; if (plain) e = 0.02;
  float h = ground(p.xz);
  if (plain) { vec2 c = (floor(p.xz / 0.85) + (fract(p.x / 0.85) + fract(p.z / 0.85) < 1.0 ? 0.3 : 0.7)) * 0.85; n = normalize(vec3(ground(c - vec2(e, 0.0)) - ground(c + vec2(e, 0.0)), 2.0 * e, ground(c - vec2(0.0, e)) - ground(c + vec2(0.0, e)))); }
  else n = normalize(vec3(ground(p.xz - vec2(e, 0.0)) - ground(p.xz + vec2(e, 0.0)), 2.0 * e, ground(p.xz - vec2(0.0, e)) - ground(p.xz + vec2(0.0, e))));
  // the moon, low ahead on the left; the sky; and darkness in the folds
  float moon = max(0.0, dot(n, normalize(vec3(-0.72, 0.42, 0.50)))), sky = 0.5 + 0.5 * n.y, wide = ground(p.xz + n.xz * 0.5) - h;
  float open = clamp(1.0 - 0.55 * max(0.0, wide), 0.25, 1.0);
  vec3 c = vec3(0.17, 0.19, 0.225) * (0.13 * sky * sky * open + 1.9 * moon * moon * open);
  float edge = pow(1.0 - abs(dot(n, d)), 3.0); c += vec3(0.05, 0.065, 0.09) * edge * open;
  // the road: the red of the light along the dashboard, and what it throws on the ground beside it
  float off = abs(p.x - bend(p.z)) , w = t * px * 1.6;
  float line = smoothstep(0.026 + w, max(0.0, 0.026 - w * 0.3), off) * min(1.0, 0.05 / max(w, 0.001)), ahead = smoothstep(uLand.y + 0.4, uLand.y - 0.4, p.z - uLand.z);
  c += (vec3(1.0, 0.05, 0.03) * line * 1.1 + vec3(0.6, 0.02, 0.012) * exp(-off * 5.5) * 0.30 + vec3(1.0, 0.35, 0.25) * line * line * 0.25) * ahead;
  float air = exp(-0.052 * t); c = mix(vec3(0.016, 0.022, 0.036), c, air);
  return vec4(c, 1.0);
}`;
