/* The wall: fair-faced concrete, as it comes out of a smooth form. Its surface is made up once, on the
 * graphics card, in two layers, and kept as what the light needs to know: which way it leans, how high
 * the ground rises towards the sun (so that a pore has a shadow), and its shade. The joints between the
 * panels and the holes of the form's ties are drawn with the picture itself (degree.js).
 *
 *   broad    the whole wall, a texel to a unit of the page: its waves, the clouds the cement left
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
  float clouds(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int k = 0; k < 5; k++) { v += a * wave(p, 997.0); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 19.7; a *= 0.55; }
    return v;
  }
  vec2 relief(vec2 p) {
    float h = 0.62 * wave(p / 96.0, 997.0) + 0.17 * wave(p / 41.0 + 5.0, 997.0) + 0.030 * wave(p / 15.0, 997.0) + 0.006 * wave(p / 4.6 + 3.0, 997.0);
    // the cement rose here and settled there; water ran down the form
    vec2 bend = vec2(clouds(p / 90.0 + 3.0), clouds(p / 90.0 + 31.0)) * 0.8;
    float soft = clouds(p / 74.0 + bend), flecks = clouds(p / 17.0 + bend + 8.0);
    float ran = clouds(vec2(p.x / 11.0, p.y / 120.0) + bend * 0.25);
    float tone = soft * 0.80 + flecks * 0.26 + ran * 0.30;
    return vec2(h, tone);
  }`;
const FINE = /* glsl */ `
  vec2 relief(vec2 p) {   // (repeats every SIDE centimetres)
    float h = 0.0048 * wave(p / (SIDE / 90.0), 90.0) + 0.0040 * wave(p / (SIDE / 210.0) + 0.5, 210.0) + 0.0030 * wave(p / (SIDE / 420.0) + 0.2, 420.0);
    float tone = 0.16 * wave(p / (SIDE / 230.0) + 0.7, 230.0) + 0.16 * wave(p / (SIDE / 460.0) + 0.1, 460.0);
    // pores, where air stood against the form: many like pinpricks, a few larger, gathered here and there
    float airy = smoothstep(-0.25, 0.5, wave(p / (SIDE / 5.0), 5.0) + 0.5 * wave(p / (SIDE / 14.0) + 3.0, 14.0));
    for (int k = 0; k < 2; k++) {
      float n = k == 0 ? N0 : N1, big = SIDE / n;
      vec2 q = p / big, id = floor(q);
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 c = id + vec2(x, y); vec4 r = hash4(mod(c, n) + float(k) * 57.0);
        float size = k == 0 ? 0.05 + 0.10 * r.w : 0.035 + 0.075 * r.w * r.w;
        float d = length((q - c - 0.5 - (r.xy - 0.5) * 0.8) * vec2(1.0, 0.75 + 0.5 * fract(r.z * 91.0))) / size;
        float there = step(r.z, k == 0 ? 0.05 + 0.24 * airy : 0.05 + 0.15 * airy);
        h -= there * size * big * 0.85 * smoothstep(1.0, 0.45, d);
        tone -= there * 0.35 * smoothstep(1.0, 0.7, d);
      }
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
export async function makeConcrete(gl, { build, area, texel, side, size, toSun, gap }) {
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
  const fine = await layer(FINE, `const float SIDE = ${side.toFixed(4)}, N0 = ${n(1.7)}, N1 = ${n(5.2)};`, size, size, [0, 0], side / size, 1.6, true);
  await gap();
  const w = Math.round(area.w / texel), h = Math.round(area.h / texel);
  const broad = await layer(BROAD, '', w, h, [area.x, area.y], texel, 14, false);
  return { broad, fine };
}
