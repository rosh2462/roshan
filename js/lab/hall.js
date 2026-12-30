import * as THREE from 'three';
import { clamp01, lerp, seg, smooth, track, hash } from './timeline.js';

/* From the lab's monitor into Creative works, in one flight.
 *
 * A second scene in the lab's own renderer, seen by the lab's own camera. It lies behind the glass
 * of the selected monitor: until the camera has passed that glass, nothing outside it is drawn
 * (`portal`), so the picture on the monitor is this very place, and there is nothing to change over
 * to on the way in. First NeuroMaze's own room, with its ring of eight shards (the game's picture,
 * assets/works/neuromaze-room.webp, with the shards taken out of it and made as real shapes); in
 * the ring's middle, far away, three lights: the hall, where the three games stand lit on a
 * polished black floor.
 *
 *   fly    0 at the desk, 1 where the hall is looked at
 *   side   the camera's way along the games on an upright phone, 0 to 2 (elsewhere all are in view)
 *   lit    how much of the light is on each game
 *   drift  0 to 1: a last small step closer while the light goes from game to game
 *   round  0 to 1: where on its way along the games that light is
 *   fold   0 to 1: round the end of the row, until the three are one line of light
 *
 * Two parts move past the camera: the game's room, fixed to the glass (its measures are the lab's),
 * and the hall, whose place is worked out from the page: its panels lie exactly on the three cards
 * (`layout`). The hall comes nearer more slowly than the room goes by, so three small lights and a
 * walk of a few steps can be the same three things.
 *
 * All colours here are what the screen shows: the shaders do their own tone. They write 0 into the
 * picture's alpha, by which the lab's last pass (post.js) knows to leave them alone. */

const GLASS = { w: 1.0, h: 0.6 };              // the monitor's picture
const PANEL = { w: 0.5, h: 0.625, d: 0.03 };   // a game: 4 to 5
const RING = { z: -1.2, r: 0.32, back: -1.3 };   // (`back`: how deep its picture lies)
const BASE = 0.006;                            // the panels stand this much off the floor
const LINE = 0xfff3dc;                         // the line of light between the chapters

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
  uniform vec3 uShift;    // from the hall's measures to the glass's
  uniform sampler2D uRoom;
  uniform float uVeil;
  const vec3 NIGHT = vec3(0.00152, 0.00152, 0.00212);   // #050507
  void glass(vec3 p) {
    if (uPortal.w < 0.5) return;
    vec2 g = uEye.xy + (p.xy - uEye.xy) * (uEye.z / (uEye.z - p.z));
    if (abs(g.x) > uPortal.x || abs(g.y) > uPortal.y * uPortal.z) discard;
  }
  void portal(vec3 p) {
    if (uEye.z > ${RING.back.toFixed(2)} && p.z > ${(RING.back - 0.01).toFixed(2)}) discard;   // (the hall begins behind the ring)
    glass(p);
  }
  vec2 roomUv(vec2 p) { return vec2(0.5, 0.5) + p * vec2(${(370 / RING.r / 1920).toFixed(5)}, ${(370 / RING.r / 1080).toFixed(5)}); }
  // the ring's red light in the air between it and what is seen through it
  vec3 veil(vec3 p) {
    if (uVeil <= 0.001 || p.z > ${RING.back.toFixed(2)}) return vec3(0.0);
    vec2 q = uEye.xy + (p.xy - uEye.xy) * ((uEye.z - ${RING.back.toFixed(2)}) / (uEye.z - p.z));
    return texture2D(uRoom, roomUv(q)).rgb * uVeil * (1.0 - smoothstep(0.9, 1.1, length(q) / ${RING.r.toFixed(2)}));
  }
  // light as a lens and film would show it: the brightest parts go soft instead of flat
  vec3 film(vec3 c) { c = max(c, 0.0); return c * (1.0 + c * 0.16) / (1.0 + c * 0.86) * 1.02; }
  vec4 shown(vec3 c) { return vec4(film(c) + NIGHT, 0.0); }
