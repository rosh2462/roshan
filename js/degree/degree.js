/* Chapter 05 · Education: my degree in metal letters on a wall, and the sun that finds them.
 *
 * All is dark at first. Then the sun comes in through a window, as when a shutter is drawn off it: its edge runs
 * down over the letters, line by line (never sideways: so large a thing that goes across the screen makes one dizzy),
 * and with it what the lit wall and floor send back brings up the rest of the room. It leaves the same way, on down
 * over the letters, until all is dark again: chapter 06 begins there. The camera stands before the wall all the time; it only
 * comes a little nearer, straight on.
 *
 * One rectangle and one shader (no models, no depth): for each pixel, the ray from the camera is
 * taken to the wall, and through the letters' thickness on the way (letters.js: distances); from
 * there another goes to the sun, through the letters again (their shadow) and out through the window.
 * The wall's own relief is made once (concrete.js).
 */
import { arrange, distances } from './letters.js';
import { makeConcrete } from './concrete.js';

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
uniform vec4 uBar;        // the window's upright bar: where, half its width, how soft; and how much light comes through a window that is hardly open
uniform vec2 uFocus;      // how far away it is sharp, and how soft it gets elsewhere
uniform vec4 uAir;        // how much the dust in the air takes from the sun; how far the sun has moved; how bright the room is; how soft the light's edges are in the air

const vec3 SUNLIGHT = vec3(1.42, 1.07, 0.69), NIGHT = vec3(5.0, 5.0, 7.0) / 255.0;
const vec3 BRASS = vec3(1.0, 0.725, 0.375);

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
  return uBar.w * x * pane(p, uPane.w * (1.0 + 0.0007 * max(0.0, p.x - uGap.x))) * smoothstep(uBar.y - uBar.z, uBar.y + uBar.z, abs(p.x - uBar.x));
}
// what the metal sees of the room: a dark one; low in it the lit floor, the bright window to the left, a doorway
vec3 room(vec3 r) {
  vec3 c = vec3(0.030, 0.032, 0.038) + vec3(0.12, 0.125, 0.14) * smoothstep(0.0, 0.6, r.y);
  c += vec3(0.62, 0.44, 0.26) * exp(-pow((r.y + 0.40) / 0.20, 2.0));
  c += vec3(2.1, 1.70, 1.25) * exp(-pow((r.x + 0.62 + 0.3 * r.y) / 0.20, 2.0)) * smoothstep(-0.75, 0.1, r.y);
  float x = r.x + 0.55 * r.y;
  c += vec3(0.42, 0.36, 0.30) * smoothstep(0.02, 0.10, x) * smoothstep(0.24, 0.15, x);
  return c * uAir.z;
}
float sheen(vec3 n, vec3 h, float a) { float c = max(dot(n, h), 0.0), k = c * c * (a * a - 1.0) + 1.0; return a * a / (k * k); }
vec3 film(vec3 x) { x *= 0.86; return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }

