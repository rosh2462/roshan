/* Chapter 06's post-processing (and the opening's), built for integrated GPUs (the way js/lab/post.js is).
 *
 * The scene draws once into a half-float target, multisampled for clean edges
 * wherever the graphics card can afford it (now.js decides, and drops it on
 * cards that can't: on a laptop's integrated graphics it halved the frame rate;
 * FXAA smooths the edges then). A small,
 * blurred copy of its bright parts is the glow: a quarter-size and a
 * sixteenth-size layer, a handful of passes, nearly all of them tiny. One
 * full-size pass then does everything else at once: adds the glow and the vignette,
 * the tone mapping and the sRGB encode, and over all of that the
 * line of light the chapter opens on. FXAA smooths the edges last, where the
 * samples alone don't: with two of them, on a phone's enlarged picture, slanted edges are stairs.
 *
 * The scene may take only a part of its buffers (setPart): so the number of pixels can change from one
 * picture to the next, and nothing has to be made anew for it.
 *
 * Fewer, smaller programs also means less to compile while the page loads.
 */
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

// The bright parts, at a quarter of the size (four bilinear taps average a 4x4 block).
// Anything not a number, or extreme, is dropped here, so the glow can never smear it into blocks.
const BRIGHT = /* glsl */ `
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel, uPart;
  uniform float uThreshold;
  varying vec2 vUv;
  // every pixel of the 4x4 block is kept only if it is bright itself, before they are averaged, so a
  // small bright point (a lit window, a speck of light) still glows instead of being averaged away
  void main() {
    vec3 s = vec3(0.0);
    for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) {
      vec3 c = clamp(texture2D(tDiffuse, min(vUv * uPart + uTexel * vec2(float(i) - 1.5, float(j) - 1.5), uPart - uTexel * 0.5)).rgb, vec3(0.0), vec3(24.0));
      s += c * smoothstep(uThreshold, uThreshold + 0.08, dot(c, vec3(0.299, 0.587, 0.114)));
    }
    gl_FragColor = vec4(s * 0.0625, 1.0);
  }`;

const DOWN = /* glsl */ `
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, 1.0)).rgb;
    gl_FragColor = vec4(c * 0.25, 1.0);
  }`;

// A 9-tap gaussian in five bilinear taps.
const BLUR = /* glsl */ `
  uniform sampler2D tDiffuse;
  uniform vec2 uDir;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv).rgb * 0.2270270270;
    c += texture2D(tDiffuse, vUv + uDir * 1.3846153846).rgb * 0.3162162162;
    c += texture2D(tDiffuse, vUv - uDir * 1.3846153846).rgb * 0.3162162162;
    c += texture2D(tDiffuse, vUv + uDir * 3.2307692308).rgb * 0.0702702703;
    c += texture2D(tDiffuse, vUv - uDir * 3.2307692308).rgb * 0.0702702703;
    gl_FragColor = vec4(c, 1.0);
  }`;

