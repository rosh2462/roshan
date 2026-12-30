/* The site's opening: the 3D half (js/opening.js drives it, once per visit).
 *
 * Tiny points of light drift in a slow ring in the dark, then swirl in and
 * settle on the surface of a Meta Quest 3, so for a moment it exists only as
 * light; then a soft seam of light sweeps across it, and behind the seam it is
 * solid and lit (ahead of it the points brighten, then go as it passes). Then
 * you put it on: it turns in place, its face to you, as the camera comes
 * straight in, the back of its strap dissolving into light ahead of it, and
 * settles on its two pancake lenses. Inside the
 * glass the gold dust begins to stream; the camera pushes through one lens into
 * that stream, the light around it goes, and the stream is all there is: the
 * tunnel the page's name then forms out of (js/opening.js, js/hero-flow.js).
 *
 * Everything is a pure function of render({ t, intro, form, reveal, d }):
 * intro fades the ring in, form gathers it into the headset, reveal makes it
 * solid, d is putting it on (0 at rest .. 1 at the lenses, in the dark).
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';
import { createNowPost } from '../now/post.js';
import { unpackModel } from './unpack.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
/* Points of light that move smoothly. A point a pixel or so across snaps from one
   pixel to the next as it moves and flickers as its size crosses whole pixels, which
   reads as jitter. So each is drawn as a small round spot a couple of pixels across,
   positioned to a fraction of a pixel, its light spread so it keeps its brightness:
   softPoint(size, e) sets the sprite and returns the brightness factor (e: how much
   light a very small point carries); softPointA() is the spot's shape. */
const POINT_VS = `
  varying float vPx, vS;
  float softPoint(float size, float e) {
    float sig = max(size * 0.19, 0.42);
    e = max(size * 0.19, e);
    vPx = max(size, sig * 5.0); vS = 1.0 / (2.0 * sig * sig);
    gl_PointSize = vPx;
    return (e * e) / (sig * sig);
  }`;
const POINT_FS = `
  varying float vPx, vS;
  float softPointA() { vec2 d = (gl_PointCoord - 0.5) * vPx; return exp(-dot(d, d) * vS); }`;
function lerpAngle(a, b, t) {
  const d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  return a + d * t;
}

/* `quest` may still be on its way (a promise): everything that doesn't need it is made meanwhile.
 * `pause` waits for the next frame, and throws once the opening is no longer wanted; whatever has
 * been made by then is let go at once, graphics memory included. */
export async function startOpening(options) {
  const made = {};
  try { return await build(options, made); } catch (err) {
    const r = made.renderer;
    if (r) { made.post?.dispose?.(); r.dispose(); r.forceContextLoss(); }
    throw err;
  }
}

