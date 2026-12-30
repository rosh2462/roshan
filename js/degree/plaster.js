/* The wall: lime plaster, put on by hand with a trowel. Its relief is made up once, on the graphics
 * card, in two layers, and kept as what the light needs to know: which way the surface leans, how
 * high the ground rises towards the sun (so that each grain throws its shadow), and its shade.
 *
 *   broad    the whole wall, a texel to a unit of the page: the trowel's strokes, the wall's own waves
 *   fine     a square that repeats: sand and pores
 */
const NOISE = /* glsl */ `
  float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  vec2 hash2(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
  vec4 hash4(vec2 p) { vec4 q = fract(vec4(p.xyxy) * vec4(0.1031, 0.1030, 0.0973, 0.1099)); q += dot(q, q.wzxy + 33.33); return fract((q.xxyz + q.yzzw) * q.zywx); }
  // smooth noise, -1 to 1, repeating every \`r\` cells
  float wave(vec2 p, float r) {
    vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    vec2 a = hash2(mod(i, r)) - 0.5, b = hash2(mod(i + vec2(1, 0), r)) - 0.5, c = hash2(mod(i + vec2(0, 1), r)) - 0.5, d = hash2(mod(i + vec2(1, 1), r)) - 0.5;
    return 2.2 * mix(mix(dot(a, f), dot(b, f - vec2(1, 0)), u.x), mix(dot(c, f - vec2(0, 1)), dot(d, f - vec2(1, 1)), u.x), u.y);
  }`;

/* Heights in centimetres, over a wall measured in centimetres. */
const BROAD = /* glsl */ `
  // one layer of the trowel's strokes: each leaves a flat place, a little tilted, with a low ridge
  // where its edge ran; the later ones lie over the earlier
  vec2 strokes(vec2 p, float size, float seed) {
    vec2 q = p / size, id = floor(q); float sum = 0.02, h = 0.0, tone = 0.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 c = id + vec2(x, y); vec4 r = hash4(c + seed), k = hash4(c + seed + 71.3);
      vec2 d = q - c - 0.5 - (r.xy - 0.5) * 0.9;
      float a = (r.z - 0.5) * 2.4 + 0.35, s = sin(a), e = cos(a); d = vec2(e * d.x + s * d.y, -s * d.x + e * d.y);
      d.y += d.x * d.x * (k.x - 0.5) * 0.9 + 0.05 * wave(d * 5.0 + r.xy * 40.0, 997.0);
      float along = abs(d.x) - 0.78, across = abs(d.y) - 0.40 - 0.1 * k.y;
      float in_ = smoothstep(0.14, -0.16, along) * smoothstep(0.05, -0.05, across);
      float ridge = exp(-pow((d.y - 0.40 - 0.1 * k.y + 0.03) / 0.035, 2.0)) * smoothstep(0.1, -0.3, along) * (0.4 + 0.6 * k.z);
      float comb = wave(vec2(d.x * 1.2 + k.w * 9.0, d.y * 26.0), 997.0) * 0.5 + wave(vec2(d.x * 2.0, d.y * 61.0 + k.w * 31.0), 997.0) * 0.35;
      float w = in_ * exp(9.0 * k.w);
      h += w * ((r.w - 0.5) * 0.10 + (k.z - 0.5) * 0.42 * d.y + (k.x - 0.5) * 0.24 * d.x + 0.085 * ridge + 0.016 * comb);
      tone += w * (r.w - 0.5); sum += w;
    }
    return vec2(h, tone) / sum;
  }
  vec2 relief(vec2 p) {
    vec2 bend = vec2(wave(p / 31.0, 997.0), wave(p / 31.0 + 17.3, 997.0)) * 5.0;
    vec2 s = strokes(p + bend, 34.0, 3.0), t = strokes(p * vec2(1.0, 1.06) + bend * 0.6 + 40.0, 21.0, 19.0);
    float h = s.x * 1.25 + t.x * 0.62;
    h += 0.55 * wave(p / 88.0, 997.0) + 0.20 * wave(p / 37.0 + 5.0, 997.0);
    h += 0.060 * wave(p / 9.7, 997.0) + 0.032 * wave(p / 4.3 + 3.0, 997.0);
    float cloud = wave(p / 61.0 + 9.0, 997.0) * 0.55 + wave(p / 23.0 + 2.0, 997.0) * 0.35 + s.y * 0.16 + t.y * 0.12;
    return vec2(h, cloud);
  }`;
