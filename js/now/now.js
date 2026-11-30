/* Chapter 06 · Now — OVGU, XR Researcher.
 *
 * A Meta Quest 3 waits in a dark studio. The visitor can handle it: drag or
 * swipe sideways and it turns; pinch outwards (or simply scroll on) and it
 * swings its lenses round to face them, the photolithography room switches
 * its yellow lights on inside the lenses, and the camera goes through one
 * lens into that room. There, a wafer is loaded onto the mask aligner's
 * chuck, the mask comes down, violet light prints the chip pattern through
 * it, and the printed wafer rises to the camera: every step checked.
 *
 * The whole scene is a pure function of `state.progress` (0..1, written by
 * js/story.js from the chapter's scroll) plus the headset's turn, which the
 * visitor's hand owns. 0..SW is the headset and the dive; SW..1 the room.
 *
 * Models: the Quest 3 the site's author supplied, and the photolithography
 * station from the author's VR training project (its Unity materials
 * rebuilt), both packed as base64 in assets/now/*.js so the page also works
 * opened from disk (js/now/boot.js).
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';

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

export const SW = 0.5;   // where the dive ends and the room begins, on the scene's own clock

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
/* The yellow lights' switch-on: a couple of flickers, then up. */
function flicker(t) {
  if (t <= 0) return 0; if (t >= 1) return 1;
  if (t < 0.14) return 0.85; if (t < 0.3) return 0.04; if (t < 0.4) return 0.6; if (t < 0.52) return 0.08;
  return 0.25 + 0.75 * smooth((t - 0.52) / 0.48);
}

const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));

