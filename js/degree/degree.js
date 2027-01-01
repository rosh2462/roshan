/* Chapter 05 · Education: my degree in metal letters on a wall, and the sun that finds them.
 *
 * The wall stands at the end of chapter 04's hall: the camera comes along from there, close by its
 * corner and into the sun (passage.js), and goes back until all the letters stand before it. Then it
 * goes on along the wall, past the
 * letters and the sun, to where the wall ends: behind that edge chapter 06's headset stands already
 * (`way`: where the camera is on that way, for js/now/now.js, and the edge, for js/story.js).
 *
 * One rectangle and one shader (no models, no depth): for each pixel, the ray from the camera is
 * taken to the wall (or, past its corner, to the wall's end, which goes back at an angle), and through the letters' thickness on the way (letters.js: distances); from
 * there another goes to the sun, through the letters again (their shadow) and out through the gap.
 * The wall's own relief is made once (concrete.js).
 */
import { arrange, distances } from './letters.js';
import { makeConcrete } from './concrete.js';
import { stand, TURN, wallStart } from './passage.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

/* The sun: how high it stands over the wall's surface, and which way it comes along it. */
const SUN = { height: 36 * Math.PI / 180, turn: 17 * Math.PI / 180 };
const toSun = [-Math.cos(SUN.turn), Math.sin(SUN.turn)];