const FINE = /* glsl */ `
  vec2 relief(vec2 p) {   // (repeats every SIDE centimetres)
    float h = 0.0, tone = 0.0;
    // rubbed with a wet sponge: soft uneven ground, and the sand that shows in it, more here than there
    float bare = smoothstep(-0.35, 0.55, wave(p / (SIDE / 7.0), 7.0) + 0.6 * wave(p / (SIDE / 19.0) + 3.0, 19.0));
    h += 0.030 * wave(p / (SIDE / 60.0), 60.0) + 0.022 * wave(p / (SIDE / 130.0) + 0.5, 130.0);
    h += 0.012 * wave(p / (SIDE / 260.0) + 0.2, 260.0) * (0.5 + bare);
    for (int k = 0; k < 2; k++) {
      float n = k == 0 ? N0 : N1, big = SIDE / n;
      vec2 q = p / big, id = floor(q);
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 c = id + vec2(x, y); vec4 r = hash4(mod(c, n) + float(k) * 57.0);
        float d = length((q - c - 0.5 - (r.xy - 0.5) * 0.9) * vec2(1.0, 0.75 + 0.5 * r.z)) / (0.30 + 0.38 * r.w);
        float there = smoothstep(0.0, 0.25, (k == 0 ? 0.25 + 0.6 * bare : 0.02 + 0.22 * bare) - r.z);
        h += there * big * (k == 0 ? 0.10 : 0.075) * (0.3 + r.w) * smoothstep(1.0, 0.1, d);
        tone += there * (fract(r.z * 37.0) - 0.45) * 0.35 * smoothstep(1.0, 0.3, d);
      }
    }
    // pores, few and small
    vec2 q = p / (SIDE / N3), id = floor(q);
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 c = id + vec2(x, y); vec4 r = hash4(mod(c, N3) + 311.0);
      float d = length((q - c - 0.5 - (r.xy - 0.5) * 0.7) * vec2(1.0, 0.7 + r.y)) / (0.025 + 0.075 * r.w * r.w);
      h -= step(r.z, 0.16) * 0.09 * (0.3 + r.w) * smoothstep(1.0, 0.3, d);
    }
    return vec2(h, tone);
  }`;

const VERTEX = '#version 300 es\nvoid main() { gl_Position = vec4(vec2(gl_VertexID == 1 ? 3 : -1, gl_VertexID == 2 ? 3 : -1), 0, 1); }';
const HEAD = '#version 300 es\nprecision highp float; precision highp sampler2D; precision highp int; out vec4 o;\n';
const HEIGHT = (relief, defs) => `${HEAD}${defs}
  uniform vec2 uFrom; uniform float uTexel; ${NOISE} ${relief}
  void main() {
    vec2 r = relief(uFrom + gl_FragCoord.xy * uTexel);
    float h = clamp(r.x / 4.0 + 0.5, 0.0, 0.99998) * 255.0, tone = clamp(r.y * 0.5 + 0.5, 0.0, 1.0);
    o = vec4(floor(h) / 255.0, fract(h), tone, 1.0);
  }`;