`;
const OUT = /* glsl */ '#include <colorspace_fragment>';

// The hall's light, worked out at any point of it.
const HALL = /* glsl */ `
  uniform vec3 uX;         // the panels' middles
  uniform vec3 uCol[3];    // the light of each: its colour, by how much it is lit
  uniform vec3 uWarm;      // the hall's own lamp
  uniform vec3 uHome;      // the middle of the row, and how narrow it is
  uniform vec3 uRed;       // what is left of the ring's light, behind us
  uniform sampler2D uNoise;
  uniform vec4 uBall;
  uniform mat3 uTurn;
  uniform vec4 uWall;      // the curve the wall stands on: its middle (x, z), half its width, its depth
  uniform vec3 uBend;      // how far along the wall an angle of that curve is
  uniform vec2 uFoot;      // the lamps at its foot: how far out from the middle they are on; how bright
  const vec2 HALF = vec2(${PANEL.w / 2}, ${PANEL.h / 2});
  const float MID = ${(BASE + PANEL.h / 2).toFixed(4)};
  float outside(vec2 p, float x) { vec2 q = abs(p - vec2(x, MID)) - HALF; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0); }
  // what the back of one of the three gives to a point of the wall: close round it, wider, and up the ribs
  float halo(vec2 p, float x) {
    float d = max(outside(p, x), 0.0), up = max(outside(vec2(p.x, MID + (p.y - MID) * 0.36), x), 0.0);
    return exp(-d * 7.5) * 0.42 + exp(-d * 2.4) * 0.055 + exp(-up * 4.2) * 0.085;
  }
  vec3 halos(vec2 p) { return uCol[0] * halo(p, uX.x) + uCol[1] * halo(p, uX.y) + uCol[2] * halo(p, uX.z); }
  // and to one in front of them, facing n
  vec3 front(vec3 p, vec3 n) {
    vec3 c = vec3(0.0);
    for (int i = 0; i < 3; i++) {
      vec3 v = vec3(uX[i], MID, 0.0) - p;
      float r2 = dot(v, v) + 0.05;
      float r = sqrt(r2);
      c += uCol[i] * max(-v.z / r, 0.0) * max(dot(n, v) / r, 0.0) * 0.1 / r2;
    }
    return c;
  }
  const float RIB = 0.062;
  float along(float a) { float q = a * a; return a * (uBend.x + q * (uBend.y + q * uBend.z)); }
  // one lamp at the foot of every rib, in the colours of the games beside it
  vec3 footlight(float s, float y) {
    s = (floor(s / RIB) + 0.5) * RIB;
    float gone = uFoot.x - abs(s), on = smoothstep(0.0, 0.55, gone), first = exp(-pow((gone - 0.35) * 3.4, 2.0));
    vec3 tint = mix(mix(vec3(1.0, 0.40, 0.16), vec3(1.0, 0.05, 0.13), smoothstep(-0.05, -1.0, s)), vec3(0.30, 0.17, 1.0), smoothstep(0.05, 1.0, s));
    return tint * uFoot.y * (on + 1.2 * first) * (0.24 * exp(-y * 4.2) + 0.07 * exp(-y * 1.15));
  }
  // the ball, lit: the lamp above, the third game beside it, the dark floor below
  vec3 ballLight(vec3 p, vec3 n, vec3 view, float grain, float w) {
    vec3 o = uTurn * n;
    float a = abs(o.x), seam = min(min(a, abs(o.y)), abs(a - (0.42 + 0.62 * o.y * o.y * (1.0 - 0.25 * o.y * o.y))) * 0.8);
    float line = 1.0 - smoothstep(0.026 - w * 0.5, 0.026 + w * 0.5, seam);
    vec3 skin = mix(vec3(0.62, 0.155, 0.030) * grain, vec3(0.012), line), lamp = normalize(vec3(-0.35, 0.8, 0.5));
    vec3 c = skin * (uWarm * (0.10 + 1.5 * pow(max(dot(n, lamp), 0.0), 1.2)) + uCol[2] * (0.75 * max(dot(n, normalize(vec3(uX.z - p.x, 0.15, -p.z))), 0.0) + 0.05));
    c *= 0.30 + 0.70 * smoothstep(-0.9, 0.3, n.y);
    c += uWarm * 0.16 * pow(max(dot(n, normalize(lamp - view)), 0.0), 26.0) * (1.0 - line);
    return c + uCol[2] * 0.22 * pow(1.0 - max(dot(n, -view), 0.0), 3.0) * step(0.0, 0.4 - n.z);
  }
`;

/* The wall behind the games: a tall curve of upright ribs. */
const WALL = {
  vertex: /* glsl */ `
    attribute float aAlong;
    varying vec3 vP; varying vec3 vN; varying float vAlong;
    void main() { vP = position; vN = normal; vAlong = aAlong; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragment: /* glsl */ `
    varying vec3 vP; varying vec3 vN; varying float vAlong;
    void main() {
      portal(vP + uShift);
      float u = vAlong / RIB, w = fwidth(u);
      float f = fract(u) * 2.0 - 1.0, clear = 1.0 - smoothstep(0.25, 0.8, w);
      vec3 n = normalize(vN), along = normalize(cross(vec3(0.0, 1.0, 0.0), n));
      float bend = f * 0.93;
      vec3 rib = normalize(n * sqrt(1.0 - bend * bend) + along * bend);
      float groove = mix(0.72, pow(max(1.0 - f * f, 0.0) + w * 0.9, 0.42), clear);
      vec3 nn = normalize(mix(n, rib, clear));
      float grain = texture2D(uNoise, vec2(vAlong * 3.1, vP.y * 0.35)).r;
      // (light from the backs of the panels reaches a rib from the side they are on; and as the ribs
      // are lacquered, each of them mirrors it in one thin upright line, which wanders with the eye)
      vec3 c = vec3(0.0), eye = uEye - uShift - vP;
      vec2 to = normalize(eye.xz);
      float high = mix(0.3, 1.0, exp(-max(vP.y - 0.72, 0.0) * 2.6));   // (calmer above, where the title stands)
      for (int i = 0; i < 3; i++) {
        vec3 v = vec3(uX[i], MID, -0.02) - vP;
        float facing = 0.30 + 0.70 * max(dot(nn, normalize(v)), 0.0);
        float line = pow(max(dot(nn.xz, normalize(normalize(v.xz) + to)), 0.0), 220.0);
        c += uCol[i] * halo(vP.xy, uX[i]) * (facing + 2.6 * high * mix(0.09, line, clear)) * step(vP.z, 0.0);
      }
      c += front(vP, nn) * step(0.0, vP.z) * 2.0;
      vec3 foot = footlight(vAlong, vP.y);
      c += foot * (0.5 + 0.4 * max(dot(nn, n), 0.0) + 1.7 * high * mix(0.09, pow(max(dot(nn.xz, normalize(n.xz + to)), 0.0), 220.0), clear));
      // the lamp above washes down it
      c += uWarm * (0.25 + 0.75 * max(dot(nn, normalize(vec3(0.35, 0.55, 0.75))), 0.0)) * 0.045 * exp(-pow((vP.y - 1.75) * 1.0, 2.0)) * exp(-pow(vP.x - uHome.x, 2.0) * 0.45 * uHome.y);
      c += uRed * (0.25 + 0.75 * max(nn.z, 0.0)) * (0.012 + 0.05 * exp(-pow(vP.x - uHome.x, 2.0) * 0.35 * uHome.y - vP.y * vP.y * 0.5));
      c *= groove * (0.82 + 0.36 * grain);
      // where it meets the floor
      c *= 0.35 + 0.65 * smoothstep(0.0, 0.12, vP.y);
      c *= smoothstep(-0.55, 0.0, n.z);   // (its two ends are in the dark)
      gl_FragColor = shown(c + veil(vP + uShift));
      ${OUT}
    }`,
};

