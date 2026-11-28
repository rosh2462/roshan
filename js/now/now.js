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

export async function startNow({ canvas, stage, state, assets, ui }) {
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
  q3.updateMatrixWorld(true);
  const qMeshes = [];
  q3.traverse((o) => {
    if (!o.isMesh) return;
    qMeshes.push(o); o.castShadow = o.receiveShadow = true;
    o.material.envMap = envTex; o.material.envMapIntensity = 0.32;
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

  /* a dark studio: warm charcoal at the horizon, black above and below, a glossy floor */
  {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    r.addColorStop(0, '#fff'); r.addColorStop(0.55, '#555'); r.addColorStop(1, '#000');
    g.fillStyle = r; g.fillRect(0, 0, 256, 256);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(1.6, 96), new THREE.MeshPhysicalMaterial({
      color: 0x100e0c, roughness: 0.38, clearcoat: 0.7, clearcoatRoughness: 0.2, alphaMap: new THREE.CanvasTexture(c),
      transparent: true, envMap: envTex, envMapIntensity: 0.12 }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -0.17; floor.receiveShadow = true; hs.add(floor);
  }
  const backdrop = new THREE.Mesh(new THREE.SphereGeometry(4, 48, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 vD; void main() { vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec3 vD;
      void main() {
        float h = vD.y;
        vec3 horizon = vec3(0.085, 0.066, 0.05), top = vec3(0.012, 0.012, 0.014), low = vec3(0.03, 0.026, 0.022);
        vec3 c = h > 0.0 ? mix(horizon, top, smoothstep(0.0, 0.55, h)) : mix(horizon, low, smoothstep(0.0, 0.25, -h));
        c += vec3(0.05, 0.035, 0.02) * pow(max(0.0, 1.0 - abs(h) * 3.0), 3.0) * smoothstep(-0.2, 1.0, -vD.z);
        gl_FragColor = vec4(c, 1.0);
      }`,
  }));
  backdrop.renderOrder = -1; hs.add(backdrop);
  // an amber key that sweeps across when the chapter arrives, and a warm rim behind
  const key = new THREE.SpotLight(0xffb35a, 0, 4, 0.5, 0.9, 1.6);
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0004; key.shadow.camera.near = 0.2;
  scene.add(key, key.target); key.target.position.copy(H0);
  const rim = new THREE.SpotLight(0xffe0c0, 0, 4, 0.32, 0.9, 1.4);
  rim.position.copy(H0).add(V(-0.45, 0.62, -0.7)); rim.target.position.copy(H0).add(V(0, 0.05, 0)); scene.add(rim, rim.target);

  /* ===================== the photolithography room (at the origin) ===================== */
  const ST = new THREE.Group(); ST.visible = false; scene.add(ST);
  const station = await parse(assets.station);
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
  function roomLights(levelOf) {
    let on = 0;
    for (const l of yl) {
      const v = levelOf(l.n);
      l.mat.emissiveIntensity = v * (l.tube ? 2.6 : 2.2);
      if (l.light) l.light.intensity = v * 0.8;
      on += v / yl.length;
    }
    ykey.intensity = on * 1.8;
  }

  /* the wafer and the mask (the stencil); the pattern is the project's real photomask */
  const texL = new THREE.TextureLoader();
  const [maskTex, patTex] = await Promise.all([assets.mask, assets.pattern].map((u) => texL.loadAsync(u)));
  patTex.colorSpace = THREE.SRGBColorSpace;
  for (const t of [maskTex, patTex]) { t.anisotropy = 8; t.repeat.set(0.86, 0.86); t.offset.set(0.07, 0.07); }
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
  const chrome = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.13), new THREE.MeshPhysicalMaterial({ color: 0x8a8f97, metalness: 1, roughness: 0.38,
    alphaMap: maskFull, transparent: true, envMap: envTex, envMapIntensity: 1, side: THREE.DoubleSide }));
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
    uv.intensity = flash * 1.4; beamMat.uniforms.uA.value = flash * 0.55;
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
  const view = { yaw: 0, t: 0 };   // the headset's turn (the visitor's), and seconds since the chapter arrived
  function render() {
    const p = clamp(state.progress || 0), T = view.t;
    const inRoom = p >= SW;
    const d = inRoom ? 1 : p / SW, q = inRoom ? (p - SW) / (1 - SW) : 0;
    hs.visible = !inRoom; ST.visible = inRoom;
    // the headset turns with the visitor's hand; as the dive begins it swings its lenses round to face them
    hs.rotation.y = lerpAngle(view.yaw, Math.PI, smooth(seg(d, 0.02, 0.42)));
    hs.updateMatrixWorld(true);

    if (!inRoom && d > 0.45) renderLens(d);   // the room's lights switch on inside the lenses
    roomLights(inRoom ? () => 1 : () => 0);
    const ka = lerp(-1.5, 0.75, ease(seg(T, 0.2, 2.6))) + 0.12 * Math.sin(T * 0.35);   // the sweep, then a slow drift
    key.position.copy(H0).add(V(Math.sin(ka) * 0.9, 0.38, Math.cos(ka) * 0.9));
    const inside = 1 - smooth(seg(d, 0.5, 0.6));
    key.intensity = inRoom ? 0 : 3.6 * smooth(seg(T, 0, 1.2)) * lerp(0.12, 1, inside) * (1 - smooth(seg(d, 0.7, 0.85)));
    rim.intensity = inRoom ? 0 : 1.2 * smooth(seg(T, 0.8, 2.2)) * inside;
    bloom.strength = inRoom ? 0.4 : lerp(0.55, 0.4, smooth(seg(d, 0.85, 1)));
    bloom.threshold = inRoom ? 1.3 : 0.9;
    placeProps(q);

    let fov;
    if (!inRoom) {
      fov = DP.at(d, tmp, tmpL);
      lensMat.depthTest = d < 0.7;   // once inside, the lens picture draws over the dark rims
      camera.position.copy(H0).add(tmp); camera.lookAt(tmpL.add(H0));
    } else {
      fov = RP.at(q, tmp, tmpL);
      camera.position.copy(tmp); camera.lookAt(tmpL);
    }
    camera.fov = fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();

    if (ui) {
      if (ui.hint) ui.hint.style.opacity = (smooth(seg(T, 1.6, 2.4)) * (1 - smooth(seg(d, 0, 0.05)))).toFixed(3);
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
    camera.aspect = VW / VH; FOV = VW / VH < 1 ? 62 : 40;
    buildPaths();
  }
  resize();
  const ro = new ResizeObserver(resize); ro.observe(stage);

  /* ---------------- handling it ----------------
     Drag (mouse) or swipe sideways (finger) turns it, with a little inertia.
     Pinching outwards (two fingers, or a trackpad pinch) asks the page to
     scroll on through the dive: state.pinch(amount) / state.pinchEnd(),
     supplied by js/now/boot.js. Vertical swipes stay the page's own scroll. */
  let yv = 0, drag = false, lastX = 0;
  const canTurn = () => (state.progress || 0) < SW * 0.04;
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

  let one = null, pinch = null;
  const span = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 2) { pinch = { last: span(e.touches[0], e.touches[1]) }; one = null; }
    else if (e.touches.length === 1) one = { x: e.touches[0].clientX, y: e.touches[0].clientY, axis: null };
  }, { passive: true });
  canvas.addEventListener('touchmove', (e) => {
    if (pinch && e.touches.length === 2) {
      const s = span(e.touches[0], e.touches[1]);
      const grow = (s - pinch.last) / (Math.min(VW, VH) * 0.8); pinch.last = s;
      if (grow > 0 || (state.progress || 0) < SW) state.pinch?.(grow);
      return;
    }
    if (!one || e.touches.length !== 1) return;
    const x = e.touches[0].clientX, y = e.touches[0].clientY, dx = x - one.x, dy = y - one.y;
    if (!one.axis && Math.hypot(dx, dy) > 8) one.axis = Math.abs(dx) > Math.abs(dy) * 1.2 && canTurn() ? 'x' : 'y';
    if (one.axis === 'x') { view.yaw += dx * 0.012; yv = dx * 0.012; }
    one.x = x; one.y = y;
  }, { passive: true });
  canvas.addEventListener('touchend', (e) => {
    if (pinch && e.touches.length < 2) { pinch = null; state.pinchEnd?.(); }
    if (!e.touches.length) one = null;
  }, { passive: true });
  let wheelEnd = 0;
  canvas.addEventListener('wheel', (e) => {   // a trackpad pinch arrives as ctrl + wheel
    if (!e.ctrlKey) return;
    e.preventDefault();
    state.pinch?.(-e.deltaY * 0.006);
    clearTimeout(wheelEnd); wheelEnd = setTimeout(() => state.pinchEnd?.(), 160);
  }, { passive: false });

  /* ---------------- the frame loop: only while the chapter is on screen ---------------- */
  let raf = 0, t0 = 0, last = 0;
  function frame(now) {
    raf = 0;
    if (!state.visible) return;
    if (!t0) t0 = now;
    view.t = (now - t0) / 1000;
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    if (!drag) { view.yaw += yv; yv *= Math.pow(0.93, dt * 60); }
    render();
    raf = requestAnimationFrame(frame);
  }
  const wake = () => { if (!raf && state.visible) { last = 0; raf = requestAnimationFrame(frame); } };

  // compile everything once, before it is needed
  hs.visible = true; ST.visible = true;
  renderer.compile(scene, camera);
  render();
  return { wake, render, renderer };
}
