/* Chapter 06 · Now — OVGU, XR Researcher.
 *
 * A Meta Quest 3 comes out of the dark: its logo boots, points run out over it,
 * the light finds it. The visitor can turn it (drag, or swipe sideways); scroll
 * on and it swings its lenses round and the camera goes through one lens.
 * Inside is a story anyone can follow (js/now/city.js): light comes down and
 * becomes a city at night; the camera pulls up and the city sits on a
 * fingernail: it is a microchip. One block lands crooked and the lights go
 * out; a rewind, and they come back. Then the camera comes back out of the
 * lens to the headset: a flight simulator, for chips.
 *
 * The whole scene is a pure function of `state.progress` (0..1, written by
 * js/story.js from the chapter's scroll) plus the headset's turn, which the
 * visitor's hand owns. 0..SW is the headset and the dive; SW..OUT the world
 * inside the lens; OUT..1 the way back out. The words are split into single
 * words that rise out of a soft blur and settle, following the scroll with a
 * little smoothing, so they never flicker however fast it moves.
 *
 * The Quest 3 is the model the site's author supplied, packed as base64 in
 * assets/now/quest3.js too so the page also works opened from disk.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';
import { buildCity, LINES, POINT_VS, POINT_FS } from './city.js';
import { createNowPost } from './post.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;
const win = (p, a, b, c, d) => smooth(seg(p, a, b)) * (1 - smooth(seg(p, c, d)));
const rand = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function lerpAngle(a, b, t) {
  const d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  return a + d * t;
}

export const SW = 0.236;   // where the dive ends and the world inside the lens begins, on the scene's own clock
const OUT = 0.916;        // where the camera starts back out of the lens

/* Monotone cubic (Fritsch–Carlson): smooth speed through every key, no overshoot. */
function pchip(xs, ys, endSlope = 1, startSlope = 0) {
  const n = xs.length, h = [], d = [], m = new Array(n).fill(0);
  for (let k = 0; k < n - 1; k++) { h[k] = xs[k + 1] - xs[k]; d[k] = (ys[k + 1] - ys[k]) / h[k]; }
  for (let k = 1; k < n - 1; k++) {
    if (d[k - 1] * d[k] <= 0) continue;
    const w1 = 2 * h[k] + h[k - 1], w2 = h[k] + 2 * h[k - 1];
    m[k] = (w1 + w2) / (w1 / d[k - 1] + w2 / d[k]);
  }
  m[0] = d[0] * startSlope; m[n - 1] = d[n - 2] * endSlope;
  return (x) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1] + m[n - 1] * (x - xs[n - 1]);
    let k = 0; while (x > xs[k + 1]) k++;
    const t = (x - xs[k]) / h[k], t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[k] + (t3 - 2 * t2 + t) * h[k] * m[k] + (-2 * t3 + 3 * t2) * ys[k + 1] + (t3 - t2) * h[k] * m[k + 1];
  };
}
/* A camera path through keyframes [time, position, look, fov] that moves at an even
   pace along its length: the timing decides where it slows, never the keyframes. */
function makePath(keys, endSlope, startSlope) {
  const P = {};
  P.pos = new THREE.CatmullRomCurve3(keys.map((k) => k[1]), false, 'centripetal');
  P.look = new THREE.CatmullRomCurve3(keys.map((k) => k[2]), false, 'centripetal');
  const DIV = 240, lens = P.pos.getLengths((keys.length - 1) * DIV), total = lens[lens.length - 1];
  P.pos.arcLengthDivisions = (keys.length - 1) * DIV; P.pos.updateArcLengths();
  const ts = keys.map((k) => k[0]);
  P.uOf = pchip(ts, keys.map((k, i) => lens[i * DIV] / total), endSlope, startSlope);
  P.fovOf = pchip(ts, keys.map((k) => k[3]));
  P.at = (t, outPos, outLook) => {
    const u = clamp(P.uOf(t));
    outPos.copy(P.pos.getPointAt(u)); outLook.copy(P.look.getPoint(P.pos.getUtoTmapping(u)));
    return P.fovOf(t);
  };
  return P;
}
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));

