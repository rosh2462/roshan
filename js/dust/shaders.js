/* The star dust's two programs: its points (loose stars, then grains) and the pictures they come out of.
 *
 * A passage leads from one place (A) to the next (B). Every grain has its own cell in both: it leaves when a soft,
 * uneven front reaches that cell, glides out to its place on a ribbon and, later, from there to the next. The cell's
 * time is the same number in both programs, so the picture has a hole exactly while its grain is away.
 * All lengths are units of the page, from the middle of the stage, y down; z comes towards the eye. */

const SHARED = /* glsl */ `#version 300 es
precision highp float; precision highp sampler2D;
uniform vec4 uStage;                    // width, height, pixels to a unit, how far away the eye is
uniform vec4 uA, uB;                    // the two places: middle, half size
uniform vec4 uCropA, uCropB;            // what of each picture is shown
uniform vec4 uThere;                    // is a picture at A, and is it whole; the same for B
uniform vec4 uWhen;                     // the first and last grain leave; the first and last arrive
uniform vec3 uTell;                     // how far the passage is, how far the glide, the time
uniform sampler2D uPicA, uPicB, uCells; // (uCells: its place in the two orders, and how its middle is moved)
uniform vec2 uOrder;                    // which of the two orders counts
uniform float uSide;
float turn(vec2 orders) { return dot(orders, uOrder); }
float leaves(float o) { return mix(uWhen.x, uWhen.y, o); }
float lands(float o) { return mix(uWhen.z, uWhen.w, o); }
`;

