/* Chapter 05 · Education: my degree in metal letters on a wall, and the sun that finds them.
 *
 * The chapter begins and ends with the line of light that joins the chapters (.light-line,
 * css/works.css). Here it is the gap between two shutters: one opens and the sun goes over the wall
 * from left to right, over one letter after another, while the camera, close to the wall at first,
 * goes back until all of them stand before it; then the other shutter follows and closes the light
 * to a line again, on the far side of the words.
 *
 * One rectangle and one shader (no models, no depth): for each pixel, the ray from the camera is
 * taken to the wall, and through the letters' thickness on the way (letters.js: distances); from
 * there another goes to the sun, through the letters again (their shadow) and out through the gap.
 * The wall's own relief is made once (plaster.js).
 */
import { arrange, distances } from './letters.js';
import { makePlaster } from './plaster.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const soft = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * t * (t * (t * 6 - 15) + 10); };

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
uniform vec4 uDeep;       // the letters' backs and fronts over the wall; under what height the small ones are; their front
uniform vec4 uSun;        // to the sun
uniform vec4 uGap;        // the light: its left and right edge, and how soft each is
uniform vec4 uPane;       // its upper and lower edge (at x = 0), how they slope, how soft
uniform vec4 uBars;       // the window's bars: an upright one and a level one, half their width, their softness
uniform vec3 uLight;      // the exposure; the light in the room; how much is still only the line
uniform vec2 uFocus;      // how far away it is sharp, and how soft it gets elsewhere
uniform vec2 uGlow;       // what spreads from the light: close to it, and wide
uniform float uSeed;

const vec3 SUNLIGHT = vec3(1.0, 0.735, 0.44), NIGHT = vec3(5.0, 5.0, 7.0) / 255.0;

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
// how much sun comes through the window to a point of the wall
float window(vec2 p) {
  float x = smoothstep(uGap.x - uGap.z, uGap.x + uGap.z, p.x) * (1.0 - smoothstep(uGap.y - uGap.w, uGap.y + uGap.w, p.x));
  float y = p.y - uPane.z * p.x, s = uPane.w * (1.0 + 0.0009 * max(0.0, p.x - uGap.x));
  float pane = smoothstep(uPane.y - s, uPane.y + s, y) * (1.0 - smoothstep(uPane.x - s, uPane.x + s, y));
  float bars = 1.0 - smoothstep(uBars.z + uBars.w, uBars.z - uBars.w, abs(p.x - uBars.x));
  bars *= 1.0 - smoothstep(uBars.z + uBars.w, uBars.z - uBars.w, abs(y - uBars.y));
  return x * pane * bars;
}
// what the metal sees of the room: a dark one, the floor in front of the wall lit by the window
vec3 room(vec3 r, float lit) {
  vec3 c = vec3(0.036, 0.034, 0.035) + vec3(0.10, 0.10, 0.108) * smoothstep(-0.05, 0.5, r.y);
  c += vec3(0.62, 0.44, 0.27) * exp(-pow((r.y + 0.42) / 0.20, 2.0)) * (0.25 + 0.75 * smoothstep(0.4, -0.6, r.x));
  c += vec3(3.0, 2.35, 1.65) * exp(-pow((r.x + 0.62 + 0.25 * r.y) / 0.19, 2.0)) * smoothstep(-0.55, 0.1, r.y) * smoothstep(0.85, 0.3, r.y);
  float x = r.x + 0.35 * r.y;
  c += vec3(0.66, 0.60, 0.55) * (smoothstep(0.01, 0.07, x) * smoothstep(0.17, 0.11, x) + 0.35 * smoothstep(0.20, 0.22, x) * smoothstep(0.26, 0.23, x));   // (a doorway, farther off)
  return c * lit;
}
vec3 film(vec3 x) { x *= 0.86; return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }

