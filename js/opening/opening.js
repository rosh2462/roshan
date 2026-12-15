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
import { POINT_VS, POINT_FS } from '../now/city.js';
import { createNowPost } from '../now/post.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function lerpAngle(a, b, t) {
  const d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  return a + d * t;
}

export async function startOpening({ canvas, quest, pause = () => Promise.resolve(), mark = () => {} }) {
  const coarse = matchMedia('(pointer: coarse)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, stencil: false, powerPreference: 'high-performance' });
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
  // full resolution always; the edges are multisampled (4x where there is room, else 2x)
  const SAMPLES = coarse || integrated ? 2 : 4;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  mark('env');

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x030304);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.005, 30);
  const hs = new THREE.Group(); scene.add(hs);

  /* ---------------- the headset (chapter 06's), centred on its visor ---------------- */
  const q3 = await new Promise((res, rej) => new GLTFLoader().parse(quest, '', (g) => res(g.scene), rej));
  mark('parsed');
  q3.updateMatrixWorld(true);
  const qMeshes = [];
  // The solid arrives behind a seam of light that sweeps across it (sweepU.uF: where the seam
  // is, along sweepU.uAx in the room): behind it, the lit surface; on it, a soft warm glow;
  // ahead of it, nothing yet (the points are still there). The seam is a little uneven, like
  // light finding a surface, and wide enough never to read as a hard line.
  const sweepU = { uF: { value: 10 }, uAx: { value: V(0.86, -0.36, 0.36).normalize() }, uW: { value: 0.05 }, uCut: { value: 10 } };
  const SWEEP_FN = `
    float sweepN(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      float h000 = fract(sin(dot(i, vec3(12.99, 78.23, 37.72))) * 43758.55), h100 = fract(sin(dot(i + vec3(1,0,0), vec3(12.99, 78.23, 37.72))) * 43758.55);
      float h010 = fract(sin(dot(i + vec3(0,1,0), vec3(12.99, 78.23, 37.72))) * 43758.55), h110 = fract(sin(dot(i + vec3(1,1,0), vec3(12.99, 78.23, 37.72))) * 43758.55);
      float h001 = fract(sin(dot(i + vec3(0,0,1), vec3(12.99, 78.23, 37.72))) * 43758.55), h101 = fract(sin(dot(i + vec3(1,0,1), vec3(12.99, 78.23, 37.72))) * 43758.55);
      float h011 = fract(sin(dot(i + vec3(0,1,1), vec3(12.99, 78.23, 37.72))) * 43758.55), h111 = fract(sin(dot(i + vec3(1,1,1), vec3(12.99, 78.23, 37.72))) * 43758.55);
      return mix(mix(mix(h000, h100, f.x), mix(h010, h110, f.x), f.y), mix(mix(h001, h101, f.x), mix(h011, h111, f.x), f.y), f.z); }
    // > 0 behind the seam (revealed), < 0 ahead of it, in units of the seam's width
    float sweepAt(vec3 w) { return (uSwF - dot(w, uSwAx) + (sweepN(w * 40.0) - 0.5) * uSwW * 0.3) / uSwW; }`;
  const shown = new Set();
  q3.traverse((o) => {
    if (!o.isMesh) return;
    qMeshes.push(o);
    if (!shown.has(o.material)) {
      shown.add(o.material);
      o.material.onBeforeCompile = (sh) => {
        sh.uniforms.uSwF = sweepU.uF; sh.uniforms.uSwAx = sweepU.uAx; sh.uniforms.uSwW = sweepU.uW; sh.uniforms.uCut = sweepU.uCut;
        sh.vertexShader = sh.vertexShader.replace('void main() {', 'varying vec3 vSwW;\nvoid main() {')
          .replace('#include <project_vertex>', '#include <project_vertex>\n  vSwW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
        sh.fragmentShader = sh.fragmentShader.replace('void main() {', `uniform float uSwF, uSwW, uCut; uniform vec3 uSwAx; varying vec3 vSwW;
          ${SWEEP_FN}
          void main() {
            float swS = sweepAt(vSwW);
            float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
            // a soft band, not a line: across it the surface comes in as a fine grain of light
            if (grain > clamp(swS * 0.5 + 0.5, 0.0, 1.0)) discard;
            // and as you come in to put it on, the back of the strap (towards you) goes back to light
            float cutS = (uCut - vSwW.z + (sweepN(vSwW * 50.0) - 0.5) * 0.012) / 0.022;
            if (grain > clamp(cutS * 0.5 + 0.5, 0.0, 1.0)) discard;`)
          // the seam's light, added on top of the lit surface where the seam is
          .replace('#include <dithering_fragment>', `#include <dithering_fragment>
            gl_FragColor.rgb += vec3(1.0, 0.84, 0.62) * 0.22 * exp(-max(swS + 1.0, 0.0) * 1.2) * step(-9.0, -uSwF);
            gl_FragColor.rgb += vec3(1.0, 0.8, 0.52) * 0.5 * exp(-max(cutS + 1.0, 0.0) * 1.1) * step(-9.0, -uCut);`);
      };
      o.material.customProgramCacheKey = () => 'opening-sweep';
    }
    o.material.envMap = envTex; o.material.envMapIntensity = 0.12;
    if (o.material.roughness !== undefined) o.material.roughness = Math.max(o.material.roughness, 0.42);
    for (const k of ['map', 'normalMap', 'roughnessMap', 'aoMap']) if (o.material[k]) o.material[k].anisotropy = maxAniso;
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
        if (performance.now() - t0 > 8) { await pause(); t0 = performance.now(); }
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
      vertexShader: `attribute vec4 aF; uniform float uA, uRun, uT, uH, uAsp, uOpen, uRush; uniform vec3 uLA, uLB; uniform vec2 uHalf; varying float vA; varying vec3 vC;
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
          float sc = Ln.z / (uHalf.y * 0.9);
          float open = uOpen * A;
          vec2 at = mix(Ln.xy + px * sc, px, open);
          float inside = 1.0 - smoothstep(Ln.z * 0.86, Ln.z * 0.98, length(at - Ln.xy));
          gl_Position.xy = at / uHalf * gl_Position.w;
          // out of the dark far away, gone just before it reaches you
          float life = smoothstep(-L, -L * 0.55, z) * (1.0 - smoothstep(-0.35, -0.08, z));
          float size = (0.0028 + 0.0028 * aF.w) * projectionMatrix[1][1] * uH / -z * mix(clamp(sc, 0.4, 1.0), 1.0, open);
          size *= 1.0 + 0.6 * uRush;
          vA = 1.3 * (1.0 + 0.5 * uRush) * uA * life * mix(inside, 1.0, uOpen) * (1.0 - uOpen * (1.0 - A)) * (0.45 + 0.55 * fract(aF.w * 7.3)) * softPoint(min(size, 9.0), 0.42);
          vC = mix(vec3(1.0, 0.76, 0.48), vec3(1.0, 0.9, 0.75), step(0.85, aF.w));   // the same warm gold as the name's dust
        }`,
      fragmentShader: `varying float vA; varying vec3 vC; ${POINT_FS}
        void main() { float a = vA * softPointA(); if (a < 0.003) discard; gl_FragColor = vec4(vC * a, 1.0); }`,
    }));
    m.frustumCulled = false; m.renderOrder = 21; m.visible = false; return m;
  })();
  // drawn from the camera's own point of view (its vertex shader skips the model and view)
  scene.add(flow);

  const post = createNowPost(renderer);
  post.setSamples(SAMPLES);

  /* ---------------- the camera: straight in, as the headset turns in place ----------------
     One line, one curve: the headset stays where it is, at the middle of the picture, and
     turns its face to you about its own visor, while the camera comes straight in along the
     line of sight to between the lenses. The turn and the approach share one clock (d), the
     turn leading and the approach following, so they never disagree. */
  let VW = 1, VH = 1, FOV = 40;
  const REST_YAW = 0.42;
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
    hs.rotation.y = lerpAngle(rest, Math.PI, turn);
    hs.updateMatrixWorld(true);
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
    backdropU.uA.value = 0.45 * room * dark;
    floorMat.opacity = 0.7 * room * dark; contact.material.opacity = lit * dark;
    // a softer, wider glow while it is made of light; chapter 06's tight one once it is solid
    post.setGlow(lerp(0.34, 0.3, lit), lerp(0.3, 0.15, lit), lerp(0.9, 1.0, lit));
    post.uniforms.uVig.value = 0; post.uniforms.uRew.value = 0; post.uniforms.uT.value = t;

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
  await renderer.compileAsync(scene, camera);
  mark('compiled');
  for (const s of [{ form: 0.5, reveal: 0.5 }, { reveal: 1, d: 0.3 }, { reveal: 1, d: 0.65 }, { reveal: 1, d: 0.9 }, { intro: 1, form: 0, reveal: 0 }]) {
    render(s); await pause();
  }
  mark('warm');
  return {
    render, resize, lens, renderer,
    dispose() {
      scene.traverse((o) => {
        o.geometry?.dispose?.();
        for (const m of [].concat(o.material || [])) {
          for (const v of Object.values(m)) if (v && v.isTexture) v.dispose();
          m.dispose();
        }
      });
      envTex.dispose(); post.dispose?.(); renderer.dispose();
    },
  };
}