export const POINTS = SHARED + /* glsl */ `
layout(location = 0) in vec4 aCell;     // the middle of its cell in the picture, two dice
layout(location = 1) in vec4 aDice;     // its place in the two orders, two dice
layout(location = 2) in vec3 aHead;     // where it lands on the headset, and when the light comes there, 0 to 1
uniform vec3 uGrain;                    // how wide a cell is; which level of a picture has one texel to a cell; how large the stars are
uniform vec2 uCount;                    // how many of the points are loose stars; the number of the last mote
uniform vec3 uRoom;                     // as far as the ribbon may go from its middle: the words stand there; and how far it flows along itself
uniform vec2 uKind;                     // what A and B are: 0 a picture, 1 the ring's mouth, 2 the sunbeam, 3 the headset
uniform vec3 uMouth;                    // the mouth: its middle, and how far from there anything can be seen
uniform vec4 uRibbon;                   // the way it leads, half its length, half its width
uniform vec4 uBend;                     // how far it swings, how far it is deep, how it is twisted, how fast that travels
uniform vec4 uBeam;                     // where the sun falls: how its edges slope, its upper one, its lower one, its left one
uniform vec3 uSky;                      // how bright the loose stars are; the gold of A and of B
out vec4 vColor; out float vWide;
const vec3 GOLD = vec3(1.0, 0.80, 0.50);

float ease(float t) { t = clamp(t, 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
// the curl of a few slow waves: it stirs the dust and crowds it nowhere
vec2 wander(vec2 p, float t) {
  vec2 v = vec2(0.9, -1.0) * cos(dot(p, vec2(1.0, 0.9)) * 2.1 + t * 0.9 + 1.0);
  v += vec2(-0.7, -1.3) * 0.70 * cos(dot(p, vec2(1.3, -0.7)) * 3.3 - t * 0.7 + 4.0);
  return v + vec2(1.5, 0.4) * 0.45 * cos(dot(p, vec2(-0.4, 1.5)) * 5.1 + t * 1.1 + 2.0);
}
// is a picture standing before this place?
float stands(vec2 at, vec4 b, vec2 there, bool second) {
  vec2 uv = (at - b.xy) / b.zw * 0.5 + 0.5;
  if (there.x < 0.5 || any(lessThan(uv, vec2(0.0))) || any(greaterThanEqual(uv, vec2(1.0)))) return 0.0;
  if (there.y > 0.5) return 1.0;
  float o = turn(texelFetch(uCells, ivec2(uv * uSide), 0).xy);
  return second ? step(lands(o), uTell.x) : step(uTell.x, leaves(o));
}
void nothing() { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 1.0; vColor = vec4(0.0); vWide = 0.0; }
void show(vec2 at, float wide, vec4 color) {
  if (uMouth.z > 0.0) color *= 1.0 - smoothstep(uMouth.z * 0.72, uMouth.z, length(at - uMouth.xy));
  vColor = color; vWide = wide * uStage.z; gl_PointSize = vWide + 1.5;
  gl_Position = vec4(at / uStage.xy * vec2(2.0, -2.0), 0.0, 1.0);
}
void main() {
  float t = uTell.x, bright = aDice.z * aDice.z; bright *= bright; float rare = bright * bright;
  vec3 star = mix(vec3(1.0, 0.95, 0.88), vec3(0.86, 0.93, 1.0), aDice.w);

  /* ---- the loose stars: we glide past them, slowly ---- */
  if (gl_VertexID < int(uCount.x)) {
    float z = fract(aCell.z + uTell.y), deep = mix(4.0, 1.0, z);
    vec2 at = (aCell.xy * 2.0 - 1.0) * uStage.xy * 1.15 / deep;
    float light = (0.28 + 0.72 * bright) * smoothstep(0.0, 0.25, z) * smoothstep(1.0, 0.86, z) * mix(0.5, 1.0, z) * uSky.x;
    if (light < 0.01) { nothing(); return; }
    light *= 1.0 - max(stands(at, uA, uThere.xy, false), stands(at, uB, uThere.zw, true));
    show(at, (0.9 + 1.0 * rare) * mix(0.8, 1.15, z) * uGrain.z, vec4(star * light, 0.0));
    return;
  }

  /* ---- a grain: where it is from and where it goes ---- */
  float o = turn(aDice.xy); if (uKind.y > 2.5) o = aHead.z;      // (the first to land there are the first to leave: none has to hurry)
  float from = leaves(uKind.y > 2.5 ? mix(o, aCell.z, 0.25) : uKind.x == 1.0 ? mix(o, aCell.z, 0.75) : o), to = lands(o), s = (t - from) / (to - from);
  bool mote = float(gl_VertexID) < uCount.y;
  if (uKind.x < 1.5 && s <= 0.0 || uKind.y < 0.5 && s >= 1.0) { nothing(); return; }   // (it is a part of the picture)
  s = clamp(s, 0.0, 1.0);
  vec2 q = aCell.xy * 2.0 - 1.0; float far = aCell.w * 2.0 - 1.0, wing = far * (0.3 + 0.7 * far * far); vec3 own[2], home[2]; vec2 lit = vec2(1.0);
  // (most of the dust is not seen where the sun is: it may come out, and go, that much nearer to where it goes to, or is from)
  vec2 mids[2]; mids[0] = uA.xy; mids[1] = uB.xy; if (!mote && uKind.x == 2.0) mids[0] = mix(uA.xy, uB.xy, 0.34); if (!mote && uKind.y == 2.0) mids[1] = mix(uB.xy, uA.xy, vec2(0.34, -0.06));
  for (int i = 0; i < 2; i++) {
    float kind = i == 0 ? uKind.x : uKind.y; vec4 b = i == 0 ? uA : uB;
    home[i] = vec3(b.xy + q * b.zw, 0.0); own[i] = star;
    if (kind < 0.5) own[i] = i == 0 ? textureLod(uPicA, uCropA.xy + aCell.xy * uCropA.zw, uGrain.y).rgb : textureLod(uPicB, uCropB.xy + aCell.xy * uCropB.zw, uGrain.y).rgb;
    else if (kind < 1.5) { home[i] = vec3(b.xy + (q + 0.6 * vec2(wing, aCell.z - 0.5)) * 0.46 * b.zw, -2.2 * uStage.w); lit[i] = 0.0; }
    else if (kind < 2.5) {                                // (in the sunbeam it hangs at all depths; only some of it is seen)
      vec2 w = q + 0.16 * wander(q * 1.3, 0.0) + (aCell.zw - 0.5) * 0.2; float deep = aDice.w * 2.0 - 1.0;
      w += (wander(q * 2.0 + aCell.zw * 5.0, uTell.z * 0.22) * 0.013 + vec2(0.0, 0.010) * sin(uTell.z * 0.17 + aCell.w * 6.3)) * (1.0 + 0.5 * deep);
      vec2 in_ = smoothstep(vec2(1.0), vec2(0.72), abs(w));
      home[i] = vec3(mids[i] + w * b.zw, deep * 0.22 * uStage.w); lit[i] = mote ? in_.x * in_.y * 0.5 : 0.0;
    } else home[i] = vec3(aHead.xy, 0.0);
  }

  /* ---- the ribbon: a long bend in depth, twisted; the twist travels along it, the grains themselves go little ---- */
  float u1 = ease(s / (uKind.x > 0.5 && uKind.x < 1.5 ? 0.46 : 0.56)), u2 = ease((s - 0.44) / 0.56), k = u1 * (1.0 - u2), flow = t - 0.5;
  vec2 n = uRibbon.xy, m = vec2(-n.y, n.x); if (m.x < 0.0) m = -m;
  float g = (aCell.z + aCell.w + aDice.w - 1.5) * 1.15;
  float L = dot(q, n) / 1.25 + flow * uRoom.z + g * 0.07, across = dot(q, m) * 0.55 + wing * 0.42;
  across *= 0.45 + 0.55 * min(abs(across), 1.2);                                 // (a dense middle, airy edges)
  across += 0.030 * sin(across * 34.0 + 2.5 * sin(L * 2.3 + 1.0) + flow * 2.0) + 0.016 * sin(across * 79.0 - 3.0 * sin(L * 3.1)); // (and threads, along the way it goes)
  float twist = 0.9 + uBend.z * L - flow * uBend.w, swing = uBend.x * sin(L * 3.0 - flow * 2.4 + 0.3);
  vec3 ribbon = vec3(n * L * uRibbon.z + m * swing, (-L + 0.35 * sin(L * 2.2 + 1.0)) * uBend.y);
  ribbon += vec3(m * cos(twist), sin(twist)) * across * uRibbon.w * (1.0 - 0.45 * L * L);
  if (uKind.x == 1.0) home[0] = vec3(uA.xy + ribbon.xy * 0.9, -2.2 * uStage.w);   // (in the ring's middle it is the same river, far away: it comes nearer)
  ribbon.xy += mix(mids[0], mids[1], ease(s));
  vec3 p = mix(mix(home[0], ribbon, u1), home[1], u2);
  p.xy += wander(p.xy / uStage.x * 2.0 + aCell.zw * 0.25, t * 2.0 + uTell.z * 0.2) * 0.022 * min(uStage.x, uStage.y) * 4.0 * k * (1.0 - k * 0.75);

  /* ---- in depth, and its light: its own colour near a picture, a star's on the way ---- */
  vec2 mid = mix(mids[0], mids[1], ease(s)); float near = uStage.w / (uStage.w - p.z); p.xy = mid + (p.xy - mid) * near;
  vec2 over = max(abs(p.xy - mid) - uRoom.xy * 0.5, 0.0), soft_ = uRoom.xy * 0.5;
  p.xy -= sign(p.xy - mid) * (over - soft_ * (1.0 - exp(-over / soft_))) * smoothstep(0.0, 0.25, s) * smoothstep(1.0, 0.75, s);
  float loose = smoothstep(0.0, 0.14, s) * smoothstep(1.0, 0.86, s), gone = smoothstep(0.02, 0.34, s), back = smoothstep(0.66, 0.97, s);
  if (uKind.x > 0.5) { gone = 1.0; loose = smoothstep(1.0, 0.86, s); }
  if (uKind.y > 0.5) { back = 0.0; loose = uKind.x > 0.5 ? 1.0 : smoothstep(0.0, 0.14, s); }
  float shine = (1.0 - 0.4 * k * exp(-across * across * 14.0)) * (0.045 + 1.05 * mix(bright, rare, 0.75 * k)) * mix(0.70, 1.30, smoothstep(0.75, 1.25, near)) * mix(1.0, 0.50 + 0.50 * abs(cos(twist)), k);   // (where it is seen from the side it is dense enough)
  float half_ = smoothstep(0.40, 0.60, s), drawn = abs(2.0 * smoothstep(0.1, 0.9, s) - 1.0);
  vec3 tint = mix(own[0] / max(max(own[0].r, own[0].g), max(own[0].b, 0.02)), own[1] / max(max(own[1].r, own[1].g), max(own[1].b, 0.02)), half_);
  vec3 way = mix(mix(star, tint, (0.25 + 0.5 * drawn) * (1.0 - 0.8 * rare)), GOLD * mix(0.9, 1.1, aDice.w), mix(uSky.y, uSky.z, uKind.y == 2.0 ? smoothstep(0.04, 0.42, s) : smoothstep(0.25, 0.75, s))) * shine;
  vec3 color = mix(mix(own[0], way, gone), own[1], back);
  float light = mix(mix(lit.x, 1.0, smoothstep(0.0, uKind.x < 1.5 ? 0.16 : 0.35, s)) * (uKind.x == 1.0 ? mix(0.62, 1.0, smoothstep(0.12, 0.52, s)) : 1.0), lit.y, uKind.y == 2.0 && !mote ? smoothstep(0.42, 0.90, s) : smoothstep(0.55, 1.0, s));
  if (uKind.y == 2.0 && !mote) light *= 1.0 - smoothstep(0.47, 0.67, t);      // (none is left hanging in the shade when the sun is there)
  if (uKind.x == 2.0 && !mote) light *= mix(0.10, 1.0, smoothstep(0.24, 0.43, t));   // (it is seen as the sun goes, not in front of the letters)
  if (uKind.y > 2.5) light *= mix(1.0, 0.62, smoothstep(0.5, 1.0, s)) * (1.0 - smoothstep(0.62 + 0.33 * aHead.z, 0.70 + 0.29 * aHead.z, t));   // (on the headset it goes out as the light comes there)
  if (p.z < -0.12 * uB.z && uKind.y < 2.5) light *= 1.0 - max(stands(p.xy, uA, uThere.xy, false), stands(p.xy, uB, uThere.zw, true));
  if (mote && (uKind.x == 2.0 || uKind.y == 2.0)) {    // (dust is seen where the sun falls: none in the shade, where the words stand)
    float y = p.y - uBeam.x * p.x; light *= mix(smoothstep(uBeam.y, uBeam.y + 22.0, y) * (1.0 - smoothstep(uBeam.z - 26.0, uBeam.z - 6.0, y)) * smoothstep(uBeam.w, uBeam.w + 16.0, p.x), 1.0, k);
  }
  if (light < 0.004) { nothing(); return; }
  show(p.xy, mix(uGrain.x * 1.16, (0.95 + 0.80 * rare) * mix(1.0, 0.84, k) * uGrain.z * mix(1.0, clamp(near, 0.35, 2.2), 0.6) * (uKind.y > 2.5 ? mix(1.0, 0.85, smoothstep(0.5, 1.0, s)) : 1.0), loose), vec4(color * light, 1.0 - loose));
}`;