const COMPOSITE = /* glsl */ `
  #include <tonemapping_pars_fragment>
  uniform sampler2D tDiffuse, tNear, tFar;
  uniform float uNear, uFar, uVig, uGrain;
  uniform vec4 uLine;    // the line of light: where its middle is, half its width, its two ends (in the page's own pixels)
  uniform vec2 uGlow;    // how far its glow reaches (there too), and how strong the whole line is
  uniform vec2 uSize, uPart, uTexel; uniform vec3 uBlack;
  varying vec2 vUv;
  vec3 at(vec2 uv) { return clamp(texture2D(tDiffuse, min(uv * uPart, uPart - uTexel * 0.5)).rgb, vec3(0.0), vec3(24.0)); }
  void main() {
    vec3 c = at(vUv) + texture2D(tNear, vUv).rgb * uNear + texture2D(tFar, vUv).rgb * uFar;
    vec2 q = vUv - 0.5; c *= 1.0 - dot(q, q) * 0.9 * uVig;   // (a soft vignette)
    #if defined(ACES_FILMIC_TONE_MAPPING)
      c = ACESFilmicToneMapping(c);
    #endif
    vec4 o = vec4(c, 1.0);
    #ifdef SRGB_TRANSFER
      o = sRGBTransferOETF(o);
    #endif
    #ifdef FINE
      o.a = clamp(texture2D(tDiffuse, vUv * uPart).a, 0.0, 1.0);
    #endif
    // (never darker than the black of the stage it stands on)
    o.rgb = uBlack + o.rgb * (1.0 - uBlack);
    // (a step's worth of noise, the same one every time: the soft light in the dark has no bands)
    vec3 k = fract(vec3(gl_FragCoord.xyx) * 0.1031); k += dot(k, k.yzx + 33.33); o.rgb += (fract((k.x + k.y) * k.z) - 0.5) * uGrain / 170.0;
    // the line of light, exactly as the page itself draws it (.light-line, css/style.css): the one takes over from the other
    if (uGlow.y > 0.0) {
      vec2 p = vec2(vUv.x, 1.0 - vUv.y) * uSize; float x = abs(p.x - uLine.x), ends = clamp((p.y - uLine.z) / (0.015 * uSize.y), 0.0, 1.0) * clamp((uLine.w - p.y) / (0.015 * uSize.y), 0.0, 1.0) * uGlow.y;
      o.rgb = mix(o.rgb, vec3(1.0, 0.8392, 0.6314), 0.22 * exp(-x / uGlow.x) * ends);
      o.rgb = mix(o.rgb, vec3(1.0, 0.9529, 0.8627), clamp(uLine.y + 0.5 - x, 0.0, 1.0) * ends);
    }
    gl_FragColor = o;
  }`;

/* The classic single-pass FXAA (as in js/lab/post.js): no loops, so no D3D compiler warnings. */
const FXAA = /* glsl */ `
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel, uPart;
  varying vec2 vUv;
  vec3 at(vec2 uv) { return texture2D(tDiffuse, min(uv, uPart - uTexel * 0.5)).rgb; }
  void main() {
    vec2 uv = vUv * uPart;
    vec3 luma = vec3(0.299, 0.587, 0.114);
    vec3 rgbNW = at(uv + vec2(-1.0, -1.0) * uTexel);
    vec3 rgbNE = at(uv + vec2( 1.0, -1.0) * uTexel);
    vec3 rgbSW = at(uv + vec2(-1.0,  1.0) * uTexel);
    vec3 rgbSE = at(uv + vec2( 1.0,  1.0) * uTexel);
    vec3 rgbM = at(uv);
    float lNW = dot(rgbNW, luma), lNE = dot(rgbNE, luma), lSW = dot(rgbSW, luma), lSE = dot(rgbSE, luma), lM = dot(rgbM, luma);
    float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
    float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
    vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
    float reduce = max((lNW + lNE + lSW + lSE) * 0.25 * (1.0 / 8.0), 1.0 / 128.0);
    float rcp = 1.0 / (min(abs(dir.x), abs(dir.y)) + reduce);
    dir = clamp(dir * rcp, vec2(-8.0), vec2(8.0)) * uTexel;
    vec3 a = 0.5 * (at(uv + dir * (1.0 / 3.0 - 0.5)) + at(uv + dir * (2.0 / 3.0 - 0.5)));
    vec3 b = a * 0.5 + 0.25 * (at(uv + dir * -0.5) + at(uv + dir * 0.5));
    float lB = dot(b, luma);
    vec3 c = (lB < lMin || lB > lMax) ? a : b;
    #ifdef FINE
      c = mix(rgbM, c, texture2D(tDiffuse, uv).a);
    #endif
    gl_FragColor = vec4(c, 1.0);
  }`;

const mat = (fragmentShader, uniforms) => new THREE.ShaderMaterial({
  vertexShader: VERT, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false,
});