export async function startNow({ canvas, stage, state, assets, ui, pause = nextFrame }) {
  // Loading is done in small steps, one per frame (or per pause in the
  // scrolling): a single long freeze here used to let a scrolling visitor
  // overshoot into the next chapter.
  const mark = (n) => performance.mark(`now:${n}`);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  const coarse = matchMedia('(pointer: coarse)').matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, coarse ? 1.75 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  RectAreaLightUniformsLib.init();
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
  const lensRT = new THREE.WebGLRenderTarget(1024, 1024, { samples: 4, type: THREE.HalfFloatType });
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
        vec3 base = mix(vec3(0.010, 0.011, 0.013), vec3(0.042, 0.044, 0.050), smoothstep(0.75, -0.05, h) * smoothstep(-0.6, -0.02, h));
        float pool = pow(max(0.0, -vD.z), 6.0) * smoothstep(-0.25, 0.25, h) * smoothstep(0.7, 0.05, h);
        vec3 c = base * 0.8 + vec3(0.055, 0.056, 0.06) * pool;
        gl_FragColor = vec4(c * uA, 1.0);
      }`,
  }));
  backdrop.renderOrder = -1; hs.add(backdrop);

  /* the lights: a big soft key, a softbox overhead, two cool rims, a little fill */
  const key = new THREE.SpotLight(0xfff1e2, 0, 4, 0.55, 1, 1.4);
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0004; key.shadow.camera.near = 0.2; key.shadow.radius = 6;
  scene.add(key, key.target); key.target.position.copy(H0).add(V(0, -0.02, 0));
  const soft = new THREE.RectAreaLight(0xffffff, 0, 0.9, 0.45);
  soft.position.copy(H0).add(V(0.05, 0.62, 0.42)); soft.lookAt(H0); scene.add(soft);
  const rimA = new THREE.RectAreaLight(0xdbe6ff, 0, 0.25, 0.9);
  rimA.position.copy(H0).add(V(-0.55, 0.25, -0.45)); rimA.lookAt(H0.clone().add(V(0, 0.02, 0))); scene.add(rimA);
  const rimB = new THREE.RectAreaLight(0xdbe6ff, 0, 0.25, 0.9);
  rimB.position.copy(H0).add(V(0.55, 0.25, -0.45)); rimB.lookAt(H0.clone().add(V(0, 0.02, 0))); scene.add(rimB);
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
        float head = exp(-pow((uTrace - t) * 22.0, 2.0)) * step(t, uTrace + 0.01) * step(0.001, uTrace) * step(uTrace, 0.999);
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
      void main() {
        float k = clamp((uFront - aD) / 0.12, 0.0, 1.0);          // 0 → just reached by the front, 1 → settled
        vec3 p = mix(aFrom, position, 1.0 - pow(1.0 - k, 3.0));   // it streams out the last few millimetres
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        mv.xyz *= 0.994;                                         // just in front of the surface it sits on
        gl_Position = projectionMatrix * mv;
        vec3 n = normalize(normalMatrix * aN), e = normalize(-mv.xyz);
        float edge = pow(1.0 - abs(dot(n, e)), 2.2);
        float spark = exp(-k * 9.0) * step(0.0001, k);
        float glint = step(0.965, aR) * (0.6 + 0.4 * sin(uT * 1.7 + aR * 90.0));
        float tw = 0.85 + 0.15 * sin(uT * 2.1 + aR * 40.0);
        float size = (0.00042 + 0.00038 * fract(aR * 7.31) + 0.0009 * spark) * projectionMatrix[1][1] * uH / -mv.z;
        float px = max(size, 1.4);
        vA = step(aD, uFront) * uFade * (0.2 + 0.95 * edge + 0.7 * glint + 1.4 * spark) * tw * min(1.0, (size * size) / (px * px) * 1.6);
        vC = mix(vec3(0.62, 0.76, 1.0), vec3(0.95, 0.97, 1.0), clamp(edge + spark + glint, 0.0, 1.0));
        gl_PointSize = px;
      }`,
    fragmentShader: `varying float vA; varying vec3 vC;
      void main() {
        vec2 d = gl_PointCoord - 0.5;
        float a = vA * exp(-dot(d, d) * 14.0);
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
        if (i % 12000 === 11999) await pause();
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

  /* ===================== the photolithography room (at the origin) ===================== */
  const ST = new THREE.Group(); ST.visible = false; scene.add(ST);
  await pause();
  const station = await parse(assets.station);
  mark('station'); await pause();
  station.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = o.receiveShadow = true;
    const m = o.material;
    m.envMap = envTex; m.envMapIntensity = m.metalness > 0.5 ? 0.16 : 0.3;
    if (m.emissiveMap) m.emissiveIntensity = 0.12;                       // the PC screen: a dim glow
    if (m.name === 'U_Plate_Tex_design') m.color.multiplyScalar(0.6);    // the chuck's pale plate
    if (m.metalness > 0.5) { m.roughness = Math.max(m.roughness, 0.5); m.color.multiplyScalar(0.72); }   // brushed aluminium
    if (m.map) m.map.anisotropy = maxAniso;
  });
  ST.add(station);
  {
    const floor = new THREE.MeshStandardMaterial({ color: 0x15130f, roughness: 0.3, metalness: 0.2 });
    const wall = new THREE.MeshStandardMaterial({ color: 0x1d1a15, roughness: 0.92 });
    const ceil = new THREE.MeshStandardMaterial({ color: 0x14120f, roughness: 0.95 });
    const f = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), floor); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; ST.add(f);
    const c = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), ceil); c.rotation.x = Math.PI / 2; c.position.y = 2.9; ST.add(c);
    const b = new THREE.Mesh(new THREE.PlaneGeometry(9, 2.9), wall); b.position.set(0, 1.45, 2.4); b.rotation.y = Math.PI; ST.add(b);
    for (const sx of [-1, 1]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(9, 2.9), wall); s.position.set(sx * 3, 1.45, 0); s.rotation.y = -sx * Math.PI / 2; ST.add(s); }
  }
  // the yellow light such rooms really use (it keeps the light-sensitive coating from exposing)
  const YEL = new THREE.Color(0xffb53a), yl = [];
  const panel = (x, z, w, d, n) => {
    const mat = new THREE.MeshStandardMaterial({ color: 0x0c0b09, emissive: YEL.clone(), emissiveIntensity: 0, roughness: 0.5 });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat); m.rotation.x = Math.PI / 2; m.position.set(x, 2.885, z); ST.add(m);
    const a = new THREE.RectAreaLight(0xffb240, 0, w, d); a.position.set(x, 2.88, z); a.lookAt(x, 0, z); ST.add(a);
    yl.push({ mat, light: a, n, tube: false });
  };
  const tube = (x, z, n) => {
    const mat = new THREE.MeshStandardMaterial({ color: 0x0c0b09, emissive: YEL.clone(), emissiveIntensity: 0 });
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.2, 16), mat); m.position.set(x, 1.4, z); ST.add(m);
    yl.push({ mat, light: null, n, tube: true });
  };
  panel(0.2, -0.9, 1.6, 0.5, 0); panel(0.2, -0.2, 1.6, 0.5, 2); panel(0.2, 1.3, 1.6, 0.5, 4);
  [-2.4, -1.6, 1.9, 2.7].forEach((x, i) => tube(x, 2.33, [1, 3, 3, 5][i]));
  const ykey = new THREE.SpotLight(0xffb447, 0, 6, 0.7, 0.8, 1.2);
  ykey.position.set(0.9, 2.6, -1.4); ykey.target.position.set(0.2, 0.7, 0.3); ykey.castShadow = true;
  ykey.shadow.mapSize.set(coarse ? 1024 : 2048, coarse ? 1024 : 2048); ykey.shadow.bias = -0.0003; ST.add(ykey, ykey.target);
  const bounce = new THREE.HemisphereLight(0xffd27a, 0x1a140a, 0); ST.add(bounce);
  function roomLights(levelOf) {
    let on = 0;
    for (const l of yl) {
      const v = levelOf(l.n);
      l.mat.emissiveIntensity = v * (l.tube ? 2.6 : 2.2);
      if (l.light) l.light.intensity = v * 0.8;
      on += v / yl.length;
    }
    ykey.intensity = on * 1.8;
    bounce.intensity = on * 0.35;
  }

  /* the wafer and the mask (the stencil); the pattern is the project's real photomask */
  const texL = new THREE.TextureLoader();
  const [maskTex, patTex] = await Promise.all([assets.mask, assets.pattern].map((u) => texL.loadAsync(u)));
  patTex.colorSpace = THREE.SRGBColorSpace;
  for (const t of [maskTex, patTex]) { t.anisotropy = 8; t.repeat.set(0.86, 0.86); t.offset.set(0.07, 0.07); }
  await pause();
  const WR = 0.05;   // a 100 mm wafer
  const wafer = new THREE.Group(); ST.add(wafer);
  const waferBody = new THREE.Mesh(new THREE.CylinderGeometry(WR, WR, 0.0012, 96),
    new THREE.MeshPhysicalMaterial({ color: 0x4d535c, metalness: 0.7, roughness: 0.38, envMap: envTex, envMapIntensity: 0.35 }));
  waferBody.castShadow = true; wafer.add(waferBody);
  const printMat = new THREE.MeshPhysicalMaterial({ map: patTex, alphaMap: maskTex, transparent: true, opacity: 0, metalness: 0.2, roughness: 0.45,
    envMap: envTex, envMapIntensity: 0.6, emissive: 0x7b4dff, emissiveMap: maskTex, emissiveIntensity: 0, depthWrite: false });
  const printed = new THREE.Mesh(new THREE.CircleGeometry(WR * 0.995, 96), printMat);
  printed.rotation.x = -Math.PI / 2; printed.position.y = 0.00065; wafer.add(printed);
  const mask = new THREE.Group(); ST.add(mask);
  const maskFull = maskTex.clone(); maskFull.repeat.set(1, 1); maskFull.offset.set(0, 0);
  const chrome = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.13), new THREE.MeshPhysicalMaterial({ color: 0x5c6068, metalness: 1, roughness: 0.42,
    alphaMap: maskFull, transparent: true, envMap: envTex, envMapIntensity: 0.3, side: THREE.DoubleSide }));
  chrome.rotation.x = -Math.PI / 2; mask.add(chrome);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.135, 0.002, 0.135),
    new THREE.MeshPhysicalMaterial({ color: 0xdfe8ef, roughness: 0.05, transparent: true, opacity: 0.18, envMap: envTex, envMapIntensity: 1.2 }));
  glass.position.y = -0.0012; mask.add(glass);
  // the exposure light: violet, from the lamp head, through the mask onto the chuck
  const EXPO = V(0.178, 0.7115, 0.361);
  const uv = new THREE.SpotLight(0x8a5cff, 0, 1.2, 0.42, 0.6, 1.5);
  uv.position.copy(EXPO).add(V(0, 0.26, -0.02)); uv.target.position.copy(EXPO); ST.add(uv, uv.target);
  const beamMat = new THREE.ShaderMaterial({
    uniforms: { uA: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `varying float vY; varying vec3 vN, vV; void main() { vY = uv.y; vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float uA; varying float vY; varying vec3 vN, vV;
      void main() { float rim = pow(1.0 - abs(dot(vN, vV)), 1.5); float a = uA * (0.25 + 0.75 * vY) * (0.35 + rim);
        gl_FragColor = vec4(vec3(0.55, 0.38, 1.0) * a, a); }`,
  });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.068, 0.12, 48, 1, true), beamMat);
  beam.position.copy(EXPO).add(V(0, 0.066, 0)); ST.add(beam);
  /* Printing with light, made visible: violet points rain from the lamp onto the
     mask. Where the mask is solid they stop with a small flash; where it is open
     they fall through and light the wafer, in exactly the pattern that then shows
     up printed on it (the same texture, the same mapping as the print). */
  const NU = coarse ? 1800 : 3200;
  const uvMat = new THREE.ShaderMaterial({
    uniforms: { uA: { value: 0 }, uT: { value: 0 }, uH: { value: 500 }, uMask: { value: maskTex }, uMaskY: { value: 0.0045 } },
    transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 aP; uniform float uA, uT, uH, uMaskY; uniform sampler2D uMask; varying float vA, vS;
      const float R = ${WR.toFixed(4)}, TOP = 0.122, BOT = 0.0014;
      void main() {
        float f = fract(uT * 1.35 + aP.z);
        float y = mix(TOP, BOT, f * f * 0.35 + f * 0.65);            // a gentle acceleration
        vec2 xz = aP.xy * mix(1.25, 1.0, f);                         // converging as it falls
        vec2 tuv = vec2(aP.x / R + 1.0, -aP.y / R + 1.0) * 0.5 * 0.86 + 0.07;
        float open = step(0.5, texture2D(uMask, tuv).g) * step(length(aP.xy), R * 0.93);
        float under = step(y, uMaskY);
        float hit = (1.0 - open) * exp(-pow((y - uMaskY) / 0.0035, 2.0));    // stopped by the mask
        float land = open * smoothstep(0.0, 0.0028, uMaskY - y);             // through, onto the wafer
        vA = uA * smoothstep(0.0, 0.06, f) * mix(1.0, open, under) * (0.75 + 0.9 * hit + 1.3 * land);
        vec4 mv = modelViewMatrix * vec4(xz.x, y, xz.y, 1.0);
        gl_Position = projectionMatrix * mv;
        vS = clamp(hit + land, 0.0, 1.0);
        gl_PointSize = (0.0034 - 0.0016 * vS) * projectionMatrix[1][1] * uH / -mv.z;
      }`,
    fragmentShader: `varying float vA, vS;
      void main() {
        // a fine falling streak (a dot where it hits): narrow across, long down the fall
        vec2 d = gl_PointCoord - 0.5;
        float a = vA * exp(-d.x * d.x * mix(160.0, 22.0, vS) - d.y * d.y * mix(9.0, 22.0, vS));
        if (a < 0.003) discard;
        gl_FragColor = vec4(vec3(0.62, 0.42, 1.0) * a, 1.0);
      }`,
  });
  const uvPts = (() => {
    const a = new Float32Array(NU * 3);
    for (let i = 0; i < NU; i++) {
      const r = WR * 0.95 * Math.sqrt(rand(i * 3 + 1)), t = rand(i * 3 + 2) * Math.PI * 2;
      a.set([Math.cos(t) * r, Math.sin(t) * r, rand(i * 3 + 3)], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NU * 3), 3));
    g.setAttribute('aP', new THREE.BufferAttribute(a, 3));
    const P = new THREE.Points(g, uvMat); P.frustumCulled = false; P.renderOrder = 4; P.position.copy(EXPO); return P;
  })();
  ST.add(uvPts);

  const W_TRAY = V(0.75, 0.552, 0.37), W_END = V(0.18, 0.9, -0.06), ON_CHUCK = EXPO.clone().add(V(0, 0.0012, 0));
  const waferIn = new THREE.CatmullRomCurve3([W_TRAY, V(0.72, 0.66, 0.1), V(0.45, 0.745, -0.02), V(0.2, 0.735, 0.13), ON_CHUCK], false, 'centripetal');
  const waferOut = new THREE.CatmullRomCurve3([ON_CHUCK, V(0.18, 0.738, 0.13), V(0.18, 0.83, 0.0), W_END], false, 'centripetal');
  // load q .30–.50 · mask down .50–.58 · light .58–.72 · mask up .72–.80 · the wafer rises .80–.94
  function placeProps(q) {
    const load = smooth(seg(q, 0.3, 0.5)), rise = smooth(seg(q, 0.8, 0.94));
    wafer.position.copy(rise > 0 ? waferOut.getPoint(rise) : waferIn.getPoint(load));
    wafer.rotation.set(-1.25 * rise, 0.6 * (1 - load) - 0.25 * rise, 0);
    const down = smooth(seg(q, 0.5, 0.58)), up = smooth(seg(q, 0.72, 0.8));
    mask.position.copy(EXPO).add(V(0, lerp(0.085, 0.0045, down) + 0.085 * up, 0));
    mask.visible = down > 0.001 && up < 0.999;
    chrome.material.opacity = down * (1 - up); glass.material.opacity = 0.18 * down * (1 - up);
    const flash = win(q, 0.58, 0.6, 0.68, 0.72), print = smooth(seg(q, 0.6, 0.7));
    uv.intensity = flash * 0.8; beamMat.uniforms.uA.value = flash * 0.4;
    uvMat.uniforms.uA.value = flash; uvPts.visible = flash > 0.001;
    printMat.opacity = print; printMat.emissiveIntensity = flash * 0.7 + 0.12 * print;
  }

  /* what the lenses show: the room, from exactly where the camera will arrive */
  const camS0 = V(0.14, 1.3, -2.25), lookS0 = V(0.16, 0.8, 0.3);
  const lensCam = new THREE.PerspectiveCamera(62, 1, 0.02, 60);
  lensCam.position.copy(camS0); lensCam.lookAt(lookS0); lensCam.updateMatrixWorld();
  const lensLevel = (d, n) => flicker((d - (0.5 + (n / 6) * 0.2 + rand(n + 7) * 0.01)) / 0.03);
  function renderLens(d) {
    hs.visible = false; ST.visible = true; roomLights((n) => lensLevel(d, n)); placeProps(0);
    renderer.setRenderTarget(lensRT); renderer.render(scene, lensCam); renderer.setRenderTarget(null);
    hs.visible = true; ST.visible = false;
  }

  /* ---------------- post ---------------- */
  // multisampled, so edges stay smooth through the glow
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { samples: 4, type: THREE.HalfFloatType }));
  composer.addPass(new RenderPass(scene, camera));
  // clears the odd invalid pixel (and caps extreme highlights) before the glow can smear it into blocks
  composer.addPass(new ShaderPass({
    uniforms: { tDiffuse: { value: null } },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
      void main() { vec4 c = texture2D(tDiffuse, vUv);
        if (any(isnan(c)) || any(isinf(c))) c = vec4(0.0, 0.0, 0.0, 1.0);
        gl_FragColor = vec4(min(c.rgb, vec3(24.0)), c.a); }`,
  }));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.55, 0.6, 0.9);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  /* ---------------- the camera moves ---------------- */
  let VW = 1, VH = 1, FOV = 40, DP = null, RP = null;
  const DIVE_D = 0.022;
  // the room camera's first frame matches what the lens shows as it fills the screen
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
    const fm = matchFov(), Fs = narrow ? 58 : 34;
    RP = makePath([
      [0.0, camS0.clone(), lookS0.clone(), fm],
      [0.18, V(0.42, 1.2, -1.7), V(0.24, 0.8, 0.25), lerp(fm, FOV, 0.7)],
      [0.34, V(0.66, 1.08, -1.05), V(0.42, 0.74, 0.12), FOV],
      [0.5, V(0.46, 1.06, -0.42), V(0.2, 0.72, 0.3), Fs],
      [0.66, V(0.32, 1.08, -0.3), V(0.18, 0.72, 0.34), Fs],
      [0.82, V(0.24, 1.0, -0.38), V(0.18, 0.82, 0.05), Fs],
      [1.0, V(0.19, 0.95, -0.38), V(0.18, 0.9, -0.06), Fs],
    ], 0, 0.6);
  }

  /* ---------------- the words: one short line at a time, a dot on what it's about ---------------- */
  const R = (q) => SW + q * (1 - SW);
  const CARDS = [
    { at: [0.12, 0.17, 0.42, 0.48].map((d) => d * SW), pos: () => hs.localToWorld(camPin.clone()) },
    { at: [0.04, 0.09, 0.3, 0.34].map(R), pos: () => V(0.2, 0.98, 0.06) },
    { at: [0.38, 0.43, 0.76, 0.8].map(R), pos: () => EXPO.clone().add(V(0, 0.01, 0)) },
    { at: [0.84, 0.89, 1.2, 1.3].map(R), pos: () => wafer.position.clone() },
  ];

  /* ---------------- render ---------------- */
  const tmp = V(0, 0, 0), tmpL = V(0, 0, 0), q2 = V(0, 0, 0);
  // the headset's turn (the visitor's), seconds on screen, and a pinch's own hold on the dive
  const view = { yaw: 0, t: 0, hold: null, show: 0 };
  function render() {
    // While a pinch holds the dive, it follows the fingers (view.show);
    // otherwise it follows the page's scroll.
    const p = clamp(view.hold !== null ? view.show : state.progress || 0), T = view.t;
    const rv = clamp(state.reveal ?? 1);
    const inRoom = p >= SW;
    const d = inRoom ? 1 : p / SW, q = inRoom ? (p - SW) / (1 - SW) : 0;
    hs.visible = !inRoom; ST.visible = inRoom;
    // the headset turns with the visitor's hand; as the dive begins it swings its lenses round to face them
    // (it also turns towards us as it comes out of the dark)
    hs.rotation.y = lerpAngle(view.yaw - 0.3 * (1 - ease(seg(rv, 0.3, 1))), Math.PI, smooth(seg(d, 0.02, 0.42)));
    hs.updateMatrixWorld(true);

    if (!inRoom && d > 0.45) renderLens(d);   // the room's lights switch on inside the lenses
    roomLights(inRoom ? () => 1 : () => 0);
    /* the reveal: black → the logo glows → the light finds the headset → the studio */
    const out = inRoom ? 0 : 1;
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
    ptsMat.uniforms.uFade.value = ptsFade; ptsMat.uniforms.uT.value = uvMat.uniforms.uT.value = T;
    headPts.visible = ptsFade > 0.001 && rv > 0.3;
    const lit = smooth(seg(rv, 0.52, 0.95)), room = smooth(seg(rv, 0.62, 1));
    const inside = 1 - smooth(seg(d, 0.5, 0.6));
    const ka = lerp(1.35, -0.62, ease(seg(rv, 0.5, 1))) + 0.06 * Math.sin(T * 0.3);   // the key sweeps across, then drifts
    key.position.copy(H0).add(V(Math.sin(ka) * 0.85, 0.55, Math.cos(ka) * 0.85));
    key.intensity = out * 1.15 * lit * lerp(0.1, 1, inside) * (1 - smooth(seg(d, 0.7, 0.85)));
    soft.intensity = out * 0.12 * lit * inside;
    rimA.intensity = rimB.intensity = out * 0.75 * smooth(seg(rv, 0.58, 0.97)) * inside;
    fill.intensity = out * 0.04 * room * inside;
    backdropU.uA.value = 0.45 * room;
    for (const m of qMeshes) m.material.envMapIntensity = 0.12 * lit * out;
    floorMat.opacity = 0.7 * room; contact.material.opacity = lit;
    // studio: a tight glow, so the logo stays crisp; the room keeps its wider one
    bloom.strength = inRoom ? 0.4 : lerp(0.3, 0.4, smooth(seg(d, 0.85, 1)));
    bloom.radius = inRoom ? 0.6 : lerp(0.15, 0.6, smooth(seg(d, 0.85, 1)));
    bloom.threshold = inRoom ? 1.3 : 1.0;
    placeProps(q);

    let fov;
    if (!inRoom) {
      fov = DP.at(d, tmp, tmpL);
      // Out of the dark: close on the logo, centred like a pair of headlamps,
      // then an easing pull back as the light reveals the whole headset.
      const away = 1 - ease(seg(rv, 0.3, 1)), early = away * (1 - smooth(seg(d, 0, 0.1)));
      const lw = hs.localToWorld(q2.copy(logoAt)).sub(H0);
      tmp.z -= (tmp.z - 0.12) * early;
      tmp.x += (lw.x - tmp.x) * early; tmp.y += (lw.y - tmp.y) * early;
      tmpL.lerp(lw, early);
      lensMat.depthTest = d < 0.7;   // once inside, the lens picture draws over the dark rims
      camera.position.copy(H0).add(tmp); camera.lookAt(tmpL.add(H0));
    } else {
      fov = RP.at(q, tmp, tmpL);
      camera.position.copy(tmp); camera.lookAt(tmpL);
    }
    camera.fov = fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();

    if (ui) {
      if (ui.hint) ui.hint.style.opacity = (smooth(seg(rv, 0.85, 1)) * (1 - smooth(seg(d, 0, 0.05)))).toFixed(3);
      let any = 0;
      CARDS.forEach((c, i) => {
        const v = win(p, ...c.at);
        const card = ui.cards[i], dot = ui.dots[i];
        if (card) { card.style.opacity = v.toFixed(3); card.style.transform = `translateY(${((1 - v) * 14).toFixed(1)}px)`; }
        if (v > any) any = v;
        if (!dot) return;
        q2.copy(c.pos()).project(camera);
        dot.style.transform = `translate(${((q2.x * 0.5 + 0.5) * VW).toFixed(1)}px, ${((-q2.y * 0.5 + 0.5) * VH).toFixed(1)}px) scale(${(0.6 + 0.4 * v).toFixed(3)})`;
        dot.style.opacity = (q2.z < 1 ? v : 0).toFixed(3);
      });
      if (ui.scrim) ui.scrim.style.opacity = (any * 0.95).toFixed(3);
    }
    composer.render();
  }

  function resize() {
    VW = Math.max(1, stage.clientWidth); VH = Math.max(1, stage.clientHeight);
    renderer.setSize(VW, VH, false); composer.setSize(VW, VH);
    ptsMat.uniforms.uH.value = uvMat.uniforms.uH.value = VH * renderer.getPixelRatio() * 0.5;
    camera.aspect = VW / VH; FOV = VW / VH < 1 ? 62 : 40;
    buildPaths();
  }
  resize();
  const ro = new ResizeObserver(resize); ro.observe(stage);

  /* ---------------- handling it ----------------
     Drag (mouse) or swipe sideways (finger) turns it, with a little inertia.
     A pinch (two fingers, or a trackpad pinch) moves through the dive directly:
     the picture follows the fingers as they spread or close, and stops where
     they stop; nothing finishes or snaps back on its own. The page's scroll is
     kept in step (state.syncScroll, js/now/boot.js), so scrolling on afterwards
     carries on from exactly there. Vertical swipes stay the page's own scroll. */
  let yv = 0, drag = false, lastX = 0;
  const shown = () => clamp(view.hold !== null ? view.show : state.progress || 0);
  const canTurn = () => shown() < SW * 0.04;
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

  let pinching = false;
  function pinchBy(amount) {          // amount: the change in finger spread, as a share of the screen
    if (view.hold === null) { view.hold = Math.min(shown(), SW); view.show = view.hold; }
    view.hold = clamp(view.hold + amount * SW * 1.15, 0, SW);
    wake();
  }
  function pinchStop() { pinching = false; }   // the dive stays where the fingers left it

  let one = null, pinch = null;
  const span = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 2) { pinch = { last: span(e.touches[0], e.touches[1]) }; one = null; pinching = true; }
    else if (e.touches.length === 1) one = { x: e.touches[0].clientX, y: e.touches[0].clientY, axis: null };
  }, { passive: true });
  canvas.addEventListener('touchmove', (e) => {
    if (pinch && e.touches.length === 2) {
      // two fingers belong to the pinch: the page must not pan underneath them
      if (e.cancelable) e.preventDefault();
      if (shown() > SW + 0.001) return;   // past the dive, a pinch has nothing to do
      const s = span(e.touches[0], e.touches[1]);
      pinchBy((s - pinch.last) / (Math.min(VW, VH) * 0.75)); pinch.last = s;
      return;
    }
    if (!one || e.touches.length !== 1) return;
    const x = e.touches[0].clientX, y = e.touches[0].clientY, dx = x - one.x, dy = y - one.y;
    if (!one.axis && Math.hypot(dx, dy) > 8) one.axis = Math.abs(dx) > Math.abs(dy) * 1.2 && canTurn() ? 'x' : 'y';
    if (one.axis === 'x') { view.yaw += dx * 0.012; yv = dx * 0.012; }
    one.x = x; one.y = y;
  }, { passive: false });
  canvas.addEventListener('touchend', (e) => {
    if (pinch && e.touches.length < 2) { pinch = null; pinchStop(); }
    if (!e.touches.length) one = null;
  }, { passive: true });
  canvas.addEventListener('touchcancel', () => { pinch = null; one = null; pinchStop(); }, { passive: true });
  let wheelEnd = 0;
  canvas.addEventListener('wheel', (e) => {   // a trackpad pinch arrives as ctrl + wheel
    if (!e.ctrlKey || shown() > SW + 0.001) return;
    e.preventDefault();
    pinching = true; pinchBy(-e.deltaY * 0.005);
    clearTimeout(wheelEnd); wheelEnd = setTimeout(pinchStop, 140);
  }, { passive: false });

  /* ---------------- the frame loop: only while the chapter is on screen ---------------- */
  let raf = 0, last = 0;
  function frame(now) {
    raf = 0;
    if (!state.visible) return;
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    view.t += dt;
    if (!drag) { view.yaw += yv; yv *= Math.pow(0.93, dt * 60); }
    if (view.hold !== null) {
      // the picture eases onto the fingers (about 60 ms behind them), never past them
      view.show += (view.hold - view.show) * (1 - Math.exp(-dt * 16));
      if (Math.abs(view.hold - view.show) < 0.0004) view.show = view.hold;
      state.syncScroll?.(view.show);
      // once the fingers are off and the page's own clock has caught up, hand back to the scroll
      if (!pinching && view.show === view.hold && Math.abs((state.progress || 0) - view.hold) < 0.003) view.hold = null;
    }
    render();
    raf = requestAnimationFrame(frame);
  }
  function wake() { if (!raf && state.visible) { last = 0; raf = requestAnimationFrame(frame); } }
  // a scroll while a released pinch is still settling: the scroll wins
  addEventListener('wheel', (e) => { if (!e.ctrlKey && !pinching) view.hold = null; }, { passive: true });
  addEventListener('touchstart', (e) => { if (e.touches.length === 1 && !pinching) view.hold = null; }, { passive: true });

  // compile and upload everything before it is needed, a piece at a time
  // (three.js keys a program by what it draws into: everything here draws into an
  // off-screen target, the glow's input or a lens, never straight to the screen)
  // Each half is prepared exactly as it is drawn: the headset with the room hidden,
  // the room with the headset hidden (the set of lights is part of a program's key).
  // A few materials at a time, with a frame between, so no single step is long.
  async function prepare(group, cam) {
    const meshes = []; group.traverse((o) => { if (o.isMesh || o.isPoints) meshes.push(o); });
    const mats = [...new Set(meshes.flatMap((m) => (Array.isArray(m.material) ? m.material : [m.material])))];
    const shown = new Map(meshes.map((m) => [m, m.visible]));
    for (let i = 0; i < mats.length; i += 3) {
      const some = new Set(mats.slice(i, i + 3));
      for (const m of meshes) m.visible = (Array.isArray(m.material) ? m.material : [m.material]).some((x) => some.has(x));
      renderer.setRenderTarget(lensRT);
      await renderer.compileAsync(scene, cam);
      renderer.setRenderTarget(null);
      await pause();
    }
    for (const [m, v] of shown) m.visible = v;
  }
  hs.visible = true; ST.visible = false;
  await prepare(hs, camera); mark('compiled-headset');
  hs.visible = false; ST.visible = true;
  await prepare(ST, lensCam); mark('compiled-room');
  hs.visible = true; ST.visible = false;
  composer.render(); mark('post'); await pause();      // the glow's passes, and the studio's shadow
  renderLens(1); mark('lens'); await pause();
  const keep = state.progress, keepReveal = state.reveal;
  state.progress = 0.75; state.reveal = 1; render(); mark('room-frame'); await pause();   // the room, once
  state.progress = keep; state.reveal = keepReveal; render(); mark('ready');
  return { wake, render, renderer, view };
}