const VERTEX = '#version 300 es\nvoid main() { gl_Position = vec4(vec2(gl_VertexID == 1 ? 3 : -1, gl_VertexID == 2 ? 3 : -1), 0, 1); }';
const FRAGMENT = /* glsl */ `#version 300 es
precision highp float; precision highp sampler2D;
out vec4 o;
uniform vec3 uStage;      // width, height, pixels to a unit of the page
uniform vec3 uEye;        // the camera, from the middle of the wall
uniform vec4 uLook;       // the way it faces (cosine, sine), its lens, how far its picture is shifted up
uniform float uCm;        // units of the page to a centimetre of the wall
uniform sampler2D uBroad, uFine, uLetters;
uniform vec4 uArea;       // where the broad layer lies, in centimetres: corner, 1 / size
uniform float uSide;
uniform vec4 uSheet;      // where the letters' sheet lies: corner, 1 / size
uniform vec4 uPanel;      // the wall's joints: where one of each kind is, and a panel's size
uniform vec4 uDeep;       // the letters' backs and fronts over the wall; under what height the small ones are; their front
uniform vec4 uSun;        // to the sun
uniform vec4 uGap;        // the light: its left and right edge, and how soft each is
uniform vec4 uPane;       // its upper and lower edge (at x = 0), how they slope, how soft
uniform vec3 uBar;        // the window's upright bar: where, half its width, how soft
uniform vec2 uFocus;      // how far away it is sharp, and how soft it gets elsewhere
uniform vec2 uAir;        // how much the dust in the air takes from the sun; how far the sun has moved
uniform vec4 uEnd;        // the wall's end: where its corner is, how broad its end is, and how that is turned away (cosine, sine)
uniform vec4 uStart;      // and the same where it begins
uniform vec2 uFirst;      // the sun on that one, through the same window: from where to where round the corner

const vec3 SUNLIGHT = vec3(1.42, 1.07, 0.69), NIGHT = vec3(5.0, 5.0, 7.0) / 255.0;
const vec3 BRASS = vec3(1.0, 0.725, 0.375), HALL = vec3(0.022, 0.014, 0.046);

float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }

float letters(vec2 p) {
  vec2 uv = (p - uSheet.xy) * uSheet.zw * vec2(1.0, -1.0), in_ = clamp(uv, 0.002, 0.998);
  return textureLod(uLetters, in_, 0.0).r + length((uv - in_) / uSheet.zw);
}
vec2 outward(vec2 p, float e) {
  vec2 g = vec2(letters(p + vec2(e, 0)) - letters(p - vec2(e, 0)), letters(p + vec2(0, e)) - letters(p - vec2(0, e)));
  return g / max(length(g), 1e-4);
}
float pane(vec2 p, float s) { float y = p.y - uPane.z * p.x; return smoothstep(uPane.y - s, uPane.y + s, y) * (1.0 - smoothstep(uPane.x - s, uPane.x + s, y)); }
// how much sun comes through the window to a point of the wall
float window(vec2 p) {
  float x = smoothstep(uGap.x - uGap.z, uGap.x + uGap.z, p.x) * (1.0 - smoothstep(uGap.y - uGap.w, uGap.y + uGap.w, p.x));
  return x * pane(p, uPane.w * (1.0 + 0.0007 * max(0.0, p.x - uGap.x))) * smoothstep(uBar.y - uBar.z, uBar.y + uBar.z, abs(p.x - uBar.x));
}
// what the metal sees of the room: a dark one; low in it the lit floor, the bright window to the left, a doorway
vec3 room(vec3 r) {
  vec3 c = vec3(0.030, 0.032, 0.038) + vec3(0.12, 0.125, 0.14) * smoothstep(0.0, 0.6, r.y);
  c += vec3(0.62, 0.44, 0.26) * exp(-pow((r.y + 0.40) / 0.20, 2.0));
  c += vec3(2.1, 1.70, 1.25) * exp(-pow((r.x + 0.62 + 0.3 * r.y) / 0.20, 2.0)) * smoothstep(-0.75, 0.1, r.y);
  float x = r.x + 0.55 * r.y;
  c += vec3(0.42, 0.36, 0.30) * smoothstep(0.02, 0.10, x) * smoothstep(0.24, 0.15, x);
  return c;
}
float sheen(vec3 n, vec3 h, float a) { float c = max(dot(n, h), 0.0), k = c * c * (a * a - 1.0) + 1.0; return a * a / (k * k); }
vec3 film(vec3 x) { x *= 0.86; return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }

void main() {
  vec2 s = gl_FragCoord.xy / uStage.z - 0.5 * uStage.xy;
  vec3 dir = vec3(uLook.y * uLook.z + uLook.x * s.x, s.y + uLook.w, -uLook.x * uLook.z + uLook.y * s.x);
  vec2 lean = dir.xy / dir.z;
  vec2 p = uEye.xy - lean * uEye.z;                       // where it meets the wall
  float t = -uEye.z / dir.z, back_ = -1.0, turned = 0.0;  // (back_: how far round the corner, on the wall's end)
  float hand = p.x > uEnd.x ? 1.0 : p.x < uStart.x ? -1.0 : 0.0; vec4 end = hand < 0.0 ? uStart : uEnd;
  if (hand != 0.0) {
    vec2 out_ = vec2(hand * end.w, end.z);
    float to = dot(dir.xz, out_); t = ((end.x - uEye.x) * out_.x - uEye.z * out_.y) / to;
    vec3 at = uEye + dir * t; back_ = dot(at.xz - vec2(end.x, 0.0), vec2(hand * end.z, -end.w));
    if (to >= 0.0 || back_ > end.y) { o = vec4(NIGHT, 1.0); return; }   // (past it: chapter 06 lies over this, or this over chapter 04)
    turned = smoothstep(0.0, 1.0, back_ * uStage.z / t * 0.35 + 0.1); p = vec2(end.x + hand * back_, at.y);
  }
  float blur = uFocus.y * abs(t * uLook.z - uFocus.x) / (t * uLook.z);   // (in units of the page, on the screen)
  float px = t * (0.5 / uStage.z + blur) * 2.0, aa = px * 0.7;           // a pixel there, or as far as it is spread
  vec2 along = uSun.xy / uSun.z;                          // towards the sun, for each unit off the wall
  bool begins = hand < 0.0;                               // (the end it begins with faces the sun more squarely: from there it stands here)
  vec3 sun = begins ? vec3(uSun.x * end.z + uSun.z * end.w, uSun.y, uSun.z * end.z - uSun.x * end.w) : uSun.xyz;
  vec3 v = -normalize(dir), h = normalize(v + uSun.xyz);

  float base = letters(p);
  bool near = base < uDeep.y * (length(lean) + length(along)) + 26.0;
  bool small = p.y < uDeep.z;
  float back = uDeep.x * (small ? 0.35 : 1.0), front = small ? uDeep.w : uDeep.y;
  vec2 f = p + lean * front;
  float face = near ? letters(f) : 1e3, faced = 1.0 - smoothstep(-aa, aa, face);
  vec2 corner = s / uStage.xy;
  // the light in the room: a little of the sky, and what the lit floor in front of the wall sends back
  vec3 around = vec3(0.104, 0.110, 0.121) * (1.0 - 1.1 * dot(corner, corner));
  vec2 floor_ = (corner - vec2(0.12, -0.70)) * vec2(1.3, 2.2);
  around += vec3(0.160, 0.112, 0.072) * exp(-dot(floor_, floor_) * 1.9);
  around *= 1.0 - 0.26 * smoothstep(uGap.y, uGap.y + 0.55 * uStage.x, min(p.x, uEnd.x));   // (away from the window it gets darker)
  // (the wall's end is turned away from the room, and stands in the dark at its back)
  float far = back_ / end.y; vec3 lit = around;
  around *= mix(1.0, begins ? mix(0.90, 0.55, smoothstep(0.0, 1.0, far)) : mix(0.70, 0.22, smoothstep(-0.10, 1.05, far)), turned);
  // (and the one it begins with has a breath of the light of the games' hall, beside its ribs)
  if (begins) around += HALL * turned * smoothstep(0.62, 1.0, far) * (0.55 + 0.75 * smoothstep(0.35, -0.55, corner.y));
  vec3 c = vec3(0.0);

  if (faced < 0.999) {
    /* ---- the wall ---- */
    vec2 cm = p / uCm; float soft = log2(1.0 + blur * uStage.z), cmPx = px / uCm;
    vec4 broad = texture(uBroad, (cm - uArea.xy) * uArea.zw, soft), fine = texture(uFine, cm / uSide, soft);
    vec2 tilt = (broad.xy - 0.5) * 2.0 + (fine.xy - 0.5) * 2.0;
    float rise = begins ? sun.z / length(sun.xy) : uSun.w, open = 1.0;                      // (open: how much of the room it sees)
    float ground = smoothstep(rise + 0.16, rise - 0.12, broad.z / 0.7) * smoothstep(rise + 0.35, rise - 0.30, fine.z / 0.7);
    float shade = 1.0, close = 1.0, thrown = 0.0;
    // the panels: each a shade of its own; a joint is a narrow groove, the sun's side of it in shadow
    vec2 to = (p - uPanel.xy) / uPanel.zw, id = floor(to), at = (to - id) * uPanel.zw / uCm, size = uPanel.zw / uCm;
    if (back_ >= 0.0) { at.x = back_ / uCm; size.x = end.y / uCm; }                      // (its end is one panel wide)
    float tone = (broad.w - 0.5) * 1.9 + (fine.w - 0.5) * 1.3 + (hash(id + 11.3) - 0.5) * 0.20;
    const float WIDE = 0.55, DEEP = 0.75;
    float joint = p.x - (at.x < size.x * 0.5 ? at.x : at.x - size.x) * uCm;
    vec2 across = min(at, size - at) - WIDE; if (back_ >= 0.0 || abs(joint - uStart.x) < 9.0 * uCm) across.x = 99.0;   // (nor is there one right at the corner)
    vec2 out2 = smoothstep(-cmPx, cmPx, across);      // (0 in the groove)
    vec2 u = mix(at + WIDE, at - size + WIDE, step(size * 0.5, at));                      // (0 .. 2 WIDE, from left and from below)
    float in_ = max(1.0 - out2.x, 1.0 - out2.y);
    if (in_ > 0.0) {
      vec2 falls_ = DEEP * abs(sun.xy / sun.z);                                                      // (the sun comes from the left and from above)
      float sx = mix(1.0, smoothstep(-cmPx, cmPx, u.x - falls_.x), 1.0 - out2.x), sy = mix(1.0, smoothstep(-cmPx, cmPx, 2.0 * WIDE - u.y - falls_.y), 1.0 - out2.y);
      ground = mix(ground, min(sx, sy) * 0.8, in_); open *= 1.0 - 0.62 * in_;
    }
    tone -= 0.30 * exp(-max(min(across.x, across.y), 0.0) / 1.1) * (1.0 - in_);
    // the holes where the form was tied through the wall: a shallow cone, a plug of mortar at its end
    vec2 many = vec2(max(1.0, floor(size.x / 110.0 + 0.5)), 2.0), cell = size / many;
    vec2 hole = (floor(at / cell) + 0.5) * cell; hole.y = at.y < size.y * 0.5 ? 17.0 : size.y - 17.0;
    vec2 d2 = at - hole; float rad = length(d2);
    if (rad < 3.4 && letters((hole + id * size) * uCm + uPanel.xy) > uDeep.y * 2.0 + 3.0 * uCm) {
      const float R = 1.75, r1 = 1.15, D = 1.25;
      float inside = 1.0 - smoothstep(R - cmPx, R + cmPx, rad), deep = D * clamp((R - rad) / (R - r1), 0.0, 1.0);
      vec2 n2 = d2 / max(rad, 1e-3), sun2 = sun.xy / sun.z * deep;                                // (is the way to the sun out of it before it meets the rim?)
      float free = smoothstep(-0.18 - cmPx, 0.18 + cmPx, R - length(d2 + sun2));
      float cone = inside * smoothstep(r1 - cmPx, r1 + cmPx, rad);
      tilt = mix(tilt, -n2 * 1.6, cone); ground = mix(ground, free, inside); open *= 1.0 - inside * (0.42 + 0.2 * deep / D); tone = mix(tone, tone - 0.22, inside * (1.0 - cone));
      tone -= 0.16 * (1.0 - inside) * smoothstep(3.4, R, rad);
    }
    vec3 n = normalize(vec3(tilt, 1.0));
    // (what of the sun comes past the bar of the window to the end it begins with)
    float beam = begins ? smoothstep(uFirst.x - 1.6, uFirst.x + 1.6, back_) * (1.0 - smoothstep(uFirst.y - 1.6, uFirst.y + 1.6, back_)) * pane(vec2(end.x - back_ * end.z, p.y) + along * back_ * end.w, uPane.w) : window(p);
    if (beam > 0.0) {
      // (old glass is not even: it gathers the light in soft veins, which wander as the sun does)
      vec2 pane = vec2(p.x + 0.55 * p.y, p.y - 0.25 * p.x) / uStage.y * 1.15 + vec2(uAir.y, 0.0);
      vec2 bent = pane + 0.22 * vec2(noise(pane * 2.3 + 5.0), noise(pane * 2.3 + 17.0));
      float vein = 1.0 - abs(noise(bent * vec2(3.4, 6.2)) * 2.0 - 1.0), thread = 1.0 - abs(noise(bent * vec2(7.5, 13.0) + 31.0) * 2.0 - 1.0);
      beam *= 0.80 + 0.30 * vein * vein * vein + 0.20 * thread * thread * thread * vein + 0.16 * noise(pane * vec2(1.4, 2.6) + 3.0);
    }
    if (near) {
      // the letters' shadow: the way to the sun leads through them; the farther off, the softer
      if (beam > 0.0) for (int k = 0; k < 9; k++) {
        float z = mix(back, front, float(k) / 8.0), w = 0.30 + 0.055 * z / uSun.z + px;
        shade = min(shade, smoothstep(-w, w, letters(p + along * z)));
      }
      float d = letters(p + along * back * 0.4), stands = mix(uDeep.y, uDeep.w, smoothstep(uDeep.z + uCm, uDeep.z - uCm, p.y));
      close = mix(1.0, smoothstep(-stands * 0.9, stands * 2.6, d), 0.38);
      // (and what their polished sides throw back on to the wall)
      if (base < front * 1.8) thrown = max(0.0, dot(outward(p, 1.5), uSun.xy) / length(uSun.xy)) * exp(-pow(max(base, 0.0) / (front * 0.7), 2.0)) * smoothstep(-1.0, 2.0, base) * shade;
    }
    vec3 stone = vec3(0.145, 0.149, 0.156) * (1.0 + clamp(tone, -0.8, 0.9) * vec3(0.64));
    float falls = max(0.0, dot(n, sun)) / uSun.z;
    c = stone * SUNLIGHT * vec3(1.12, 1.16, 1.25) * beam * ground * (falls * shade + 0.55 * thrown);
    c += stone * SUNLIGHT * 0.060 * beam * (1.0 - 0.55 * shade) * close * open;   // (the bright wall lights its own shadows)
    c += stone * around * 2.4 * (0.72 + 0.28 * n.z + 0.55 * dot(n.xy, vec2(-0.4, 0.5))) * close * open;

    // the corner it begins with is planed off, as the form had it, and has been knocked twice: a thin line of light
    float round_ = (begins ? -back_ : p.x - uStart.x) / uCm;
    if (hand <= 0.0 && abs(round_) < 4.0) {
      float high = p.y / uCm, wide_ = 0.60 + 0.12 * (noise(vec2(high * 1.1, 3.0)) - 0.5);
      vec3 falls = lit * 2.5 + SUNLIGHT * pane(p, 26.0) * (0.10 + 0.13 * noise(vec2(high * 0.045, 8.0)) + 0.09 * noise(vec2(high * 0.4, 5.0)));
      c = mix(c, stone * falls * (1.0 - 0.6 * in_), 1.0 - smoothstep(wide_ - cmPx * 0.8, wide_ + cmPx * 0.8, abs(round_)));
      for (int k = 0; k < 2; k++) {
        vec4 it = k == 0 ? vec4(-0.35, 22.0, 1.25, 2.9) : vec4(0.40, -37.0, 1.10, 1.5);   // (where; how broad, how long)
        vec2 q = (vec2(round_, high) - it.xy) / it.zw; float d = length(q) - 0.70 - 0.55 * noise(q * 1.7 + float(k) * 7.0);
        float bowl = dot(-q, vec2(-0.55, 0.83)), broken = noise(vec2(round_, high) * 3.1 + 60.0) - 0.5;
        c = mix(c, stone * falls * max(0.25, 0.80 + 0.75 * bowl + 0.5 * broken), 1.0 - smoothstep(-cmPx, cmPx, d * it.z));
      }
    }

    /* ---- the letters' sides: bare metal, turned to the sun or away from it; near the wall they mirror it ---- */
    if (near && base < front * length(lean) + aa + 1.0) {
      float side = 1e3, hit = front, before = 1e3, was = front;
      vec2 q = p;
      int steps = int(clamp((front - back) * length(lean) * uStage.z / t / 1.2, 2.0, 24.0));
      for (int k = 0; k <= steps; k++) {
        float z = mix(front, back, float(k) / float(steps)); vec2 there = p + lean * z; float d = letters(there);
        if (d < 0.0 && side > 0.0) z = mix(was, z, clamp(before / (before - d), 0.0, 1.0));   // (between two steps)
        if (d < side) { if (side > 0.0) { hit = z; q = p + lean * z; } side = d; }
        before = d; was = z;
      }
      if (side < aa) {
        vec2 out_ = outward(q, (small ? 0.9 : uCm * 0.55) + px * 0.5); vec3 m = vec3(out_, 0.0), r = reflect(-v, m);
        float up = mix(0.6, clamp((hit - back) / (front - back), 0.0, 1.0), smoothstep(0.7, 2.5, (front - back) * length(lean) / px));   // (seen edge on, it is one line)
        float glad = max(0.0, dot(m, uSun.xyz)), b = window(q - along * hit);
        vec3 wallward = stone * (SUNLIGHT * window(q + out_ * 14.0) * (0.25 + 0.75 * smoothstep(-0.2, 0.4, dot(out_, uSun.xy))) + around * 2.0);
        vec3 e = BRASS * mix(wallward * (1.0 - 0.7 * up), room(r), 0.30 + 0.45 * up);
        e += BRASS * SUNLIGHT * b * glad * (0.30 + 0.10 * sheen(m, h, 0.5));
        e *= 0.55 + 0.45 * up;
        c = mix(c, e, 1.0 - smoothstep(-aa, aa, side));
      }
    }
  }

  /* ---- their faces: satin, with a fine polished edge ---- */
  if (faced > 0.001) {
    float bevel = small ? 0.75 : clamp(uCm * 0.34, 0.9, 1.7);
    float cut = smoothstep(-bevel - aa, -bevel + aa, face) * min(1.0, 2.2 * bevel / (bevel + aa)) * (small ? 0.55 : 1.0);
    vec2 g = f / uCm, out_ = cut > 0.0 ? outward(f, (small ? 0.8 : uCm * 0.4) + px * 0.5) : vec2(0.0);
    // (brushed upright, which draws the sun out sideways; and no plate is quite flat, so what it mirrors flows from letter to letter)
    float grain = (noise(g * vec2(7.0, 0.16)) + noise(g * vec2(13.0, 0.4) + 9.0) - 1.0) * smoothstep(0.35, 0.10, px / uCm);
    vec2 warp = (vec2(noise(g * 0.052 + 3.7), noise(g * 0.045 + 41.0)) - 0.5) * vec2(0.26, 0.24);
    vec3 m = normalize(vec3(out_ * 0.8 * cut + warp + vec2(grain * 0.055, 0.0), 1.0)), r = reflect(-v, m);
    float b = window(f - along * front), glad = max(0.0, dot(m, uSun.xyz));
    vec3 off_ = vec3(h.xy / h.z - m.xy / m.z, 1.0) / vec3(0.62, 0.115, 1.0); float drawn = 1.0 / (dot(off_, off_) * dot(off_, off_));
    vec3 e = BRASS * room(r) * (1.0 + 0.14 * grain) * (1.0 - 0.45 * cut) + BRASS * around * 0.35 * (1.0 - 0.6 * cut);
    e += BRASS * SUNLIGHT * b * glad * mix((0.30 + 2.3 * drawn) * (1.0 + 0.30 * grain), 0.06 + 1.3 * sheen(m, h, 0.34), cut);
    c = mix(c, e, faced);
  }

  /* ---- the picture ---- */
  // (a little dust in the air shows the sun's way through the room, less towards the camera)
  vec2 goes = lean - along; goes.x = abs(goes.x) < 1e-3 ? 1e-3 : goes.x;
  vec2 enter = (uGap.xy - p.x) / (goes.x * uEye.z), part = clamp(vec2(min(enter.x, enter.y), max(enter.x, enter.y)), 0.0, 1.0);
  float level = p.y - uPane.z * p.x, climbs = (goes.y - uPane.z * goes.x) * uEye.z, mist = 0.14 * (uPane.x - uPane.y), through = 0.0;
  if (part.y > part.x) for (int k = 0; k < 6; k++) {
    float z = mix(part.x, part.y, (float(k) + 0.5) / 6.0), y = level + climbs * z;
    through += (1.0 - z) * (1.0 - z) * smoothstep(uPane.y - mist, uPane.y + mist, y) * smoothstep(uPane.x + mist, uPane.x - mist, y);
  }
  c += SUNLIGHT * uAir.x * through * (part.y - part.x) * 0.5;
  // (so much light spreads a little in the lens, over what lies in the dark beside it)
  float beside = max(max(uGap.x - p.x, p.x - uGap.y), 0.0), over = max(max(uPane.y - level, level - uPane.x), 0.0);
  float off = length(vec2(beside, over)) / t;
  c += SUNLIGHT * 0.8 * (0.006 * exp(-off / (0.018 * uStage.y)) + 0.018 * exp(-off / (0.085 * uStage.y)));
  if (hand <= 0.0) {   // (and round the light on the end it begins with, as far as that corner)
    vec2 q = begins ? vec2(back_, p.y) : vec2(uStart.x - p.x, p.y); level = q.y - uPane.z * uStart.x;
    off = length(vec2(max(max(uFirst.x - q.x, q.x - uFirst.y), 0.0), max(max(uPane.y - level, level - uPane.x), 0.0))) / t;
    c += SUNLIGHT * 0.8 * (0.006 * exp(-off / (0.018 * uStage.y)) + 0.012 * exp(-off / (0.06 * uStage.y))) * smoothstep(uStart.x + 0.07 * uStage.x, uStart.x, begins ? uStart.x : p.x);
  }
  c = film(c);
  c = mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  c = max(c, NIGHT);
  o = vec4(c + (hash(gl_FragCoord.xy) + hash(gl_FragCoord.yx + 7.7) - 1.0) / 255.0, 1.0);
}`;

