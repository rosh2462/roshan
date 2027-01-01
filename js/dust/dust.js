/* DRAFT 1: four ways of moving (WAY 1..4), to be compared on the bench */
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
function dice(seed) {
  return () => { seed = (seed + 0x6D2B79F5) | 0; let v = Math.imul(seed ^ (seed >>> 15), 1 | seed); v = (v + Math.imul(v ^ (v >>> 7), 61 | v)) ^ v; return ((v ^ (v >>> 14)) >>> 0) / 4294967296; };
}

const TIMES = /* glsl */ `
const vec2 LEAVE = vec2(0.02, 0.32), LAND = vec2(0.68, 0.98);
float leaves(float o) { return mix(LEAVE.x, LEAVE.y, o); }
float lands(float o) { return mix(LAND.x, LAND.y, o); }
`;
const POINTS = (way) => /* glsl */ `#version 300 es
precision highp float; precision highp sampler2D;
#define WAY ${way}
layout(location = 0) in vec4 aCell;    // where in the picture (the jittered middle of its cell), two dice
layout(location = 1) in vec4 aDice;    // order of leaving, three dice
layout(location = 2) in vec2 aHead;
uniform vec4 uStage;                   // width, height, pixels to a unit, the eye's distance
uniform vec4 uA, uB;                   // the two places: middle, half size
uniform vec4 uCropA, uCropB;
uniform vec4 uTell;                    // which passage, how far, glide, time
uniform vec2 uGrain;                   // a cell in units; level of the small picture
uniform sampler2D uPicA, uPicB, uCells;
uniform float uStars;                  // how many of the points are loose stars
uniform vec4 uMouth, uBeam;
out vec4 vColor; out vec2 vSize;
${TIMES}
const float PI = 3.14159265;
float bump(float s) { float k = sin(PI * clamp(s, 0.0, 1.0)); return k * k; }
float ease(float t) { t = clamp(t, 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
vec2 wander(vec2 p, float t) {          // (the curl of a few waves: it stirs without crowding)
  vec2 v = vec2(0.0);
  v += vec2(0.9, -1.0) * 1.0 * cos(dot(p, vec2(1.0, 0.9)) * 2.1 + t * 0.9 + 1.0);
  v += vec2(-0.7, -1.3) * 0.7 * cos(dot(p, vec2(1.3, -0.7)) * 3.3 - t * 0.7 + 4.0);
  v += vec2(1.5, 0.4) * 0.45 * cos(dot(p, vec2(-0.4, 1.5)) * 5.1 + t * 1.1 + 2.0);
  return v;
}
void main() {
  vec2 size = uStage.xy; float px = uStage.z, eye = uStage.w, t = uTell.y;
  vec3 p; vec3 color; float light, solid = 0.0, d;
  float rare = aDice.y * aDice.y; rare *= rare * aDice.y;
  vec3 star = mix(vec3(1.0, 0.95, 0.88), vec3(0.86, 0.93, 1.0), aDice.w);
  if (float(gl_VertexID) < uStars) {
    float z = fract(aDice.x + aDice.w / 256.0 + uTell.z), deep = mix(4.0, 1.0, z);
    vec2 q = (aCell.xy * 2.0 - 1.0) * size * 1.15;
    p = vec3(q / deep * 1.0, 0.0); color = star;
    light = (0.30 + 0.70 * rare) * smoothstep(0.0, 0.25, z) * smoothstep(1.0, 0.86, z) * mix(0.5, 1.0, z);
    d = (0.9 + 1.0 * rare) * mix(0.8, 1.15, z);
    vSize = vec2(d * 0.5 * px, 0.0);
    vColor = vec4(color * light, 0.0);
    gl_Position = vec4(p.xy / size * vec2(2.0, -2.0), 0.0, 1.0); gl_PointSize = d * px + 1.5;
    return;
  }
  vec2 q = aCell.xy * 2.0 - 1.0;
  float from = leaves(aDice.x), to = lands(aDice.x), s = (t - from) / (to - from);
  vec2 homeA = uA.xy + q * uA.zw, homeB = uB.xy + q * uB.zw;
  vec3 ownA = textureLod(uPicA, uCropA.xy + aCell.xy * uCropA.zw, uGrain.y).rgb, ownB = textureLod(uPicB, uCropB.xy + aCell.xy * uCropB.zw, uGrain.y).rgb;
  if (s <= 0.0 || s >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 1.0; return; }
  float e = ease(s), air = bump(s), h = uA.z;
  vec2 mid = mix(uA.xy, uB.xy, e);
  float tall = step(size.x, size.y);
  vec2 n = normalize(mix(vec2(0.86, -0.50), vec2(0.60, -0.80), tall)), m = vec2(-n.y, n.x);
  float a = dot(q, n), b = dot(q, m);
  float g = (aDice.y + aDice.z + aCell.z - 1.5) * 1.15, far = aCell.w * 2.0 - 1.0;
  float wing = far * (0.3 + 0.7 * far * far);
  vec2 home = mix(homeA, homeB, e) - mid;
#if WAY == 1
  // a river: away to the upper right, behind, and back from the lower left
  float turn = 2.0 * PI * e, X = mix(0.30, 0.40, tall) * size.x;
  vec2 line = n * X * sin(turn) + m * 0.10 * size.x * sin(2.0 * turn);
  vec2 off = n * a * h * mix(1.0, 0.45, air) + m * mix(b * h, (b * 0.24 + wing * 0.26) * h, smoothstep(0.0, 0.8, air));
  p = vec3(mid + line + off, -0.55 * size.x * air + g * 40.0 * air);
#elif WAY == 2
  // a veil: it turns round its upright middle, each height a little later
  float turn = PI * 2.0 * ease(clamp(s * 1.25 - 0.25 * (q.y * 0.5 + 0.5), 0.0, 1.0)), wide = mix(1.0, 0.80, air);
  float fold = sin(q.y * 2.6 + t * 3.0) * 0.16 * size.x * air;
  p = vec3(mid + vec2(q.x * h * wide * cos(turn) + fold, q.y * h * (1.0 + 0.45 * air)), q.x * h * wide * sin(turn) + (sin(q.x * 3.0 + q.y * 2.0 + t * 4.0) * 30.0 + wing * 26.0) * air);
#elif WAY == 3
  // onward: towards us and past, the next from far away in the middle
  float half_ = step(0.5, s); float k = half_ > 0.5 ? 1.0 - s : s; k *= 2.0;
  float kk = k * k;
  vec2 at = q * h; float z;
  if (half_ < 0.5) { z = 0.62 * eye * kk; at *= 1.0 + 0.5 * kk; } else { z = -3.2 * eye * kk; at *= 1.0 - 0.25 * kk; at += n * a * h * 0.5 * kk; }
  p = vec3(mid + at + vec2(wing, g) * 30.0 * kk, z);
#else
  // the milky way: drawn out along one line and together across it, and back
  float u1 = ease(clamp(s / 0.46, 0.0, 1.0)), u2 = ease(clamp((s - 0.54) / 0.46, 0.0, 1.0)), k = u1 * (1.0 - u2);
  float long_ = mix(0.46 * size.x, 0.52 * length(size), tall) , L = a / 1.25 + (t - 0.5) * 0.30;
  vec2 river = n * L * long_ + m * ((b * 0.30 + wing * 0.42) * 0.17 * size.x * 1.6 + 0.10 * size.x * sin(L * 2.6));
  p = vec3(mid + mix(home, river, k), (-L * 0.42 * size.x + g * 40.0) * k);
#endif
  p.xy += wander(p.xy / size.x * 2.0 + aDice.zw * 0.25, t * 2.0 + uTell.w * 0.2) * 0.022 * size.x * air;
  if (p.z > eye * 0.9) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 1.0; return; }
  vec2 about = mid;
  float near = eye / (eye - p.z); p.xy = about + (p.xy - about) * near;
  float loose = smoothstep(0.0, 0.16, s) * smoothstep(1.0, 0.84, s);
  float deepness = clamp(near, 0.35, 2.2);
  float mag = (0.20 + 0.80 * rare + 0.18 * aDice.z) * mix(0.75, 1.25, smoothstep(0.7, 1.3, near));
  color = s < 0.5 ? mix(ownA, star * mag, smoothstep(0.04, 0.36, s)) : mix(star * mag, ownB, smoothstep(0.64, 0.96, s));
  solid = 1.0 - loose;
  d = mix(uGrain.x * 1.16, (0.85 + 0.85 * rare) * deepness, loose);
#if WAY == 3
  color *= smoothstep(0.88, 0.5, p.z / eye) ;
#endif
  vSize = vec2(d * 0.5 * px, 0.0);
  vColor = vec4(color, solid);
  gl_Position = vec4(p.xy / size * vec2(2.0, -2.0), 0.0, 1.0); gl_PointSize = d * px + 1.5;
}`;
const GRAIN = /* glsl */ `#version 300 es
precision highp float;
in vec4 vColor; in vec2 vSize; out vec4 o;
void main() {
  float r = length(gl_PointCoord - 0.5) * (vSize.x * 2.0 + 1.5), c = clamp(vSize.x + 0.5 - r, 0.0, 1.0);
  o = vec4(vColor.rgb * c, vColor.a * c);
}`;
const QUADS = /* glsl */ `#version 300 es
precision highp float;
uniform vec4 uStage, uA, uB, uFrame;
out vec2 vAt; flat out float vWhich;
void main() {
  int i = gl_VertexID % 6; bool second = gl_VertexID >= 6;
  vec2 c = vec2(i == 1 || i == 2 || i == 4 ? 1.0 : -1.0, i == 2 || i == 4 || i == 5 ? 1.0 : -1.0);
  vec4 b = second ? uB : uA; vAt = c * (1.0 + 1.0 / b.zw); vWhich = second ? 1.0 : 0.0;
  gl_Position = vec4((b.xy + vAt * b.zw) / uStage.xy * vec2(2.0, -2.0), 0.0, 1.0);
}`;
const PICTURE = /* glsl */ `#version 300 es
precision highp float; precision highp sampler2D;
in vec2 vAt; flat in float vWhich; out vec4 o;
uniform vec4 uStage, uA, uB, uCropA, uCropB, uTell;
uniform vec4 uShow;                     // is A there, whole; is B there, whole
uniform vec2 uLook;                     // level of the picture, brightness
uniform float uSide;
uniform sampler2D uPicA, uPicB, uCells;
${TIMES}
void main() {
  bool second = vWhich > 0.5;
  vec2 show = second ? uShow.zw : uShow.xy; if (show.x < 0.5) discard;
  vec4 b = second ? uB : uA, crop = second ? uCropB : uCropA;
  vec2 uv = vAt * 0.5 + 0.5, at = vAt * b.zw;
  float round_ = b.z * 0.08, edge = length(max(abs(at) - b.zw + round_, 0.0)) + min(max(abs(at.x) - b.z, abs(at.y) - b.w) + round_, 0.0) - round_;
  float there = clamp(0.5 - edge * uStage.z, 0.0, 1.0);
  if (there <= 0.0) discard;
  uv = clamp(uv, 0.0005, 0.9995);
  vec3 c = second ? textureLod(uPicB, crop.xy + uv * crop.zw, uLook.x).rgb : textureLod(uPicA, crop.xy + uv * crop.zw, uLook.x).rgb;
  if (show.y < 0.5) {
    vec2 g = uv * uSide; ivec2 i0 = ivec2(floor(g)); float sum = 0.0, has = 0.0;
    float soft = 1.1 * (b.z * 2.0 / uSide) * uStage.z;     // (the edges of a cell are as soft as a pixel)
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      ivec2 i = i0 + ivec2(x, y); if (any(lessThan(i, ivec2(0))) || any(greaterThanEqual(i, ivec2(uSide)))) continue;
      vec4 cell = texelFetch(uCells, i, 0); vec2 d = vec2(i) + 0.5 + (cell.zw - 0.5) * 0.9 - g;
      float w = exp(-dot(d, d) * soft * 1.6); sum += w;
      has += w * (second ? step(lands(cell.x), uTell.y) : step(uTell.y, leaves(cell.x)));
    }
    there *= has / sum;
  }
  o = vec4(c * uLook.y, 1.0) * there;
}`;