void main() {
  vec2 s = gl_FragCoord.xy / uStage.z - 0.5 * uStage.xy;
  vec3 dir = vec3(uLook.y * uLook.z + uLook.x * s.x, s.y + uLook.w, -uLook.x * uLook.z + uLook.y * s.x);
  vec2 lean = dir.xy / dir.z;
  vec2 p = uEye.xy - lean * uEye.z;                       // where it meets the wall
  float t = -uEye.z / dir.z;
  float blur = uFocus.y * abs(t * uLook.z - uFocus.x) / (t * uLook.z);   // (in units of the page, on the screen)
  float px = t * (0.5 / uStage.z + blur) * 2.0, aa = px * 0.7;           // a pixel there, or as far as it is spread
  vec2 along = uSun.xy / uSun.z;                          // towards the sun, for each unit off the wall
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
  around *= 1.0 - 0.26 * smoothstep(uGap.y, uGap.y + 0.55 * uStage.x, p.x);   // (away from the window it gets darker)
  around *= uAir.z;
  vec3 c = vec3(0.0);

  if (faced < 0.999) {
    /* ---- the wall ---- */
    vec2 cm = p / uCm; float soft = log2(1.0 + blur * uStage.z), cmPx = px / uCm;
    vec4 broad = texture(uBroad, (cm - uArea.xy) * uArea.zw, soft), fine = texture(uFine, cm / uSide, soft);
    vec2 tilt = (broad.xy - 0.5) * 2.0 + (fine.xy - 0.5) * 2.0;
    float rise = uSun.w, open = 1.0;                      // (open: how much of the room it sees)
    float ground = smoothstep(rise + 0.16, rise - 0.12, broad.z / 0.7) * smoothstep(rise + 0.35, rise - 0.30, fine.z / 0.7);
    float shade = 1.0, close = 1.0, thrown = 0.0;
    // the panels: each a shade of its own; a joint is a narrow groove, the sun's side of it in shadow
    vec2 to = (p - uPanel.xy) / uPanel.zw, id = floor(to), at = (to - id) * uPanel.zw / uCm, size = uPanel.zw / uCm;
    float tone = (broad.w - 0.5) * 1.9 + (fine.w - 0.5) * 1.3 + (hash(id + 11.3) - 0.5) * 0.20;
    const float WIDE = 0.55, DEEP = 0.75;
    vec2 across = min(at, size - at) - WIDE;
    vec2 out2 = smoothstep(-cmPx, cmPx, across);      // (0 in the groove)
    vec2 u = mix(at + WIDE, at - size + WIDE, step(size * 0.5, at));                      // (0 .. 2 WIDE, from left and from below)
    float in_ = max(1.0 - out2.x, 1.0 - out2.y);
    if (in_ > 0.0) {
      vec2 falls_ = DEEP * abs(uSun.xy / uSun.z);                                                      // (the sun comes from the left and from above)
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
      vec2 n2 = d2 / max(rad, 1e-3), sun2 = uSun.xy / uSun.z * deep;                                // (is the way to the sun out of it before it meets the rim?)
      float free = smoothstep(-0.18 - cmPx, 0.18 + cmPx, R - length(d2 + sun2));
      float cone = inside * smoothstep(r1 - cmPx, r1 + cmPx, rad);
      tilt = mix(tilt, -n2 * 1.6, cone); ground = mix(ground, free, inside); open *= 1.0 - inside * (0.42 + 0.2 * deep / D); tone = mix(tone, tone - 0.22, inside * (1.0 - cone));
      tone -= 0.16 * (1.0 - inside) * smoothstep(3.4, R, rad);
    }
    vec3 n = normalize(vec3(tilt, 1.0));
    float beam = window(p);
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
    float falls = max(0.0, dot(n, uSun.xyz)) / uSun.z;
    c = stone * SUNLIGHT * vec3(1.12, 1.16, 1.25) * beam * ground * (falls * shade + 0.55 * thrown);
    c += stone * SUNLIGHT * 0.060 * beam * (1.0 - 0.55 * shade) * close * open;   // (the bright wall lights its own shadows)
    c += stone * around * 2.4 * (0.72 + 0.28 * n.z + 0.55 * dot(n.xy, vec2(-0.4, 0.5))) * close * open;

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
  float level = p.y - uPane.z * p.x, climbs = (goes.y - uPane.z * goes.x) * uEye.z, mist = uAir.w, through = 0.0;
  if (part.y > part.x) for (int k = 0; k < 6; k++) {
    float z = mix(part.x, part.y, (float(k) + 0.5) / 6.0), y = level + climbs * z;
    through += (1.0 - z) * (1.0 - z) * smoothstep(uPane.y - mist, uPane.y + mist, y) * smoothstep(uPane.x + mist, uPane.x - mist, y);
  }
  c += SUNLIGHT * uAir.x * through * (part.y - part.x) * 0.5;
  // (so much light spreads a little in the lens, over what lies in the dark beside it)
  float beside = max(max(uGap.x - p.x, p.x - uGap.y), 0.0), over = max(max(uPane.y - level, level - uPane.x), 0.0);
  float off = length(vec2(beside, over)) / t;
  c += SUNLIGHT * 0.8 * uAir.z * (0.006 * exp(-off / (0.018 * uStage.y)) + 0.018 * exp(-off / (0.085 * uStage.y)));
  c = film(c);
  c = mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  c = max(c, NIGHT);
  o = vec4(c + (hash(gl_FragCoord.xy) + hash(gl_FragCoord.yx + 7.7) - 1.0) / 255.0, 1.0);
}`;

const TURN = -0.126;                   // how far aside of the wall's middle the camera stands
const SIDE = 150;                      // the concrete's fine layer repeats after so many centimetres
const MOST = 5.4e6;                    // the largest picture, in pixels

/* Draws the wall for a moment of the chapter, { come, close, rest }, each 0..1: how far the sun has come and how far it
 * has gone again, and where between the two the visitor is (the old glass of the window throws soft veins, which wander
 * as they read). js/story.js has the clock. The full-size canvas exists only from one draw() to the next release(). */
export function startDegree({ canvas, state, pause = () => Promise.resolve(), onLost, onFound }) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  if (!gl) throw new Error('WebGL 2 unavailable');
  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  let none = gl.createVertexArray(), known = new Map();   // (known: the programs that draw the concrete; they stay, it goes and comes: js/keeper.js)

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
  const view = { eye: [0, 0, 1], look: [1, 0, 1, 0], gap: [0, 0, 1, 1], pane: [0, 0, 0, 1], bar: [0, 1, 1, 1], focus: [1, 0], air: [0, 0, 1, 1], dark: false };
  const set = (to, a, b, c, d) => { to[0] = a; to[1] = b; if (to.length > 2) { to[2] = c; if (to.length > 3) to[3] = d; } };
  const COMES = 0.35;                       // (until then there is only the dust that will hang in the light: js/dust)
  function pose({ come = 1, close = 0, rest = 0 }) {
    const { box, size, tall } = plan, D = 1.32 * Math.max(W, H * 0.72), wide = box.x1 - box.x0;
    const near = D * (1 + 0.04 * (1 - smooth(COMES, 1, come)) - 0.03 * smooth(0, 1, close)), c = Math.cos(TURN), s = Math.sin(TURN);
    set(view.eye, -s * near, 0, c * near); set(view.look, c, s, D, 0); set(view.focus, near, 5);   // (sharp in the middle of the picture)
    // the sun comes in through one window, high on the left: it slopes
    const slope = plan.low ? -0.05 : -0.085, left = box.x0 - wide * 0.035 - Math.max(1.25, 0.0016 * H), up = box.y1 + size * 0.60 - slope * box.x1, low = box.y0 - size * 0.5 - slope * box.x0;
    set(view.gap, left, W * 0.75, 2.8, 7); set(view.pane, up, low, slope, 3.6);
    // (the edge that comes, and the one that follows it as the sun goes)
    const a = smooth(0, 1, (come - COMES) / (1 - COMES)), b = smooth(0, 1, close), { pane } = view;
    pane[1] = mix(up, low, a); pane[0] = mix(up, low, b);
    // (a window that is hardly open yet: little light, without an edge; a bright thin line would be all one sees)
    const open = smooth(0, 0.12 * H, pane[0] - pane[1]), part = a * (1 - b);
    pane[3] = mix(15, 3.6, open);
    view.dark = part < 1e-4;
    set(view.bar, box.x1 + wide * (tall ? 0.3 : 0.058), size * 0.085, 4, open);
    set(view.air, 0.038 * part, come * 0.05 + rest * 0.16 + close * 0.05, part, 0.14 * (up - low));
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
    const made = { w, h, k, plan: words, at, area, sheet, broad: null, fine: null, gone() { [sheet, this.broad, this.fine].forEach((t) => gl.deleteTexture(t)); this.broad = this.fine = null; } };
    await pour(made, pause);
    return made;
  }
  // the concrete itself, 8 MB and more on the graphics card, which draws it
  async function pour(made, gap) {
    const again = async (vertex, fragment) => { const key = vertex + fragment; if (!known.has(key)) known.set(key, await build(vertex, fragment)); return known.get(key); };
    const { broad, fine } = await makeConcrete(gl, { build: again, area: made.area, texel: 1 / made.k, side: SIDE, size: 1024, toSun, gap });
    if (gl.isContextLost()) return;
    [made.broad, made.fine].forEach((t) => t && gl.deleteTexture(t)); made.broad = broad; made.fine = fine;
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
      if (!warm) { warm = true; canvas.width = canvas.height = 1; paint({}, 1 / Math.max(W, H)); paint({ close: 1 }, 1); }   // (a graphics card gets ready at the first drawing: not while someone looks; and what is left there is dark)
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
    if (!wall?.broad || !picture || gl.isContextLost()) return false;
    // (a device that can't keep up gets fewer pixels while the picture moves, and all of them when it stands)
    const now = performance.now(), took = now - last; last = now;
    if (took < 250) slow = Math.max(0, slow + (took > Math.max(27, window.SceneIdle.pace() * 1.28) ? 1 : -1));   // (slower than the screen itself is)
    if (slow > 12 && less > (took > 40 ? 0.75 : 0.9)) { less -= 0.15; slow = 0; }
    const all = sharp(), dpr = all * (still ? 1 : less);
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
    if (view.dark) { gl.clearColor(5 / 255, 5 / 255, 7 / 255, 1); gl.clear(gl.COLOR_BUFFER_BIT); return; }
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
    gl.uniform4fv(u.at('uGap'), view.gap); gl.uniform4fv(u.at('uPane'), view.pane); gl.uniform4fv(u.at('uBar'), view.bar);
    gl.uniform4fv(u.at('uAir'), view.air); gl.uniform2fv(u.at('uFocus'), view.focus);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function texture(i, t, name) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(picture.at(name), i); }
  const sharp = () => Math.min(devicePixelRatio || 1, 2, Math.sqrt(MOST / (W * H)));
  function release() { if (state.drawing) return; drop(); if (canvas.width > 1) canvas.width = canvas.height = 1; less = 1; slow = 0; }
  // (its canvas before it is seen: a first picture, still dark)
  function bring() { if (!state.drawing && wall && picture && canvas.width <= 1) { draw({}, true); } }
  const whole = () => Boolean(wall?.broad);
  function give() { if (wall?.broad && !state.drawing) { gl.deleteTexture(wall.broad); gl.deleteTexture(wall.fine); wall.broad = wall.fine = null; } }

  canvas.addEventListener('webglcontextlost', (event) => { event.preventDefault(); picture = wall = small = null; known = new Map(); warm = false; if (!disposed) onLost?.(); });
  canvas.addEventListener('webglcontextrestored', () => { if (disposed) return; none = gl.createVertexArray(); fit().then(() => right() && onFound?.()); });
  return {
    ready: fit(), draw, fit, release, bring, get full() { return !wall || canvas.width > 1; },
    give, pour: (gap) => (wall && !wall.broad ? pour(wall, gap) : Promise.resolve()), get whole() { return whole(); },
    // where the words and the light stand on the stage, for the page's own text: the words' left edge, the light's lower one there;
    // and the sun's whole place there, for the star dust that hangs in it (js/dust): its box, and how its upper and lower edge slope
    get place() {
      if (!plan || !wall) return null;
      pose({});
      const { eye, look, pane, gap } = view, { x0, x1 } = plan.box;
      const seen = (x, y) => { const at = look[2] / (look[1] * (x - eye[0]) + look[0] * eye[2]); return [W / 2 + at * (look[0] * (x - eye[0]) - look[1] * eye[2]), H / 2 - at * (y - eye[1])]; };
      const under = (x) => pane[1] + pane[2] * x;            // (the light's lower edge)
      const from = seen(x0, under(x0)), to = seen(x1, under(x1));
      const slope = (to[1] - from[1]) / (to[0] - from[0]), x = seen(gap[0], 0)[0], upper = seen(x0, pane[0] + pane[2] * x0);
      const high = Math.max(0, upper[1] + slope * ((slope < 0 ? W : x) - from[0])), deep = Math.min(H, from[1] + slope * ((slope < 0 ? x : W) - from[0]));
      return { left: from[0], low: from[1], slope, tall: plan.tall, beam: { x, y: high, w: W - x, h: deep - high, slope } };
    },
    dispose() { disposed = true; release(); gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}