const LIT = `${HEAD}
  uniform sampler2D uHeight; uniform vec2 uToSun; uniform float uTexel, uReach; uniform bool uRound;
  float h(ivec2 p) { ivec2 s = textureSize(uHeight, 0); p = uRound ? (p + s) % s : clamp(p, ivec2(0), s - 1); vec4 t = texelFetch(uHeight, p, 0); return (t.r * 255.0 + t.g) / 255.0 * 4.0 - 2.0; }
  float at(vec2 p) { vec2 f = fract(p - 0.5); ivec2 i = ivec2(floor(p - 0.5)); return mix(mix(h(i), h(i + ivec2(1, 0)), f.x), mix(h(i + ivec2(0, 1)), h(i + 1), f.x), f.y); }
  void main() {
    ivec2 p = ivec2(gl_FragCoord.xy); float here = h(p);
    vec2 lean = vec2(h(p + ivec2(1, 0)) - h(p - ivec2(1, 0)), h(p + ivec2(0, 1)) - h(p - ivec2(0, 1))) / (2.0 * uTexel);
    float rise = 0.0;
    for (int k = 0; k < 28; k++) { float s = uReach * pow((float(k) + 1.0) / 28.0, 1.7); rise = max(rise, (at(gl_FragCoord.xy + uToSun * s / uTexel) - here) / s); }
    o = vec4(clamp(-lean * 0.5 + 0.5, 0.0, 1.0), clamp(rise * 0.7, 0.0, 1.0), texelFetch(uHeight, p, 0).b);
  }`;

/* { broad, fine }: textures; broad covers `area` (in centimetres), fine repeats every `side`. */
export async function makePlaster(gl, { build, area, texel, side, size, toSun, gap }) {
  const empty = gl.createVertexArray();
  const bind = (texture, w, h, data) => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texStorage2D(gl.TEXTURE_2D, data, gl.RGBA8, w, h);
    return texture;
  };
  async function layer(relief, defs, w, h, from, step, reach, round) {
    const levels = 1 + Math.floor(Math.log2(Math.max(w, h)));
    const heights = bind(gl.createTexture(), w, h, 1);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    const lit = bind(gl.createTexture(), w, h, levels);
    const wrap = round ? gl.REPEAT : gl.MIRRORED_REPEAT;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    const sharp = gl.getExtension('EXT_texture_filter_anisotropic');
    if (sharp) gl.texParameteri(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    const into = gl.createFramebuffer(), one = await build(VERTEX, HEIGHT(relief, defs)), two = await build(VERTEX, LIT);
    const rows = Math.max(64, Math.ceil(4e5 / w));       // (in strips, so that no picture of the page waits for it)
    for (const [program, target, setup] of [
      [one, heights, () => { gl.uniform2f(one.at('uFrom'), from[0], from[1]); gl.uniform1f(one.at('uTexel'), step); }],
      [two, lit, () => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, heights); gl.uniform1i(two.at('uHeight'), 0); gl.uniform2f(two.at('uToSun'), toSun[0], toSun[1]); gl.uniform1f(two.at('uTexel'), step); gl.uniform1f(two.at('uReach'), reach); gl.uniform1i(two.at('uRound'), round ? 1 : 0); }],
    ]) {
      for (let y = 0; y < h; y += rows) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, into);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target, 0);
        gl.viewport(0, 0, w, h); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, y, w, rows);
        gl.useProgram(program.program); setup(); gl.bindVertexArray(empty);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.disable(gl.SCISSOR_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.flush();
        await gap();
      }
    }
    gl.bindTexture(gl.TEXTURE_2D, lit); gl.generateMipmap(gl.TEXTURE_2D);
    gl.deleteFramebuffer(into); gl.deleteTexture(heights); gl.deleteProgram(one.program); gl.deleteProgram(two.program);
    return lit;
  }
  const n = (big) => (Math.max(4, Math.round(side / big))).toFixed(1);
  const fine = await layer(FINE, `const float SIDE = ${side.toFixed(4)}, N0 = ${n(0.46)}, N1 = ${n(1.15)}, N3 = ${n(6.5)};`, size, size, [0, 0], side / size, 1.6, true);
  await gap();
  const w = Math.round(area.w / texel), h = Math.round(area.h / texel);
  const broad = await layer(BROAD, '', w, h, [area.x, area.y], texel, 14, false);
  return { broad, fine };
}