export async function startNow({ canvas, stage, state, assets, ui, pause = nextFrame }) {
  // Loading is done in small steps, one per frame (or per pause in the
  // scrolling): a single long freeze here used to let a scrolling visitor
  // overshoot into the next chapter.
  const mark = (n) => performance.mark(`now:${n}`);
  // Quick steps share a slice of about 8 ms; between slices the page gets the main thread
  // back (to scroll, or draw a frame if one is due) without waiting for a frame of its own.
  let sliceAt = performance.now();
  const yieldNow = () => (window.scheduler?.yield ? window.scheduler.yield() : new Promise((r) => setTimeout(r, 0)));
  const tick = async () => { if (performance.now() - sliceAt > 8) { await yieldNow(); sliceAt = performance.now(); } };
  // No multisampling: the post pass smooths the edges (FXAA). Multisampling a
  // half-float target cost more than the whole scene on integrated graphics.
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, stencil: false, powerPreference: 'high-performance' });
  const coarse = matchMedia('(pointer: coarse)').matches;
  const baseDpr = Math.min(devicePixelRatio || 1, coarse ? 1.75 : 2);
  renderer.setPixelRatio(baseDpr);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;   // redrawn only when the headset or its key light moves
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  mark('env'); await pause();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x030304);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.02, 60);
  const loader = new GLTFLoader();
  const parse = (buf) => new Promise((res, rej) => loader.parse(buf, '', (g) => res(g.scene), rej));

  /* ===================== the headset studio (44 m from the room) ===================== */
  const H0 = V(0, 1.5, 44);
  const hs = new THREE.Group(); hs.position.copy(H0); scene.add(hs);

  const q3 = await parse(assets.quest3);
  mark('quest3'); await pause();
  q3.updateMatrixWorld(true);
  const qMeshes = [];
  q3.traverse((o) => {
    if (!o.isMesh) return;
    qMeshes.push(o); o.castShadow = o.receiveShadow = true;
    o.material.envMap = envTex; o.material.envMapIntensity = 0;
    // satin rather than gloss: the studio lights read as soft sheens, not mirror glints
    if (o.material.roughness !== undefined) o.material.roughness = Math.max(o.material.roughness, 0.42);
    for (const k of ['map', 'normalMap', 'roughnessMap', 'aoMap']) if (o.material[k]) o.material[k].anisotropy = maxAniso;
  });
  // centre it on its visor (the front 7.5 cm of the model)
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
  const ray = new THREE.Raycaster();
  function hit(x, y, fromFront) {   // a point on its surface, in headset space
    ray.set(V(x, y, fromFront ? 1 : -1).add(H0), V(0, 0, fromFront ? -1 : 1));
    const hits = ray.intersectObjects(qMeshes, false).map((h) => h.point.sub(H0));
    return fromFront ? hits[0] : hits.filter((p) => p.z > vbox.min.z - 0.03)[0];   // past the strap behind the head
  }
  await pause();
  const camPin = hit(-0.0365, -0.31 * (vbox.max.y - vbox.min.y), true) || V(-0.036, -0.04, 0.04);

  /* the lenses: each shows the room, rendered live while it is on screen */
  const LENS_Y = -0.022, LENS_R = 0.02;
  // sized to the screen (it fills it at the end of the dive), multisampled like the main picture
  const lensRT = new THREE.WebGLRenderTarget(1024, 1024, { type: THREE.HalfFloatType });
  const lensMat = new THREE.MeshBasicMaterial({ map: lensRT.texture, color: 0xffffff, depthWrite: false });
  lensMat.onBeforeCompile = (sh) => {   // high-range picture: cap it so a stray highlight can't bloom
    sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>',
      'vec4 sampledDiffuseColor = texture2D( map, vMapUv ); sampledDiffuseColor.rgb = clamp( sampledDiffuseColor.rgb, 0.0, 3.0 ); diffuseColor *= sampledDiffuseColor;');
  };
  const lensPins = [-0.032, 0.032].map((x) => hit(x, LENS_Y, false) || V(x, LENS_Y, -0.01));
  for (const p of lensPins) {
    const disc = new THREE.Mesh(new THREE.CircleGeometry(LENS_R, 48), lensMat);
    disc.renderOrder = 2; disc.position.copy(p).add(V(0, 0, -0.0015)); disc.rotation.y = Math.PI; hs.add(disc);
  }

  /* A dark photographic studio: a graphite sweep lit from behind, a matte floor
     with a soft contact shadow, neutral softbox light. It all starts black: the
     Meta logo lights first, then the light finds the headset (state.reveal). */
  const glowTex = (draw, w = 256, h = 256) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  };
  const radial = (stops) => (g, w, h) => {
    const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    stops.forEach(([o, c]) => r.addColorStop(o, c)); g.fillStyle = r; g.fillRect(0, 0, w, h);
  };
  const floorMat = new THREE.MeshStandardMaterial({ color: 0x1b1c1f, roughness: 0.72, metalness: 0,
    alphaMap: glowTex(radial([[0, '#fff'], [0.45, '#bbb'], [1, '#000']])), transparent: true, envMap: envTex, envMapIntensity: 0.2 });
  const floor = new THREE.Mesh(new THREE.CircleGeometry(1.8, 96), floorMat);
  floor.rotation.x = -Math.PI / 2; floor.position.y = -0.16; floor.receiveShadow = true; hs.add(floor);
  // the soft, close shadow a real object leaves on the table under it
  const contact = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshBasicMaterial({
    map: glowTex(radial([[0, 'rgba(0,0,0,.75)'], [0.45, 'rgba(0,0,0,.35)'], [1, 'rgba(0,0,0,0)']])), transparent: true, depthWrite: false }));
  contact.rotation.x = -Math.PI / 2; contact.position.set(0, -0.159, -0.04); contact.scale.set(1, 1.25, 1); hs.add(contact);
  const backdropU = { uA: { value: 0 } };
  const backdrop = new THREE.Mesh(new THREE.SphereGeometry(4, 48, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: backdropU,
    vertexShader: 'varying vec3 vD; void main() { vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uA; varying vec3 vD;
      void main() {
        float h = vD.y;
        // a graphite sweep: lightest just behind the headset, falling off to near-black
        vec3 base = mix(vec3(0.010, 0.011, 0.013), vec3(0.042, 0.044, 0.050), (1.0 - smoothstep(-0.05, 0.75, h)) * smoothstep(-0.6, -0.02, h));
        float pool = pow(max(0.0, -vD.z), 6.0) * smoothstep(-0.25, 0.25, h) * (1.0 - smoothstep(0.05, 0.7, h));
        vec3 c = base * 0.8 + vec3(0.055, 0.056, 0.06) * pool;
        gl_FragColor = vec4(c * uA, 1.0);
      }`,
  }));
  backdrop.renderOrder = -1; hs.add(backdrop);

  /* the lights: a big soft key, a softbox overhead, two cool rims, a little fill.
     The softbox and rims are plain directional lights where they used to be area lights:
     an area light is the costliest light there is for every pixel it touches (in the dive
     the headset fills the screen) and the slowest to compile, and on a satin finish the
     difference barely shows. Their strengths are the area lights' (luminance times the
     solid angle each subtended). */
  const key = new THREE.SpotLight(0xfff1e2, 0, 4, 0.55, 1, 1.4);
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0004; key.shadow.camera.near = 0.2; key.shadow.radius = 6;
  scene.add(key, key.target); key.target.position.copy(H0).add(V(0, -0.02, 0));
  const dirLight = (color, at) => {
    const l = new THREE.DirectionalLight(color, 0);
    l.position.copy(H0).add(at); l.target.position.copy(H0).add(V(0, 0.02, 0)); scene.add(l, l.target); return l;
  };
  const soft = dirLight(0xffffff, V(0.05, 0.62, 0.42));
  const rimA = dirLight(0xdbe6ff, V(-0.55, 0.25, -0.45));
  const rimB = dirLight(0xdbe6ff, V(0.55, 0.25, -0.45));
  const fill = new THREE.HemisphereLight(0xdfe6f0, 0x16140f, 0); scene.add(fill);

  /* the Meta logo on the visor: it lights up first, in the dark */
  // right over the logo printed on the model's visor, so the glow and the print are one
  const logoAt = hit(-0.0008, vbox.max.y - 0.455 * (vbox.max.y - vbox.min.y) - 0.0046, true) || V(0, 0.016, vbox.max.z);
  // The infinity loop as a thin crisp line. The texture stores, per pixel, how
  // far along the loop it is (red) and the line itself (green), so a shader can
  // trace it on like a light powering up, one stroke round the loop.
  const logoTex = (() => {
    const w = 1024, h = 768, N = 360, c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.lineCap = 'round';
    const pt = (i) => {   // starts at the left tip, runs over the top, through the middle and round
      const a = Math.PI + (i / N) * Math.PI * 2, s = Math.sin(a), co = Math.cos(a), k = 1 + s * s;
      return [w / 2 + (w * 0.4) * co / k, h / 2 - (h * 0.95) * s * co / k];
    };
    const pass = (width, green) => {
      g.lineWidth = width;
      for (let i = 0; i < N; i++) {
        const [x0, y0] = pt(i), [x1, y1] = pt(i + 1);
        g.strokeStyle = `rgb(${Math.round((i / N) * 255)},${green},0)`;
        g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
      }
    };
    pass(w * 0.12, 0);     // the "how far along" value, spread wide so filtering never reads a wrong one
    pass(w * 0.042, 255);  // the line
    const tx = new THREE.CanvasTexture(c); tx.anisotropy = maxAniso; return tx;
  })();
  const logoU = { uMap: { value: logoTex }, uTrace: { value: 0 }, uOn: { value: 0 }, uIdle: { value: 0 } };
  const logoMat = new THREE.ShaderMaterial({
    uniforms: logoU, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D uMap; uniform float uTrace, uOn, uIdle; varying vec2 vUv;
      void main() {
        vec4 s = texture2D(uMap, vUv);
        float line = s.g, t = s.r;
        float drawn = 1.0 - smoothstep(uTrace - 0.006, uTrace + 0.006, t);
        float hd = (uTrace - t) * 22.0;
        float head = exp(-hd * hd) * step(t, uTrace + 0.01) * step(0.001, uTrace) * step(uTrace, 0.999);
        vec3 col = vec3(0.70, 0.84, 1.0);
        gl_FragColor = vec4(col * line * (uIdle + drawn * uOn + head * 2.2), 1.0);
      }`,
  });
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(0.0172, 0.0129), logoMat);
  logo.position.copy(logoAt).add(V(0, 0, 0.0015)); hs.add(logo);
  await pause();

  /* The headset drawn in light: points taken from the model's own surface run
     out from the logo across the visor, strap and sensors, so for a moment it
     exists only as points; then the key light finds the solid headset and they
     fade. (The BMW and the portrait break into points; this one forms from them.) */
  // Many fine points rather than a few big ones: each is a soft speck a pixel or
  // two across, varied in size, and brightest where the surface turns away from
  // the camera, so the outline and the visor's curve read like a drawing in light.
  const NP = coarse ? 30000 : 52000;
  const ptsMat = new THREE.ShaderMaterial({
    uniforms: { uFront: { value: 0 }, uFade: { value: 0 }, uT: { value: 0 }, uH: { value: 500 } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float aD, aR; attribute vec3 aFrom, aN;
      uniform float uFront, uFade, uT, uH; varying float vA; varying vec3 vC;
      ${POINT_VS}
      void main() {
        float k = clamp((uFront - aD) / 0.12, 0.0, 1.0);          // 0 → just reached by the front, 1 → settled
        vec3 p = mix(aFrom, position, 1.0 - pow(1.0 - k, 3.0));   // it streams out the last few millimetres
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        mv.xyz *= 0.994;                                         // just in front of the surface it sits on
        gl_Position = projectionMatrix * mv;
        vec3 n = normalize(normalMatrix * aN), e = normalize(-mv.xyz);
        float edge = pow(clamp(1.0 - abs(dot(n, e)), 0.0, 1.0), 2.2);
        float spark = exp(-k * 9.0) * step(0.0001, k);
        float glint = step(0.965, aR) * (0.6 + 0.4 * sin(uT * 1.7 + aR * 90.0));
        float tw = 0.85 + 0.15 * sin(uT * 2.1 + aR * 40.0);
        float size = (0.00042 + 0.00038 * fract(aR * 7.31) + 0.0009 * spark) * projectionMatrix[1][1] * uH / -mv.z;
        vA = step(aD, uFront) * uFade * (0.2 + 0.95 * edge + 0.7 * glint + 1.4 * spark) * tw * softPoint(size, min(size * 0.4, 0.42));
        vC = mix(vec3(0.62, 0.76, 1.0), vec3(0.95, 0.97, 1.0), clamp(edge + spark + glint, 0.0, 1.0));
      }`,
    fragmentShader: `varying float vA; varying vec3 vC;
      ${POINT_FS}
      void main() {
        float a = vA * softPointA();
        if (a < 0.002) discard;
        gl_FragColor = vec4(vC * a, 1.0);
      }`,
  });
  const headPts = await (async () => {
    const pos = new Float32Array(NP * 3), from = new Float32Array(NP * 3), nrm = new Float32Array(NP * 3), dd = new Float32Array(NP), rr = new Float32Array(NP);
    const parts = qMeshes.map((m) => {
      const s = new MeshSurfaceSampler(m).build(), sc = m.matrixWorld.getMaxScaleOnAxis();
      return { m, s, nm: new THREE.Matrix3().getNormalMatrix(m.matrixWorld), area: s.distribution[s.distribution.length - 1] * sc * sc };
    });
    const total = parts.reduce((a, p) => a + p.area, 0);
    const v = V(0, 0, 0), nv = V(0, 0, 0), dir = V(0, 0, 0);
    const mid = new THREE.Box3().setFromObject(q3).getCenter(V(0, 0, 0)).sub(H0);
    let i = 0, maxD = 0;
    for (const p of parts) {
      const n = p === parts[parts.length - 1] ? NP - i : Math.round((NP * p.area) / total);
      for (let j = 0; j < n && i < NP; j++, i++) {
        // only the outside: a sample facing inwards (inner shells, the face cushion) is drawn again
        for (let tries = 0; tries < 8; tries++) {
          p.s.sample(v, nv); v.applyMatrix4(p.m.matrixWorld).sub(H0);   // headset space (it isn't turned yet)
          nv.applyMatrix3(p.nm).normalize();
          if (nv.dot(dir.subVectors(v, mid)) > 0) break;
        }
        pos.set([v.x, v.y, v.z], i * 3); nrm.set([nv.x, nv.y, nv.z], i * 3);
        dir.subVectors(v, logoAt);
        const dist = dir.length(); maxD = Math.max(maxD, dist);
        dd[i] = dist; rr[i] = rand(i);
        dir.multiplyScalar(-Math.min(0.012, dist * 0.5) / Math.max(dist, 1e-4));   // a little back towards the logo
        from.set([v.x + dir.x, v.y + dir.y, v.z + dir.z], i * 3);
        if ((i & 511) === 511) await tick();
      }
    }
    for (let k = 0; k < NP; k++) dd[k] = Math.pow(dd[k] / maxD, 0.8);   // the front slows as it spreads
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aFrom', new THREE.BufferAttribute(from, 3));
    g.setAttribute('aN', new THREE.BufferAttribute(nrm, 3));
    g.setAttribute('aD', new THREE.BufferAttribute(dd, 1));
    g.setAttribute('aR', new THREE.BufferAttribute(rr, 1));
    const P = new THREE.Points(g, ptsMat); P.frustumCulled = false; P.renderOrder = 3; return P;
  })();
  hs.add(headPts);
  mark('points'); await pause();

  /* ===================== the world inside the lens (at the origin) ===================== */
  const cw = await buildCity({ pause, coarse });
  const CWG = cw.group; scene.add(CWG);
  mark('chip'); await pause();

  /* what the lenses show: that world, from exactly where the camera will arrive (or leave) */
  const lensCam = new THREE.PerspectiveCamera(62, 1, 0.05, 30);
  function renderLens(qL, T) {
    hs.visible = false; CWG.visible = true; cw.update(qL, T);
    cw.cameraAt(qL, lensCam, 62, 1); lensCam.updateProjectionMatrix(); lensCam.updateMatrixWorld();
    renderer.setRenderTarget(lensRT); renderer.render(scene, lensCam); renderer.setRenderTarget(null);
    hs.visible = true; CWG.visible = false;
  }

  /* ---------------- post: a light glow, the grade, tone mapping, FXAA (js/now/post.js) ---------------- */
  const post = createNowPost(renderer);

  /* ---------------- the camera moves ---------------- */
  let VW = 1, VH = 1, FOV = 40, DP = null, FM = 40;
  const DIVE_D = 0.022;
  // inside, the first (and last) frame matches what the lens shows as it fills the screen
  const matchFov = () => 2 * Math.atan(((DIVE_D - 0.0015) * Math.tan(THREE.MathUtils.degToRad(FOV) / 2) / LENS_R)
    * Math.tan(THREE.MathUtils.degToRad(31))) * 180 / Math.PI;
  function buildPaths() {
    const narrow = VW / VH < 1, F = FOV, Fin = narrow ? 88 : FOV, Fmid = narrow ? 74 : FOV;
    const L = lensPins[0];
    const w = (x, y, z) => V(-x, y, -z);   // headset space, once it has turned its lenses to us
    DP = makePath([
      // framed a little low, so the slate above it reads clear of the strap
      [0.0, V(0, 0.035, narrow ? 0.42 : 0.36), V(0, narrow ? 0.085 : 0.048, 0), F],
      [0.35, V(0, 0.01, 0.36), V(0, 0.0, 0), F],
      [0.55, V(0, -0.07, 0.27), w(0, LENS_Y, 0.05), Fin],
      [0.72, w(0.004, -0.01, -0.152), w(0, LENS_Y, 0.25), Fin],
      [0.86, w(L.x * 0.5, L.y, L.z - 0.11), w(L.x * 0.8, L.y, 0.3), Fmid],
      [1.0, w(L.x, L.y, L.z - DIVE_D), w(L.x, L.y, L.z + 0.3), F],
    ], 0.3, 0);
    FM = matchFov();
  }

  /* ---------------- the words: one short line at a time ---------------- */
  const R = (q) => SW + q * (OUT - SW);
  const CARDS = [...LINES.map((w) => w.map(R)), [OUT + 0.03, OUT + 0.05, 1.2, 1.3]];
  // Each line is split into words, and each word into its own span, once.
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const split = (el) => {
    for (const n of [...el.childNodes]) {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        for (const part of n.textContent.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { f.append(part); continue; }
          const s = document.createElement('span'); s.className = 'w'; s.textContent = part; f.append(s);
        }
        n.replaceWith(f);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') split(n);
    }
  };
  const lines = (ui?.cards || []).map((card) => { split(card); return { card, words: [...card.querySelectorAll('.w')], sIn: 0, sOut: 0, last: '' }; });
  let lastT = -1;

  /* ---------------- render ---------------- */
  const tmp = V(0, 0, 0), tmpL = V(0, 0, 0), q2 = V(0, 0, 0);
  // the headset's turn (the visitor's) and seconds on screen
  const view = { yaw: 0, t: 0 };
  function render() {
    const p = clamp(state.progress || 0), T = view.t;
    const rv = clamp(state.reveal ?? 1);
    const inside = p >= SW && p < OUT, back = p >= OUT;
    // d: 0 → 1 the dive into the lens; on the way back out it runs from 1 to about half
    const d = inside ? 1 : back ? lerp(1, 0.5, ease(seg(p, OUT, 1))) : p / SW;
    const q = inside ? (p - SW) / (OUT - SW) : back ? 1 : 0;
    hs.visible = !inside; CWG.visible = inside;
    if (live) enterZone(inside ? 1 : 0);
    // the headset turns with the visitor's hand; as the dive begins it swings its lenses round to face them
    // (it also turns towards us as it comes out of the dark)
    hs.rotation.y = lerpAngle(view.yaw - 0.3 * (1 - ease(seg(rv, 0.3, 1))), Math.PI, smooth(seg(d, 0.02, 0.42)));
    hs.updateMatrixWorld(true);

    // the world inside shows in the lenses: every other frame while they are small, every frame as one fills the screen
    frameNo++;
    if (!inside && d > 0.45) {
      if (d > 0.88 || !lensFresh || (frameNo & 1) === 0) renderLens(back ? 1 : 0, T);
      lensFresh = true;
    } else lensFresh = false;
    /* the reveal: black → the logo glows → the light finds the headset → the studio */
    const out = inside ? 0 : 1;
    // the logo boots: a faint standby outline, a bright stroke traces the loop,
    // a short power-on swell, then it settles low as the light finds the headset
    const logoFade = out * (1 - smooth(seg(d, 0.05, 0.3)));
    const trace = smooth(seg(rv, 0.05, 0.3));
    const swell = Math.sin(Math.PI * seg(rv, 0.28, 0.42));
    logoU.uTrace.value = trace;
    logoU.uIdle.value = 0.07 * smooth(seg(rv, 0.0, 0.05)) * (1 - trace) * logoFade;
    logoU.uOn.value = (1.5 + 0.9 * swell) * (1 - 0.6 * smooth(seg(rv, 0.55, 1))) * logoFade;
    // the points run out from the logo, hold the headset's shape a moment, then give way to the solid one
    const ptsFade = (1 - smooth(seg(rv, 0.56, 0.78))) * logoFade;
    ptsMat.uniforms.uFront.value = 1.15 * smooth(seg(rv, 0.3, 0.64));
    ptsMat.uniforms.uFade.value = ptsFade; ptsMat.uniforms.uT.value = T;
    headPts.visible = ptsFade > 0.001 && rv > 0.3;
    const lit = smooth(seg(rv, 0.52, 0.95)), room = smooth(seg(rv, 0.62, 1));
    const near = 1 - smooth(seg(d, 0.5, 0.6));
    const ka = lerp(1.35, -0.62, ease(seg(rv, 0.5, 1)));   // the key sweeps across as the light finds it
    key.position.copy(H0).add(V(Math.sin(ka) * 0.85, 0.55, Math.cos(ka) * 0.85));
    key.intensity = out * 1.15 * lit * lerp(0.1, 1, near) * (1 - smooth(seg(d, 0.7, 0.85)));
    // Its soft shadow costs every pixel of the headset a dozen lookups; as the camera closes
    // on the lenses (the headset filling the screen) it fades out and is switched off
    // (the headset's programs are compiled both ways, so the switch never stalls).
    const shade = 1 - smooth(seg(d, 0.4, 0.48));
    key.shadow.intensity = shade; key.castShadow = shade > 0.001;
    soft.intensity = out * 0.09 * lit * near;
    rimA.intensity = rimB.intensity = out * 0.26 * smooth(seg(rv, 0.58, 0.97)) * near;
    fill.intensity = out * 0.04 * room * near;
    backdropU.uA.value = 0.45 * room;
    for (const m of qMeshes) m.material.envMapIntensity = 0.12 * lit * out;
    floorMat.opacity = 0.7 * room; contact.material.opacity = lit;
    // studio: a tight glow, so the logo stays crisp; inside, a softer, wider one
    post.setGlow(inside ? 0.55 : lerp(0.3, 0.36, smooth(seg(d, 0.85, 1))), inside ? 0.5 : lerp(0.15, 0.4, smooth(seg(d, 0.85, 1))), inside ? 0.5 : 1.0);
    post.uniforms.uVig.value = inside ? 1 : 0;
    post.uniforms.uRew.value = inside ? cw.rewindAt(q) : 0; post.uniforms.uT.value = T;

    let fov;
    if (!inside) {
      fov = DP.at(d, tmp, tmpL);
      // Out of the dark: close on the logo, centred like a pair of headlamps,
      // then an easing pull back as the light reveals the whole headset.
      const away = 1 - ease(seg(rv, 0.3, 1)), early = away * (1 - smooth(seg(d, 0, 0.1)));
      const lw = hs.localToWorld(q2.copy(logoAt)).sub(H0);
      tmp.z -= (tmp.z - 0.12) * early;
      tmp.x += (lw.x - tmp.x) * early; tmp.y += (lw.y - tmp.y) * early;
      tmpL.lerp(lw, early);
      lensMat.depthTest = d < 0.7;   // once inside, the lens picture draws over the dark rims
      camera.position.copy(H0).add(tmp); camera.up.set(0, 1, 0); camera.lookAt(tmpL.add(H0));
      camera.near = 0.02; camera.far = 60;
    } else {
      cw.update(q, T);
      // its own field of view, eased from (and back to) the one that matches the lens
      const F = VW / VH < 1 ? 50 : 34;
      fov = lerp(lerp(FM, F, smooth(seg(q, 0, 0.04))), FM, smooth(seg(q, 0.96, 1)));
      cw.cameraAt(q, camera, fov, VW / VH);
    }
    camera.fov = fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();

    if (ui) {
      if (ui.hint) ui.hint.style.opacity = (smooth(seg(rv, 0.85, 1)) * (1 - smooth(seg(d, 0, 0.05))) * (back ? 0 : 1)).toFixed(3);
      // The words follow the scroll a moment behind it (about 80 ms), so a jerky
      // or fast scroll still reads as one smooth movement, and a still page is
      // perfectly still. Each word rises out of a soft blur, a little after the
      // one before it, and drifts up and away as the line leaves; while a line
      // is held it moves a few pixels, so it belongs to the shot.
      const dt = lastT < 0 ? 1 : Math.min(0.1, Math.max(0, T - lastT)); lastT = T;
      const k = 1 - Math.exp(-dt * 12);
      let any = 0;
      lines.forEach((ln, i) => {
        const w = CARDS[i]; if (!w) return;
        const tIn = seg(p, w[0], w[1]), tOut = seg(p, w[2], w[3]);
        ln.sIn += (tIn - ln.sIn) * k; ln.sOut += (tOut - ln.sOut) * k;
        if (Math.abs(tIn - ln.sIn) < 1e-3) ln.sIn = tIn;
        if (Math.abs(tOut - ln.sOut) < 1e-3) ln.sOut = tOut;
        const v = smooth(ln.sIn) * (1 - smooth(ln.sOut));
        if (v > any) any = v;
        const key = `${ln.sIn.toFixed(3)}|${ln.sOut.toFixed(3)}|${(v > 0 ? seg(p, w[1], w[2]) : 0).toFixed(3)}`;
        if (key === ln.last) return;
        ln.last = key;
        ln.card.style.opacity = v > 0.001 ? '1' : '0';
        if (v <= 0.001) return;
        ln.card.style.transform = reduce ? '' : `translate3d(0, ${((0.5 - seg(p, w[1], w[2])) * 10).toFixed(1)}px, 0)`;
        const n = ln.words.length;
        ln.words.forEach((el, j) => {
          const st = (j / Math.max(1, n)) * 0.45;
          const a = smooth(seg(ln.sIn, st, st + 0.55)), b = smooth(seg(ln.sOut, st * 0.6, st * 0.6 + 0.6));
          el.style.opacity = (a * (1 - b)).toFixed(3);
          if (reduce) return;
          const blur = (1 - a) * 6 + b * 4;
          el.style.transform = `translate3d(0, ${((1 - a) * 12 - b * 10).toFixed(1)}px, 0)`;
          el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : 'none';
        });
      });
      // darker under the words only when the picture behind them is bright
      if (ui.scrim) ui.scrim.style.opacity = (any * (inside ? lerp(0.45, 0.95, cw.brightAt(q)) : 0.9)).toFixed(3);
      if (ui.rew) ui.rew.style.opacity = (inside ? cw.rewindAt(q) : 0).toFixed(3);
    }
    // the studio's shadow is redrawn only when the headset or its key light has moved
    const sk = out && key.intensity > 0 && key.castShadow ? `${key.position.x.toFixed(4)}|${key.position.z.toFixed(4)}|${hs.rotation.y.toFixed(4)}` : '';
    if (sk && sk !== shadowKey) { shadowKey = sk; renderer.shadowMap.needsUpdate = true; }
    post.render(scene, camera);
  }
  let frameNo = 0, lensFresh = false, shadowKey = '';

  /* Quality levels. It starts at full quality: the full screen resolution and
     4x multisampled edges. Only if frames really drop (well under 60 a second,
     for a couple of seconds) does it go down a level (2x, then FXAA smoothing the
     edges; the resolution itself is never lowered); when there is time to spare it
     comes back up.
     The studio (a detailed, textured headset filling the screen) and the world
     inside the lens cost very different amounts, so each keeps its own level: on a
     laptop's integrated graphics the city stays at full quality and only the
     headset steps down (it starts at 2x there). A graphics card with room to
     spare never leaves full quality. */
  const gpu = (() => {
    try {
      const gl = renderer.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info');
      return String(e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    } catch (err) { return ''; }
  })();
  const integrated = !coarse && /intel|iris|uhd|hd graphics|swiftshader|llvmpipe|basic render/i.test(gpu) && !/nvidia|geforce|quadro|radeon (rx|pro)/i.test(gpu);
  const LEVELS = [{ samples: 4, scale: 1 }, { samples: 2, scale: 1 }, { samples: 0, scale: 1 }];
  // (a level never climbs above where it started: a frame that is on time can't say how much time was left)
  const zone = (start) => ({ level: start, top: start, good: 0, blocked: new Map(), fails: new Map() });
  const zones = [zone(integrated ? 1 : 0), zone(0)];   // 0: the studio and the dive, 1: inside the lens
  let zi = 0;
  const lv = () => LEVELS[zones[zi].level];
  const scale = () => lv().scale;
  let sized = '', shaped = '';
  function resize() {
    VW = Math.max(1, stage.clientWidth); VH = Math.max(1, stage.clientHeight);
    const L = lv(), dpr = baseDpr * L.scale;
    post.setSamples(L.samples);                  // a swap: each setting keeps its own target
    // the lens picture (drawn in the studio): about the size it reaches on screen as it fills it
    const ls = Math.min(2048, Math.max(768, Math.round((Math.max(VW, VH) * baseDpr * 0.8) / 256) * 256));
    const lsm = LEVELS[zones[0].level].samples;
    if (lensRT.width !== ls || lensRT.samples !== lsm) { lensRT.setSize(ls, ls); lensRT.samples = lsm; lensRT.dispose(); }
    const sizeKey = `${VW}x${VH}@${dpr}`;
    if (sizeKey === sized) return;
    sized = sizeKey;
    renderer.setDrawingBufferSize(VW, VH, dpr); post.setSize(VW, VH, dpr);
    ptsMat.uniforms.uH.value = VH * dpr * 0.5; cw.setSize(VH * dpr * 0.5);
    if (shaped === `${VW}x${VH}`) return;        // the camera's paths depend only on the shape of the screen
    shaped = `${VW}x${VH}`;
    camera.aspect = VW / VH; FOV = VW / VH < 1 ? 62 : 40;
    buildPaths();
  }
  // into or out of the lens: that side's own level
  function enterZone(z) { if (z === zi) return; zi = z; gov.n = 0; zones.forEach((Z) => { Z.trial = null; }); resize(); }
  resize();
  const ro = new ResizeObserver(resize); ro.observe(stage);
  const gov = { best: 1000, n: 0, buf: new Array(40).fill(0) };
  function govern(ms, now) {
    if (!(ms > 0) || ms > 250) return;              // a stall from elsewhere (a tab switch, a page load) says nothing about the scene
    gov.best = Math.min(gov.best, Math.max(ms, 4));
    gov.buf[gov.n++] = ms;
    if (gov.n < gov.buf.length) return;
    gov.n = 0;
    const Z = zones[zi];
    // Aim for 60 a second, even on a faster display. The average, so frames that alternate
    // between on time and late count as dropping, leaving out the three slowest, so a one-off
    // stall doesn't.
    const kept = gov.buf.slice().sort((x, y) => x - y).slice(0, -3);
    const target = Math.max(gov.best, 16.4), m = kept.reduce((x, y) => x + y, 0) / kept.length;
    gov.m = m;
    // A step down is a trial: if the next couple of seconds aren't clearly quicker, the
    // graphics card wasn't what held it back (a busy page or a slow processor was), so the
    // quality goes straight back and stays for a minute.
    if (Z.trial) {
      const t = Z.trial; Z.trial = null;
      if (m > t.m * 0.85) { Z.level = t.from; Z.hold = now + 60000; Z.good = 0; resize(); return; }
    }
    if (m > target * 1.2 && Z.level < LEVELS.length - 1 && now > (Z.hold || 0)) {
      // don't come straight back to a level that was too slow (and wait longer each time it is)
      const f = (Z.fails.get(Z.level) || 0) + 1; Z.fails.set(Z.level, f);
      Z.blocked.set(Z.level, now + 30000 * 2 ** (f - 1));
      Z.trial = { from: Z.level, m };
      Z.level++; Z.good = 0; resize();
    } else if (m < target * 1.05 && Z.level > Z.top) {
      if (++Z.good >= 3 && now > (Z.blocked.get(Z.level - 1) || 0)) { Z.level--; Z.good = 0; resize(); }
    } else Z.good = 0;
  }

  /* ---------------- handling it ----------------
     Drag (mouse) or swipe sideways (finger) turns it, with a little inertia.
     Going inside is the page's own scroll: no pinch, which browsers also use to
     zoom the page or (Safari) to show the tabs. Vertical swipes stay the scroll. */
  let yv = 0, drag = false, lastX = 0;
  const canTurn = () => clamp(state.progress || 0) < SW * 0.04;
  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || !canTurn()) return;
    drag = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); canvas.classList.add('is-grabbing');
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - lastX; lastX = e.clientX;
    view.yaw += dx * 0.009; yv = dx * 0.009;
  });
  const endDrag = () => { drag = false; canvas.classList.remove('is-grabbing'); };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  let one = null;
  canvas.addEventListener('touchstart', (e) => {
    one = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, axis: null } : null;
  }, { passive: true });
  canvas.addEventListener('touchmove', (e) => {
    if (!one || e.touches.length !== 1) return;
    const x = e.touches[0].clientX, y = e.touches[0].clientY, dx = x - one.x, dy = y - one.y;
    if (!one.axis && Math.hypot(dx, dy) > 8) one.axis = Math.abs(dx) > Math.abs(dy) * 1.2 && canTurn() ? 'x' : 'y';
    if (one.axis === 'x') { view.yaw += dx * 0.012; yv = dx * 0.012; }
    one.x = x; one.y = y;
  }, { passive: true });
  canvas.addEventListener('touchend', (e) => { if (!e.touches.length) one = null; }, { passive: true });
  canvas.addEventListener('touchcancel', () => { one = null; }, { passive: true });

  /* ---------------- the frame loop: only while the chapter is on screen ---------------- */
  let raf = 0, last = 0, live = false;
  function frame(now) {
    raf = 0;
    if (!state.visible) return;
    raf = requestAnimationFrame(frame);           // first, so one bad frame can never stop the loop
    const ms = last ? now - last : 0;
    const dt = Math.min(0.05, ms / 1000); last = now;
    view.t += dt;
    if (!drag) { view.yaw += yv; yv *= Math.pow(0.93, dt * 60); }
    render();
    if (live && !document.hidden) govern(ms, now);
  }
  function wake() { if (!raf && state.visible) { last = 0; raf = requestAnimationFrame(frame); } }

  /* Compile and upload everything before it is needed, one piece per pause, so no
     single step holds the page (the way js/lab/lab.js prepares the lab). A program
     is compiled the first time it is drawn, which on some drivers (and in Firefox,
     which can't compile in the background) is a 100-400 ms stall; three.js keys a
     program by what it draws into, so everything is compiled for an off-screen
     target as it is really drawn (the screen only for the post's last pass), the
     studio's shadow through stand-ins of its depth programs, and each program's
     first use (where the page waits for the driver) is a step of its own. */
  const keyTarget = new THREE.WebGLRenderTarget(1, 1);
  const parallel = !!renderer.extensions.get('KHR_parallel_shader_compile');
  const compileFor = (objects, cam, toScreen = false) => {
    renderer.setRenderTarget(toScreen ? null : keyTarget);
    try {
      if (parallel) return renderer.compileAsync(objects, cam, scene);
      renderer.compile(objects, cam, scene); return Promise.resolve();
    } finally { renderer.setRenderTarget(null); }
  };
  const standIns = new THREE.Group();
  {
    const flip = { [THREE.FrontSide]: THREE.BackSide, [THREE.BackSide]: THREE.FrontSide, [THREE.DoubleSide]: THREE.DoubleSide };
    const seen = new Set();
    hs.traverse((o) => {
      if (!o.isMesh || !o.castShadow || Array.isArray(o.material)) return;
      const m = o.material, side = m.shadowSide ?? flip[m.side];
      const k = [side, !!m.map, !!m.alphaMap, m.alphaTest > 0].join();
      if (seen.has(k)) return; seen.add(k);
      standIns.add(new THREE.Mesh(o.geometry, new THREE.MeshDepthMaterial({
        depthPacking: THREE.RGBADepthPacking, side, map: m.map || null, alphaMap: m.alphaMap || null, alphaTest: m.alphaTest })));
    });
  }
  const quadGeo = new THREE.PlaneGeometry(2, 2);
  const postGroup = (toScreen) => {
    const g = new THREE.Group();
    for (const [m, scr] of post.programs()) if (scr === toScreen) g.add(new THREE.Mesh(quadGeo, m));
    return g;
  };
  cw.showAll();
  const steps = [
    ['headset', () => compileFor(hs, camera)],
    ['headset-unshadowed', () => {   // and as it is drawn once the shadow is off
      key.castShadow = false;
      try { return compileFor(hs, camera); } finally { key.castShadow = true; }
    }],
    ['inside', () => compileFor(CWG, lensCam)],
    ['shadow', () => compileFor(standIns, camera)],
    ['post', () => compileFor(postGroup(false), camera).then(() => compileFor(postGroup(true), camera, true))],
  ];
  for (const [name, step] of steps) { await step(); mark(`compiled-${name}`); await pause(); }
  if (!parallel) await pause();
  // each program's first use, one at a time
  for (const prog of renderer.info.programs.slice()) { prog.getUniforms(); await tick(); }
  mark('first-use');
  // pictures go up to the graphics card one at a time, not all in the first frame that shows them
  const texs = new Set();
  scene.traverse((o) => {
    for (const m of (!o.material ? [] : Array.isArray(o.material) ? o.material : [o.material])) {
      for (const v of [...Object.values(m), ...Object.values(m.uniforms || {}).map((x) => x && x.value)]) if (v && v.isTexture && !v.isRenderTargetTexture) texs.add(v);
    }
  });
  for (const t of texs) { renderer.initTexture(t); await tick(); }
  mark('textures');
  // and draw each part once, off screen, so its buffers are on the card before it is first seen
  cw.showAll(); cw.update(0.45, 0); cw.showAll(); cw.cameraAt(0.45, lensCam, 62, 1); lensCam.updateProjectionMatrix(); lensCam.updateMatrixWorld();
  hs.visible = false; CWG.visible = true;
  renderer.setRenderTarget(lensRT); renderer.render(scene, lensCam); renderer.setRenderTarget(null); mark('drawn-inside'); await pause();
  hs.visible = true; CWG.visible = false; headPts.visible = true;
  renderer.shadowMap.needsUpdate = true; post.render(scene, camera); mark('drawn-studio'); await pause();
  // the picture's target for each side's quality, made now rather than as the camera crosses the lens
  for (const n of new Set(zones.map((z) => LEVELS[z.level].samples))) { post.setSamples(n); post.render(scene, camera); await pause(); }
  post.setSamples(lv().samples);
  const keep = state.progress, keepReveal = state.reveal;
  state.progress = SW * 0.6; state.reveal = 1; render(); mark('lens-frame'); await pause();                   // the lens, once
  state.progress = SW + 0.2 * (OUT - SW); render(); mark('inside-frame'); await pause();                     // the world inside, once
  state.progress = keep; state.reveal = keepReveal; shadowKey = ''; render(); mark('ready');
  live = true;
  return { wake, render, renderer, view, stats: () => ({ frameMs: gov.m, dpr: baseDpr * scale(), level: zones[zi].level, zones: zones.map((z) => z.level), samples: lv().samples, gpu, programs: renderer.info.programs.length }) };
}