void main() {
  vec2 s = gl_FragCoord.xy / uStage.z - 0.5 * uStage.xy;
  vec3 dir = vec3(uLook.y * uLook.z + uLook.x * s.x, s.y + uLook.w, -uLook.x * uLook.z + uLook.y * s.x);
  vec2 lean = dir.xy / dir.z;
  vec2 p = uEye.xy - lean * uEye.z;                       // where it meets the wall
  float t = -uEye.z / dir.z;
  float blur = uFocus.y * abs(t * uLook.z - uFocus.x) / (t * uLook.z);   // (in units of the page, on the screen)
  float px = t * (0.5 / uStage.z + blur) * 2.0;           // a pixel there, or as far as it is spread
  vec2 along = uSun.xy / uSun.z;                          // towards the sun, for each unit off the wall

  float base = letters(p);
  bool near = base < uDeep.y * (length(lean) + length(along)) + 26.0;
  bool small = p.y < uDeep.z;
  float back = uDeep.x * (small ? 0.35 : 1.0), front = small ? uDeep.w : uDeep.y;

  /* ---- the wall ---- */
  vec2 cm = p / uCm;
  vec4 broad = texture(uBroad, (cm - uArea.xy) * uArea.zw, log2(1.0 + blur * uStage.z)), fine = texture(uFine, cm / uSide, log2(1.0 + blur * uStage.z));
  vec2 tilt = (broad.xy - 0.5) * 2.0 + (fine.xy - 0.5) * 2.0;
  vec3 n = normalize(vec3(tilt, 1.0));
  float rise = uSun.w;
  float ground = smoothstep(rise + 0.16, rise - 0.12, broad.z / 0.7) * smoothstep(rise + 0.30, rise - 0.22, fine.z / 0.7);
  float shade = 1.0, close = 1.0, thrown = 0.0;
  if (near) {
    // the letters' shadow: the way to the sun leads through them; the farther off, the softer
    for (int k = 0; k < 11; k++) {
      float z = mix(back, front, float(k) / 10.0), w = 0.35 + 0.055 * z / uSun.z + px;
      shade = min(shade, smoothstep(-w, w, letters(p + along * z)));
    }
    float d = letters(p + along * back * 0.4), stands = mix(uDeep.y, uDeep.w, smoothstep(uDeep.z + uCm, uDeep.z - uCm, p.y));
    close = mix(1.0, smoothstep(-stands * 0.8, stands * 2.4, d), 0.5);
    // (and what their polished sides throw back on to the wall)
    if (base < front * 1.6) thrown = max(0.0, dot(outward(p, 1.5), uSun.xy) / length(uSun.xy)) * exp(-pow(max(base, 0.0) / (front * 0.62), 2.0)) * smoothstep(-1.0, 2.0, base) * shade;
  }
  float beam = window(p);
  vec2 pane = vec2(p.x + 0.45 * p.y, p.y - 0.2 * p.x) / uStage.y;
  beam *= 0.80 + 0.40 * (0.6 * noise(pane * vec2(2.1, 5.0) + 3.0) + 0.4 * noise(pane * vec2(5.0, 13.0)));   // (old glass is not even)
  vec3 stone = mix(vec3(0.66, 0.595, 0.505), vec3(0.79, 0.735, 0.655), clamp(broad.w * 1.5 - 0.25 + (fine.w - 0.5) * 1.3, 0.0, 1.0));
  float falls = max(0.0, dot(n, uSun.xyz)) / uSun.z;
  vec3 c = stone * SUNLIGHT * 1.20 * beam * ground * (falls * shade + 0.36 * thrown);
  c += stone * SUNLIGHT * vec3(0.95, 1.0, 1.12) * 0.085 * beam * (1.0 - 0.55 * shade) * close;   // (the bright wall lights its own shadows)
  // the light in the room: from the lit floor and wall, a little cooler from the sky
  vec3 around = mix(vec3(0.120, 0.120, 0.137), vec3(0.155, 0.137, 0.127), smoothstep(0.6, -0.6, n.y * 0.7 + s.y / uStage.y));
  vec2 corner = s / uStage.xy; around *= 0.86 * (1.0 - 1.15 * dot(corner, corner));
  c += stone * around * uLight.y * (0.72 + 0.28 * n.z + 0.55 * dot(n.xy, vec2(-0.4, 0.5))) * close * (1.0 - 0.3 * smoothstep(0.15, 0.6, fine.z + broad.z * 0.5));

  /* ---- the letters ---- */
  if (near) {
    float aa = px * 0.7, fine_ = (small ? 0.9 : uCm * 0.55) + px * 0.5, side = 1e3, hit = front, before = 1e3, was = front;
    vec2 q = p;
    int steps = base > front * length(lean) + 2.0 ? 0 : int(clamp((front - back) * length(lean) * uStage.z / t / 1.2, 2.0, 24.0));
    for (int k = 0; k <= steps; k++) {
      float z = mix(front, back, float(k) / float(max(steps, 1))); vec2 at = p + lean * z; float d = letters(at);
      if (d < 0.0 && side > 0.0) z = mix(was, z, clamp(before / (before - d), 0.0, 1.0));   // (between two steps)
      if (d < side) { if (side > 0.0) { hit = z; q = p + lean * z; } side = d; }
      before = d; was = z;
    }
    vec3 v = -normalize(dir);
    if (side < aa) {
      // a side: bare metal, turned to the sun or away from it; near the wall it mirrors the wall
      vec2 out_ = outward(q, fine_); vec3 m = vec3(out_, 0.0), r = reflect(-v, m);
      float up = mix(0.6, clamp((hit - back) / (front - back), 0.0, 1.0), smoothstep(0.7, 2.5, (front - back) * length(lean) / px));   // (seen edge on, it is one line)
      float b = window(q - along * hit);
      float glad = max(0.0, dot(m, uSun.xyz));
      vec3 wallward = stone * (SUNLIGHT * 0.9 * window(q + out_ * 14.0) * (0.25 + 0.75 * smoothstep(-0.2, 0.4, dot(out_, uSun.xy))) + around * uLight.y);
      vec3 metal = vec3(0.62, 0.47, 0.32);
      float turned = noise(vec2(q.x + q.y, hit * 2.0) * 1.3);   // (cut, not polished)
      vec3 e = metal * mix(wallward * (1.0 - 0.75 * up), room(r, uLight.y), 0.25 + 0.6 * up) + metal * SUNLIGHT * b * (glad * (0.42 + 0.5 * turned) + 1.6 * smoothstep(0.80, 1.0, up) * smoothstep(0.1, 0.8, glad));
      e *= 0.6 + 0.4 * up;
      c = mix(c, e, 1.0 - smoothstep(-aa, aa, side));
    }
    vec2 f = p + lean * front; float d = letters(f);
    if (d < aa) {
      // the face: brushed upright, dark because the room is; the sun lies across the brushing as a sheen
      vec2 out_ = outward(f, fine_); float bevel = small ? 0.5 : min(uCm * 0.30, 1.1);
      float cut = smoothstep(-bevel - aa, -bevel + aa, d) * min(1.0, 2.2 * bevel / (bevel + aa)) * (small ? 0.4 : 1.0), pillow = smoothstep(-uCm * 2.2, 0.0, d);
      vec2 g = f / uCm;
      float hair = noise(vec2(g.x * 34.0, g.y * 0.35)) * 0.45 + noise(vec2(g.x * 17.0 + 7.0, g.y * 0.12)) * 0.25 + noise(vec2(g.x * 71.0, g.y * 0.9)) * 0.3 - 0.5;
      vec3 m = normalize(vec3(out_ * (0.05 * pillow + 1.0 * cut) + vec2(hair * 0.03, 0.0), 1.0));
      vec3 r = reflect(-v, m), h = normalize(v + uSun.xyz);
      float b = window(f - along * front);
      vec3 metal = mix(vec3(0.125, 0.112, 0.101), vec3(0.72, 0.60, 0.46), cut);
      // (brushed: what it mirrors is drawn out across the brushing)
      vec3 seen = (room(r, 1.0) + room(normalize(r + vec3(0.045, 0.0, 0.0)), 1.0) + room(normalize(r - vec3(0.045, 0.0, 0.0)), 1.0)) / 3.0;
      float hx = dot(h, vec3(1, 0, 0)) - m.x, hy = h.y - m.y, hz = dot(h, m);
      float sheen = exp(-(hx * hx / 0.16 + hy * hy / 0.055) / (hz * hz));
      vec3 e = metal * mix(seen, vec3(0.03), cut) * uLight.y * (1.0 + 0.5 * hair);
      e += metal * SUNLIGHT * b * (0.05 * sheen * (1.0 + 0.5 * hair) + cut * 3.0 * pow(max(0.0, dot(m, uSun.xyz)), 2.0) + 0.012);
      c = mix(c, e, 1.0 - smoothstep(-aa, aa, d));
    }
  }

  /* ---- the picture ---- */
  // (so much light spreads a little in the lens, over what lies in the dark beside it)
  float beside = max(max(uGap.x - p.x, p.x - uGap.y), 0.0), level = p.y - uPane.z * p.x, over = max(max(uPane.y - level, level - uPane.x), 0.0);
  float off = length(vec2(beside, over)) / t;
  c += SUNLIGHT * (uGlow.x * exp(-off / (0.018 * uStage.y)) + uGlow.y * exp(-off / (0.085 * uStage.y)));
  c = film(c * uLight.x);
  c = mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  c = max(c, NIGHT);
  if (uLight.z > 0.0) {   // the line itself, as the page draws it
    float x = abs(s.x), y = 0.5 - s.y / uStage.y;
    float ends = clamp((y - 0.22) / 0.015, 0.0, 1.0) * clamp((0.78 - y) / 0.015, 0.0, 1.0);
    float core = clamp((max(1.25, 0.0016 * uStage.y) - x) * uStage.z + 0.5, 0.0, 1.0);
    vec3 l = mix(NIGHT, mix(NIGHT + 0.22 * exp(-x / (0.018 * uStage.y)) * vec3(1.0, 0.84, 0.63), vec3(255.0, 243.0, 220.0) / 255.0, core), ends);
    c = mix(c, l, uLight.z);
  }
  o = vec4(c + (hash(gl_FragCoord.xy + uSeed) + hash(gl_FragCoord.yx + 7.7) - 1.0) / 255.0 * (1.0 - uLight.z), 1.0);
}`;

export function startDegree({ canvas, state, coarse = false, pause = () => Promise.resolve(), onError, onFrame }) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  if (!gl) throw new Error('WebGL 2 unavailable');
  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  const none = gl.createVertexArray();

  async function build(vertex, fragment) {
    const program = gl.createProgram();
    for (const [type, text] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s);
    }
    gl.linkProgram(program);
    if (parallel) while (!gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR) && !gl.isContextLost()) await new Promise((r) => setTimeout(r, 12));
    else await pause();
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || gl.getAttachedShaders(program)?.map((s) => gl.getShaderInfoLog(s)).join() || 'program');
    const known = {};
    return { program, at: (name) => (known[name] ??= gl.getUniformLocation(program, name)) };
  }

  let W = 1, H = 1, dpr = 1, plan = null, disposed = false, built = false;
  let picture, plaster, sheet, sheetAt;
  const cm = () => plan.size * 0.7 / 24;    // (a capital is 24 cm high)

  /* ---- the camera and the light, at a moment of the chapter ---- */
  const view = {};
  function pose(p) {
    const { open, close } = p, { box } = plan, D = 1.32 * Math.max(W, H * 0.72);
    const wide = box.x1 - box.x0;
    // the line stands at the words' beginning, and at their end
    const from = box.x0 - wide * 0.035, to = box.x1 + wide * 0.02;
    const goes = soft(0.02, 1, open), leaves = soft(0, 0.98, close);
    const nearness = plan.tall ? 1.45 : 1.7;
    const away = mix(1 / nearness, 1, goes) * mix(1, 1 / nearness, leaves);
    const turn = (plan.tall ? 0.62 : 0.70) * (1 - goes) - 0.62 * leaves + (0.5 - p.rest) * 0.05 * goes * (1 - leaves);
    const lookX = mix(mix(from, 0, goes), to, leaves), lookY = mix(mix((box.y0 + box.y1) / 2, 0, goes), (box.y0 + box.y1) / 2, leaves) * 0.8;
    const c = Math.cos(turn), sn = Math.sin(turn), far = D * away;
    view.eye = [lookX - sn * far, lookY, c * far];
    view.look = [c, sn, D, 0];
    const scale = D / far;
    // the shutters: the right one opens first, the left one closes after it
    const core = Math.max(1.25, 0.0016 * H) / scale / c;
    const wideOpen = W * 0.75;
    view.left = mix(from - core, to - core, soft(0.0, 1, close));
    view.right = mix(mix(from + core, wideOpen, soft(0, 0.94, open) ** 1.25), to + core, soft(0, 0.8, close));
    const gap = view.right - view.left;
    const w = clamp(gap * 0.25, 0.4, 5);
    view.gap = [view.left, view.right, Math.min(w, 4.5), clamp(gap * 0.25, 0.4, 11)];
    // its height: the line's own at first
    const line = H * 0.28 / scale, tallNow = soft(0.0, 0.42, open) * (1 - soft(0.6, 1, close));
    const slope = -0.085;
    const top = mix(lookY + line, box.y1 + plan.size * 0.60 - slope * box.x1, tallNow);
    const bottom = mix(lookY - line, box.y0 - plan.size * 0.5 - slope * box.x0, tallNow);
    view.pane = [top, bottom, slope * tallNow, clamp(gap * 0.2, 1, 6)];
    view.bars = [box.x1 + wide * 0.085, 1e5, plan.size * 0.09, 4];
    // the eye gets used to the light: a thin line is glaring, a sunny wall is not
    const lit = clamp(gap / (wide * 0.55));
    view.exposure = mix(2.1, 1, smooth(0, 0.6, lit));
    view.room = lit ** 0.6 * mix(0.75, 1, lit);
    view.glow = [mix(0.10, 0.006, smooth(0, 0.22, lit)), mix(0.004, 0.018, smooth(0, 0.3, lit))];
    view.focus = [far, 5 * smooth(0, 0.08, lit)];
    view.line = Math.max(1 - smooth(0.0, 0.07, open), smooth(0.93, 1, close));
  }

  function draw(p) {
    pose(p);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const u = picture, k = cm();
    gl.useProgram(u.program); gl.bindVertexArray(none);
    [[plaster.broad, 'uBroad'], [plaster.fine, 'uFine'], [sheet, 'uLetters']].forEach(([texture, name], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, texture); gl.uniform1i(u.at(name), i); });
    gl.uniform3f(u.at('uStage'), W, H, dpr);
    gl.uniform3fv(u.at('uEye'), view.eye); gl.uniform4fv(u.at('uLook'), view.look);
    gl.uniform1f(u.at('uCm'), k);
    gl.uniform4f(u.at('uArea'), area.x, area.y, 1 / area.w, 1 / area.h); gl.uniform1f(u.at('uSide'), SIDE);
    gl.uniform4f(u.at('uSheet'), sheetAt.x, sheetAt.y, 1 / sheetAt.W, 1 / sheetAt.H);
    gl.uniform4f(u.at('uDeep'), 0.9 * k, 3.3 * k, plan.split, 1.1 * k);
    const e = SUN.height; gl.uniform4f(u.at('uSun'), toSun[0] * Math.cos(e), toSun[1] * Math.cos(e), Math.sin(e), Math.tan(e));
    gl.uniform4fv(u.at('uGap'), view.gap); gl.uniform4fv(u.at('uPane'), view.pane); gl.uniform4fv(u.at('uBars'), view.bars);
    gl.uniform3f(u.at('uLight'), view.exposure, view.room, view.line);
    gl.uniform2fv(u.at('uGlow'), view.glow); gl.uniform2fv(u.at('uFocus'), view.focus);
    gl.uniform1f(u.at('uSeed'), 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  const SIDE = 150;
  let area = null;
  function size() {
    W = Math.max(1, canvas.clientWidth); H = Math.max(1, canvas.clientHeight);
    dpr = Math.min(devicePixelRatio || 1, coarse && Math.min(W, H) < 500 ? 2 : 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  }
  const ready = (async () => {
    size();
    plan = arrange(W, H, state.lip || 0);
    const k = cm();
    const d = await distances(plan, dpr, pause);
    sheet = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, sheet);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.R16F, d.w, d.h);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, d.w, d.h, gl.RED, gl.FLOAT, d.data);
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    sheetAt = d;
    area = { x: -0.62 * W / k, y: -0.6 * H / k, w: 1.24 * W / k, h: 1.2 * H / k };
    plaster = await makePlaster(gl, { build, area, texel: 1 / k, side: SIDE, size: 1024, toSun, gap: pause });
    picture = await build(VERTEX, FRAGMENT);
    built = true;
  })();
  ready.catch((error) => { if (!disposed) onError?.(error); });
  return { ready, draw, gl, view, get plan() { return plan; } };
}