/* The floor: polished black stone. What stands on it is mirrored, sharp where it touches and
 * softer the further it is from the floor. */
const FLOOR = {
  vertex: /* glsl */ `
    varying vec3 vP;
    void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragment: /* glsl */ `
    uniform sampler2D uGames;
    uniform vec3 uLit;
    uniform float uEdge;
    uniform vec2 uEnd;   // the row's end (x), and how much of the line of light there is mirrored
    varying vec3 vP;
    // the pictures at one of their smaller sizes, without that size's own squares showing (four looks
    // between its points, weighed as a soft curve through them)
    vec3 even(vec2 at, int lod) {
      vec2 size = vec2(textureSize(uGames, lod)), p = at * size - 0.5, f = fract(p);
      vec2 a = f * (f * (3.0 - f) - 3.0) + 1.0, b = f * f * (3.0 * f - 6.0) + 4.0, d = f * f * f, l = a + b, h = 6.0 - l;
      vec2 n = (floor(p) - 0.5 + b / l) / size, m = (floor(p) + 1.5 + d / h) / size;
      return (l.y * (l.x * textureLod(uGames, n, float(lod)).rgb + h.x * textureLod(uGames, vec2(m.x, n.y), float(lod)).rgb)
        + h.y * (l.x * textureLod(uGames, vec2(n.x, m.y), float(lod)).rgb + h.x * textureLod(uGames, m, float(lod)).rgb)) / 36.0;
    }
    vec3 game(vec2 q, float blur) {   // the pictures, mirrored
      for (int i = 0; i < 3; i++) {
        vec2 u = (q - vec2(uX[i], MID)) / (2.0 * HALF) + 0.5;
        if (abs(u.x - 0.5) > 0.56 || abs(u.y - 0.5) > 0.72) continue;   // (none reaches its neighbour's place)
        vec2 at = vec2((float(i) + 0.5 + (u.x - 0.5) * ${(720 / 896).toFixed(5)}) / 3.0, 0.5 + (u.y - 0.5) * ${(900 / 1024).toFixed(5)});
        return mix(even(at, int(blur)), even(at, int(blur) + 1), fract(blur)) * uLit[i];
      }
      return vec3(0.0);
    }
    void main() {
      vec3 pf = vP + uShift;
      portal(pf);
      vec3 view = normalize(pf - uEye);
      float far = length(pf - uEye);
      vec4 n1 = texture2D(uNoise, vP.xz * 0.53), n2 = texture2D(uNoise, vP.xz * 2.3 + 0.37);
      vec2 lean = ((n1.gb - 0.5) * 0.010 + (n2.gb - 0.5) * 0.006) / (1.0 + far * 0.45);
      vec3 n = normalize(vec3(lean.x, 1.0, lean.y));
      vec3 r = reflect(view, n);
      r.y = max(r.y, 0.002);
      float facing = max(-view.y, 0.0);
      float mirror = 0.15 + 0.85 * pow(1.0 - facing, 5.0);
      mirror *= 0.86 + 0.28 * n1.r;
      vec3 c = vec3(0.0);
      // the wall in it: its ribs, and the lamps at its foot
      vec2 o = (vP.xz - uWall.xy) / uWall.zw, w = r.xz / uWall.zw;
      float ww = dot(w, w), ow = dot(o, w), tw = (-ow + sqrt(max(ow * ow - ww * (dot(o, o) - 1.0), 0.0))) / ww;
      vec2 hit = o + w * tw;
      vec3 pw = vP + r * tw;
      float s = along(atan(hit.x, -hit.y)), f = fract(s / RIB) * 2.0 - 1.0;
      float fine = fwidth(s) / RIB, clear = (1.0 - smoothstep(0.25, 0.8, fine)) * exp(-tw * 0.35);
      vec3 wall = (pw.z < 0.0 ? halos(pw.xy) * 0.8 : vec3(0.0)) + uWarm * 0.03 * exp(-pow((pw.y - 1.75) * 1.15, 2.0)) * exp(-pow(pw.x - uHome.x, 2.0) * 0.45 * uHome.y);
      wall += footlight(s, pw.y) * 0.85;
      wall *= mix(0.72, pow(max(1.0 - f * f, 0.0) + fine * 0.9, 0.42), clear) * smoothstep(0.55, 0.0, hit.y);
      c += wall * mirror * (0.4 + 0.6 * smoothstep(0.0, 0.1, pw.y));
      if (r.z < -0.02 && vP.z > 0.0) {
        float t = -vP.z / r.z;
        vec3 q = vP + r * t;
        float blur = clamp(log2(1.0 + t * 30.0 * (0.8 + 0.4 * n1.r)), 0.0, 5.0);
        float in3 = 0.0;
        for (int i = 0; i < 3; i++) in3 = max(in3, 1.0 - smoothstep(-0.006, 0.006 + t * 0.03, outside(q.xy, uX[i])));
        c = mix(c, vec3(0.0), in3) + game(q.xy, blur) * mirror * 1.15;
      }
      // the line of light at the row's end
      if (uEnd.y > 0.0 && r.x < -0.005 && vP.x > uEnd.x) {
        float t = (uEnd.x - vP.x) / r.x;
        vec3 q = vP + r * t;
        float side = abs(q.z + ${(PANEL.d / 2).toFixed(4)}), up = q.y - ${BASE.toFixed(3)}, wide = 0.0018 + t * 0.012 + fwidth(q.z) * 0.6;
        float body = (1.0 - smoothstep(${(PANEL.d / 2).toFixed(4)} - wide, ${(PANEL.d / 2).toFixed(4)} + wide, side)) * smoothstep(-0.004, 0.004, up) * (1.0 - smoothstep(-0.05 * t, 0.05 * t + 0.002, up - ${PANEL.h.toFixed(3)}));
        c = mix(c, vec3(1.0, 0.895, 0.716) * uEdge * (2.2 * 0.0018 / wide * exp(-pow(side / wide, 2.0)) + 0.05) * mirror * uEnd.y, body);
      }
      if (uEnd.y > 0.0) {   // (and its light on the stone)
        vec2 to = vP.xz - vec2(uEnd.x, ${(-PANEL.d / 2).toFixed(4)});
        c += vec3(1.0, 0.84, 0.63) * 0.011 * uEdge * uEnd.y * smoothstep(-0.02, 0.06, to.x) * exp(-length(to) * 2.6) * (0.7 + 0.6 * n2.r);
      }
      // the ball in it
      vec3 bc = uBall.xyz - vP;
      float along = dot(bc, r), rad = uBall.w, off = dot(bc, bc) - along * along;
      if (along > 0.0 && off < rad * rad * 1.2) {
        vec3 bp = vP + r * (along - sqrt(max(rad * rad - off, 0.0)));
        c = mix(c, ballLight(bp, normalize(bp - uBall.xyz), r, 1.0, 0.09) * mirror * 1.6, 1.0 - smoothstep(rad * rad * 0.88, rad * rad * 1.12, off));
      }
      float touch = length(vP.xz - uBall.xz) / rad;
      // light that the stone itself takes
      vec3 stone = vec3(0.0085, 0.0080, 0.0085) * (0.7 + 0.6 * n2.r);
      c += stone * (front(vP, vec3(0.0, 1.0, 0.0)) * 9.0 + halos(vec2(vP.x, 0.0)) * exp(-abs(vP.z) * 4.0) * 1.6 + uWarm * 0.35 * exp(-(pow(vP.x - uHome.x, 2.0) * uHome.y + vP.z * vP.z) * 0.25));
      c += uRed * (mirror * 0.05 * exp(-abs(vP.x - uHome.x) * 0.9) + 0.022 * (0.7 + 0.6 * n2.r) * exp(-length((vP - uEye + uShift).xz) * 0.8));
      c *= mix(1.0, smoothstep(0.1, 1.5, touch), step(touch, 1.5) * 0.85);
      c *= exp(-max(far - 3.0, 0.0) * 0.05);
      gl_FragColor = shown(c + veil(pf));
      ${OUT}
    }`,
};

/* A panel: a picture behind glass in a slim frame of dark metal, with a seam of light in its side. */
const GAME = {
  vertex: /* glsl */ `
    attribute float aGame; attribute vec3 aAt;   // (aAt: across and up the picture; what it is: 0 picture, 1 metal, 2 side)
    uniform vec3 uX;
    varying vec3 vP; varying vec3 vN; varying vec3 vAt; varying float vGame;
    void main() {
      vP = position + vec3(uX[int(aGame + 0.5)], 0.0, 0.0);
      vN = normal; vAt = aAt; vGame = aGame;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 1.0);
    }`,
  fragment: /* glsl */ `
    uniform sampler2D uGames;
    uniform vec3 uLit;
    uniform float uEdge;
    uniform float uWords;
    uniform float uLamp;   // a tall lamp goes along the row before the games: here it is now
    varying vec3 vP; varying vec3 vN; varying vec3 vAt; varying float vGame;
    // how much of it is seen in a mirror at this point
    float lamp(vec3 r) {
      if (r.z < 0.05) return 0.0;
      vec2 q = vP.xy + r.xy * (2.0 / r.z);
      float x = abs(q.x - uLamp - (q.y - MID) * 0.22);
      return (1.0 - smoothstep(0.06, 0.17, x)) + 0.35 * exp(-x * x * 7.0);
    }
    void main() {
      vec3 pf = vP + uShift;
      portal(pf);
      int g = int(vGame + 0.5);
      vec3 view = normalize(pf - uEye), n = normalize(vN), c;
      float lit = uLit[g];
      if (vAt.z < 0.5) {
        vec2 at = vec2((vGame + 0.5 + (vAt.x - 0.5) * ${(720 / 896).toFixed(5)}) / 3.0, 0.5 + (vAt.y - 0.5) * ${(900 / 1024).toFixed(5)});
        c = texture2D(uGames, at).rgb;
        // the lower part, darker for the words
        float foot = 1.0 - smoothstep(0.0, 0.6, vAt.y);
        c *= mix(1.0, 0.075, foot * foot * (3.0 - 2.0 * foot) * uWords);
        c *= lit;
        // its glass: a little of the hall in it, more from the side
        vec3 r = reflect(view, n);
        float edge = pow(1.0 - max(dot(n, -view), 0.0), 5.0);
        c += uWarm * (0.012 + 0.5 * edge) * smoothstep(0.35, 0.8, r.y + 0.35 * r.x + 0.25) + vec3(0.9, 0.95, 1.0) * edge * 0.02 + vec3(1.0, 0.88, 0.76) * 0.038 * lamp(r);
        c = c * 1.18;
      } else {
        // dark metal: it shows the wall, the lamp above and its neighbours
        vec3 r = reflect(view, n);
        float edge = 0.30 + 0.70 * pow(1.0 - max(dot(n, -view), 0.0), 5.0);
        c = uWarm * (0.55 * exp(-pow((r.y - 0.55) * 2.6, 2.0)) + 0.030) * edge + uCol[g] * 0.035 * edge + uRed * 0.04 * edge + vec3(1.0, 0.90, 0.80) * 0.30 * lamp(r) + vec3(0.0015);
        if (vAt.z > 1.5) {
          float side = abs(vAt.x - 0.5) * ${PANEL.d.toFixed(3)}, w = fwidth(side);
          float seam = 1.0 - smoothstep(0.0018 - w * 0.5, 0.0018 + w * 0.5, side);
          float ends = smoothstep(0.0, 0.015, vAt.y) * smoothstep(0.0, 0.015, 1.0 - vAt.y);
          vec3 warm = vec3(1.0, 0.895, 0.716);
          c += warm * uEdge * (seam * 2.2 * ends + 0.16 * exp(-side / 0.0045)) * mix(0.55, 1.0, lit);
        }
      }
      gl_FragColor = shown(c + veil(pf));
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
      gl_FragColor.rgb *= 1.0;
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

/* A basketball, on the floor beside the third game. */
const BALL = {
  vertex: /* glsl */ `
    varying vec3 vN;
    void main() { vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragment: /* glsl */ `
    varying vec3 vN;
    float chance(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
    float pebble(vec3 q) {
      vec3 p = q * 26.0, i = floor(p); float b = 9.0;
      for (int k = 0; k < 8; k++) { vec3 o = i + floor(fract(p) - 0.5) + vec3(k & 1, (k >> 1) & 1, (k >> 2) & 1); vec3 c = o + 0.25 + 0.5 * vec3(chance(o), chance(o + 17.0), chance(o + 41.0)); b = min(b, dot(p - c, p - c)); }
      return sqrt(b);
    }
    void main() {
      vec3 n = normalize(vN), p = uBall.xyz + n * uBall.w;
      portal(p + uShift);
      vec3 o = uTurn * n;
      float fine = 1.0 - smoothstep(0.02, 0.07, fwidth(o.x) + fwidth(o.y));
      float dimple = fine > 0.0 ? mix(0.5, 1.0 - pebble(o), fine) : 0.5;
      gl_FragColor = shown(ballLight(p, n, normalize(p + uShift - uEye), 0.86 + 0.28 * dimple, fwidth(o.x) + fwidth(o.y)) + veil(p + uShift));
      ${OUT}
    }`,
};

/* The very last picture: the line of light, drawn exactly as the page's own .light-line is
 * (css/works.css), so that the one can take the other's place. */
const LAST = {
  vertex: /* glsl */ `
    void main() { gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }`,
  fragment: /* glsl */ `
    uniform vec3 uStage;   // width and height, and pixels to a unit of the page
    uniform float uLine;
    vec3 linear(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
    void main() {
      vec2 p = gl_FragCoord.xy / uStage.z;
      float x = abs(p.x - uStage.x * 0.5), y = 1.0 - p.y / uStage.y;
      float ends = clamp((y - 0.22) / 0.015, 0.0, 1.0) * clamp((0.78 - y) / 0.015, 0.0, 1.0);
      float core = clamp((max(1.25, 0.0016 * uStage.y) - x) * uStage.z + 0.5, 0.0, 1.0);
      vec3 night = vec3(5.0, 5.0, 7.0) / 255.0;
      vec3 c = night + 0.22 * exp(-x / (0.018 * uStage.y)) * vec3(1.0, 0.84, 0.63);
      c = mix(night, mix(c, vec3(255.0, 243.0, 220.0) / 255.0, core), ends);
      vec4 out4 = linearToOutputTexel(vec4(linear(c), 1.0));
      gl_FragColor = vec4(out4.rgb * uLine, uLine);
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

const WALL_DEEP = 2.6;
function wallGeometry(middle, wide) {
  const pos = [], nor = [], along = [], index = [], N = 72, deep = WALL_DEEP, top = 7;
  // (how far along it an angle is: near enough, and the floor's shader can work it out too)
  const c = [wide, (deep * deep / wide - wide) / 6, 0], length = (a) => { let l = 0; for (let k = 0; k < 200; k++) { const b = a * (k + 0.5) / 200; l += Math.hypot(wide * Math.cos(b), deep * Math.sin(b)) * a / 200; } return l; };
  c[2] = (length(1.9) - 1.9 * (c[0] + c[1] * 1.9 * 1.9)) / 1.9 ** 5;
  for (let i = 0; i <= N; i++) {
    const a = lerp(-2.0, 2.0, i / N), q = a * a, s = a * (c[0] + q * (c[1] + q * c[2])), x = wide * Math.sin(a), z = -0.95 + deep * (1 - Math.cos(a));
    const n = new THREE.Vector3(-deep * Math.sin(a), 0, wide * Math.cos(a)).normalize();
    for (const y of [0, top]) { pos.push(middle + x, y, z); nor.push(n.x, 0, n.z); along.push(s); }
    if (i) { const k = i * 2; index.push(k - 2, k, k - 1, k - 1, k, k + 1); }
  }
  return Object.assign(geometry({ position: [pos, 3], normal: [nor, 3], aAlong: [along, 1] }, index), { bend: c });
}

function gamesGeometry() {
  const pos = [], nor = [], at = [], game = [], index = [];
  const w = PANEL.w / 2, y0 = BASE, y1 = BASE + PANEL.h, d = PANEL.d, rim = 0.0075, cut = 0.0025;
  const face = (g, corners, n, uv, kind) => {
    const k = pos.length / 3;
    corners.forEach((c, i) => { pos.push(...c); nor.push(...n); at.push(uv[i][0], uv[i][1], kind); game.push(g); });
    index.push(k, k + 1, k + 2, k, k + 2, k + 3);
  };
  const box = [[0, 0], [1, 0], [1, 1], [0, 1]], s = Math.SQRT1_2;
  for (let g = 0; g < 3; g++) {
    const u0 = rim / PANEL.w, v0 = rim / PANEL.h;
    face(g, [[-w + rim, y0 + rim, -0.002], [w - rim, y0 + rim, -0.002], [w - rim, y1 - rim, -0.002], [-w + rim, y1 - rim, -0.002]], [0, 0, 1],
      [[u0, v0], [1 - u0, v0], [1 - u0, 1 - v0], [u0, 1 - v0]], 0);
    // the frame: its face, and the narrow edges cut off it that catch the light
    const ring = (o, i, zo, zi, n) => {
      const O = [[-w + o, y0 + o], [w - o, y0 + o], [w - o, y1 - o], [-w + o, y1 - o]], I = [[-w + i, y0 + i], [w - i, y0 + i], [w - i, y1 - i], [-w + i, y1 - i]];
      const out = [[0, -1], [1, 0], [0, 1], [-1, 0]];
      for (let k = 0; k < 4; k++) {
        const m = (k + 1) % 4, nn = [out[k][0] * n[0], out[k][1] * n[0], n[1]];
        face(g, [[...O[k], zo], [...O[m], zo], [...I[m], zi], [...I[k], zi]], nn, box, 1);
      }
    };
    ring(0, cut, -cut, 0, [s, s]);
    ring(cut, rim - cut, 0, 0, [0, 1]);
    ring(rim - cut, rim, 0, -0.002, [-s, s]);
    // its sides, with the seam of light in the two upright ones
    face(g, [[w, y0, -cut], [w, y0, -d], [w, y1, -d], [w, y1, -cut]], [1, 0, 0], box, 2);
    face(g, [[-w, y0, -d], [-w, y0, -cut], [-w, y1, -cut], [-w, y1, -d]], [-1, 0, 0], box, 2);
    face(g, [[-w, y1, -cut], [w, y1, -cut], [w, y1, -d], [-w, y1, -d]], [0, 1, 0], box, 1);
  }
  return geometry({ position: [pos, 3], normal: [nor, 3], aAt: [at, 3], aGame: [game, 1] }, index);
}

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

// (light laid over light; the picture's alpha stays as it is)
const over = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor };
// (the brighter of the two: a thread that crosses itself is not twice as bright there)
const brighter = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor };

const COLOURS = [[1.0, 0.07, 0.17], [1.0, 0.42, 0.17], [0.36, 0.21, 1.0]];

export function createHall({ renderer, glass, coarse = false, pictures, games = () => null, onPicture = () => {} }) {
  const scene = new THREE.Scene();
  scene.matrixWorldAutoUpdate = false;
  const room = new THREE.Group(), hall = new THREE.Group();
  scene.add(room, hall);

  // ---- the pictures: the three games on one sheet, with dark round each so that a soft mirror
  // image ends in the dark; and the game's room
  const sheet = document.createElement('canvas');
  sheet.width = 2688; sheet.height = 1024;
  const g2 = sheet.getContext('2d');
  g2.fillStyle = '#000'; g2.fillRect(0, 0, sheet.width, sheet.height);
  const uGames = new THREE.CanvasTexture(sheet);
  const uRoom = new THREE.Texture();
  for (const t of [uGames, uRoom]) { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; }
  uRoom.wrapS = uRoom.wrapT = THREE.MirroredRepeatWrapping;
  const load = (src) => new Promise((resolve) => {
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => resolve(image); image.onerror = () => resolve(null);
    image.src = src;
  });
  const ready = Promise.resolve(pictures()).then((list) => Promise.all(list.map(load))).then(([inside, ...cards]) => {
    cards.forEach((image, i) => { if (image) g2.drawImage(image, i * 896 + 88, 62, 720, 900); });
    uGames.needsUpdate = true;
    if (inside) { uRoom.image = inside; uRoom.needsUpdate = true; }
    onPicture();
  });

  const uniforms = {
    uEye: { value: new THREE.Vector3(0, 0, 3) }, uPortal: { value: new THREE.Vector4(GLASS.w / 2, GLASS.h / 2, 0, 1) },
    uShift: { value: new THREE.Vector3() }, uVeil: { value: 1 }, uRoom: { value: uRoom }, uGames: { value: uGames },
    uNoise: { value: noiseTexture() }, uX: { value: new THREE.Vector3(-0.56, 0, 0.56) },
    uCol: { value: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()] }, uLit: { value: new THREE.Vector3(1, 1, 1) },
    uWarm: { value: new THREE.Vector3() }, uRed: { value: new THREE.Vector3() }, uEdge: { value: 0.6 }, uWords: { value: 1 }, 
    uBall: { value: new THREE.Vector4(1, 0.05, 0.3, 0.05) }, uHome: { value: new THREE.Vector3(0, 1, 0) }, uTurn: { value: new THREE.Matrix3() }, uWall: { value: new THREE.Vector4(0, 1.65, 3.2, 2.6) }, uBend: { value: new THREE.Vector3(3, 0, 0) },
    uFoot: { value: new THREE.Vector2(0, 1) }, uEnd: { value: new THREE.Vector2(1, 0) }, uView: { value: new THREE.Vector2(1, 1) },
    uStage: { value: new THREE.Vector3(1, 1, 1) }, uLine: { value: 0 }, uLamp: { value: 9 },
  };
  const material = ({ vertex, fragment }, lit = false, more = {}) => new THREE.ShaderMaterial({ uniforms, vertexShader: vertex, fragmentShader: COMMON + (lit ? HALL : '') + fragment, toneMapped: false, ...more });
  const put = (parent, geo, mat, order) => { const o = new THREE.Mesh(geo, mat); o.frustumCulled = false; o.renderOrder = order; parent.add(o); return o; };

  const floor = put(hall, new THREE.PlaneGeometry(14, 26).rotateX(-Math.PI / 2).translate(0, 0, 11), material(FLOOR, true), 3);
  const wall = put(hall, new THREE.BufferGeometry(), material(WALL, true, { side: THREE.DoubleSide }), 4);
  const panels = put(hall, gamesGeometry(), material(GAME, true), 1);
  const ball = put(hall, new THREE.SphereGeometry(1, 40, 28), material(BALL, true), 2);
  const inside = put(room, new THREE.PlaneGeometry(4.6, 4.2).translate(0, 0, RING.back), material(ROOM, false, over), 5);
  const shards = put(room, shardGeometry(), material(SHARD), 6);
  const nerves = put(room, nerveGeometry(coarse ? 380 : 460), material(NERVES, false, { ...brighter, side: THREE.DoubleSide }), 7);
  // the black border every screen has round its picture: it also covers the cut edge of ours
  const border = new THREE.Shape([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => new THREE.Vector2(x * (GLASS.w / 2 + 0.012), y * (GLASS.h / 2 + 0.012))));
  border.holes.push(new THREE.Path([[-1, -1], [-1, 1], [1, 1], [1, -1]].map(([x, y]) => new THREE.Vector2(x * (GLASS.w / 2 - 0.004), y * (GLASS.h / 2 - 0.004)))));
  const rim = put(room, new THREE.ShapeGeometry(border), new THREE.ShaderMaterial({ vertexShader: 'void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: `void main() { gl_FragColor = vec4(0.0012, 0.0012, 0.0016, 0.0);\n${OUT}\n}`, toneMapped: false }), 8);
  const last = put(scene, new THREE.PlaneGeometry(1, 1), material(LAST, false, { ...over, depthTest: false }), 20);
  // what the monitor writes over the game: REC, its name, the play button (preview.js)
  if (glass) { glass.mesh.renderOrder = 9; room.add(glass.mesh); }

  { // the ball lies as it came to rest
    const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(-0.5, 0.75, 0.35));
    uniforms.uTurn.value.setFromMatrix4(m);
  }

  // ---- where everything stands, worked out from the page
  const place = { f: 1003, rest: 1.7, eye: 0.42, x: [-0.56, 0, 0.56], line: 1.45, start: 3.6, open: 0.8, one: false, W: 1180, H: 770 };
  let way = null;
  let laid = '';
  function layout(W, H, fov, dist, dpr = 1) {
    let cards = games();
    const same = JSON.stringify([W, H, fov, dist, dpr, cards]);
    if (same === laid) return;
    laid = same;
    Object.assign(place, { W, H, start: dist });
    const f = place.f = H / 2 / Math.tan(fov * Math.PI / 360);
    if (!cards) {   // (the page as it is without its scroll story: only looked at from the desk)
      const w = Math.min(W * 0.25, 336, (H - 300) * 0.8);
      cards = [-1, 0, 1].map((i) => ({ x: W / 2 + i * w * 1.12 - w / 2, y: H * 0.34, w, h: w * 1.25 }));
    }
    const u = PANEL.w / cards[0].w;
    place.rest = f * u;
    place.eye = (cards[0].y + cards[0].h - H / 2) * u + BASE;
    place.x = cards.map((c) => (c.x + c.w / 2 - W / 2) * u);
    place.one = cards[2].x + cards[2].w > W;
    place.line = PANEL.h * f / (0.56 * H);
    place.open = Math.min(GLASS.w / 2 * f / (W / 2), GLASS.h / 2 * f / (H / 2)) * 0.985;
    const [a, , c] = place.x, middle = (a + c) / 2, half = (c - a + PANEL.w) / 2;
    // from the desk the three fill two thirds of the ring's middle
    const far = half / (0.66 * 0.29 / (dist - RING.z));
    const near = half / (0.74 * 0.29 / (0.02 - RING.z));   // (and most of it when the glass is behind us)
    const still = (part) => place.rest * Math.min(near / place.rest, 2.75) ** part;   // (what is left of the way from there)
    place.middle = middle; place.end = c + PANEL.w / 2;
    way = {
      z: track([[0, dist], [0.20, lerp(place.open, dist, 0.72)], [0.40, place.open * 0.98], [0.53, 0.02], [0.62, RING.z + 0.28], [0.70, RING.z - 0.35], [1, RING.z - 0.4]]),
      d: track([[0, far], [0.20, far * 0.88], [0.40, near * 1.42], [0.53, near], [0.66, still(0.69)], [0.78, still(0.37)], [0.90, still(0.085)], [0.96, still(0.015)], [1, place.rest]].map(([t, v]) => [t, Math.log(v)])),
    };
    uniforms.uX.value.set(...place.x);
    wall.geometry.dispose();
    const wide = Math.max(3.2, half + place.line + 1.3);
    wall.geometry = wallGeometry(middle, wide);
    uniforms.uBend.value.set(...wall.geometry.bend);
    uniforms.uWall.value.set(middle, WALL_DEEP - 0.95, wide, WALL_DEEP);
    uniforms.uEnd.value.x = place.end;
    uniforms.uHome.value.set(middle, 1 / Math.max(1, half / 0.8) ** 2, 0);
    // the ball: beside the last game; on an upright screen, where there is no room beside it, nearer
    // to us (on a phone under the line of words that stands below the games)
    const right = cards[2].x + cards[2].w, foot = cards[2].y + cards[2].h - H / 2, r = 0.036;
    const beside = W - right > 90;
    const z = place.rest - place.eye * f / (foot + (place.one ? 74 + 2 * r / u : beside ? (H / 2 - foot) * 0.18 : (H < 600 ? 8 : 30) + 2 * r / u));
    // (across: from the middle of what is seen then; on a phone on its side, clear of the dial in the corner)
    const px = place.one ? cards[2].w * 0.27 : right - W / 2 + (beside ? Math.min((W - right) * (H < 600 ? 0.32 : 0.46), cards[2].w * 0.34) : -cards[2].w * 0.18);
    ball.position.set((place.one ? place.x[2] : 0) + px * u * (place.rest - z) / place.rest, r, z); ball.scale.setScalar(r);
    uniforms.uBall.value.set(...ball.position, r);
    uniforms.uView.value.set(W, H);
    uniforms.uStage.value.set(W, H, dpr);
  }

  /* The camera on its way. `z`: how far before the glass (after it: behind); `lean`: how far it has
   * left the lab's own path for the straight line to the glass (camera-rig.js); `yaw`: round the
   * end of the row; `near`: what is too close to be seen. And where that is in the hall: `eye`. */
  const cam = { z: 0, lean: 0, yaw: 0, near: 0.5, d: 1, eye: new THREE.Vector3() };
  function view({ fly = 0, side = 0, fold = 0, drift = 0 }) {
    const d = Math.exp(way.d(fly)) * (1 - 0.025 * drift);
    const x = lerp(place.middle, lerp(place.x[0], place.x[2], side / 2), place.one ? smooth(seg(fly, 0.62, 0.98)) : 0);
    cam.z = way.z(fly);
    cam.d = d;
    cam.lean = smooth(seg(fly, 0.02, 0.21));   // (the words go first)
    cam.near = lerp(0.5, 0.02, smooth(seg(fly, 0.05, 0.3)));
    // round the end of the row: the camera turns about a point that goes to the row's end
    const t = fold * fold * fold * (fold * (6 * fold - 15) + 10), a = t * Math.PI / 2;
    const px = lerp(x, place.end, smooth(clamp01(fold * 1.25))), r = lerp(d, place.line, t) + 0.35 * Math.sin(Math.PI * t) * (place.one ? 0.4 : 1);
    cam.yaw = a;
    cam.eye.set(px + r * Math.sin(a), lerp(place.eye, BASE + PANEL.h / 2, smooth(seg(fold, 0.1, 0.9))), r * Math.cos(a) - PANEL.d / 2 * t);
    return cam;
  }
  // Where the row of games is on the page, against where it comes to rest: so many times the size,
  // about the middle of the stage, and moved so far across. And the ball.
  const row = { k: 1, x: 0, ball: { x: 0, y: 0, r: 0 } };
  function onPage(walk) {
    const { d, eye } = view(walk), u = place.rest / place.f, ball = uniforms.uBall.value;
    row.k = place.rest / d;
    row.x = -eye.x / u * row.k;
    const k = place.f / (d - ball.z);
    row.ball.x = place.W / 2 + (ball.x - eye.x) * k; row.ball.y = place.H / 2 + (eye.y - ball.y) * k; row.ball.r = ball.w * k;
    return row;
  }

  // Everything for one picture, seen by the lab's camera (`from`; `at`: the middle of the glass)
  const camera = new THREE.PerspectiveCamera(), slant = new THREE.Matrix4();
  camera.matrixAutoUpdate = camera.matrixWorldAutoUpdate = false;
  function update(walk, from, at, open) {
    const { fly = 0, lit, fold = 0, round = 0 } = walk;
    view(walk);
    const u = uniforms, inHall = smooth(seg(fly, 0.45, 0.8)), dark = 1 - smooth(seg(fold, 0.45, 0.97));
    // the glass holds the picture until its frame has left the screen
    const held = cam.z > place.open;
    const seen = u.uEye.value.setFromMatrixPosition(from.matrixWorld).sub(at);
    camera.matrixWorld.copy(from.matrixWorld).setPosition(seen);
    // (while the camera still looks at the glass from above, the place behind it leans to meet its
    // look, or the ring and the lights in it would be cut off by the glass's upper edge)
    const meet = 0.92 / Math.max(seen.z, 0.5) * (held ? 1 : 0);
    slant.set(1, 0, seen.x * meet, 0, 0, 1, seen.y * meet, 0, 0, 0, 1, 0, 0, 0, 0, 1);
    camera.matrixWorldInverse.copy(camera.matrixWorld).invert().multiply(slant);
    camera.matrixWorld.copy(camera.matrixWorldInverse).invert();
    seen.setFromMatrixPosition(camera.matrixWorld);
    camera.projectionMatrix.copy(from.projectionMatrix);
    camera.projectionMatrixInverse.copy(from.projectionMatrixInverse);
    u.uShift.value.set(0, 0, cam.z).sub(cam.eye);
    hall.position.copy(u.uShift.value);
    u.uPortal.value.z = open; u.uPortal.value.w = held ? 1 : 0;
    room.visible = cam.z > RING.back;
    rim.visible = held && open > 0.99;
    if (glass) { glass.mesh.visible = cam.z > 0.1; glass.fade(1 - smooth(seg(fly, 0.06, 0.24))); }
    u.uVeil.value = smooth(seg(cam.z, RING.z + 0.05, RING.z + 1.2)) * 0.6;
    for (let i = 0; i < 3; i++) {
      // (far away, the three are small lamps)
      const l = lit[i] * lerp(1.7, 1, smooth(seg(fly, 0.4, 0.85)));
      u.uCol.value[i].set(...COLOURS[i]).multiplyScalar(l * dark);
      u.uLit.value.setComponent(i, l);
    }
    // (it has passed over them once while we came nearer)
    const pass = fly < 1 ? lerp(1.3, -1.3, smooth(seg(fly, 0.62, 0.97))) : lerp(-1.3, 1.3, round);
    u.uLamp.value = cam.eye.x + pass * (place.one ? PANEL.w * 0.7 : (place.x[2] - place.x[0] + PANEL.w) / 2) * (1 + 2 / cam.d);
    u.uWarm.value.set(1.0, 0.72, 0.50).multiplyScalar(0.40 * lerp(0.35, 1, inHall) * dark);
    u.uRed.value.set(1.0, 0.03, 0.10).multiplyScalar((1 - smooth(seg(fly, 0.6, 0.98))) * 1.4);
    u.uWords.value = smooth(seg(fly, 0.72, 0.95)) * (1 - smooth(seg(fold, 0.02, 0.25)));
    u.uEdge.value = lerp(0.5, 1, smooth(seg(fold, 0.1, 0.6)));
    u.uEnd.value.y = smooth(seg(fold, 0.1, 0.5)) * (1 - smooth(seg(fold, 0.78, 0.97)));
    // (we are through the ring: the lamps along the wall come on, from the games outward)
    u.uFoot.value.set(7 * seg(fly, 0.5, 0.82) ** 1.25, dark);
    u.uLine.value = smooth(seg(fold, 0.9, 1));
    last.visible = u.uLine.value > 0;
    scene.updateMatrixWorld();
    return held;
  }

  return {
    scene, camera, place, ready, layout, view, onPage, update,
    // (for the desk before the monitor, which mirrors it: components/desk-glow.js)
    pictures: { room: uRoom, noise: uniforms.uNoise.value, back: RING.back, scale: 370 / RING.r / 1920 },
    textures: () => [uGames, uRoom, uniforms.uNoise.value, ...(glass ? glass.textures : [])],
    dispose() {
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
      for (const t of this.textures()) t.dispose();
    },
  };
}