async function build({ canvas, quest, pause = () => Promise.resolve(), mark = () => {} }, made) {
  const coarse = matchMedia('(pointer: coarse)').matches;
  // (no depth buffer of the canvas's own: the scene is drawn into the post's target, which has one)
  const renderer = made.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  renderer.debug.checkShaderErrors = false; // (reading each program's log holds the page)
  // every pixel the screen has (a 3x phone gets 3x): never a lower resolution
  const baseDpr = Math.min(devicePixelRatio || 1, 3);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const gpu = (() => {
    try {
      const gl = renderer.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info');
      return String(e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    } catch (err) { return ''; }
  })();
  const integrated = /intel|iris|uhd|hd graphics|swiftshader|llvmpipe|basic render/i.test(gpu) && !/nvidia|geforce|quadro|radeon (rx|pro)/i.test(gpu);
  // full resolution always; the edges are multisampled (4x where there is room, else 2x; one step
  // fewer on a device found too slow, see lighten())
  const SAMPLES = coarse || integrated ? 2 : 4, FEWER = SAMPLES > 2 ? 2 : 0;
  let light = !!window.SceneWeak;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  mark('env');
  // how long a piece of the building may take between frames: nothing moves on the screen yet
  const SLICE = 24;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x030304);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.005, 30);
  const hs = new THREE.Group(); scene.add(hs);

  /* ---------------- the headset (chapter 06's), centred on its visor ---------------- */
  const model = await quest;
  await pause();
  const q3 = await new Promise((res, rej) => new GLTFLoader().parse(unpackModel(model), '', (g) => res(g.scene), rej));
  mark('parsed');
  await pause();
  q3.updateMatrixWorld(true);
  const qMeshes = [];
  // The solid arrives behind a seam of light that sweeps across it (sweepU.uF: where the seam
  // is, along sweepU.uAx in the room): behind it, the lit surface; on it, a soft warm glow;
  // ahead of it, nothing yet (the points are still there). The seam is a little uneven, like
  // light finding a surface, and wide enough never to read as a hard line.
  const sweepU = { uF: { value: 10 }, uAx: { value: V(0.86, -0.36, 0.36).normalize() }, uW: { value: 0.05 }, uCut: { value: 10 }, uCutL: { value: -10 }, uHsInv: { value: new THREE.Matrix4() } };
  const SWEEP_FN = `
    float sweepN(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      float h000 = fract(sin(dot(i, vec3(12.99, 78.23, 37.72))) * 43758.55), h100 = fract(sin(dot(i + vec3(1,0,0), vec3(12.99, 78.23, 37.72))) * 43758.55);
      float h010 = fract(sin(dot(i + vec3(0,1,0), vec3(12.99, 78.23, 37.72))) * 43758.55), h110 = fract(sin(dot(i + vec3(1,1,0), vec3(12.99, 78.23, 37.72))) * 43758.55);
      float h001 = fract(sin(dot(i + vec3(0,0,1), vec3(12.99, 78.23, 37.72))) * 43758.55), h101 = fract(sin(dot(i + vec3(1,0,1), vec3(12.99, 78.23, 37.72))) * 43758.55);
      float h011 = fract(sin(dot(i + vec3(0,1,1), vec3(12.99, 78.23, 37.72))) * 43758.55), h111 = fract(sin(dot(i + vec3(1,1,1), vec3(12.99, 78.23, 37.72))) * 43758.55);
      return mix(mix(mix(h000, h100, f.x), mix(h010, h110, f.x), f.y), mix(mix(h001, h101, f.x), mix(h011, h111, f.x), f.y), f.z); }
    // > 0 behind the seam (revealed), < 0 ahead of it, in units of the seam's width
    // (its unevenness is worked out only where the seam is: anywhere else it changes nothing, and
    // at every point of the headset it was most of what a budget phone had to do)
    float sweepAt(vec3 w) {
      float s = (uSwF - dot(w, uSwAx)) / uSwW;
      if (abs(s) < 6.0) s += (sweepN(w * 40.0) - 0.5) * 0.3;
      return s;
    }`;
  const shown = new Set();
  q3.traverse((o) => {
    if (!o.isMesh) return;
    qMeshes.push(o);
    if (!shown.has(o.material)) {
      shown.add(o.material);
      o.material.onBeforeCompile = (sh) => {
        sh.uniforms.uSwF = sweepU.uF; sh.uniforms.uSwAx = sweepU.uAx; sh.uniforms.uSwW = sweepU.uW; sh.uniforms.uCut = sweepU.uCut; sh.uniforms.uCutL = sweepU.uCutL; sh.uniforms.uHsInv = sweepU.uHsInv;
        sh.vertexShader = sh.vertexShader.replace('void main() {', 'varying vec3 vSwW;\nvoid main() {')
          .replace('#include <project_vertex>', '#include <project_vertex>\n  vSwW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
        sh.fragmentShader = sh.fragmentShader.replace('void main() {', `uniform float uSwF, uSwW, uCut, uCutL; uniform vec3 uSwAx; uniform mat4 uHsInv; varying vec3 vSwW;
          ${SWEEP_FN}
          void main() {
            float swS = sweepAt(vSwW);
            float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
            // a soft band, not a line: across it the surface comes in as a fine grain of light
            if (grain > clamp(swS * 0.5 + 0.5, 0.0, 1.0)) discard;
            // and as you come in to put it on, the back of the strap (towards you) goes back to light
            // (and before that, from the moment you ask, the strap goes to light from its back
            // forward, along both sides at once, in the headset's own frame, where you see it go)
            float cutW = (uCut - vSwW.z) / 0.022, cutL = ((uHsInv * vec4(vSwW, 1.0)).z - uCutL) / 0.022;
            if (abs(min(cutW, cutL)) < 6.0) { float cutN = (sweepN(vSwW * 50.0) - 0.5) * 0.012 / 0.022; cutW += cutN; cutL += cutN; }
            float cutS = min(cutW, cutL);
            if (grain > clamp(cutS * 0.5 + 0.5, 0.0, 1.0)) discard;`)
          // the seam's light, added on top of the lit surface where the seam is
          .replace('#include <dithering_fragment>', `#include <dithering_fragment>
            gl_FragColor.rgb += vec3(1.0, 0.84, 0.62) * 0.22 * exp(-max(swS + 1.0, 0.0) * 1.2) * step(-9.0, -uSwF);
            gl_FragColor.rgb += vec3(1.0, 0.8, 0.52) * 0.7 * max(exp(-max(cutW + 1.0, 0.0) * 1.1) * step(-9.0, -uCut), exp(-max(cutL + 1.0, 0.0) * 1.1) * step(-9.0, uCutL));`);
      };
      o.material.customProgramCacheKey = () => 'opening-sweep';
    }
    o.material.envMap = envTex; o.material.envMapIntensity = 0.12;
    if (o.material.roughness !== undefined) o.material.roughness = Math.max(o.material.roughness, 0.42);
    for (const k of ['map', 'normalMap', 'roughnessMap', 'aoMap']) if (o.material[k]) o.material[k].anisotropy = light ? Math.min(2, maxAniso) : maxAniso;
  });
  const vbox = new THREE.Box3();
  {
    let zmax = -1e9; const all = [];
    for (const m of qMeshes) {
      const pa = m.geometry.attributes.position;
      for (let i = 0; i < pa.count; i++) { const v = V(0, 0, 0).fromBufferAttribute(pa, i).applyMatrix4(m.matrixWorld); all.push(v); zmax = Math.max(zmax, v.z); }
    }
    for (const v of all) if (v.z > zmax - 0.075) vbox.expandByPoint(v);
  }
  const vc = vbox.getCenter(V(0, 0, 0));
  q3.position.sub(vc); hs.add(q3); hs.updateMatrixWorld(true);
  vbox.translate(vc.clone().negate());
  const full = new THREE.Box3().setFromObject(q3);
  const ray = new THREE.Raycaster();
  function hit(x, y, fromFront) {
    ray.set(V(x, y, fromFront ? 1 : -1), V(0, 0, fromFront ? -1 : 1));
    const hits = ray.intersectObjects(qMeshes, false).map((h) => h.point);
    return fromFront ? hits[0] : hits.filter((p) => p.z > vbox.min.z - 0.03)[0];
  }
  mark('centred');

  /* the lenses, as seen from the face side: dark glass */
  const LENS_Y = -0.022, LENS_R = 0.02;
  const lensPins = [-0.032, 0.032].map((x) => hit(x, LENS_Y, false) || V(x, LENS_Y, -0.01));
  const glass = new THREE.MeshStandardMaterial({ color: 0x07090c, roughness: 0.1, metalness: 0, envMap: envTex, envMapIntensity: 0.7 });
  glass.onBeforeCompile = qMeshes[0].material.onBeforeCompile; glass.customProgramCacheKey = () => 'opening-sweep';
  for (const p of lensPins) {
    const disc = new THREE.Mesh(new THREE.CircleGeometry(LENS_R, 64), glass);
    // a little in front of the lens housing, so none of it cuts into the disc
    disc.position.copy(p).add(V(0, 0, -0.004)); disc.rotation.y = Math.PI; hs.add(disc);
  }

  /* ---------------- chapter 06's studio: a graphite sweep, a soft contact shadow, its lights ---------------- */
  const glowTex = (draw, w = 256, h = 256) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  };
  const radial = (stops) => (g, w, h) => {
    const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    stops.forEach(([o, c]) => r.addColorStop(o, c)); g.fillStyle = r; g.fillRect(0, 0, w, h);
  };
  const floorMat = new THREE.MeshStandardMaterial({ color: 0x1b1c1f, roughness: 0.72, metalness: 0,
    alphaMap: glowTex(radial([[0, '#fff'], [0.45, '#bbb'], [1, '#000']])), transparent: true });
  const floor = new THREE.Mesh(new THREE.CircleGeometry(1.8, 96), floorMat);
  floor.rotation.x = -Math.PI / 2; floor.position.y = -0.16; scene.add(floor);
  const contact = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshBasicMaterial({
    map: glowTex(radial([[0, 'rgba(0,0,0,.75)'], [0.45, 'rgba(0,0,0,.35)'], [1, 'rgba(0,0,0,0)']])), transparent: true, depthWrite: false }));
  contact.rotation.x = -Math.PI / 2; contact.position.set(0, -0.159, -0.04); contact.scale.set(1, 1.25, 1); scene.add(contact);
  const backdropU = { uA: { value: 0 } };
  const backdrop = new THREE.Mesh(new THREE.SphereGeometry(4, 48, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: backdropU,
    vertexShader: 'varying vec3 vD; void main() { vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uA; varying vec3 vD;
      void main() {
        float h = vD.y;
        vec3 base = mix(vec3(0.010, 0.011, 0.013), vec3(0.042, 0.044, 0.050), (1.0 - smoothstep(-0.05, 0.75, h)) * smoothstep(-0.6, -0.02, h));
        float pool = pow(max(0.0, -vD.z), 6.0) * smoothstep(-0.25, 0.25, h) * (1.0 - smoothstep(0.05, 0.7, h));
        vec3 c = base * 0.8 + vec3(0.055, 0.056, 0.06) * pool;
        gl_FragColor = vec4(c * uA, 1.0);
      }`,
  }));
  backdrop.renderOrder = -1; scene.add(backdrop);
  const key = new THREE.SpotLight(0xfff1e2, 0, 4, 0.55, 1, 1.4);
  scene.add(key, key.target); key.target.position.set(0, -0.02, 0);
  const dirLight = (color, at) => {
    const l = new THREE.DirectionalLight(color, 0);
    l.position.copy(at); l.target.position.set(0, 0.02, 0); scene.add(l, l.target); return l;
  };
  const soft = dirLight(0xffffff, V(0.05, 0.62, 0.42));
  const rimA = dirLight(0xdbe6ff, V(-0.55, 0.25, -0.45));
  const rimB = dirLight(0xdbe6ff, V(0.55, 0.25, -0.45));
  const fill = new THREE.HemisphereLight(0xdfe6f0, 0x16140f, 0); scene.add(fill);

  /* ---------------- the light it is made from ----------------
     Each point starts on a slow, tilted ring around where the headset will be, drifting
     round; it swirls in (round the same way, closing in and settling to its height) and
     lands on the surface, flashing as it arrives. On the headset the points are a drawing
     in light: brightest where the surface turns away from you, so its outline reads. */
  const NP = coarse ? 26000 : 46000;
  const ptsMat = new THREE.ShaderMaterial({
    uniforms: { uForm: { value: 0 }, uFade: { value: 0 }, uIn: { value: 0 }, uT: { value: 0 }, uH: { value: 500 }, uRing: { value: 1 }, uYaw: { value: 0 }, uSwF: sweepU.uF, uSwAx: sweepU.uAx, uSwW: sweepU.uW },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float aD, aR; attribute vec3 aS, aN;
      uniform float uForm, uFade, uIn, uT, uH, uRing, uYaw, uSwF, uSwW; uniform vec3 uSwAx; varying float vA; varying vec3 vC;
      ${POINT_VS}
      ${SWEEP_FN}
      void main() {
        // each point travels for 60% of the formation, eased in and out (no sudden starts)
        float k = clamp((uForm - aD * 0.4) / 0.6, 0.0, 1.0);
        float e = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
        // From its place on the slowly turning ring it glides in towards where it lands, and the
        // whole inflow turns as one, a soft vortex unwinding as it settles: every point the same
        // way round, every path a smooth curve.
        float a0 = aS.x + uT * (0.06 + 0.02 * aR);
        float R = aS.y * uRing;
        // Worked out level with the room (the headset itself turns as it forms), about the
        // headset's centre: the ring, tipped so you look down onto it; where it lands; and on the
        // way a gentle swirl, the same way round for every point, gone at both ends.
        vec3 c = vec3(${full.getCenter(V(0, 0, 0)).x.toFixed(4)}, 0.0, ${full.getCenter(V(0, 0, 0)).z.toFixed(4)});
        float cy = cos(uYaw), sy = sin(uYaw);
        vec3 l = position - c;
        vec3 land = vec3(l.x * cy + l.z * sy, position.y, -l.x * sy + l.z * cy);
        vec3 ring = vec3(cos(a0) * R, aS.z - sin(a0) * R * 0.42, sin(a0) * R);
        vec3 q = mix(ring, land, e);
        float spin = 2.4 * e * (1.0 - e) * (1.0 - e);
        float cs = cos(spin), sn = sin(spin);
        q = vec3(q.x * cs + q.z * sn, q.y, -q.x * sn + q.z * cs);
        vec3 p = c + vec3(q.x * cy - q.z * sy, q.y, q.x * sy + q.z * cy);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        mv.xyz *= mix(1.0, 0.994, e);
        gl_Position = projectionMatrix * mv;
        vec3 n = normalize(normalMatrix * aN), v = normalize(-mv.xyz);
        float edge = pow(clamp(1.0 - abs(dot(n, v)), 0.0, 1.0), 2.2);
        // a soft brightening as it settles, rising over its last stretch and fading after
        float settle = smoothstep(0.8, 1.0, k) * exp(-max(uForm - (aD * 0.4 + 0.6), 0.0) * 9.0);
        // the shimmer is slow and slight: light, not static
        float glint = smoothstep(0.96, 0.985, aR) * (0.55 + 0.45 * sin(uT * 0.9 + aR * 90.0));
        float tw = 0.92 + 0.08 * sin(uT * 1.3 + aR * 40.0);
        // dust on the ring is a little larger and softer (no pixel-sized specks crawling as it turns)
        float size = (0.00045 + 0.0004 * fract(aR * 7.31) + 0.00025 * settle + 0.0008 * (1.0 - e)) * projectionMatrix[1][1] * uH / -mv.z;
        float on = mix(0.17 + 0.2 * fract(aR * 3.7), 0.2 + 0.95 * edge + 0.6 * glint, e) + 0.35 * settle;
        // the seam: a point brightens and warms as it nears it, and is gone once it is behind it
        float sw = sweepAt((modelMatrix * vec4(p, 1.0)).xyz);
        float ahead = 1.0 - smoothstep(-0.6, 1.2, sw), near = exp(-sw * sw * 0.5);
        vA = uFade * uIn * smoothstep(0.0, 0.5, uIn * 1.4 - aR * 0.4) * (on + 0.35 * near) * ahead * tw * softPoint(size, min(size * 0.4, 0.42));
        vC = mix(vec3(1.0, 0.8, 0.52), mix(vec3(0.62, 0.76, 1.0), vec3(0.95, 0.97, 1.0), clamp(edge + settle + glint, 0.0, 1.0)), e);
        vC = mix(vC, vec3(1.0, 0.86, 0.66), near * 0.6);
      }`,
    fragmentShader: `varying float vA; varying vec3 vC;
      ${POINT_FS}
      void main() {
        float a = vA * softPointA();
        if (a < 0.002) discard;
        gl_FragColor = vec4(vC * a, 1.0);
      }`,
  });
  const pts = await (async () => {
    const pos = new Float32Array(NP * 3), st = new Float32Array(NP * 3), nrm = new Float32Array(NP * 3), dd = new Float32Array(NP), rr = new Float32Array(NP);
    const parts = qMeshes.map((m) => {
      const s = new MeshSurfaceSampler(m).build(), sc = m.matrixWorld.getMaxScaleOnAxis();
      return { m, s, nm: new THREE.Matrix3().getNormalMatrix(m.matrixWorld), area: s.distribution[s.distribution.length - 1] * sc * sc };
    });
    await pause();
    const total = parts.reduce((a, p) => a + p.area, 0);
    const v = V(0, 0, 0), nv = V(0, 0, 0), dir = V(0, 0, 0);
    const mid = full.getCenter(V(0, 0, 0));
    let i = 0, t0 = performance.now();
    for (const p of parts) {
      const n = p === parts[parts.length - 1] ? NP - i : Math.round((NP * p.area) / total);
      for (let j = 0; j < n && i < NP; j++, i++) {
        for (let tries = 0; tries < 8; tries++) {
          p.s.sample(v, nv); v.applyMatrix4(p.m.matrixWorld);
          nv.applyMatrix3(p.nm).normalize();
          if (nv.dot(dir.subVectors(v, mid)) > 0) break;
        }
        pos.set([v.x, v.y, v.z], i * 3); nrm.set([nv.x, nv.y, nv.z], i * 3);
        const r = rand(i);
        rr[i] = r;
        // the ring, a little wider than the headset; points from its inside edge arrive first
        const ring = 0.1 + 0.04 * Math.sqrt(rand(i + 7));
        st.set([rand(i + 3) * Math.PI * 2, ring, mid.y - 0.02 + (rand(i + 13) - 0.5) * 0.02], i * 3);
        dd[i] = clamp(0.65 * (ring - 0.1) / 0.04 + 0.35 * rand(i + 17));
        if (performance.now() - t0 > SLICE) { await pause(); t0 = performance.now(); }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aS', new THREE.BufferAttribute(st, 3));
    g.setAttribute('aN', new THREE.BufferAttribute(nrm, 3));
    g.setAttribute('aD', new THREE.BufferAttribute(dd, 1));
    g.setAttribute('aR', new THREE.BufferAttribute(rr, 1));
    const P = new THREE.Points(g, ptsMat); P.frustumCulled = false; P.renderOrder = 3; return P;
  })();
  hs.add(pts);
  mark('points');

  /* ---------------- inside: the dark, and the light it boots up with ----------------
     Once it is on, the picture goes dark evenly (a veil in front of everything, so no light
     left inside the headset lingers), and in that dark the same warm dust streams towards
     you, slowing as it arrives, like the display coming on; the page's name then forms out
     of the same kind of dust. */
  const veilU = { uA: { value: 0 } };
  const veil = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: veilU, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform float uA; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, uA); }',
  }));
  veil.frustumCulled = false; veil.renderOrder = 20; veil.visible = false; scene.add(veil);
  const NF = coarse ? 1600 : 2800;
  const flowU = { uA: { value: 0 }, uRun: { value: 0 }, uT: { value: 0 }, uH: ptsMat.uniforms.uH, uAsp: { value: 1 },
    uLA: { value: new THREE.Vector3(0, 0, 1) }, uLB: { value: new THREE.Vector3(0, 0, 1) }, uHalf: { value: new THREE.Vector2(1, 1) }, uOpen: { value: 0 }, uRush: { value: 0 } };
  const flow = (() => {
    const a = new Float32Array(NF * 4);
    for (let i = 0; i < NF; i++) {
      // on the walls of a tunnel round the line of sight: far away they gather to a point in the
      // middle (where the name will form), near they spread out and rush past
      a.set([rand(i + 101) * Math.PI * 2, 0.18 + 0.82 * Math.sqrt(rand(i + 211)), rand(i + 307), rand(i + 409)], i * 4);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NF * 3), 3));
    g.setAttribute('aF', new THREE.BufferAttribute(a, 4));
    const m = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: flowU, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec4 aF; uniform float uA, uRun, uT, uH, uAsp, uOpen, uRush; uniform vec3 uLA, uLB; uniform vec2 uHalf; varying float vA; varying vec3 vC; varying float vR; varying float vE;
        ${POINT_VS}
        void main() {
          // each point travels down a long tunnel towards you, wrapping round to the far end
          float L = 2.4, z = -0.06 - L * (1.0 - fract(aF.z + uRun * (0.6 + 0.5 * aF.w)));
          float ang = aF.x + uT * 0.04 * (aF.w - 0.5);
          float R = (0.09 + 0.07 * aF.y) * mix(1.0, uAsp, 0.35);
          vec3 p = vec3(cos(ang) * R, sin(ang) * R * 0.78, z);   // a little flattened, like the ring the name forms from
          gl_Position = projectionMatrix * vec4(p, 1.0);
          // Seen through the lenses first: the stream, made small, sits inside each lens's glass
          // (most of the points in the lens the camera goes through, the rest in the other), and
          // as the camera goes through that lens it opens out to the whole picture.
          float A = step(aF.w, 0.7);
          vec3 Ln = mix(uLB, uLA, A);
          vec2 px = gl_Position.xy / gl_Position.w * uHalf;
          // (never magnified past its own scale, even with the lens wider than the screen: the
          // stream keeps one size all the way through, so it flows on into the name unchanged)
          float sc = min(Ln.z / (uHalf.y * 0.9), 1.0);
          float open = uOpen * A;
          vec2 at = mix(Ln.xy + px * sc, px, open);
          float inside = 1.0 - smoothstep(Ln.z * 0.86, Ln.z * 0.98, length(at - Ln.xy));
          gl_Position.xy = at / uHalf * gl_Position.w;
          // out of the dark far away, gone just before it reaches you
          float life = smoothstep(-L, -L * 0.55, z) * (1.0 - smoothstep(-0.35, -0.08, z));
          float size = (0.0028 + 0.0028 * aF.w) * projectionMatrix[1][1] * uH / -z * mix(clamp(sc, 0.4, 1.0), 1.0, open);
          size *= 1.0 + 0.6 * uRush;
          // Each is a flake of dust: a tiny flat mirror tumbling as it flies, lit a little whichever
          // way it faces and flashing only as its face turns between the light and you, as dust in
          // a beam of light does (the name's dust, js/hero-flow.js, is lit the same way)
          float azL = 0.6 + uT * 0.06;
          vec3 lightL = normalize(vec3(cos(azL) * 0.8, sin(azL) * 0.5 + 0.55, 0.75));
          float tumbleL = uT * 1.4 * (0.6 + 0.8 * fract(aF.y * 9.1));
          float thL = aF.x * 6.2832 + tumbleL;
          float phL = aF.w * 6.2832 + tumbleL * 0.73 * (fract(aF.z * 3.3) > 0.5 ? 1.0 : -1.0);
          vec3 normalL = vec3(sin(thL) * cos(phL), sin(thL) * sin(phL), cos(thL));
          float glintL = pow(abs(dot(normalL, normalize(lightL + vec3(0.0, 0.0, 1.0)))), 40.0);
          float diffuseL = abs(dot(normalL, lightL));
          float shineL = 0.2 + 0.8 * diffuseL * diffuseL + 3.6 * glintL;
          // crisp: its own edge, antialiased to the pixel (one finer than a pixel is a pixel, dimmer);
          // a speck is never more than a pixel or two across: a larger one is a near one, out of
          // focus, its light spread wider and fainter, never a big hard disc
          float coreR = min(0.3 * min(size, 9.0), 1.2);
          float spreadR = sqrt(max(0.09 * min(size, 9.0) * min(size, 9.0) - coreR * coreR, 0.0));
          vR = max(sqrt(coreR * coreR + spreadR * spreadR), 0.5);
          vE = 1.0 + 0.6 * spreadR;
          gl_PointSize = 2.0 * vR + 2.0 + spreadR;
          vA = 1.3 * (1.0 + 0.5 * uRush) * uA * life * mix(inside, 1.0, uOpen) * (1.0 - uOpen * (1.0 - A)) * shineL
            * min(1.0, coreR * coreR * 4.0) * pow(coreR / vR, 1.6);
          vC = mix(vec3(1.0, 0.76, 0.48), vec3(1.0, 0.9, 0.75), step(0.85, aF.w));   // the same warm gold as the name's dust
          vC = mix(vC, vec3(1.0, 0.96, 0.9), clamp(glintL * 0.7, 0.0, 1.0));
        }`,
      fragmentShader: `varying float vA; varying vec3 vC; ${POINT_FS}
        varying float vR, vE;
        void main() { float a = vA * clamp((vR - length(gl_PointCoord - 0.5) * (2.0 * vR + 2.0 + 1.667 * (vE - 1.0))) / vE + 0.5, 0.0, 1.0); if (a < 0.003) discard; gl_FragColor = vec4(vC * a, 1.0); }`,
    }));
    m.frustumCulled = false; m.renderOrder = 21; m.visible = false; return m;
  })();
  // drawn from the camera's own point of view (its vertex shader skips the model and view)
  scene.add(flow);

  /* ---------------- the strap's dust ----------------
     As you put it on, the back of the strap goes to light ahead of the camera; here that
     light is dust. Each flake comes off the strap where the cut passes it, and runs forward
     along the side straps (or the one over the top), just off their surface, to where they meet the headset; there it
     turns in round the facial interface and comes to rest in the glass of the lens on its
     side, as the stream starts there. Loose dust, each flake at its own pace: never a line.
     The strap's loop, seen from above, is near enough an ellipse round the head (centre
     STRAP.z, half-width STRAP.a, depth STRAP.b, in the headset's own frame); a flake keeps its
     own place across the strap's width as it goes. It leaves the strap (at STRAP.end round the
     loop) a little before the facial interface, and comes in over the front of it: the foam's
     rim stands out towards you at its sides, and a path behind it would hide the dust there. */
  // the headset's turn at rest (pose() turns it from here to face you)
  const REST_YAW = 0.42;
  // the strap goes to light from its back forward from the moment you ask (on the move's clock,
  // d): where the front of that is, in the headset's own frame (just off the back at once, then
  // easing as it nears the facial interface, which it reaches as the other cut does)
  const CUT_L0 = 0;
  const cutLAt = (d) => { const x = seg(d, CUT_L0, 0.38); return lerp(-0.226, -0.095, 1 - (1 - x) * (1 - x)); };
  const STRAP = { z: -0.1, a: full.max.x, b: -0.1 - full.min.z, end: 1.66 };
  const ND = coarse ? 5000 : 6500;
  const dustU = { uD: { value: 0 }, uT: { value: 0 }, uH: ptsMat.uniforms.uH, uA: { value: 0 } };
  const dust = await (async () => {
    const pos = new Float32Array(ND * 3), aJ = new Float32Array(ND * 4), aT = new Float32Array(ND * 3), aK = new Float32Array(ND * 2);
    const s = new MeshSurfaceSampler(qMeshes[0]).build();
    await pause();
    const v = V(0, 0, 0);
    // when the cut (as pose() moves it) first passes a point of the strap, the turn included
    const cutAt = (d) => lerp(0.25, 0.095, smooth(seg(d, 0.06, 0.38)));
    const yawAt = (d) => lerpAngle(REST_YAW, Math.PI, smooth(seg(d, 0.0, 0.36)));
    const born = (x, z) => {
      for (let d = CUT_L0 + 0.002; d <= 0.4; d += 0.002) {
        const y = yawAt(d);
        if (z < cutLAt(d) || -Math.sin(y) * x + Math.cos(y) * z > cutAt(d)) return d;
      }
      return -1;
    };
    let i = 0, tries = 0, t0 = performance.now();
    while (i < ND && tries < ND * 40) {
      tries++;
      s.sample(v); v.applyMatrix4(qMeshes[0].matrixWorld);
      const ex = v.x / STRAP.a, ez = (v.z - STRAP.z) / STRAP.b, rho = Math.hypot(ex, ez);
      // on the loop of the strap or the strap over the top, and where the cut goes
      const top = rho < 0.86;
      if ((top && v.y < 0.03) || v.z > -0.098) continue;
      const b = born(v.x, v.z);
      if (b < 0) continue;
      const r1 = rand(i + 901), r2 = rand(i + 977), r3 = rand(i + 1031), r4 = rand(i + 1103);
      const psi = Math.atan2(ex, ez);
      // it comes to rest in the glass of the lens on its own side, anywhere across it
      const pin = lensPins[v.x < 0 ? 0 : 1], ang = r2 * Math.PI * 2, rr = LENS_R * 0.78 * Math.sqrt(r3);
      // arriving as the stream starts in the glass: the first in a little ahead of it
      const arrive = Math.max(b + 0.13, 0.47 + 0.16 * r1);
      pos.set([v.x, v.y, v.z], i * 3);
      // it drifts off the strap inwards, to the side you see it from (inside the loop, where the
      // head goes): on the outside the strap itself would hide it
      aJ.set([psi, rho - 0.06, b, arrive], i * 4);
      aT.set([pin.x + Math.cos(ang) * rr, pin.y + Math.sin(ang) * rr, pin.z - 0.005], i * 3);
      aK.set([r4, top ? 1 : 0], i * 2);
      i++;
      if (performance.now() - t0 > SLICE) { await pause(); t0 = performance.now(); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos.subarray(0, i * 3), 3));
    g.setAttribute('aJ', new THREE.BufferAttribute(aJ.subarray(0, i * 4), 4));
    g.setAttribute('aT', new THREE.BufferAttribute(aT.subarray(0, i * 3), 3));
    g.setAttribute('aK', new THREE.BufferAttribute(aK.subarray(0, i * 2), 2));
    const m = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: dustU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec4 aJ; attribute vec3 aT; attribute vec2 aK;
        uniform float uD, uT, uH, uA; varying float vA; varying vec3 vC; varying float vR; varying float vE;
        const float ZH = ${STRAP.z.toFixed(4)}, EA = ${STRAP.a.toFixed(4)}, EB = ${STRAP.b.toFixed(4)}, PE = ${STRAP.end.toFixed(3)};
        // the band runs a little lower as it nears the headset
        float band(float a) { return 0.016 * smoothstep(1.31, 2.36, abs(a)); }
        vec3 rail(float a, float r, float y) { return vec3(EA * r * sin(a), y, ZH + EB * r * cos(a)); }
        float top(float z) { return 0.098 - 5.5 * (z + 0.125) * (z + 0.125); }
        void main() {
          float tau = clamp((uD - aJ.z) / (aJ.w - aJ.z), 0.0, 1.0);
          // under way from the moment it comes off (never from a standstill), easing into the glass
          float u = mix(tau, tau * tau * (3.0 - 2.0 * tau), 0.75);
          vec3 p, A, tA; float u1;
          if (aK.y < 0.5) {
          // (dust from the strap's front, past where the others leave it, sets off from where it is)
          float side = sign(aJ.x), psiS = aJ.x, psiE = side * min(PE, abs(psiS));
          float rhoS = length(vec2(position.x / EA, (position.z - ZH) / EB));
          float L1 = abs(psiS - psiE) * 0.105, L2 = 0.1; u1 = L1 / (L1 + L2);
          float rhoA = mix(rhoS, aJ.y, clamp(L1 / 0.03, 0.0, 1.0));
          float yA = position.y + band(psiE) - band(psiS);
          A = rail(psiE, rhoA, yA);
          // along the strap, then in over the facial interface to the lens: one path, one even pace
          // (leaving the strap the way it was going: forward along it, a little inward)
          tA = normalize(vec3(-side * EA * cos(psiE), 0.0, EB * sin(abs(psiE))));
          if (u < u1) {
            float w = u / u1;
            float a = mix(psiS, psiE, w);
            p = rail(a, mix(rhoS, rhoA, smoothstep(0.0, 0.3, w)), position.y + band(a) - band(psiS));
          }
          } else {
          // the strap over the top: an arch (highest a little behind the middle of the head),
          // narrowing as it comes forward; the dust runs forward along its underside, then down
          // over the facial interface, as the dust from the sides comes in round it
          float zJ = -0.075, yS = top(position.z), drop = -0.006;
          float L1 = max(zJ - position.z, 0.0) * 1.1, L2 = 0.13; u1 = L1 / (L1 + L2);
          A = vec3(position.x * 0.3, top(zJ) + position.y - yS + drop, zJ);
          tA = normalize(vec3(0.0, -11.0 * (zJ + 0.125), 1.0));
          if (u < u1) {
            float w = u / u1, z = mix(position.z, zJ, w);
            p = vec3(position.x * mix(1.0, 0.3, w), top(z) + position.y - yS + drop * smoothstep(0.0, 0.3, w), z);
          }
          }
          if (u >= u1) {
            float w = (u - u1) / (1.0 - u1), iw = 1.0 - w;
            vec3 c1 = A + tA * 0.03, c2 = aT + vec3(0.0, 0.0, -0.055);
            p = iw * iw * iw * A + 3.0 * iw * iw * w * c1 + 3.0 * iw * w * w * c2 + w * w * w * aT;
          }
          // air in it: it drifts as it goes, settled at both ends; flakes near each other drift
          // together (a slow swirl through the cloud, as smoke turns), each with a little of its own
          float k = aK.x * 40.0, env = sin(3.14159 * u);
          vec3 q = p * 70.0 + vec3(uT * 0.5, uT * 0.37, -uT * 0.43);
          vec3 swirl = vec3(sin(q.y + 1.7 * sin(q.z)), sin(q.z + 1.3 * sin(q.x)), sin(q.x + 1.9 * sin(q.y)));
          p += (swirl * 0.0045 + vec3(sin(k + u * 9.0), 0.6 * sin(k * 1.7 + u * 7.0), cos(k * 2.3 + u * 8.0)) * 0.0018) * env;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float size = min((0.00018 + 0.00014 * fract(aK.x * 7.31)) * projectionMatrix[1][1] * uH / -mv.z, 9.0);
          // lit as the stream's dust is: a flake tumbling in the light, flashing as it turns
          float azL = 0.6 + uT * 0.06;
          vec3 lightL = normalize(vec3(cos(azL) * 0.8, sin(azL) * 0.5 + 0.55, 0.75));
          float tumbleL = (uT * 1.4 + 6.0 * u) * (0.6 + 0.8 * fract(aK.x * 9.1));
          float thL = aK.x * 37.7 + tumbleL;
          float phL = fract(aK.x * 5.3) * 6.2832 + tumbleL * 0.73 * (fract(aK.x * 3.3) > 0.5 ? 1.0 : -1.0);
          vec3 normalL = vec3(sin(thL) * cos(phL), sin(thL) * sin(phL), cos(thL));
          float glintL = pow(abs(dot(normalL, normalize(lightL + vec3(0.0, 0.0, 1.0)))), 40.0);
          float diffuseL = abs(dot(normalL, lightL));
          float shineL = 0.2 + 0.8 * diffuseL * diffuseL + 3.6 * glintL;
          float coreR = min(0.3 * size, 1.2);
          float spreadR = sqrt(max(0.09 * size * size - coreR * coreR, 0.0));
          vR = max(sqrt(coreR * coreR + spreadR * spreadR), 0.5);
          vE = 1.0 + 0.6 * spreadR;
          gl_PointSize = 2.0 * vR + 2.0 + spreadR;
          // there from the moment the cut reaches it, brightest as it comes off (it is the cut's
          // light); as it settles in the glass it catches the light once more, then is gone into it
          // (times itself, not pow(): the power of a negative number is undefined, and some phones'
          // graphics drew holes for it)
          float lz = (tau - 0.93) / 0.035, land = exp(-lz * lz);
          float life = step(aJ.z, uD) * smoothstep(0.0, 0.04, tau) * (1.0 - smoothstep(0.95, 1.0, tau)) * (1.0 + 1.4 * exp(-tau * 14.0) + 2.4 * land);
          vA = 1.5 * uA * life * shineL * min(1.0, coreR * coreR * 4.0) * pow(coreR / vR, 1.6);
          vC = mix(vec3(1.0, 0.8, 0.52), vec3(1.0, 0.76, 0.48), smoothstep(0.0, 0.2, tau));
          vC = mix(vC, vec3(1.0, 0.9, 0.75), step(0.85, fract(aK.x * 13.7)));
          vC = mix(vC, vec3(1.0, 0.96, 0.9), clamp(glintL * 0.7, 0.0, 1.0));
        }`,
      fragmentShader: `varying float vA; varying vec3 vC; varying float vR, vE;
        void main() { float a = vA * clamp((vR - length(gl_PointCoord - 0.5) * (2.0 * vR + 2.0 + 1.667 * (vE - 1.0))) / vE + 0.5, 0.0, 1.0); if (a < 0.003) discard; gl_FragColor = vec4(vC * a, 1.0); }`,
    }));
    m.frustumCulled = false; m.renderOrder = 4; m.visible = false; return m;
  })();
  hs.add(dust);
  mark('dust');

  const post = made.post = createNowPost(renderer);
  post.setSamples(light ? FEWER : SAMPLES);

  /* The lighter picture, for a device that js/opening.js has measured to be too slow, once and for
     good, while there is only dust to see: the edges one step less smoothed and the headset's own
     pictures sampled fewer times. Nothing is compiled or uploaded again for it, and the resolution
     stays. (The dust and the glow stay as they are: thousands of tiny points and a few passes at a
     quarter of the size cost next to nothing beside a headset that fills the screen.) */
  function lighten() {
    if (light) return;
    light = true;
    post.setSamples(FEWER);
    const gl = renderer.getContext(), ext = gl.getExtension('EXT_texture_filter_anisotropic');
    if (!ext) return;
    const eased = new Set();
    for (const m of qMeshes) for (const k of ['map', 'normalMap', 'roughnessMap', 'aoMap']) {
      const t = m.material[k], at = t && renderer.properties.get(t).__webglTexture;
      if (!at || eased.has(at)) continue;
      eased.add(at); t.anisotropy = Math.min(2, maxAniso);
      renderer.state.bindTexture(gl.TEXTURE_2D, at);
      gl.texParameterf(gl.TEXTURE_2D, ext.TEXTURE_MAX_ANISOTROPY_EXT, t.anisotropy);
    }
  }

  /* ---------------- the camera: straight in, as the headset turns in place ----------------
     One line, one curve: the headset stays where it is, at the middle of the picture, and
     turns its face to you about its own visor, while the camera comes straight in along the
     line of sight to between the lenses. The turn and the approach share one clock (d), the
     turn leading and the approach following, so they never disagree. */
  let VW = 1, VH = 1, FOV = 40;
  const CAM = { p0: V(0, 0, 0.35), p1: V(0, 0, 0.1), p1b: V(0, 0, 0.1), p2: V(0, 0, 0), l0: V(0, 0, 0), l1: V(0, 0, 0), l2: V(0, 0, 0) };
  function buildPaths() {
    const narrow = VW / VH < 1;
    const Lz = (lensPins[0].z + lensPins[1].z) / 2;
    const cy = (full.max.y + full.min.y) / 2;
    // where it settles: square on to the face side, both lenses in view (a phone, narrower,
    // sees them from a little further back); it then creeps in a little while the dust starts
    // in the glass, and goes through the lens on the left of the picture
    const VIEW = narrow ? 0.16 : 0.115, lw = -Lz + 0.004, lx = -lensPins[1].x;
    CAM.p0.set(0, cy + 0.03, narrow ? 0.46 : 0.35); CAM.l0.set(0, cy - 0.006, 0);
    CAM.p1.set(0, LENS_Y, lw + VIEW); CAM.l1.set(0, LENS_Y, -0.3);
    CAM.p1b.set(0, LENS_Y, lw + VIEW * 0.82);
    CAM.p2.set(lx, LENS_Y, lw + 0.0015); CAM.l2.set(lx, LENS_Y, -0.3);
  }
  let sized = '';
  function resize(W, H) {
    VW = Math.max(1, W); VH = Math.max(1, H);
    const key = `${VW}x${VH}`;
    if (key === sized) return;
    sized = key;
    renderer.setDrawingBufferSize(VW, VH, baseDpr); post.setSize(VW, VH, baseDpr);
    ptsMat.uniforms.uH.value = VH * baseDpr * 0.5;
    camera.aspect = VW / VH; FOV = VW / VH < 1 ? 62 : 40;
    flowU.uAsp.value = Math.max(1, VW / VH);
    ptsMat.uniforms.uRing.value = VW / VH < 1 ? 0.68 : 1;   // on a phone the ring stays on the screen
    buildPaths();
  }

  const tmp = V(0, 0, 0), tmpL = V(0, 0, 0), tmpC = V(0, 0, 0);
  const c0 = V(0, 0, 0), c1 = V(0, 0, 0), c2 = V(0, 0, 0);
  let lastD = 0;
  function pose({ t = 0, intro = 1, form = 1, reveal = 1, d = 0, p = d, run, w = 0 } = {}) {
    lastD = d;
    // it turns slowly into place as it forms, and sways a little at rest; the dive swings its lenses round
    const rest = REST_YAW - 0.55 * (1 - ease(clamp(form * 0.6 + reveal * 0.4))) + 0.035 * Math.sin(t * 0.4) * (1 - smooth(seg(d, 0, 0.1)));
    // one clock, overlapping moves: the turn; the approach to the lenses (the back of the strap,
    // between them and you, dissolving into light ahead of the camera); a slow creep while the
    // dust starts in the glass; and the push through the lens
    const turn = smooth(seg(d, 0.0, 0.36)), come = ease(seg(d, 0.18, 0.56));
    const creep = smooth(seg(d, 0.5, 0.78)), through = smooth(seg(d, 0.74, 1.0));
    // the cut: a plane across the strap, from behind it (nothing cut) to just behind the facial
    // interface, always a little ahead of the camera
    const cut = smooth(seg(d, 0.06, 0.38));
    sweepU.uCut.value = cut <= 0 ? 10 : lerp(0.25, 0.095, cut);
    sweepU.uCutL.value = d <= CUT_L0 ? -10 : cutLAt(d);
    hs.rotation.y = lerpAngle(rest, Math.PI, turn);
    hs.updateMatrixWorld(true);
    sweepU.uHsInv.value.copy(hs.matrixWorld).invert();
    // The seam of light sweeps across it (reveal 0.05 .. 0.9, at an even pace): behind it, solid and lit.
    const sw = smooth(seg(reveal, 0.05, 0.9));
    const R = 0.17, mid = sweepU.uAx.value.dot(full.getCenter(tmpC));
    sweepU.uF.value = sw >= 1 ? 10 : mid + lerp(-R - 0.1, R + 0.1, sw);
    q3.visible = sw > 0;
    ptsMat.uniforms.uYaw.value = hs.rotation.y;
    // the points: in, gathered, then the seam takes them (and any left over fade at the end)
    const fade = 1 - smooth(seg(reveal, 0.8, 0.95));
    ptsMat.uniforms.uForm.value = form; ptsMat.uniforms.uIn.value = intro;
    ptsMat.uniforms.uFade.value = fade; ptsMat.uniforms.uT.value = t;
    pts.visible = fade > 0.001 && intro > 0;
    // the solid is only there behind the seam, so its light can be up from the start of the
    // sweep; the room around it (floor, backdrop) comes up slowly under it
    const lit = smooth(seg(reveal, 0.0, 0.2)), room = smooth(seg(reveal, 0.15, 1));
    // the lenses stay lit while you look at them; as you go through, the light round them goes
    const near = 1 - smooth(seg(d, 0.74, 0.86));
    const dark = 1 - smooth(seg(d, 0.77, 0.92));
    const ka = lerp(1.35, -0.62, ease(seg(reveal, 0.05, 1)));
    key.position.set(Math.sin(ka) * 0.85, 0.55, Math.cos(ka) * 0.85);
    // (not quite all: the lenses keep a faint sheen, so you still see them round the dark)
    // (and that too goes once the camera is through the lens, so nothing near it is left lit)
    const keep = lerp(0.6, 1, dark) * (1 - smooth(seg(d, 0.84, 0.95)));
    // (the key light goes all the way: a kept glint of it ran along the rim under the lenses)
    key.intensity = 1.15 * lit * lerp(0.1, 1, near) * dark;
    soft.intensity = 0.09 * lit * near * dark;
    rimA.intensity = rimB.intensity = 0.26 * lit * near * dark;
    fill.intensity = 0.04 * room * near * dark;
    for (const m of qMeshes) m.material.envMapIntensity = 0.12 * lit * keep;
    glass.envMapIntensity = 0.5 * lerp(0.9, 1, dark);
    // the veil brings it evenly down to a dim view of the lenses; in the dark the dust streams in, slowing as it arrives
    // (through the lens it is the stream alone: everything else goes fully dark)
    veilU.uA.value = lerp(0.6 * smooth(seg(d, 0.76, 0.94)), 1, smooth(seg(d, 0.86, 0.95)));
    veil.visible = veilU.uA.value > 0;
    // the dust starts in the glass as the camera settles on the lenses
    flowU.uA.value = smooth(seg(d, 0.48, 0.66));
    flowU.uOpen.value = smooth(seg(d, 0.88, 0.99));
    // the stream keeps speeding up all the way through the lens (on the move's own, even clock,
    // so it never slows as the camera settles): it is still rushing when it hands on to the name
    // (its speed grows smoothly, about four times over the whole move: 2.6 + 7.5 p^2)
    flowU.uRun.value = run ?? (2.6 * p + 2.5 * p * p * p); flowU.uT.value = t;
    // faster, brighter and a little larger as it rushes past the lens
    flowU.uRush.value = w;
    flow.visible = flowU.uA.value > 0;
    // the strap's dust: off the strap as the cut passes, in the glass as the stream starts there
    dustU.uD.value = d; dustU.uT.value = t; dustU.uA.value = 1;
    dust.visible = d > CUT_L0 && d < 0.72;
    backdropU.uA.value = 0.45 * room * dark;
    floorMat.opacity = 0.7 * room * dark; contact.material.opacity = lit * dark;
    // a softer, wider glow while it is made of light; chapter 06's tight one once it is solid
    post.setGlow(lerp(0.34, 0.3, lit), lerp(0.3, 0.15, lit), lerp(0.9, 1.0, lit));
    post.uniforms.uVig.value = 0; post.uniforms.uT.value = t;

    // straight in; on the way it dips a little under the lenses' height as it passes the strap
    // (so the head strap goes over the camera, as over your head when you put it on), then
    // settles level with the lenses
    // straight in, on one line (the strap ahead of it has gone to light)
    camera.position.lerpVectors(CAM.p0, CAM.p1, come); tmpL.lerpVectors(CAM.l0, CAM.l1, come);
    camera.position.lerp(CAM.p1b, creep);
    camera.position.lerp(CAM.p2, through); tmpL.lerp(CAM.l2, through);
    camera.up.set(0, 1, 0); camera.lookAt(tmpL);
    camera.fov = FOV; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    // where the two lenses are on the screen (pixels from the middle, y up), for the stream in them
    if (flow.visible) {
      const onScreen = (pin, out) => {
        c0.set(pin.x, pin.y, pin.z - 0.004).applyMatrix4(hs.matrixWorld).project(camera);
        c1.set(pin.x + LENS_R, pin.y, pin.z - 0.004).applyMatrix4(hs.matrixWorld).project(camera);
        const x = c0.x * VW / 2, y = c0.y * VH / 2;
        out.set(x, y, Math.hypot(c1.x * VW / 2 - x, c1.y * VH / 2 - y));
      };
      onScreen(lensPins[1], flowU.uLA.value); onScreen(lensPins[0], flowU.uLB.value);
      flowU.uHalf.value.set(VW / 2, VH / 2);
    }
  }
  function render(st) { pose(st); post.render(scene, camera); }
  render.pose = pose;

  /* the lens the camera goes through, on screen (CSS pixels): its centre and radii */
  function lens() {
    const L = lensPins[0];
    const at = (out, dx, dy) => out.set(L.x + dx, L.y + dy, L.z - 0.0015).applyMatrix4(hs.matrixWorld).project(camera);
    at(c0, 0, 0); at(c1, LENS_R, 0); at(c2, 0, LENS_R);
    const px = (v) => [(v.x * 0.5 + 0.5) * VW, (0.5 - v.y * 0.5) * VH];
    const [x, y] = px(c0), [x1, y1] = px(c1), [x2, y2] = px(c2);
    return { x, y, rx: Math.hypot(x1 - x, y1 - y), ry: Math.hypot(x2 - x, y2 - y), d: lastD };
  }

  /* everything compiled and drawn once before it is shown */
  resize(canvas.clientWidth || innerWidth, canvas.clientHeight || innerHeight);
  render.pose({ t: 0, intro: 1, form: 0.5, reveal: 0.5, d: 0 });
  // For the target they are drawn into: a program for the screen is a different one (its tone mapping
  // and encoding), and every one of them was then compiled again, in one block, at the first draw.
  {
    const key = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType });
    const quadGeo = new THREE.PlaneGeometry(2, 2);
    const passes = (toScreen) => {
      const g = new THREE.Group();
      for (const [mt, scr] of post.programs()) if (scr === toScreen) g.add(new THREE.Mesh(quadGeo, mt));
      return g;
    };
    const all = [[scene, camera, key], [passes(false), camera, key], [passes(true), camera, null]].map(([what, cam, target]) => {
      renderer.setRenderTarget(target);
      try { return renderer.compileAsync(what, cam); } finally { renderer.setRenderTarget(null); }
    });
    await Promise.all(all);
    key.dispose(); quadGeo.dispose();
    await pause();
  }
  mark('compiled');
  for (const s of [{ form: 0.5, reveal: 0.5 }, { reveal: 1, d: 0.3 }, { reveal: 1, d: 0.65 }, { reveal: 1, d: 0.9 }, { intro: 1, form: 0, reveal: 0 }]) {
    render(s); await pause();
  }
  mark('warm');
  return {
    render, resize, lens, lighten, renderer,
    dispose() {
      scene.traverse((o) => {
        o.geometry?.dispose?.();
        for (const m of [].concat(o.material || [])) {
          for (const v of [...Object.values(m), ...Object.values(m.uniforms || {}).map((x) => x && x.value)]) if (v && v.isTexture) v.dispose();
          m.dispose();
        }
      });
      envTex.dispose(); post.dispose?.(); renderer.dispose();
      // and the context itself: its screen-sized buffers stay held until it is lost
      // (on a phone that was ~130 MB kept for the rest of the visit)
      renderer.forceContextLoss();
    },
  };
}
