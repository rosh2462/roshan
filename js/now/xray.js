/* Chapter 06's way in: what a VR headset has inside.
 *
 *   taking the headset off: the chapter opens looking out through its lens, the gold dust of
 *   the site's opening still streaming in the glass; the camera backs out of the lens, sees
 *   both lenses from the face side, and swings round to the front: the site's very first
 *   shot, the solid Quest 3 in its studio light (out of the simulation)
 *   a scan sweeps across it, and behind the scan it is an X-ray: the shell
 *   turns to glass and the inside lights up: the main board and its traces,
 *   the chips, the flex cables and the wiring with signals running along
 *   them, the lens modules, the cameras, the battery, the fan              "Inside every VR headset…"
 *   the camera dives into the main chip until its die fills the screen      "…is a chip, smaller than your fingernail."
 *   (and the die is the city of js/now/city.js: now.js cuts to it there)
 *
 * The X-ray is drawn additively, with no depth, the way a real one is: every
 * layer shows through every other, its edges brightest (fresnel), so the
 * shell reads as glass and the parts inside as light. The model is the same
 * Quest 3 the site opens with; everything inside is made here.
 *
 * Like the city it is a pure function of s (0..1), so scrolling back runs it backwards.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { bakeEnvironment } from '../lab/compile.js';
import { unpackModel } from '../opening/unpack.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// the X-ray's two lights: the cold glass of the structure, and the warm gold of power
const COLD = 'vec3(0.32, 0.66, 1.0)';
const GOLD = 'vec3(1.0, 0.72, 0.36)';

const XR_COMMON = `
  uniform float uA, uScan, uT;
  uniform vec3 uScanAx;
  varying vec3 vN, vW;
  // > 0 once the scan has passed (revealed), with a soft edge
  float scanned() { return smoothstep(-0.006, 0.006, uScan - dot(vW, uScanAx)); }
  // the scan's own line of light, where it is now
  float scanLine() { return exp(-abs(uScan - dot(vW, uScanAx)) * 160.0); }`;
const XR_VS = `
  varying vec3 vN, vW;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;

function xrayMaterial({ color = COLD, fill = 0.05, rim = 0.9, power = 2.4, extra = '', uniforms = {} }) {
  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: XR_VS,
    fragmentShader: `${XR_COMMON}
      ${extra.includes('uniform') ? '' : ''}
      void main() {
        vec3 n = normalize(vN), v = normalize(cameraPosition - vW);
        float f = pow(1.0 - abs(dot(n, v)), ${power.toFixed(2)});
        float s = scanned();
        // faint horizontal scan rows, like a real X-ray screen
        float rows = 0.86 + 0.14 * sin(vW.y * 2400.0);
        vec3 c = ${color} * (${fill.toFixed(3)} + ${rim.toFixed(3)} * f) * rows;
        ${extra}
        c *= s * uA;
        c += ${COLD} * scanLine() * 0.6 * uA * (0.3 + f);
        gl_FragColor = vec4(c, 1.0);
      }`,
    transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
}

export async function buildXray({ quest, renderer, pause, coarse }) {
  const group = new THREE.Group();
  const U = { uA: { value: 0 }, uScan: { value: -1 }, uT: { value: 0 }, uScanAx: { value: V(1, 0.18, 0.1).normalize() } };

  /* ---------------- the headset: the same model the site opens with, centred on its visor ---------------- */
  const glb = unpackModel(quest); await pause();
  const q3 = await new Promise((res, rej) => new GLTFLoader().parse(glb, '', (g) => res(g.scene), rej));
  await pause();
  q3.updateMatrixWorld(true);
  const meshes = [];
  q3.traverse((o) => { if (o.isMesh) meshes.push(o); });
  const box = new THREE.Box3().setFromObject(q3);
  const c0 = box.getCenter(V(0, 0, 0));
  q3.position.sub(c0); q3.updateMatrixWorld(true);
  box.translate(c0.clone().negate());
  const size = box.getSize(V(0, 0, 0));
  // the front body (the visor) is the part nearest the front: the board, the chips, the battery live there
  let zFront = -1e9;
  for (const m of meshes) {
    const pa = m.geometry.attributes.position;
    for (let i = 0; i < pa.count; i += 7) zFront = Math.max(zFront, V(0, 0, 0).fromBufferAttribute(pa, i).applyMatrix4(m.matrixWorld).z);
  }
  // the front body alone (the visor, without the strap): where the inside is laid out
  const vb = new THREE.Box3();
  for (const m of meshes) {
    const pa = m.geometry.attributes.position;
    for (let i = 0; i < pa.count; i += 3) { const v = V(0, 0, 0).fromBufferAttribute(pa, i).applyMatrix4(m.matrixWorld); if (v.z > zFront - 0.075) vb.expandByPoint(v); }
  }
  const VC = vb.getCenter(V(0, 0, 0)), VS = vb.getSize(V(0, 0, 0));
  await pause();

  // the shell, as glass: only its edges show, faintly, so the inside reads through it
  const A = (v = 0) => ({ value: v });
  const shellU = { ...U, uA: A() }, partU = { ...U, uA: A() }, boardU = { ...U, uA: A() };
  const shellMat = xrayMaterial({ color: COLD, fill: 0.0, rim: 0.22, power: 3.2, uniforms: shellU });
  const shell = new THREE.Group();
  for (const m of meshes) {
    const g = m.geometry.clone(); g.applyMatrix4(m.matrixWorld);
    if (!g.attributes.normal) g.computeVertexNormals();
    shell.add(new THREE.Mesh(g, shellMat));
  }
  shell.renderOrder = 1;
  group.add(shell);

  /* ---------------- the headset as it was first seen: solid, in its studio light ----------------
   * Its own materials, lit as the site's opening lit it. The scan takes it away (a fine grain of
   * it at a time, a cold seam of light where the scan is), leaving its X-ray. */
  await pause(true);
  const envTex = await bakeEnvironment(renderer, new RoomEnvironment(), 0.04);
  await pause();
  const seenMat = new Set();
  for (const m of meshes) {
    const mat = m.material; if (seenMat.has(mat)) continue; seenMat.add(mat);
    mat.envMap = envTex; mat.envMapIntensity = 0.12;
    if (mat.roughness !== undefined) mat.roughness = Math.max(mat.roughness, 0.42);
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uScan = U.uScan; sh.uniforms.uScanAx = U.uScanAx;
      sh.vertexShader = sh.vertexShader.replace('void main() {', 'varying vec3 vScW;\nvoid main() {')
        .replace('#include <project_vertex>', '#include <project_vertex>\n  vScW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('void main() {', `uniform float uScan; uniform vec3 uScanAx; varying vec3 vScW;
        void main() {
          float scS = (uScan - dot(vScW, uScanAx)) / 0.008;
          float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          if (grain < clamp(scS * 0.5 + 0.5, 0.0, 1.0)) discard;`)
        .replace('#include <dithering_fragment>', `#include <dithering_fragment>
          gl_FragColor.rgb += ${COLD} * 0.9 * exp(-abs(scS) * 0.6);`);
    };
    mat.customProgramCacheKey = () => 'now-xray-solid';
  }
  group.add(q3);
  // the opening's lights, where they stood for its first shot (the headset turned 0.42 to its left)
  const REST = 0.42, rot = (v) => v.applyAxisAngle(V(0, 1, 0), -REST);
  const lights = new THREE.Group(); group.add(lights);
  const key = new THREE.SpotLight(0xfff1e2, 1.15, 4, 0.55, 1, 1.4);
  key.position.copy(rot(V(Math.sin(-0.62) * 0.85, 0.55, Math.cos(-0.62) * 0.85))); key.target.position.set(0, -0.02, 0);
  lights.add(key, key.target);
  for (const [c, at, k] of [[0xffffff, V(0.05, 0.62, 0.42), 0.09], [0xdbe6ff, V(-0.55, 0.25, -0.45), 0.26], [0xdbe6ff, V(0.55, 0.25, -0.45), 0.26]]) {
    const l = new THREE.DirectionalLight(c, k); l.position.copy(rot(at)); l.target.position.set(0, 0.02, 0); lights.add(l, l.target);
  }
  lights.add(new THREE.HemisphereLight(0xdfe6f0, 0x16140f, 0.04));

  /* the lenses, from the face side: dark glass, and in it the opening's stream of gold dust,
     still rushing out of the middle, as you take it off */
  await pause(true);
  const LY = VC.y - 0.022;
  const ray = new THREE.Raycaster();
  const lensPins = [];
  for (const x of [-0.032, 0.032]) {   // (a frame each: every ray is tried on the whole model)
    ray.set(V(VC.x + x, LY, -1), V(0, 0, 1));
    lensPins.push(ray.intersectObjects(meshes, false).map((h) => h.point).filter((q) => q.z > vb.min.z - 0.03)[0] || V(VC.x + x, LY, vb.min.z + 0.01));
    await pause();
  }
  const lensU = { uK: { value: 1 }, uT: U.uT, uScan: U.uScan, uScanAx: U.uScanAx };
  const lensMat = new THREE.ShaderMaterial({
    uniforms: lensU,
    vertexShader: 'varying vec2 vUv; varying vec3 vW; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform float uK, uT, uScan; uniform vec3 uScanAx; varying vec2 vUv; varying vec3 vW;
      float h21(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
      void main() {
        if (uScan - dot(vW, uScanAx) > 0.0) discard;
        vec2 d = vUv - 0.5; float r = length(d) * 2.0, a = atan(d.y, d.x) / 6.2831853 + 0.5;
        vec3 c = vec3(0.010, 0.012, 0.016) + vec3(0.05, 0.06, 0.07) * smoothstep(0.8, 1.0, r);
        // dust in rings that run outwards (in log radius: slow in the middle, rushing at the rim)
        float lr = log(max(r, 0.015)) * 6.0 - uT * 3.0;
        vec2 cell = vec2(floor(a * 110.0), floor(lr));
        float h = h21(cell);
        vec2 f = vec2(fract(a * 110.0), fract(lr)) - 0.5 - (vec2(h21(cell + 7.1), h21(cell + 3.3)) - 0.5) * 0.5;
        float dust = step(0.62, h) * exp(-dot(f, f) * 70.0) * smoothstep(0.03, 0.3, r) * (0.5 + 0.5 * h21(cell + 1.7));
        c += vec3(1.0, 0.76, 0.48) * dust * 2.4 * uK;
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
  const lenses = new THREE.Group(); group.add(lenses);
  for (const pin of lensPins) {
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.02, 64), lensMat);
    disc.position.copy(pin).add(V(0, 0, -0.004)); disc.rotation.y = Math.PI; lenses.add(disc);
  }
  await pause();

  /* ---------------- the inside ---------------- */
  const W = VS.x, H = VS.y;
  const zBoard = zFront - 0.016;         // the main board stands just behind the front face
  // laid out round the visor's centre (the shaders work in the room, hence OX, OY)
  const inside = new THREE.Group(); inside.renderOrder = 2; inside.position.set(VC.x, VC.y, 0); group.add(inside);
  const OX = VC.x, OY = VC.y;
  const part = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.frustumCulled = false; inside.add(m); return m;
  };

  // the main board: its traces drawn in the shader, a fine circuit in the cold light, carrying gold signals
  const boardW = W * 0.5, boardH = H * 0.46;
  const boardMat = xrayMaterial({
    color: COLD, fill: 0.025, rim: 0.2, power: 1.5, uniforms: boardU,
    extra: `
        // traces: in each cell of a fine grid, a run along x or along y (or nothing), with vias at the ends
        vec2 uv = vW.xy / 0.0016;
        vec2 cell = floor(uv), fc = fract(uv);
        float h = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
        float hx = step(0.5, h) * step(h, 0.82), hy = step(0.82, h);
        float lx = hx * (1.0 - smoothstep(0.06, 0.14, abs(fc.y - 0.5)));
        float ly = hy * (1.0 - smoothstep(0.06, 0.14, abs(fc.x - 0.5)));
        float via = step(0.93, fract(h * 17.0)) * (1.0 - smoothstep(0.12, 0.22, length(fc - 0.5)));
        float trace = max(max(lx, ly), via);
        // signals: pulses of gold running along the traces, towards the main chip
        float run = fract(length(vW.xy - vec2(${OX.toFixed(4)}, ${(OY + H * 0.05).toFixed(4)})) * 60.0 - uT * 0.9 + h * 0.3);
        float pulse = pow(run, 14.0) * step(0.35, h);
        c += ${COLD} * trace * 0.3 + ${GOLD} * trace * pulse * 1.6;
        // the board's edge is soft: it reads as a board inside, never as a card in front
        vec2 e = (vW.xy - vec2(${OX.toFixed(4)}, ${(OY + H * 0.04).toFixed(4)})) / vec2(${(boardW * 0.5).toFixed(5)}, ${(boardH * 0.5).toFixed(5)});
        c *= 1.0 - smoothstep(0.7, 1.0, max(abs(e.x), abs(e.y)));`,
  });
  part(new THREE.PlaneGeometry(boardW, boardH), boardMat, 0, H * 0.04, zBoard);

  // the chips on it: the main one (a gold edge, a bright die), memory beside it, a few small ones
  const chipMat = xrayMaterial({ color: COLD, fill: 0.07, rim: 0.5, power: 1.6, uniforms: partU });
  const SOC = V(0, H * 0.05, zBoard + 0.0012);
  const socS = Math.min(boardW, boardH) * 0.26;
  const dieMat = xrayMaterial({
    color: GOLD, fill: 0.05, rim: 0.4, power: 1.4, uniforms: U,
    extra: `
        // the die: a grid of blocks with a gold ring of contacts round it, like the city's chip from above
        vec2 d = (vW.xy - vec2(${(OX + SOC.x).toFixed(4)}, ${(OY + SOC.y).toFixed(4)})) / ${(socS * 0.5).toFixed(5)};
        float ring = step(0.82, max(abs(d.x), abs(d.y))) * step(max(abs(d.x), abs(d.y)), 0.97);
        float pads = ring * step(0.45, fract((abs(d.x) > abs(d.y) ? d.y : d.x) * 9.0));
        vec2 g = fract(d * 5.5);
        float blocks = step(max(abs(d.x), abs(d.y)), 0.74) * step(0.12, g.x) * step(g.x, 0.88) * step(0.12, g.y) * step(g.y, 0.88);
        float lit = fract(sin(dot(floor(d * 22.0), vec2(41.3, 17.7))) * 9137.0);
        c += ${GOLD} * (pads * 0.9 + blocks * step(0.86, lit) * 0.9) + ${COLD} * blocks * 0.06;`,
  });
  part(new THREE.BoxGeometry(socS, socS, 0.0016), chipMat, SOC.x, SOC.y, SOC.z);
  const die = part(new THREE.PlaneGeometry(socS * 0.92, socS * 0.92), dieMat, SOC.x, SOC.y, SOC.z + 0.0009);
  for (let i = 0; i < 2; i++) part(new THREE.BoxGeometry(socS * 0.55, socS * 0.85, 0.0012), chipMat, SOC.x + (i ? 1 : -1) * socS * 0.95, SOC.y, SOC.z);
  for (let i = 0; i < 10; i++) {
    const w = socS * (0.15 + rand(i * 3.1) * 0.25);
    part(new THREE.BoxGeometry(w, w * (0.6 + rand(i * 4.3)), 0.0008), chipMat,
      (rand(i * 1.3) - 0.5) * boardW * 0.86, H * 0.04 + (rand(i * 2.7) - 0.5) * boardH * 0.8, zBoard + 0.0006);
  }

  // the cameras on the front, and the lens modules behind (rings of glass)
  const ringMat = xrayMaterial({ color: COLD, fill: 0.02, rim: 0.6, power: 2.0, uniforms: partU });
  for (const [x, y] of [[-W * 0.36, H * 0.18], [W * 0.36, H * 0.18], [-W * 0.3, -H * 0.2], [W * 0.3, -H * 0.2]]) {
    part(new THREE.CylinderGeometry(0.0045, 0.0045, 0.006, 24, 1, true), ringMat, x, y, zFront - 0.004, Math.PI / 2);
  }
  const zLens = zFront - 0.05;
  for (const x of [-0.032, 0.032]) {
    part(new THREE.TorusGeometry(0.02, 0.0016, 10, 48), ringMat, x, -H * 0.12, zLens);
    part(new THREE.CylinderGeometry(0.019, 0.019, 0.012, 40, 1, true), ringMat, x, -H * 0.12, zLens + 0.006, Math.PI / 2);
  }

  // the battery, low in the front body: cells in a pack
  const cellMat = xrayMaterial({ color: COLD, fill: 0.04, rim: 0.45, power: 1.8, uniforms: partU });
  for (let i = 0; i < 2; i++) part(new THREE.CylinderGeometry(0.009, 0.009, W * 0.28, 24), cellMat, (i ? 1 : -1) * W * 0.16, -H * 0.3, zBoard - 0.012, 0, 0, Math.PI / 2);

  // the fan, high in the middle: a ring and its blades
  const fan = new THREE.Group(); fan.position.set(0, H * 0.3, zBoard - 0.01); inside.add(fan);
  fan.add(new THREE.Mesh(new THREE.TorusGeometry(0.011, 0.0008, 8, 40), ringMat));
  for (let i = 0; i < 9; i++) {
    const b = new THREE.Mesh(new THREE.PlaneGeometry(0.0085, 0.0028), cellMat);
    b.rotation.z = (i / 9) * Math.PI * 2; b.position.set(Math.cos(b.rotation.z) * 0.0055, Math.sin(b.rotation.z) * 0.0055, 0); b.rotation.y = 0.5;
    fan.add(b);
  }
  fan.traverse((o) => { o.frustumCulled = false; });

  // the wiring: flex cables and wires from the board to everything, signals running along them in gold
  const wireMat = new THREE.ShaderMaterial({
    uniforms: partU,
    vertexShader: `varying vec2 vUv; varying vec3 vW, vN;
      void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `${XR_COMMON} varying vec2 vUv;
      void main() {
        vec3 n = normalize(vN), v = normalize(cameraPosition - vW);
        float f = pow(1.0 - abs(dot(n, v)), 1.5);
        float pulse = pow(fract(vUv.x * 3.0 - uT * 0.55), 10.0);
        vec3 c = ${COLD} * (0.08 + 0.35 * f) + ${GOLD} * pulse * 2.0;
        c *= scanned() * uA;
        gl_FragColor = vec4(c, 1.0);
      }`,
    transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const ends = [
    [V(-W * 0.36, H * 0.18, zFront - 0.007), V(-boardW * 0.3, H * 0.1, zBoard)],
    [V(W * 0.36, H * 0.18, zFront - 0.007), V(boardW * 0.3, H * 0.1, zBoard)],
    [V(-W * 0.3, -H * 0.2, zFront - 0.007), V(-boardW * 0.25, -H * 0.12, zBoard)],
    [V(W * 0.3, -H * 0.2, zFront - 0.007), V(boardW * 0.25, -H * 0.12, zBoard)],
    [V(-0.032, -H * 0.12, zLens + 0.012), V(-socS * 1.2, SOC.y - socS, zBoard)],
    [V(0.032, -H * 0.12, zLens + 0.012), V(socS * 1.2, SOC.y - socS, zBoard)],
    [V(-W * 0.16, -H * 0.3, zBoard - 0.012), V(-boardW * 0.1, -boardH * 0.4, zBoard)],
    [V(W * 0.16, -H * 0.3, zBoard - 0.012), V(boardW * 0.1, -boardH * 0.4, zBoard)],
    [V(0, H * 0.3, zBoard - 0.01), V(0, boardH * 0.45, zBoard)],
    // back along the strap arms, to the speakers
    [V(box.min.x + 0.01 - OX, 0, box.min.z + size.z * 0.3), V(-boardW * 0.48, 0, zBoard)],
    [V(box.max.x - 0.01 - OX, 0, box.min.z + size.z * 0.3), V(boardW * 0.48, 0, zBoard)],
  ];
  ends.forEach(([a, b], i) => {
    const mid = a.clone().lerp(b, 0.5).add(V((rand(i * 7.1) - 0.5) * 0.02, (rand(i * 8.3) - 0.5) * 0.02, -0.006));
    const curve = new THREE.CatmullRomCurve3([a, a.clone().lerp(mid, 0.5).add(V(0, 0, -0.003)), mid, b]);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, i < 9 ? 0.0007 : 0.0011, 6, false), wireMat);
    tube.frustumCulled = false; tube.renderOrder = 3; inside.add(tube);
  });
  await pause();

  /* ---------------- the clock ---------------- */
  // the scan crosses the headset along its axis, from one side to the other
  const scanFrom = -size.x * 0.62, scanTo = size.x * 0.62;
  function update(s, T) {
    U.uT.value = T;
    // the stream in the lens goes as you back out of it
    lensU.uK.value = 1 - smooth(seg(s, 0.05, 0.2));
    const scan = seg(s, 0.38, 0.56);
    U.uScan.value = scan <= 0 ? -1 : lerp(scanFrom, scanTo, ease(scan));
    q3.visible = lenses.visible = lights.visible = scan < 1;
    // (the die stays lit to the very end: the city, framed the same, takes over from it: js/now/city.js)
    const a = smooth(seg(s, 0.38, 0.44));
    U.uA.value = a;
    // diving in, the glass and then the parts round the chip fall away, so it never whites out
    shellU.uA.value = a * (1 - smooth(seg(s, 0.62, 0.78)));
    partU.uA.value = a * (1 - smooth(seg(s, 0.74, 0.9)));
    boardU.uA.value = a * (1 - smooth(seg(s, 0.86, 0.99)));
    shell.visible = inside.visible = U.uA.value > 0.002;
    fan.rotation.z = T * 3.0;
  }

  /* ---------------- the camera ----------------
   * Out of the lens, back from the face side, and round to the front (one smooth path, at an
   * even pace along it); a moment on the site's first shot; out a little for the X-ray, turning
   * slowly; then into the main chip. */
  const tgt = V(0, 0, 0), dir = V(0, 0, 0), SOCW = SOC.clone().add(V(OX, OY, 0)), look = V(0, 0, 0);
  const eye = lensPins[1], RT = V(0, -0.006, 0);
  let path = null, pathKey = '';
  function makePath(narrow, restR) {
    const VIEW = narrow ? 0.17 : 0.12;
    const zb = -(eye.z - VIEW);
    const pts = [V(eye.x, LY, eye.z - 0.016), V(VC.x * 0.5, LY, eye.z - VIEW)];
    for (let k = 1; k <= 6; k++) {
      // (wide round the side, so the strap never passes through the camera)
      const t = k / 6, az = Math.PI + (Math.PI - REST) * smooth(t), r = lerp(zb, restR, smooth(t)) + 0.16 * Math.sin(Math.PI * t);
      pts.push(V(Math.sin(az) * r, lerp(LY, 0.03, smooth(t)), Math.cos(az) * r));
    }
    const c = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
    c.arcLengthDivisions = 600; c.updateArcLengths();
    return { c };
  }
  function cameraAt(s, cam, fov, aspect) {
    const narrow = aspect < 1;
    const halfV = Math.tan(THREE.MathUtils.degToRad(fov) / 2), halfH = halfV * aspect;
    // (its resting place in front of the headset: further back where the window is narrower than a
    // phone, an iPad's slide-over say, so the headset still fits across it)
    const rest = narrow ? Math.max(0.62, 0.1212 / (halfH * 0.96) + 0.0334) : 0.44;
    const key = `${narrow}|${rest.toFixed(2)}`;
    if (key !== pathKey) { pathKey = key; path = makePath(narrow, rest); }
    let dive = 0;
    if (s < 0.34) {
      // taking it off: slowly out of the lens, faster round the side, settling on the front
      const u = ease(seg(s, 0.0, 0.34));
      cam.position.copy(path.c.getPointAt(u));
      const k = smooth(seg(u, 0.1, 0.8));
      look.set(lerp(eye.x, RT.x, k), lerp(LY, RT.y, k), lerp(eye.z + 0.3, RT.z, k));
      // (towards the end, a slow drift as in the opening's first shot)
      cam.up.set(0, 1, 0); cam.lookAt(look);
      cam.near = 0.0015; cam.far = 20;
      return { dive };
    }
    // fit the whole headset across the screen for the X-ray (narrow screens stand further back)
    const fitD = Math.max((size.x * 0.62) / halfH, (size.y * 0.8) / halfV) + size.z * 0.5;
    const near = narrow ? 1.45 : 1;
    const end = path.c.getPointAt(1);
    const dR = end.distanceTo(RT), azR = Math.atan2(end.x - RT.x, end.z - RT.z), elR = Math.asin((end.y - RT.y) / dR);
    const k = smooth(seg(s, 0.38, 0.56));
    dive = seg(s, 0.6, 1.0);
    const d0 = lerp(dR, fitD * 0.64 * near, k);
    // the dive: an even fall in log distance, so it speeds up as it nears, and ends inside the die
    const dEnd = socS * 0.42 / halfV + 0.0009;   // (from the die's own face)
    const dist = Math.exp(lerp(Math.log(d0), Math.log(dEnd), ease(dive)));
    const az = lerp(azR, -0.28, k) * (1 - ease(dive));
    const el = lerp(elR, 0.12, k) * (1 - ease(dive));
    tgt.copy(RT).lerp(VC, k).lerp(SOCW, ease(seg(s, 0.5, 0.9)));
    dir.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
    cam.position.copy(tgt).addScaledVector(dir, dist);
    cam.up.set(0, 1, 0); cam.lookAt(tgt);
    cam.near = Math.max(0.0002, dist * 0.02); cam.far = dist * 20 + 1;
    return { dive };
  }
  const brightAt = (s) => clamp(0.35 + 0.3 * smooth(seg(s, 0.38, 0.5)) + 0.4 * smooth(seg(s, 0.8, 0.95)));
  // the glow: the opening's soft one on the solid headset, the X-ray's wider one once it is light
  const glowAt = (s) => { const k = smooth(seg(s, 0.38, 0.5)); return [lerp(0.34, 0.7, k), lerp(0.3, 0.55, k), lerp(0.9, 0.42, k)]; };
  function showAll() { q3.visible = lenses.visible = lights.visible = shell.visible = inside.visible = true; }
  return { group, update, cameraAt, brightAt, glowAt, showAll, die };
}
