/* The light in chapter 06's studio, worked out for every point of what stands in it (the wafer and its
 * layers, what is inside the headset): three soft boxes, given by where they hang and how large they
 * are. A polished thing mirrors them where they really are, so their shapes run over it as it moves;
 * a rough one spreads them; and lines finer than the light's own waves take it apart into its colours.
 *
 * Nothing here is a texture: it stays sharp however near the camera goes, and costs no memory.
 */
import * as THREE from 'three';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

// a light: its middle, half its width and half its height as directions (it shines along their
// cross product), and its colour times its power
export function makeStudio() {
  const list = () => [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0)];
  const U = {
    lC: { value: list() }, lU: { value: list() }, lV: { value: list() }, lE: { value: list() },
    uRoom: { value: 1 },
    uFade: { value: 0 },   // (0: a soft box is a little brighter in its middle; 1: it fades out towards its edges)
  };
  const wall = { uMid: { value: new THREE.Vector4(0, 0, 1, 1) }, uWall: { value: 0 }, uPx: { value: new THREE.Vector2(1, 1) } };
  const x = V(0, 0, 0), y = V(0, 0, 0), up = V(0, 1, 0), alt = V(0, 0, 1);
  const above = (d) => (Math.abs(d.y) > 0.98 ? alt : up);   // (what is up for a light that looks along d)
  return {
    U, wall, above,
    // light number i, at `at`, looking at `to`, w by h, turned by `roll`
    set(i, at, to, w, h, color, power, roll = 0) {
      const n = U.lC.value[i].copy(at), d = x.copy(to).sub(n).normalize();
      const side = y.crossVectors(above(d), d).normalize();
      const top = U.lV.value[i].crossVectors(d, side);
      const c = Math.cos(roll), s = Math.sin(roll);
      const sx = side.x * c + top.x * s, sy = side.y * c + top.y * s, sz = side.z * c + top.z * s;
      top.set(top.x * c - side.x * s, top.y * c - side.y * s, top.z * c - side.z * s).multiplyScalar(h / 2);
      U.lU.value[i].set(sx, sy, sz).multiplyScalar(w / 2);
      U.lE.value[i].set(color[0], color[1], color[2]).multiplyScalar(power);
    },
  };
}