// `smooth`: below so many samples FXAA smooths the edges as well; `fine`: but not where the scene's alpha is 0 (the
// fine lines of a picture that is smooth already: it broke them into dashes)
export function createNowPost(renderer, { smooth = 1, fine = false } = {}) {
  const hdr = (depth) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: depth });
  // the scene target for the current multisampling setting; the one it replaces is let go
  // (a phone's 3x screen made each of them up to ~100 MB, and keeping all three crashed iOS)
  const targets = new Map();
  let size = [4, 4], used = [4, 4], share = 1;   // the buffers' size, and how much of them the scene takes
  const uPart = { value: new THREE.Vector2(1, 1) }, uTexel = { value: new THREE.Vector2() };
  function fitPart() {
    used = size.map((n) => Math.max(1, Math.round(n * share)));
    uPart.value.set(used[0] / size[0], used[1] / size[1]); uTexel.value.set(1 / size[0], 1 / size[1]);
    for (const t of [sceneRT, ldr]) { t.viewport.set(0, 0, ...used); t.scissor.set(0, 0, ...used); }
  }
  const targetFor = (n) => {
    if (!targets.has(n)) { const t = hdr(true); t.samples = n; t.resolveDepthBuffer = false; t.setSize(size[0], size[1]); targets.set(n, t); }
    return targets.get(n);
  };
  let sceneRT = targetFor(0);
  // three gives a multisampled target a second depth buffer of the same size, for a copy of its depth. Nobody
  // reads one here, so no copy is made (resolveDepthBuffer), and the buffer goes: 14 MB on an iPad.
  function toScene() {
    if (sceneRT.samples) {
      renderer.initRenderTarget(sceneRT);
      const gl = renderer.getContext(), made = renderer.properties.get(sceneRT);
      if (made.__webglMultisampledFramebuffer && made.__webglDepthbuffer) {
        renderer.state.bindFramebuffer(gl.FRAMEBUFFER, made.__webglFramebuffer);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, null);
        gl.deleteRenderbuffer(made.__webglDepthbuffer); delete made.__webglDepthbuffer;
      }
    }
    renderer.setRenderTarget(sceneRT);
  }
  const near = [hdr(false), hdr(false)], far = [hdr(false), hdr(false)];
  const ldr = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false });   // the finished picture, before FXAA

  const bright = mat(BRIGHT, { tDiffuse: { value: sceneRT.texture }, uTexel, uPart, uThreshold: { value: 1 } });
  const down = mat(DOWN, { tDiffuse: { value: null }, uTexel: { value: new THREE.Vector2() } });
  const blur = mat(BLUR, { tDiffuse: { value: null }, uDir: { value: new THREE.Vector2() } });
  const composite = mat(COMPOSITE, {
    tDiffuse: { value: sceneRT.texture }, tNear: { value: near[0].texture }, tFar: { value: far[0].texture },
    uNear: { value: 0 }, uFar: { value: 0 }, uVig: { value: 0 }, uGrain: { value: 0 },
    uLine: { value: new THREE.Vector4() }, uGlow: { value: new THREE.Vector2(1, 0) }, uSize: { value: new THREE.Vector2(1, 1) }, uPart, uTexel, uBlack: { value: new THREE.Vector3() },
  });
  composite.defines = { ACES_FILMIC_TONE_MAPPING: '' };
  if (THREE.ColorManagement.getTransfer(renderer.outputColorSpace) === THREE.SRGBTransfer) composite.defines.SRGB_TRANSFER = '';
  const copy = mat('uniform sampler2D tDiffuse; uniform vec2 uPart; varying vec2 vUv; void main() { gl_FragColor = texture2D(tDiffuse, vUv * uPart); }', { tDiffuse: { value: null }, uPart });
  const fxaa = mat(FXAA, { tDiffuse: { value: ldr.texture }, uTexel, uPart });
  if (fine) { composite.defines.FINE = ''; fxaa.defines = { FINE: '' }; }
  const quad = new FullScreenQuad(bright);
  let useFxaa = true, glow = true, samples = 0;

  // the FXAA input only takes memory while FXAA is in use (at 3x it never is)
  const fitLdr = () => { const [w, h] = useFxaa ? size : [4, 4]; if (ldr.width !== w || ldr.height !== h) ldr.setSize(w, h); fitPart(); };
  const run = (m, target) => { quad.material = m; renderer.setRenderTarget(target); quad.render(renderer); };
  const blurPair = ([a, b]) => {
    blur.uniforms.uDir.value.set(1 / a.width, 0); blur.uniforms.tDiffuse.value = a.texture; run(blur, b);
    blur.uniforms.uDir.value.set(0, 1 / a.height); blur.uniforms.tDiffuse.value = b.texture; run(blur, a);
  };
  const u = composite.uniforms;

  return {
    uniforms: u,
    /* the glow: its threshold, strength and spread (0 tight .. 1 wide), as UnrealBloomPass takes them */
    setGlow(strength, radius, threshold) {
      bright.uniforms.uThreshold.value = threshold;
      // UnrealBloom weighs its five layers by mix(f, 1.2 - f, radius), f = 1, .8, .6, .4, .2:
      // the first two are this quarter-size layer, the other three the sixteenth-size one.
      const f = (x) => x + (1.2 - 2 * x) * radius;
      u.uNear.value = strength * (f(1) + f(0.8));
      u.uFar.value = strength * (f(0.6) + f(0.4) + f(0.2));
      glow = strength > 0.001;
    },
    // `over`: a second scene, with a camera of its own, drawn over the first; of that only `box` is seen (x, y, w, h: shares of the picture)
    render(scene, camera, over = null) {
      toScene();
      if (over) {
        const [W, H] = used, [x, y, w, h] = over.box;
        renderer.clear(); renderer.autoClear = false;
        sceneRT.scissor.set(Math.floor(x * W), Math.floor(y * H), Math.ceil(w * W) + 1, Math.ceil(h * H) + 1); sceneRT.scissorTest = true; renderer.setRenderTarget(sceneRT);
        renderer.render(scene, camera);
        sceneRT.scissor.set(0, 0, W, H); sceneRT.scissorTest = false; renderer.setRenderTarget(sceneRT);
        renderer.clearDepth(); over.first(); renderer.render(over.scene, over.camera); renderer.autoClear = true;
      } else renderer.render(scene, camera);
      if (glow) {
        run(bright, near[0]); blurPair(near);
        down.uniforms.tDiffuse.value = near[0].texture; down.uniforms.uTexel.value.set(1 / near[0].width, 1 / near[0].height); run(down, far[0]);
        blurPair(far); blurPair(far);
      } else { u.uNear.value = u.uFar.value = 0; }
      run(composite, useFxaa ? ldr : null);
      if (useFxaa) run(fxaa, null);
    },
    // the scene kept as a picture, for as long as it is needed
    keep(scene, camera, target) {
      toScene(); renderer.render(scene, camera);
      copy.uniforms.tDiffuse.value = sceneRT.texture; run(copy, target);
    },
    setSize(w, h, dpr) {
      const W = Math.max(1, Math.round(w * dpr)), H = Math.max(1, Math.round(h * dpr));
      size = [W, H];
      targets.forEach((t) => t.setSize(W, H));
      near.forEach((t) => t.setSize(Math.max(2, Math.round(W / 4)), Math.max(2, Math.round(H / 4))));
      far.forEach((t) => t.setSize(Math.max(2, Math.round(W / 16)), Math.max(2, Math.round(H / 16))));
      useFxaa = samples < smooth;   // (edges are always smoothed one way or the other)
      fitLdr();
    },
    // how much of its width and height the scene is drawn at (0..1), and what that is in pixels
    setPart(k) { share = k; fitPart(); return used; },
    // every program, with whether it draws to the screen, so they can be compiled ahead of time
    // (the composite both ways: the resolution may change which one is last)
    programs: () => [[bright, false], [down, false], [blur, false], [copy, false], [composite, false], [composite, true], [fxaa, true]],
    // multisampling: 4, 2 or off (0)
    setSamples(n) {
      if (n === samples) return;
      const prev = samples, old = targets.get(prev);
      samples = n; sceneRT = targetFor(n);
      bright.uniforms.tDiffuse.value = composite.uniforms.tDiffuse.value = sceneRT.texture;
      useFxaa = samples < smooth;
      fitLdr();
      if (old) { targets.delete(prev); old.dispose(); }
    },
    dispose() {
      targets.forEach((t) => t.dispose()); targets.clear();
      [...near, ...far, ldr].forEach((t) => t.dispose());
      [bright, down, blur, copy, composite, fxaa].forEach((m) => m.dispose());
      quad.dispose();
    },
  };
}