// (bright on the dark, as light is; only where it is a part of a picture it covers what is behind it)
export const GRAIN = /* glsl */ `#version 300 es
precision highp float;
in vec4 vColor; in float vWide; out vec4 o;
void main() {
  o = vColor * clamp(vWide * 0.5 + 0.5 - length(gl_PointCoord - 0.5) * (vWide + 1.5), 0.0, 1.0);
  o.a = max(o.a, 0.04 * max(o.r, max(o.g, o.b)));   // (a breath of cover: a browser that converts colours may drop light which has none at all)
}`;

export const QUADS = SHARED + /* glsl */ `
out vec2 vAt; flat out int vSecond;
void main() {
  int i = gl_VertexID % 6; vSecond = gl_VertexID / 6;
  vec2 c = vec2(i == 1 || i == 2 || i == 4 ? 1.0 : -1.0, i == 2 || i == 4 || i == 5 ? 1.0 : -1.0);
  vec4 b = vSecond > 0 ? uB : uA; bool there = (vSecond > 0 ? uThere.z : uThere.x) > 0.5;
  vAt = c * (1.0 + 1.0 / b.zw);
  gl_Position = there ? vec4((b.xy + vAt * b.zw) / uStage.xy * vec2(2.0, -2.0), 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`;
export const PICTURE = SHARED + /* glsl */ `
in vec2 vAt; flat in int vSecond; out vec4 o;
uniform vec4 uLook;                     // for each: which level of it, how much brighter
void main() {
  bool second = vSecond > 0; vec4 b = second ? uB : uA, crop = second ? uCropB : uCropA; vec2 look = second ? uLook.zw : uLook.xy;
  vec2 at = vAt * b.zw, uv = clamp(vAt * 0.5 + 0.5, 0.0005, 0.9995);
  float corner = b.z * 0.08; vec2 in_ = abs(at) - b.zw + corner;
  float there = clamp(0.5 - (length(max(in_, 0.0)) + min(max(in_.x, in_.y), 0.0) - corner) * uStage.z, 0.0, 1.0);
  vec3 c = second ? textureLod(uPicB, crop.xy + uv * crop.zw, look.x).rgb : textureLod(uPicA, crop.xy + uv * crop.zw, look.x).rgb;
  if ((second ? uThere.w : uThere.y) < 0.5) {
    // the cells are no squares: each pixel belongs to the nearest of their moved middles, with an edge of about a pixel
    vec2 g = uv * uSide; ivec2 i0 = ivec2(g); float sum = 0.0, has = 0.0, sharp = 3.5 * b.z / uSide * uStage.z;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      ivec2 i = i0 + ivec2(x, y); if (any(lessThan(i, ivec2(0))) || any(greaterThanEqual(i, ivec2(uSide)))) continue;
      vec4 cell = texelFetch(uCells, i, 0); vec2 d = vec2(i) + 0.5 + (cell.zw - 0.5) * 0.9 - g;
      float w = exp(-dot(d, d) * sharp), when = turn(cell.xy); sum += w;
      has += w * (second ? step(lands(when), uTell.x) : step(uTell.x, leaves(when)));
    }
    there *= has / sum;
  }
  o = vec4(c * look.y, 1.0) * there;
}`;
