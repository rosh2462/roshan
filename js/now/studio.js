/* The light in chapter 06's studio, worked out for every point of what stands in it (the wafer, its
 * machine, what is inside the headset): three soft boxes, given by where they hang and how large they
 * are. A polished thing mirrors them where they really are, so their shapes run over it as it moves;
 * a rough one spreads them; and the machine's column and head keep their share of them away.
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
    // the machine's head, carriage and column, as three round bars (their ends, and how thick they are)
    bA: { value: list() }, bB: { value: list() }, bR: { value: V(0, 0, 0) },
    uRoom: { value: 1 },
  };
  const wall = { uMid: { value: new THREE.Vector4(0, 0, 1, 1) }, uWall: { value: 0 }, uPx: { value: new THREE.Vector2(1, 1) } };
  const x = V(0, 0, 0), y = V(0, 0, 0), up = V(0, 1, 0), alt = V(0, 0, 1);
  return {
    U, wall,
    // light number i, at `at`, looking at `to`, w by h, turned by `roll`
    set(i, at, to, w, h, color, power, roll = 0) {
      const n = U.lC.value[i].copy(at), d = x.copy(to).sub(n).normalize();
      const side = y.crossVectors(Math.abs(d.y) > 0.98 ? alt : up, d).normalize();
      const top = U.lV.value[i].crossVectors(d, side);
      const c = Math.cos(roll), s = Math.sin(roll);
      const sx = side.x * c + top.x * s, sy = side.y * c + top.y * s, sz = side.z * c + top.z * s;
      top.set(top.x * c - side.x * s, top.y * c - side.y * s, top.z * c - side.z * s).multiplyScalar(h / 2);
      U.lU.value[i].set(sx, sy, sz).multiplyScalar(w / 2);
      U.lE.value[i].set(color[0], color[1], color[2]).multiplyScalar(power);
    },
    bar(i, a, b, r) { U.bA.value[i].copy(a); U.bB.value[i].copy(b); U.bR.value.setComponent(i, r); },
  };
}

// the wall far behind it all, with a breath of light on it: what is black stands out against it
export const WALL = /* glsl */ `
uniform vec4 uMid; uniform float uWall; uniform vec2 uPx;
vec3 wall() { vec2 d = (gl_FragCoord.xy / uPx * 2.0 - 1.0 - uMid.xy) * uMid.zw; return vec3(0.0160, 0.0172, 0.0205) * uWall * exp(-dot(d, d)); }
`;
export const STUDIO = /* glsl */ `
uniform vec3 lC[3], lU[3], lV[3], lE[3], bA[3], bB[3], bR;
uniform float uRoom;
// how much of a light of half-width 1 is seen by a look that is w wide, x from its middle
float across(float x, float w) { vec2 q = clamp(vec2(1.0 - x, 1.0 + x) * 0.72 / w, -1.0, 1.0); q *= 1.5 - 0.5 * q * q; return 0.5 * (q.x + q.y); }
// what is mirrored of one light, from p along r, on a surface this rough
vec3 lamp(int i, vec3 p, vec3 r, vec2 rough) {
  vec3 n = cross(lU[i], lV[i]); float d = dot(r, n);
  if (d > -1e-9) return vec3(0.0);
  float t = dot(lC[i] - p, n) / d;
  if (t <= 0.0) return vec3(0.0);
  vec3 q = p + r * t - lC[i]; vec2 h = vec2(length(lU[i]), length(lV[i])), at = vec2(dot(q, lU[i]), dot(q, lV[i])) / (h * h);
  vec2 s = (rough * t + 0.006) / h;
  // (a soft box is a little brighter in its middle)
  float a = across(at.x, s.x) * across(at.y, s.y) * (1.0 - 0.28 * min(1.0, dot(at, at) * 0.5));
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
// how much of a look from o along d (which opens by k) one of the machine's bars covers; and how far away
float bar(vec3 o, vec3 d, int i, float r, float k, out float t) {
  vec3 ba = bB[i] - bA[i], oa = o - bA[i]; float oad = dot(oa, d), dba = dot(d, ba), l = dot(ba, ba), oba = dot(oa, ba);
  float h = clamp((oba - oad * dba) / max(l - dba * dba, 1e-7), 0.0, 1.0);
  vec3 q = bA[i] + ba * h; t = dot(q - o, d);
  if (t <= 0.0) return 0.0;
  float w = k * t + 0.0004; return smoothstep(r + w, r - w, length(o + d * t - q)) * min(1.0, r / w * 1.2);
}
float barred(vec3 o, vec3 d, float k) {
  float t, c = bar(o, d, 0, bR.x, k, t);
  c = max(c, bar(o, d, 1, bR.y, k, t));
  return max(c, bar(o, d, 2, bR.z, k, t));
}
float hash1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
`;