// the wall far behind it all, with a breath of light on it: what is black stands out against it
export const WALL = /* glsl */ `
uniform vec4 uMid; uniform float uWall; uniform vec2 uPx;
vec3 wall() { vec2 d = (gl_FragCoord.xy / uPx * 2.0 - 1.0 - uMid.xy) * uMid.zw; return vec3(0.0160, 0.0172, 0.0205) * uWall * exp(-dot(d, d)); }
`;
export const STUDIO = /* glsl */ `
uniform vec3 lC[3], lU[3], lV[3], lE[3];
uniform float uRoom, uFade;
// how much of a light of half-width 1 is seen by a look that is w wide, x from its middle
float across(float x, float w) { vec2 q = clamp(vec2(1.0 - x, 1.0 + x) * 0.72 / w, -1.0, 1.0); q *= 1.5 - 0.5 * q * q; return 0.5 * (q.x + q.y); }
// what is mirrored of one light, from p along r, on a surface this rough
vec3 lamp(int i, vec3 p, vec3 r, vec2 rough) {
  vec3 n = cross(lU[i], lV[i]); float d = dot(r, n);
  if (d > -1e-9) return vec3(0.0);
  float t = dot(lC[i] - p, n) / d;
  if (t <= 0.0) return vec3(0.0);
  vec3 q = p + r * t - lC[i]; vec2 h = vec2(length(lU[i]), length(lV[i])), at = vec2(dot(q, lU[i]), dot(q, lV[i])) / (h * h);
  vec2 s = (rough * t + 0.006) / h; float d2 = dot(at, at);
  float a = across(at.x, s.x) * across(at.y, s.y) * mix(1.0 - 0.28 * min(1.0, d2 * 0.5), max(0.0, 1.0 - d2) * max(0.0, 1.0 - d2), uFade);
  return lE[i] * a;
}
// the room itself: next to nothing, a little more overhead
vec3 room(vec3 r) { return vec3(0.0100, 0.0104, 0.0112) * uRoom * (0.35 + 1.5 * smoothstep(-0.3, 1.0, r.y)); }
vec3 mirrored(vec3 p, vec3 r, vec2 rough) { return lamp(0, p, r, rough) + lamp(1, p, r, rough) + lamp(2, p, r, rough) + room(r); }
// what falls on a matt surface from one light (the exact share of its view the light's four corners enclose)
// (one side of it: the angle over its sine, by a fit; Heitz and Hill's)
float side_(vec3 a, vec3 b, vec3 n) {
  float x = dot(a, b), y = abs(x), v = (0.8543985 + (0.4965155 + 0.0145206 * y) * y) / (3.4175940 + (4.1616724 + y) * y);
  return dot(n, cross(a, b)) * (x > 0.0 ? v : 0.5 * inversesqrt(max(1.0 - x * x, 1e-7)) - v);
}
float falls(int i, vec3 p, vec3 n) {
  if (dot(lE[i], vec3(1.0)) < 1e-4) return 0.0;
  vec3 c = lC[i] - p; if (dot(c, cross(lU[i], lV[i])) > 0.0) return 0.0;
  vec3 a = normalize(c - lU[i] - lV[i]), b = normalize(c + lU[i] - lV[i]), d = normalize(c + lU[i] + lV[i]), e = normalize(c - lU[i] + lV[i]);
  return max(0.0, side_(b, a, n) + side_(d, b, n) + side_(e, d, n) + side_(a, e, n));
}
float hash1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
`;
// the colours fine lines send back (needs STUDIO; ORDERS: how many times over, LAMPS: of how many lights)
export const RAINBOW = /* glsl */ `
vec3 hump(vec3 x, vec3 y) { return clamp(1.0 - x * x - y, 0.0, 1.0); }
vec3 colour(float l) {   // (of light with waves this long, in thousandths of a millimetre)
  float w = clamp((l - 0.395) / 0.31, 0.0, 1.0);
  return hump(vec3(3.546, 2.932, 2.416) * (w - vec3(0.695, 0.492, 0.277)), vec3(0.023, 0.152, 0.526)) + hump(vec3(3.903, 3.212, 3.966) * (w - vec3(0.117, 0.868, 0.661)), vec3(0.849, 0.884, 0.739));
}
// lines side by side along g, d thousandths of a millimetre apart, seen in light i
vec3 rainbow(int i, vec3 p, vec3 n, vec3 v, vec3 g, vec3 k, float d) {
  vec3 a = lC[i] - p, ax = dot(lV[i], lV[i]) > dot(lU[i], lU[i]) ? lV[i] : lU[i], wd = dot(lV[i], lV[i]) > dot(lU[i], lU[i]) ? lU[i] : lV[i];
  float vk = dot(v, k), bk = dot(ax, k), ak = dot(a, k), len = length(a), t = 0.0;
  // (where on it the light comes from. Of one that lies along the lines, all of it at once: then its colours run into each other, to white)
  float soft = bk / (bk * bk + 0.012), all = 0.09 * abs(dot(ax, g)) / (abs(bk) + 0.09);
  for (int j = 0; j < 2; j++) { t = clamp((-vk * len - ak) * soft, -1.0, 1.0); len = length(a + ax * t); }
  vec3 l = (a + ax * t) / len; float off = dot(l + v, k), u = abs(dot(l + v, g)), c = max(0.0, dot(l, n));
  vec3 s = vec3(0.0); float wide = length(wd) / len;
  for (int m = 1; m <= ORDERS; m++) {
    float q = d / float(m), z = wide * q * 0.5, w = z + all * q / len, x = u * q;
    vec3 white = vec3(0.42) * max(0.0, min(x + w, 0.705) - max(x - w, 0.395)) / w;
    s += mix(colour(x - z) + colour(x + z), white, smoothstep(0.05, 0.25, w - z)) * (m == 1 ? 0.5 : 0.24);
  }
  return lE[i] * s * exp(-off * off * 26.0) * c;
}
`;
