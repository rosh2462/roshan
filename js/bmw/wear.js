/* Chapter 01 · BMW: the headset, picked up and put on, as you see it.
 *
 * Chapter 06's Quest, in your hands below your eye line. First you see it as
 * anyone would recognise it: from the front, its visor towards you, lit and in
 * focus (your eyes are on it). Then you turn it round, so its face side (light
 * seal and lenses) is towards you, and bring it up and in to your eyes, where it
 * goes out of focus. Only the headset itself is drawn: its head strap is cut away.
 * js/bmw/goggles.js does the focus, your head tipping to meet it and the seal
 * closing.
 *
 * The camera is your eyes, at the origin, looking down -z. Everything is a
 * function of one number (0..1 through the moment), so scrolling back runs it in
 * reverse: the headset comes off, turns round and goes back down.
 */
import { unpackModel } from '../opening/unpack.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const PI = Math.PI;

// the path: [time, position, tilt about x (its top away from you when positive), turn about y
// (0: its visor towards you; PI: its face side towards you)]
const KEYS = [
  [0.0, V(0.02, -0.3, -0.36), 0.35, 0.5],     // below your view, in your hands
  [0.24, V(0.0, -0.045, -0.29), 0.18, 0.32],  // up in front of you: you look at it
  [0.4, V(0.0, -0.042, -0.28), 0.14, 0.18],   // held there a moment
  [0.62, V(0.0, -0.04, -0.25), -0.05, PI * 0.62], // turning it round
  [0.78, V(0.0, -0.02, -0.15), -0.12, PI],    // its face side to you, coming up to your eyes
  [0.95, V(0.0, -0.003, -0.075), -0.02, PI],  // at your eyes
  [1.0, V(0.0, 0.0, -0.068), 0, PI],
];

export async function startWear({ canvas, quest, pause = () => Promise.resolve() }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
  renderer.debug.checkShaderErrors = false; // (reading each program's log holds the page)
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.8;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.localClippingEnabled = true;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 16 / 9, 0.005, 20);
  {
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();
  }
  scene.environmentIntensity = 0.22;
  await pause();

  // light: the headlamp outlines ahead catching its edges, and a soft cool light from above
  // you, enough to read its shape in the dark
  const rim = new THREE.DirectionalLight(0xa9cfff, 2.4); rim.position.set(-0.5, 0.5, -1.2);
  const rim2 = new THREE.DirectionalLight(0xa9cfff, 1.5); rim2.position.set(0.6, 0.6, -1.2);
  const key = new THREE.DirectionalLight(0xdfe8ff, 0.9); key.position.set(-0.4, 1.0, 0.7);
  const fill = new THREE.HemisphereLight(0x9fb0c8, 0x040506, 0.12);
  scene.add(rim, rim2, key, fill);

  const gltf = await new Promise((res, rej) => new GLTFLoader().parse(unpackModel(quest), '', res, rej));
  await pause();
  const q3 = gltf.scene;
  const box = new THREE.Box3().setFromObject(q3);
  // turned about the visor's own centre, not the whole model's (its strap reaches far behind
  // and over it): the visor is the front, lower part of the model's box
  const VISOR = V(0, -0.03, 0.075);
  q3.position.sub(box.getCenter(V(0, 0, 0))).sub(VISOR);
  const turn = new THREE.Group(); turn.add(q3);
  const holder = new THREE.Group(); holder.add(turn); scene.add(holder);

  // only the headset: its strap (behind its face side, over it, and its arms at the sides)
  // is cut away, in the headset's own space (its face side is -z)
  const planes = [new THREE.Plane(), new THREE.Plane(), new THREE.Plane(), new THREE.Plane()];
  // (measured off the model, relative to the visor's centre: the face side ends 0.08 behind it,
  // its top 0.05 above it, its sides 0.09 out)
  const CUTS = [[V(0, 0, 1), V(0, 0, -0.08)], [V(0, -1, 0), V(0, 0.05, 0)], [V(1, 0, 0), V(-0.09, 0, 0)], [V(-1, 0, 0), V(0.09, 0, 0)]];
  q3.traverse((o) => {
    if (!o.isMesh) return;
    for (const m of [].concat(o.material)) { m.clippingPlanes = planes; m.side = THREE.DoubleSide; }
  });
  const nrm = V(0, 0, 0), pt = V(0, 0, 0);
  function placeClips() {
    holder.updateMatrixWorld(true);     // (and so the turn inside it: this frame's pose, not the last)
    CUTS.forEach(([n, p], i) => planes[i].setFromNormalAndCoplanarPoint(
      nrm.copy(n).transformDirection(turn.matrixWorld), pt.copy(p).applyMatrix4(turn.matrixWorld)));
  }

  const times = KEYS.map((k) => k[0]);
  const curve = new THREE.CatmullRomCurve3(KEYS.map((k) => k[1]), false, 'centripetal');
  const n = KEYS.length;
  const ease = (f) => f * f * (3 - 2 * f);

  // a narrow (portrait) screen: the headset is brought a little closer, to read at its size
  let closer = 1;
  function resize(w, h, dpr) {
    const W = Math.max(1, w), H = Math.max(1, h);
    renderer.setPixelRatio(Math.min(dpr, 2));
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    const hfov = 2 * Math.atan(Math.tan((50 / 2) * PI / 180) * (16 / 9));
    camera.fov = camera.aspect >= 16 / 9 ? 50
      : Math.min(100, (2 * Math.atan(Math.tan(hfov / 2) / camera.aspect)) * 180 / PI);
    camera.updateProjectionMatrix();
    closer = camera.aspect < 1 ? 0.7 : 1;
  }

  // its shaders built now, with the cuts, not on the first frame it is seen
  placeClips();
  await renderer.compileAsync(scene, camera);
  await pause();

  const tmp = V(0, 0, 0);
  function render(vp) {
    const t = clamp(vp);
    let i = 0;
    while (i < n - 2 && t > times[i + 1]) i++;
    const f = ease(clamp((t - times[i]) / (times[i + 1] - times[i])));
    curve.getPoint((i + f) / (n - 1), tmp);
    holder.position.set(tmp.x, tmp.y * (0.6 + 0.4 * closer), tmp.z * closer);
    holder.rotation.set(KEYS[i][2] + (KEYS[i + 1][2] - KEYS[i][2]) * f, 0, 0.04 * (1 - t));
    turn.rotation.y = KEYS[i][3] + (KEYS[i + 1][3] - KEYS[i][3]) * f;
    placeClips();
    renderer.render(scene, camera);
  }
  return { render, resize };
}
