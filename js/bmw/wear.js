/* Chapter 01 · BMW: putting the headset on.
 *
 * You are looking at the real car. Then you put on a VR headset: chapter 06's
 * Quest, seen from your own eyes. Its strap is behind your head; the headset
 * hangs from it, tipped up on your forehead out of view, and swings down about
 * that hold, smoothly, until it settles on your face with its two lenses in
 * front of your eyes and on the car's headlamps. The lenses are clear (holes in
 * this canvas through to the page), and what you see through them is the
 * virtual car: js/bmw/goggles.js clips the page's virtual-car layer to the
 * lenses, wherever this says they are on screen. Then, as eyes do once a
 * headset is on, you stop seeing the headset: the two lens views open out and
 * merge, the inside falls out of focus and fades, and the whole view is the
 * virtual car. Scrolling back takes it off again.
 *
 * The camera is your eyes, at the origin, looking down -z towards the car. The
 * headset's inside (cushion, nose bridge, lens rims) is lit softly from in front,
 * by the light of the car's lamps. Everything is a function of one number
 * (0..1 through the moment), so scrolling back takes the headset off again.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export async function startWear({ canvas, quest, coarse = false, pause = () => Promise.resolve() }) {
  // no multisampling: this is only ever seen through a defocus, which smooths its edges anyway
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(70, 1, 0.004, 4);
  {
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();
  }
  await pause();

  const gltf = await new Promise((res, rej) => new GLTFLoader().parse(quest, '', res, rej));
  await pause();
  const q3 = gltf.scene;
  q3.updateMatrixWorld(true);
  const meshes = [];
  q3.traverse((o) => { if (o.isMesh) meshes.push(o); });
  // centred on its visor (the front 7.5 cm), as chapter 06 does
  const vbox = new THREE.Box3();
  let zmax = -1e9;
  {
    const all = [];
    for (const m of meshes) {
      const pa = m.geometry.attributes.position;
      for (let i = 0; i < pa.count; i += 3) { const v = V(0, 0, 0).fromBufferAttribute(pa, i).applyMatrix4(m.matrixWorld); all.push(v); zmax = Math.max(zmax, v.z); }
    }
    for (const v of all) if (v.z > zmax - 0.075) vbox.expandByPoint(v);
  }
  const vc = vbox.getCenter(V(0, 0, 0));
  q3.position.sub(vc); q3.updateMatrixWorld(true);
  vbox.translate(vc.clone().negate());
  // the inside as it is: dark matte fabric and satin-black plastic, not grey vinyl
  const mats = [...new Set(meshes.map((m) => m.material))];
  for (const mat of mats) {
    if (mat.color) mat.color.multiplyScalar(0.42);
    if (mat.roughness !== undefined) mat.roughness = Math.max(mat.roughness, 0.82);
    if (mat.metalness !== undefined) mat.metalness = 0;
    if (mat.normalScale) mat.normalScale.multiplyScalar(0.45);
    mat.envMapIntensity = 0.12;
    mat.transparent = false;             // (opaque: the page fades it, which is far cheaper than blending it)
  }
  const base = new Map(mats.map((m) => [m, m.color ? m.color.clone() : null]));
  // Only the part in front of your eyes: the strap and the band round the back of your head
  // are hidden by your own head, so anything more than a headset's depth behind its front
  // is cut away (softly), in the model's own coordinates.
  const toModel = { value: new THREE.Matrix4() };
  const cutZ = { value: zmax - 0.105 };
  for (const mat of mats) {
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uToModel = toModel; sh.uniforms.uCutZ = cutZ;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uToModel; varying float vModelZ;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvModelZ = (uToModel * modelMatrix * vec4(transformed, 1.0)).z;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCutZ; varying float vModelZ;')
        .replace('#include <dithering_fragment>', '#include <dithering_fragment>\n if (vModelZ < uCutZ) discard;');
    };
    mat.customProgramCacheKey = () => 'wear-cut';
    mat.needsUpdate = true;
  }
  await pause();

  // its lenses, found on its own surface from the inside (the face side is -z in the model)
  const LENS_Y = -0.022, LENS_R = 0.02;
  const ray = new THREE.Raycaster();
  const fromInside = (x, y) => {
    ray.set(V(x, y, -1), V(0, 0, 1));
    return ray.intersectObjects(meshes, false).map((h) => h.point).filter((p) => p.z > vbox.min.z - 0.03)[0];
  };
  const lensModel = [-0.032, 0.032].map((x) => fromInside(x, LENS_Y) || V(x, LENS_Y, -0.01));

  /* The rig. The headset is turned so its face side looks at your eyes; it hangs from a
     hold above and behind your eyes (where the strap's top band holds it). */
  const hold = new THREE.Group();          // the pivot: rotation.x tips the headset up onto your forehead
  const head = new THREE.Group();          // the headset, placed relative to the pivot
  // turned about its visor's centre so its face side looks at the camera
  const turn = new THREE.Group(); turn.add(q3); turn.rotation.y = Math.PI;
  hold.add(head); head.add(turn); scene.add(hold);
  // where the lenses are once it is turned (x and z mirror)
  const lensLocal = lensModel.map((p) => V(-p.x, p.y, -p.z));
  // the lens glass: holes through to the page (depth like glass, colour and alpha cleared)
  const holeMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: false, blending: THREE.NoBlending, opacity: 0 });
  holeMat.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n gl_FragColor = vec4(0.0);'); };
  for (const p of lensLocal) {
    const g = new THREE.Mesh(new THREE.CircleGeometry(LENS_R * 1.05, 64), holeMat);
    g.position.copy(p).add(V(0, 0, 0.0025));   // just in front of the glass, on your side
    head.add(g);
  }
  const lensMid = lensLocal[0].clone().add(lensLocal[1]).multiplyScalar(0.5);

  // light: a little room light from above, the car's lamps in front of you, and, once the
  // lenses are on, their own blue glow on the cushion around them
  const lampL = new THREE.PointLight(0xcfe3ff, 0.0, 3, 2), lampR = new THREE.PointLight(0xcfe3ff, 0.0, 3, 2);
  lampL.position.set(-0.6, -0.05, -1.4); lampR.position.set(0.6, -0.05, -1.4);
  const sky = new THREE.HemisphereLight(0xdfe6f2, 0x08090c, 0.35);
  const key = new THREE.DirectionalLight(0xffffff, 0.35); key.position.set(0.3, 1, 0.6);
  scene.add(lampL, lampR, sky, key);
  const lensGlow = lensLocal.map((p) => {
    const l = new THREE.PointLight(0x6fa8ff, 0, 0.12, 2);
    l.position.copy(p).add(V(0, 0, 0.012)); head.add(l); return l;
  });
  await renderer.compileAsync(scene, camera);
  await pause();

  let W = 1, H = 1;
  function resize(w, h, dpr) {
    W = Math.max(1, w); H = Math.max(1, h);
    renderer.setPixelRatio(Math.min(dpr, coarse ? 1.75 : 2));
    renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix();
  }

  const tmp = V(0, 0, 0);
  /* vp: 0..1 through the moment. lamps: the headlamps on screen, [x, y] each, in CSS px. */
  function render(vp, lamps) {
    // how far the lenses must be from your eyes for them to sit on the headlamps
    const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2), tanW = tanH * camera.aspect;
    const half = Math.max(8, Math.abs(lamps[1][0] - lamps[0][0]) / 2);
    const lensX = Math.abs(lensLocal[1].x - lensLocal[0].x) / 2;
    const midY = (lamps[0][1] + lamps[1][1]) / 2, midX = (lamps[0][0] + lamps[1][0]) / 2;
    const ny = -(midY / H * 2 - 1), nx = midX / W * 2 - 1;
    const pivot = V(0, 0.07, 0.06);          // the hold: above and a little behind your eyes
    hold.position.copy(pivot);
    if (camera.aspect >= 0.8) {
      // seated: the lenses' midpoint at that distance, on the line through the lamps' midpoint
      const d = lensX / ((half / (W / 2)) * tanW);
      head.position.copy(V(nx * tanW * d, ny * tanH * d, -d)).sub(pivot).sub(lensMid);
    } else {
      // A tall, narrow screen can't hold both lenses and the car: it shows what one eye sees,
      // the right lens in the middle with the whole car in it, the nose bridge at the edge.
      const d = LENS_R / (0.86 * tanW);
      head.position.copy(V(0, ny * tanH * d, -d)).sub(pivot).sub(lensLocal[1]);
    }

    // the swing: from tipped up on your forehead, down over your eyes, settling with a slight give
    const r = seg(vp, 0.0, 0.46);
    const e = 1 - Math.pow(1 - r, 3);
    const give = Math.sin(r * Math.PI) * Math.pow(r, 4) * 0.05;
    hold.rotation.x = 1.75 * (1 - e) - give;
    // a little roll and yaw as it comes down, as hands would, gone once it sits
    hold.rotation.z = 0.06 * (1 - e) * Math.sin(r * 2.2);
    hold.rotation.y = -0.04 * (1 - e);

    // once it is on, your eyes settle a little closer to the lenses (both of them: straight ahead)
    const settle = smooth(seg(vp, 0.56, 0.86));
    hold.updateMatrixWorld(true);
    const toward = head.localToWorld(tmp.copy(camera.aspect >= 0.8 ? lensMid : lensLocal[1]));
    camera.position.set(0, 0, 0).lerp(V(toward.x, toward.y, toward.z + 0.03), settle * 0.55);
    camera.lookAt(camera.position.x, camera.position.y, camera.position.z - 1);
    camera.updateMatrixWorld();

    const lit = smooth(seg(vp, 0.2, 0.45));
    lampL.intensity = lampR.intensity = 0.7 * lit;
    const on = smooth(seg(vp, 0.36, 0.52));
    for (const l of lensGlow) l.intensity = 0.0035 * on;
    // and it goes from view, as a headset does once you are looking through it: the inside
    // sinks into the dark first (your eyes adjust to the bright lenses), then dissolves
    const dark = 1 - 0.9 * smooth(seg(vp, 0.58, 0.8));
    const fade = 1 - smooth(seg(vp, 0.76, 0.93));
    for (const mat of mats) { mat.opacity = fade; const c = base.get(mat); if (c) mat.color.copy(c).multiplyScalar(dark); }
    toModel.value.copy(q3.matrixWorld).invert();
    renderer.render(scene, camera);

    // where each lens is on screen: an ellipse (centre, radii, rotation), for the page to clip to
    head.updateMatrixWorld(true);
    return lensLocal.map((p) => {
      const c = project(head.localToWorld(tmp.copy(p)));
      const a = project(head.localToWorld(tmp.copy(p).add(V(LENS_R, 0, 0))));
      const b = project(head.localToWorld(tmp.copy(p).add(V(0, LENS_R, 0))));
      const ax = a[0] - c[0], ay = a[1] - c[1];
      return { x: c[0], y: c[1], rx: Math.hypot(ax, ay), ry: Math.hypot(b[0] - c[0], b[1] - c[1]), rot: Math.atan2(ay, ax), front: c[2] };
    });
  }
  const P = V(0, 0, 0);
  const project = (w) => { P.copy(w).project(camera); return [(P.x * 0.5 + 0.5) * W, (-P.y * 0.5 + 0.5) * H, P.z < 1]; };
  return { render, resize };
}