const FACE = 0.47;                     // which way the camera looks in the end: as in chapter 06's first picture (js/now/now.js)
const CORNER = 0.72;                    // how far the wall's end is turned away from its front
const SIDE = 150;                      // the concrete's fine layer repeats after so many centimetres
const MOST = 5.4e6;                    // the largest picture, in pixels

/* Draws the wall for a moment of the chapter: `pass`, where the camera is on its way here (passage.js; null
 * once it stands before the letters), and { close, rest }, each 0..1; js/story.js has the clock. The full-size canvas exists only from one draw() to the next release(). */
export function startDegree({ canvas, state, pause = () => Promise.resolve(), onLost, onFound }) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  if (!gl) throw new Error('WebGL 2 unavailable');
  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  let none = gl.createVertexArray();

  async function build(vertex, fragment) {
    const program = gl.createProgram();
    for (const [type, text] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s);
    }
    gl.linkProgram(program);
    if (parallel) while (!gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR) && !gl.isContextLost()) await new Promise((r) => setTimeout(r, 12));
    else await pause();
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getAttachedShaders(program)?.map((s) => gl.getShaderInfoLog(s)).join('') || gl.getProgramInfoLog(program) || 'program');
    const known = {};
    return { program, at: (name) => (known[name] ??= gl.getUniformLocation(program, name)) };
  }

  let picture = null, wall = null;          // the shader; and all that is made for one size of the stage
  let W = 1, H = 1, plan = null, disposed = false;

  /* ---- the camera and the light, at a moment of the chapter ---- */
  const view = { eye: [0, 0, 1], look: [1, 0, 1, 0], gap: [0, 0, 1, 1], pane: [0, 0, 0, 1], bar: [0, 1, 1], focus: [1, 0], end: [1e6, 1, 1, 0], start: [-1e6, 1, 1, 0], first: [0, 1] };
  const way = { x: 0, z: 0, turn: 0, edge: 9 };   // (the first two as shares of how far the wall is in the end)
  const set = (to, a, b, c, d) => { to[0] = a; to[1] = b; if (to.length > 2) { to[2] = c; if (to.length > 3) to[3] = d; } };
  function pose({ pass, close, rest }) {
    const { box, size, tall } = plan, D = stand(W, H), wide = box.x1 - box.x0, back = pass ? pass.back : 1;
    // before the letters it goes round them a little, for as long as they are read
    const round = TURN - rest * 0.12 * back, x = -Math.sin(round) * D + (pass ? pass.x + Math.sin(TURN) * D : 0), y = pass ? pass.y : 0;
    const off = Math.cos(round) * D + (pass ? pass.z - Math.cos(TURN) * D : 0), turn = round + (pass ? pass.turn - TURN : 0), glass = pass ? pass.lens : D;
    // on along the wall: it turns the way it goes, and comes a little nearer (with chapter 06's own lens in the end)
    const lens = H / 2 / Math.tan((W < H ? 25 : 17) * Math.PI / 180), off1 = 0.80 * lens, slant = Math.tan(FACE - Math.atan(W / 2 / lens));
    // where the wall ends: its corner, and how broad its end is. (No row of holes stands right at that corner.)
    const broad = W * (tall ? 0.31 : 0.23), ce = Math.cos(CORNER), se = Math.sin(CORNER), { k } = wall, cell = plan.panel.w / Math.max(1, Math.floor(plan.panel.w / k / 110 + 0.5));
    let corner = W * (tall ? 1.24 : 1.06) - broad * (ce - slant * se);
    const hole = corner - plan.panel.x - (Math.floor((corner - plan.panel.x) / cell) + 0.5) * cell; if (Math.abs(hole) < 32 * k) corner += (hole < 0 ? -32 * k : 32 * k) - hole;
    // (and the camera goes on until that end, too, has gone past)
    const x1 = corner + broad * (ce - slant * se) - off1 * slant + W * (tall ? 0.10 : 0.08), farX = corner + broad * ce, farZ = -broad * se;
    set(view.end, corner, broad, ce, se);
    const on = mix(close, smooth(0, 1, close), 0.6), turns = smooth(0, 0.72, close), t = mix(turn, FACE, turns), ct = Math.cos(t), st = Math.sin(t), D1 = mix(glass, lens, turns);
    set(view.eye, mix(x, x1, on), y, mix(off, off1, turns));
    set(view.look, ct, st, D1, 0);
    way.x = (view.eye[0] - x1) / off1; way.z = view.eye[2] / off1 - 1; way.turn = t - FACE;
    // (what is seen last of the wall: the far side of its end or, as long as that is hidden, its corner)
    const seen = (x, z) => { const a = x - view.eye[0], b = view.eye[2] - z, deep = st * a + ct * b; return deep <= 0 ? -1 : 0.5 + D1 * (ct * a - st * b) / deep / W; };
    way.edge = close <= 0 ? 9 : Math.max(seen(corner, 0), seen(farX, farZ));
    const first = wallStart(W, H); set(view.start, first.x, first.broad, Math.cos(first.turned), Math.sin(first.turned));
    // the sun comes in through one window, high on the left: it slopes
    const slope = plan.low ? -0.05 : -0.085;
    set(view.gap, box.x0 - wide * 0.035 - Math.max(1.25, 0.0016 * H), W * 0.75, 2.8, 7);
    set(view.pane, box.y1 + size * 0.60 - slope * box.x1, box.y0 - size * 0.5 - slope * box.x0, slope, 3.6);
    set(view.bar, box.x1 + wide * (tall ? 0.3 : 0.058), size * 0.085, 4);
    // (sharp in the middle of the picture; on the way here, while the wall's corner is still beyond that, there)
    const nearest = Math.sin(turn) * (first.x - x) + Math.cos(turn) * off, sharp = off / Math.cos(turn);
    set(view.focus, mix(pass && turn > 0 ? Math.max(nearest, sharp) : sharp, off1, turns), 5);
    set(view.first, first.broad * 0.15, first.broad * 0.75);
  }

  /* ---- made once for a size: the letters' sheet and the concrete ---- */
  async function make(w, h) {
    const words = arrange(w, h, state.lip || 0), k = words.size * 0.7 / 24;   // (a capital is 24 cm high: units to a centimetre)
    const at = await distances(words, Math.min(devicePixelRatio || 1, 2), pause);
    const sheet = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, sheet);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.R16F, at.w, at.h);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, at.w, at.h, gl.RED, gl.FLOAT, at.data);
    for (const [name, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, name, value);
    at.data = null;
    const area = { x: -0.62 * w / k, y: -0.6 * h / k, w: 1.24 * w / k, h: 1.2 * h / k };
    await pause();
    const { broad, fine } = await makeConcrete(gl, { build, area, texel: 1 / k, side: SIDE, size: 1024, toSun, gap: pause });
    return { w, h, k, plan: words, at, area, sheet, broad, fine, gone() { [sheet, broad, fine].forEach((t) => gl.deleteTexture(t)); } };
  }
  /* (one at a time; a stage turned again meanwhile is made again after it) */
  let making = null;
  const right = () => wall && wall.w === canvas.clientWidth && wall.h === canvas.clientHeight;
  function fit() {
    if (making || disposed || right() || !canvas.clientWidth || !canvas.clientHeight) return making || Promise.resolve();
    const lost = gl.isContextLost();
    making = (async () => {
      const made = await make(canvas.clientWidth, canvas.clientHeight);
      picture ||= await build(VERTEX, FRAGMENT);
      if (disposed || lost || gl.isContextLost()) return;
      wall?.gone(); wall = made; ({ w: W, h: H, plan } = made);
      if (!warm) { warm = true; canvas.width = canvas.height = 1; paint({ close: 0, rest: 0 }, 1 / Math.max(W, H)); }   // (a graphics card gets ready at the first drawing: not while someone looks)
    })().finally(() => { making = null; });
    return making.then(() => (right() || gl.isContextLost() ? undefined : fit()));
  }

  /* ---- the picture ---- */
  let slow = 0, less = 1, last = 0, warm = false, small = null;
  // (the canvas keeps its size, as one made anew holds the page: the fewer pixels are a part of a buffer, enlarged from there)
  function fewer(w, h) {   // (asked for the most of them first)
    if (small) return small.at;
    small = { at: gl.createFramebuffer(), to: gl.createTexture() };
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, small.to); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, w, h);
    gl.bindFramebuffer(gl.FRAMEBUFFER, small.at); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, small.to, 0);
    return small.at;
  }
  function drop() { if (small) { gl.deleteFramebuffer(small.at); gl.deleteTexture(small.to); small = null; } }
  function draw(p, still = false) {
    if (!wall || !picture || gl.isContextLost()) return false;
    // (a device that can't keep up gets fewer pixels while the picture moves, and all of them when it stands)
    const now = performance.now(), took = now - last; last = now;
    if (took < 250) slow = Math.max(0, slow + (took > Math.max(27, window.SceneIdle.pace() * 1.28) ? 1 : -1));   // (slower than the screen itself is)
    if (slow > 12 && less > (took > 40 ? 0.75 : 0.9)) { less -= 0.15; slow = 0; }
    const all = Math.min(devicePixelRatio || 1, 2, Math.sqrt(MOST / (W * H))), dpr = all * (still ? 1 : less);
    const w = Math.round(W * dpr), h = Math.round(H * dpr), fullW = Math.round(W * all), fullH = Math.round(H * all);
    if (canvas.width !== fullW || canvas.height !== fullH) { drop(); canvas.width = fullW; canvas.height = fullH; }
    const part = w < fullW;
    paint(p, dpr, part ? fewer(w, h) : null, w, h);
    if (part) { gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null); gl.blitFramebuffer(0, 0, w, h, 0, 0, fullW, fullH, gl.COLOR_BUFFER_BIT, gl.LINEAR); }
    return true;
  }
  function paint(p, dpr, to = null, w = canvas.width, h = canvas.height) {
    pose(p);
    gl.bindFramebuffer(gl.FRAMEBUFFER, to);
    gl.viewport(0, 0, w, h);
    const u = picture, { k, at, area } = wall;
    gl.useProgram(u.program); gl.bindVertexArray(none);
    texture(0, wall.broad, 'uBroad'); texture(1, wall.fine, 'uFine'); texture(2, wall.sheet, 'uLetters');
    gl.uniform3f(u.at('uStage'), W, H, dpr);
    gl.uniform3fv(u.at('uEye'), view.eye); gl.uniform4fv(u.at('uLook'), view.look);
    gl.uniform1f(u.at('uCm'), k);
    gl.uniform4f(u.at('uArea'), area.x, area.y, 1 / area.w, 1 / area.h); gl.uniform1f(u.at('uSide'), SIDE);
    gl.uniform4f(u.at('uSheet'), at.x, at.y, 1 / at.W, 1 / at.H);
    gl.uniform4f(u.at('uDeep'), 0.8 * k, 2.5 * k, plan.split, 0.9 * k);
    gl.uniform4f(u.at('uPanel'), plan.panel.x, plan.panel.y, plan.panel.w, plan.panel.h);
    const e = SUN.height; gl.uniform4f(u.at('uSun'), toSun[0] * Math.cos(e), toSun[1] * Math.cos(e), Math.sin(e), Math.tan(e));
    gl.uniform4fv(u.at('uEnd'), view.end); gl.uniform4fv(u.at('uStart'), view.start); gl.uniform2fv(u.at('uFirst'), view.first); gl.uniform4fv(u.at('uGap'), view.gap); gl.uniform4fv(u.at('uPane'), view.pane); gl.uniform3fv(u.at('uBar'), view.bar);
    gl.uniform2f(u.at('uAir'), 0.038, (p.pass ? p.pass.q : 1) * 0.05 + p.rest * 0.16 + p.close * 0.05); gl.uniform2fv(u.at('uFocus'), view.focus);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function texture(i, t, name) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(picture.at(name), i); }
  function release() { drop(); if (canvas.width > 1) canvas.width = canvas.height = 1; less = 1; slow = 0; }

  canvas.addEventListener('webglcontextlost', (event) => { event.preventDefault(); picture = wall = small = null; warm = false; if (!disposed) onLost?.(); });
  canvas.addEventListener('webglcontextrestored', () => { if (disposed) return; none = gl.createVertexArray(); fit().then(() => right() && onFound?.()); });
  return {
    ready: fit(), draw, fit, release, way,
    // where the words and the light stand on the stage, for the page's own text: the words' left edge, the light's lower one there
    get place() {
      if (!plan || !wall) return null;
      pose({ close: 0, rest: 0.35 });
      const { eye, look, pane } = view, { x0, x1 } = plan.box;
      const seen = (x, y) => { const at = look[2] / (look[1] * (x - eye[0]) + look[0] * eye[2]); return [W / 2 + at * (look[0] * (x - eye[0]) - look[1] * eye[2]), H / 2 - at * (y - eye[1])]; };
      const under = (x) => pane[1] + pane[2] * x;            // (the light's lower edge)
      const from = seen(x0, under(x0)), to = seen(x1, under(x1));
      return { left: from[0], low: from[1], slope: (to[1] - from[1]) / (to[0] - from[0]), tall: plan.tall };
    },
    dispose() { disposed = true; release(); gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}