const CROP = [0, 0, 22];
export function startDust({ canvas, state, way = 1, pictures, side = 200, stars = 700 }) {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: true });
  function build(vs, fs) {
    const program = gl.createProgram();
    for (const [type, text] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(program, s); }
    gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    const known = {}; return { program, at: (n) => (known[n] ??= gl.getUniformLocation(program, n)) };
  }
  const points = build(POINTS(way), GRAIN), quads = build(QUADS, PICTURE);
  const random = dice(41), N = side * side;
  // noise for the front
  const lattice = Array.from({ length: 64 * 64 }, random), val = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), f = x - xi, g = y - yi, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), l = (a, b) => lattice[(b & 63) * 64 + (a & 63)]; return mix(mix(l(xi, yi), l(xi + 1, yi), u), mix(l(xi, yi + 1), l(xi + 1, yi + 1), u), v); };
  const cells = new Uint8Array(N * 4), list = [];
  for (let y = 0; y < side; y++) for (let x = 0; x < side; x++) {
    const u = (x + 0.5) / side, v = (y + 0.5) / side, i = y * side + x, qx = u * 2 - 1, qy = v * 2 - 1;
    let front = way === 2 ? v : way === 3 ? Math.hypot(qx, qy) / 1.3 : 0.5 - (qx * 0.60 - qy * 0.80) / 2.8;
    let o = mix(0.13, 0.87, front) + (val(u * 3.2 + 3, v * 3.2 + 9) - 0.5) * 0.42 + (val(u * 9 + 30, v * 9) - 0.5) * 0.16 + (random() + random() - 1) * 0.10;
    cells.set([clamp(o) * 255, 0, random() * 255, random() * 255], i * 4);
    list.push(i);
  }
  for (let i = N - 1; i > 0; i--) { const j = (random() * (i + 1)) | 0; [list[i], list[j]] = [list[j], list[i]]; }
  const total = stars + N, data = new ArrayBuffer(total * 12), u16 = new Uint16Array(data), u8 = new Uint8Array(data);
  for (let k = 0; k < total; k++) {
    let u, v, o;
    if (k < stars) { u = random(); v = random(); o = random() * 255; }
    else { const i = list[k - stars], x = i % side, y = (i / side) | 0; u = (x + 0.5 + (cells[i * 4 + 2] / 255 - 0.5) * 0.9) / side; v = (y + 0.5 + (cells[i * 4 + 3] / 255 - 0.5) * 0.9) / side; o = cells[i * 4]; }
    u16.set([u * 65535, v * 65535], k * 6); u8.set([0, 0, 0, 0], k * 12 + 4);
    u16[k * 6 + 2] = random() * 65535; u16[k * 6 + 3] = random() * 65535;
    u8.set([o, random() * 255, random() * 255, random() * 255], k * 12 + 8);
  }
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.UNSIGNED_SHORT, true, 12, 0);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.UNSIGNED_BYTE, true, 12, 8);
  const none = gl.createVertexArray();
  const cellTexture = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, cellTexture); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, side, side); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, side, side, gl.RGBA, gl.UNSIGNED_BYTE, cells);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  const pics = [];
  const ready = Promise.all(pictures.map(async (url, k) => {
    const bitmap = await createImageBitmap(await (await fetch(url)).blob());
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 10, gl.RGBA8, bitmap.width, bitmap.height); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    pics[k] = { t, w: bitmap.width, h: bitmap.height };
  }));
  function draw(time = 0) {
    const W = canvas.clientWidth, H = canvas.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2), w = Math.round(W * dpr), h = Math.round(H * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    const at = clamp(state.at, 1, 3), k = Math.min(2, Math.floor(at)), t = at - k, ia = k - 1, ib = k;
    const place = (b, s) => [b.x + b.w / 2 - W / 2, b.y + b.h / 2 - H / 2, b.w / 2 * s, b.h / 2 * s];
    const A = place(state.boxes[ia], 1 + 0.0 * t), B = place(state.boxes[ib], mix(0.965, 1, smooth(0.6, 1, t)));
    const crop = (i) => { const p = pics[i], b = state.boxes[i], high = Math.min(1, (b.h / b.w) * p.w / p.h); return [0, Math.min(CROP[i] / p.h, 1 - high), 1, high]; };
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const common = (u) => {
      gl.useProgram(u.program);
      gl.uniform4f(u.at('uStage'), W, H, dpr, 1.15 * Math.max(W, H));
      gl.uniform4fv(u.at('uA'), A); gl.uniform4fv(u.at('uB'), B); gl.uniform4fv(u.at('uCropA'), crop(ia)); gl.uniform4fv(u.at('uCropB'), crop(ib));
      gl.uniform4f(u.at('uTell'), k, t, at * 0.10 + time * 0.000004, time / 1000);
      [pics[ia].t, pics[ib].t, cellTexture].forEach((x, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); });
      gl.uniform1i(u.at('uPicA'), 0); gl.uniform1i(u.at('uPicB'), 1); gl.uniform1i(u.at('uCells'), 2);
    };
    const cell = A[2] * 2 / side;
    common(quads); gl.bindVertexArray(none);
    gl.uniform4f(quads.at('uShow'), t < 0.33 ? 1 : 0, t <= 0.02 ? 1 : 0, t > 0.67 ? 1 : 0, t >= 0.981 ? 1 : 0);
    gl.uniform2f(quads.at('uLook'), Math.max(0, Math.log2(800 / (A[2] * 2 * dpr)) - 0.35), 1); gl.uniform1f(quads.at('uSide'), side);
    gl.drawArrays(gl.TRIANGLES, 0, 12);
    common(points); gl.bindVertexArray(vao);
    gl.uniform2f(points.at('uGrain'), cell, Math.log2(800 / side)); gl.uniform1f(points.at('uStars'), stars);
    gl.drawArrays(gl.POINTS, 0, total);
  }
  return { ready, draw };
}
