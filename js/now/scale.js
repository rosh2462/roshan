/* The world at every size, for the pull-out (js/now/inside.js drives it).
 * Units are micrometres (µm). From the bottom up, all centred on one spot:
 *   switches (fins and gates, ~2 µm)  · a virus resting on them
 *   copper wiring (~60 µm)            · a red blood cell
 *   upper wiring (~0.8 mm)            · a human hair
 *   one chip (10 mm)                  · a grain of salt
 *   its neighbours, the wafer (300 mm)· a coin
 * Each coarser level has an opening over the finer one, so the camera can
 * travel through them all in one move. Each object for scale gathers itself
 * out of points as the camera arrives. The wafer carries the slip (a red ring
 * spreading from this chip) and the second try (a gold one).
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const rand = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export async function buildScaleWorld({ renderer, pause, coarse, maxAniso }) {
  const group = new THREE.Group(); group.visible = false;
  const TS = coarse ? 2048 : 4096;

  /* light: a dark room, one big softbox, a strip; what the metal and silicon reflect */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene(); envScene.background = new THREE.Color(0x010101);
  const soft = (c, k, x, y, z, w, h) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { c: { value: new THREE.Color(c).multiplyScalar(k) } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 c; varying vec2 vUv; void main(){ vec2 e = smoothstep(0.0, 0.18, vUv) * smoothstep(1.0, 0.82, vUv); gl_FragColor = vec4(c * e.x * e.y, 1.0); }' }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); envScene.add(m);
  };
  soft(0xfff3e6, 3.0, -1.4, 2.6, -1.6, 2.2, 1.4); soft(0xdfe9ff, 1.6, 2.4, 1.6, 1.0, 0.4, 2.4); soft(0x8fa6c8, 0.45, 0, 3, 2, 4, 2);
  const env = pmrem.fromScene(envScene, 0.0).texture;
  pmrem.dispose(); envScene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  const hemi = new THREE.HemisphereLight(0xe8eef8, 0x202024, 0.9);
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-0.6, 1, 0.4);
  group.add(hemi, key);
  const grey = (c, r = 0.55, m = 0.2) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, envMap: env, envMapIntensity: 0.6 });
  const canvasTex = (n, draw, srgb = true) => { const c = document.createElement('canvas'); c.width = c.height = n; draw(c.getContext('2d'), n); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso; return t; };
  const U = new THREE.Matrix4(), Q = new THREE.Quaternion();
  const unit = new THREE.BoxGeometry(1, 1, 1);
  const boxes = (list, mat) => { const m = new THREE.InstancedMesh(unit, mat, list.length); list.forEach(([x, y, z, sx, sy, sz], i) => m.setMatrixAt(i, U.compose(V(x, y, z), Q, V(sx, sy, sz)))); return m; };
  const frameBed = (A, hole, y, h, mat) => {
    const g = new THREE.Group(), w = A - hole;
    for (const [x, z, sx, sz] of [[0, (hole + A) / 2, 2 * A, w], [0, -(hole + A) / 2, 2 * A, w], [(hole + A) / 2, 0, w, 2 * hole], [-(hole + A) / 2, 0, w, 2 * hole]]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(sx, h, sz), mat); m.position.set(x, y, z); g.add(m);
    }
    return g;
  };

  /* the things for scale gather out of points: each gets a cloud sampled from its own surface */
  const NPO = coarse ? 1600 : 2800;
  const gatherers = [];
  function gather(mesh, spread, color = 0xdfe8ff) {
    const s = new MeshSurfaceSampler(mesh).build();
    const pos = new Float32Array(NPO * 3), dir = new Float32Array(NPO * 3), r = new Float32Array(NPO), p = V(0, 0, 0), n = V(0, 0, 0);
    for (let i = 0; i < NPO; i++) {
      s.sample(p, n); pos.set([p.x, p.y, p.z], i * 3);
      const d = V(rand(i * 3.1) - 0.5, rand(i * 5.7) - 0.2, rand(i * 7.3) - 0.5).normalize().multiplyScalar(spread * (0.4 + rand(i * 9.1)));
      dir.set([d.x, d.y, d.z], i * 3); r[i] = rand(i * 11.3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aD', new THREE.BufferAttribute(dir, 3)); g.setAttribute('aR', new THREE.BufferAttribute(r, 1));
    const u = { uK: { value: 0 }, uA: { value: 0 }, uT: { value: 0 }, uPx: { value: 2.2 }, uC: { value: new THREE.Color(color) } };
    const pts = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec3 aD; attribute float aR; uniform float uK, uA, uT, uPx; varying float vA;
        void main() {
          float k = clamp(uK * 1.5 - aR * 0.5, 0.0, 1.0); float e = 1.0 - (1.0 - k) * (1.0 - k) * (1.0 - k);
          vec3 sw = vec3(sin(aR * 40.0 + uT), cos(aR * 23.0 + uT * 0.8), sin(aR * 17.0 - uT * 0.6)) * 0.12;
          vec3 p = position + (aD + length(aD) * sw) * (1.0 - e);
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          vA = uA * (0.35 + 0.65 * (1.0 - e * e)) * smoothstep(0.0, 0.15, k + 0.15);
          gl_PointSize = uPx * (1.0 + 1.2 * (1.0 - e));
        }`,
      fragmentShader: `uniform vec3 uC; varying float vA;
        void main() { vec2 d = gl_PointCoord - 0.5; float a = vA * exp(-dot(d, d) * 14.0); if (a < 0.004) discard; gl_FragColor = vec4(uC * a, 1.0); }`,
    }));
    pts.frustumCulled = false; mesh.add(pts);
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const m of mats) { m.transparent = true; m.opacity = 0; }
    const it = { mesh, pts, u, mats };
    gatherers.push(it); return it;
  }
  // k: 0 scattered → 1 whole. The points arrive, then the solid shows through them.
  function setGather(it, k, T) {
    it.u.uK.value = k; it.u.uT.value = T; it.u.uA.value = k > 0 ? 1 - smooth(seg(k, 0.7, 1)) : 0;
    const o = smooth(seg(k, 0.45, 0.95));
    for (const m of it.mats) { m.opacity = o; m.depthWrite = o > 0.98; }
    it.mesh.visible = k > 0.001; it.pts.visible = it.u.uA.value > 0.002;
  }

  /* ---------- 1 · switches: fins and gates, a virus on top ---------- */
  const L0 = new THREE.Group(); group.add(L0);
  {
    const A = 1.6, fins = [], gates = [];
    for (let z = -A; z <= A; z += 0.032) fins.push([0, 0.025, z, 2 * A, 0.05, 0.008]);
    for (let x = -A; x <= A; x += 0.054) gates.push([x, 0.045, 0, 0.016, 0.09, 2 * A]);
    const base = new THREE.Mesh(new THREE.BoxGeometry(2 * A + 0.2, 0.02, 2 * A + 0.2), grey(0x8a8a8a)); base.position.y = -0.01;
    L0.add(base, boxes(fins, grey(0xb0b0b0, 0.5)), boxes(gates, grey(0xd8d8d8, 0.4)));
  }
  const virus = (() => {
    const parts = [new THREE.IcosahedronGeometry(0.05, 3)];
    for (let i = 0; i < 70; i++) {
      const d = V(rand(i) - 0.5, rand(i + 7) - 0.5, rand(i + 13) - 0.5).normalize(), s = new THREE.CylinderGeometry(0.004, 0.0025, 0.022, 5);
      s.translate(0, 0.06, 0); s.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d)); parts.push(s);
    }
    const geo = mergeGeometries(parts.map((g) => { for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k); return g.index ? g.toNonIndexed() : g; }));
    const m = new THREE.Mesh(geo, grey(0xeeeeee, 0.6)); m.position.set(0.16, 0.16, 0.1); L0.add(m);
    return gather(m, 0.35);
  })();
  await pause();

  /* ---------- 2 · copper wiring; a red blood cell ---------- */
  const L1 = new THREE.Group(); group.add(L1);
  {
    const A = 30, hole = 1.7, a = [], b = [];
    for (let z = -A, n = 0; z <= A; z += 0.22, n++) { let x = -A; while (x < A) { const len = 0.6 + rand(n * 13 + x) * 4; if (!(Math.abs(z) < hole && Math.abs(x + len / 2) < hole + len / 2) && rand(n + x * 3) > 0.12) a.push([x + len / 2, 0.16, z, len, 0.1, 0.1]); x += len + 0.25; } }
    for (let x = -A, n = 0; x <= A; x += 0.44, n++) { let z = -A; while (z < A) { const len = 1 + rand(n * 7 + z) * 6; if (!(Math.abs(x) < hole && Math.abs(z + len / 2) < hole + len / 2) && rand(n * 3 + z) > 0.2) b.push([x, 0.34, z + len / 2, 0.2, 0.16, len]); z += len + 0.4; } }
    L1.add(frameBed(A, hole, 0.06, 0.08, grey(0x5c5c5c)), boxes(a, grey(0xc9a070, 0.35, 0.8)), boxes(b, grey(0xd5ae80, 0.32, 0.8)));
  }
  const rbc = (() => {
    const pts = [], Rr = 3.75;
    for (let i = 0; i <= 40; i++) { const r = (i / 40) * Rr, u = (r / Rr) ** 2; pts.push(new THREE.Vector2(r, Math.sqrt(Math.max(0, 1 - u)) * (0.81 + 7.83 * u - 4.39 * u * u) * 0.31 + 0.02)); }
    for (let i = 40; i >= 0; i--) pts.push(new THREE.Vector2(pts[i].x, -pts[i].y));
    const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 64), new THREE.MeshStandardMaterial({ color: 0xc23a2e, roughness: 0.55, envMap: env, envMapIntensity: 0.5 }));
    m.position.set(4.2, 2.6, -1.8); m.rotation.set(0.5, 0, 0.3); L1.add(m);
    return gather(m, 9);
  })();
  await pause();

  /* ---------- 3 · upper wiring; a human hair ---------- */
  const L2 = new THREE.Group(); group.add(L2);
  const L2mats = [];
  {
    const A = 420, hole = 31, a = [];
    for (let x = -A, n = 0; x <= A; x += 4.5, n++) { let z = -A; while (z < A) { const len = 20 + rand(n * 7 + z) * 120; if (!(Math.abs(x) < hole && Math.abs(z + len / 2) < hole + len / 2)) a.push([x, 1.2, z + len / 2, 2.2, 1.4, len]); z += len + 6; } }
    const bm = grey(0x4a4a4a), wm = grey(0xcda57a, 0.35, 0.8); L2mats.push(bm, wm);
    L2.add(frameBed(A, hole, 0.25, 0.5, bm), boxes(a, wm));
  }
  const hair = (() => {
    const cut = canvasTex(1024, (g, n) => {
      g.fillStyle = '#6a6460'; g.fillRect(0, 0, n, n);
      for (let y = -20; y < n + 20; y += 26) for (let x = -40; x < n; x += 90 + (y % 7) * 6) {
        g.strokeStyle = 'rgba(235,230,225,.55)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y + 12); g.quadraticCurveTo(x + 45, y - 8 + (x % 5), x + 110, y + 10); g.stroke();
        g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(x, y + 13, 110, 10);
      }
    });
    cut.wrapS = cut.wrapT = THREE.RepeatWrapping; cut.repeat.set(1, 6);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(37.5, 37.5, 1400, 96, 1), new THREE.MeshStandardMaterial({ color: 0xffffff, map: cut, bumpMap: cut, bumpScale: 3, roughness: 0.5, envMap: env, envMapIntensity: 0.5 }));
    m.rotation.set(Math.PI / 2, 0, 0.28); m.position.set(-95, 40, 0); group.add(m);
    return gather(m, 160);
  })();
  await pause();

  /* ---------- 4 · one chip, drawn the way a die photograph looks; its neighbours ---------- */
  const PAL = ['#7d7358', '#6c7462', '#606a78', '#73667a', '#857a60', '#5f6e6c', '#776a58', '#565e6c', '#8a7e64', '#685e70'];
  function drawDie(g, n, seedIn) {
    let seed = seedIn; const rr = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    g.fillStyle = '#23262c'; g.fillRect(0, 0, n, n);
    const fill = (x, y, w, h, depth) => {
      if (depth < 6 && w * h > n * n * 0.0005 && rr() < 0.88) {
        const vert = w > h ? rr() < 0.75 : rr() < 0.25, f = 0.3 + rr() * 0.4, gap = n * 0.003;
        if (vert) { fill(x, y, w * f - gap, h, depth + 1); fill(x + w * f + gap, y, w * (1 - f) - gap, h, depth + 1); }
        else { fill(x, y, w, h * f - gap, depth + 1); fill(x, y + h * f + gap, w, h * (1 - f) - gap, depth + 1); }
        return;
      }
      g.fillStyle = PAL[Math.floor(rr() * PAL.length)]; g.fillRect(x, y, w, h);
      const kind = Math.floor(rr() * 4), p = Math.max(1, n / 2048) * (2 + Math.floor(rr() * 3));
      g.fillStyle = 'rgba(0,0,0,.3)';
      if (kind === 0) for (let yy = y; yy < y + h; yy += p * 2) g.fillRect(x, yy, w, p);
      if (kind === 1) for (let xx = x; xx < x + w; xx += p * 2) g.fillRect(xx, y, p, h);
      if (kind === 2) for (let yy = y; yy < y + h; yy += p * 3) for (let xx = x; xx < x + w; xx += p * 3) g.fillRect(xx, yy, p * 1.5, p * 1.5);
      if (kind === 3) for (let yy = y; yy < y + h; yy += p * 2.5) { let xx = x; while (xx < x + w) { const l = p * (1 + rr() * 6); if (rr() < 0.7) g.fillRect(xx, yy, Math.min(l, x + w - xx), p * 1.2); xx += l + p; } }
      // grain, so it reads as a photograph rather than flat paint
      g.fillStyle = 'rgba(255,255,255,.03)'; for (let i = 0; i < w * h / 400; i++) g.fillRect(x + rr() * w, y + rr() * h, 1, 1);
      g.fillStyle = 'rgba(255,240,210,.06)'; g.fillRect(x, y, w, h * 0.04);
    };
    const m = n * 0.04; fill(m, m, n - 2 * m, n - 2 * m, 0);
    g.fillStyle = '#c8ae84'; for (let i = 0; i < 60; i++) { const t = 0.03 + i * 0.94 / 59; for (const [a, b] of [[t, 0.008], [t, 0.972], [0.008, t], [0.972, t]]) g.fillRect(a * n, b * n, n * 0.012, n * 0.012); }
  }
  const DIE = 10000, PITCH = 11538;   // a 10 mm die on an 11.5 mm grid: 26 across a 300 mm wafer
  const L3 = new THREE.Group(); group.add(L3);
  const L3mats = [];
  const dieMat = new THREE.MeshStandardMaterial({ map: canvasTex(TS, (g, n) => drawDie(g, n, 7)), roughness: 0.3, metalness: 0.35, envMap: env, envMapIntensity: 1.2 });
  { const die = new THREE.Mesh(new THREE.PlaneGeometry(DIE, DIE), dieMat); die.rotation.x = -Math.PI / 2; die.position.y = -0.5; L3.add(die); }
  // the dies next to it, sharp enough for the coin shot
  {
    const nb = canvasTex(coarse ? 1024 : 2048, (g, n) => {
      g.fillStyle = '#25282d'; g.fillRect(0, 0, n, n);
      const one = document.createElement('canvas'); one.width = one.height = Math.round(n / 5); drawDie(one.getContext('2d'), one.width, 7);
      for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) g.drawImage(one, i * n / 5 + n / 5 * 0.0667, j * n / 5 + n / 5 * 0.0667, n / 5 * 0.8667, n / 5 * 0.8667);
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(PITCH * 5, PITCH * 5), new THREE.MeshStandardMaterial({ map: nb, roughness: 0.3, metalness: 0.35, envMap: env, envMapIntensity: 1.2 }));
    L3mats.push(dieMat, m.material);
    m.rotation.x = -Math.PI / 2; m.position.y = -1; L3.add(m);
  }
  const salt = (() => {
    const m = new THREE.Mesh(new RoundedBoxGeometry(320, 280, 300, 3, 30), new THREE.MeshPhysicalMaterial({ color: 0xf4f6f8, roughness: 0.3, clearcoat: 0.6, sheen: 0.4, envMap: env, envMapIntensity: 1.1 }));
    m.position.set(1100, 160, -700); m.rotation.set(0.2, 0.6, 0.1); L3.add(m);
    return gather(m, 700);
  })();
  await pause();

  /* ---------- 5 · the wafer (300 mm), the slip and the second try ---------- */
  const R = 150000, N = 26;
  const one = document.createElement('canvas'); one.width = one.height = Math.round(TS / N); drawDie(one.getContext('2d'), one.width, 7);
  const thOne = document.createElement('canvas'); thOne.width = thOne.height = one.width;
  { const h = thOne.getContext('2d'); h.drawImage(one, 0, 0); const d = h.getImageData(0, 0, one.width, one.width); for (let i = 0; i < d.data.length; i += 4) { const v = (d.data[i] * 3 + d.data[i + 2] * 5) % 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; } h.putImageData(d, 0, 0); }
  const waferTex = (src, edge, srgb) => canvasTex(TS, (g, n) => {
    g.fillStyle = edge; g.fillRect(0, 0, n, n); const dp = n / N, pitch = 2 * R / N;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = -R + pitch * (i + 0.5), y = -R + pitch * (j + 0.5); if (Math.hypot(x, y) - pitch * 0.72 > R * 0.94) continue; g.drawImage(src, i * dp + dp * 0.0667, j * dp + dp * 0.0667, dp * 0.8667, dp * 0.8667); }
    g.save(); g.globalCompositeOperation = 'destination-in'; g.beginPath(); g.arc(n / 2, n / 2, n / 2 * 0.955, 0, 7); g.fill(); g.restore();
    g.save(); g.globalCompositeOperation = 'destination-over'; g.fillStyle = edge; g.fillRect(0, 0, n, n); g.restore();
  }, srgb);
  const wU = { uRed: { value: 0 }, uGold: { value: 0 }, uHero: { value: new THREE.Vector2(0.5 + 0.5 / N, 0.5 + 0.5 / N) } };
  const waferMat = new THREE.MeshPhysicalMaterial({
    map: waferTex(one, '#3c4047', true), metalness: 0.6, roughness: 0.22, envMap: env, envMapIntensity: 1.3,
    iridescence: 0.75, iridescenceIOR: 1.6, iridescenceThicknessRange: [260, 560], iridescenceThicknessMap: waferTex(thOne, '#202020', false),
  });
  waferMat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, wU);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
        uniform float uRed, uGold; uniform vec2 uHero;
        vec3 spectral(float h) { return clamp(abs(fract(h + vec3(0.0, 0.667, 0.333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        vec2 cell = (floor(vMapUv * ${N}.0) + 0.5) / ${N}.0;
        float d = length(cell - uHero), dp = length(vMapUv - uHero);
        float jit = fract(sin(dot(cell, vec2(91.7, 47.3))) * 4375.85) * 0.03;
        float wire = smoothstep(0.2, 0.42, dot(texture2D(map, vMapUv).rgb, vec3(0.333)));
        vec2 fc = fract(vMapUv * ${N}.0); vec2 fw = fwidth(vMapUv * ${N}.0) * 1.2;
        vec2 st = smoothstep(vec2(0.0), fw + 0.066, fc) * smoothstep(vec2(0.0), fw + 0.066, 1.0 - fc);
        float street = 1.0 - st.x * st.y;
        float red = smoothstep(d + jit, d + jit + 0.03, uRed * 0.85), gold = smoothstep(d + jit, d + jit + 0.03, uGold * 0.85);
        float fr = uRed * 0.85 - dp, fg = uGold * 0.85 - dp;
        float edgeR = exp(-fr * fr * 2500.0) * step(0.001, uRed) * step(uRed, 0.999), edgeG = exp(-fg * fg * 2500.0) * step(0.001, uGold) * step(uGold, 0.999);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.5, 0.32, 0.28), red);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.5, 1.0, 0.42), gold);
        vec3 vw = normalize(vViewPosition); vec3 rf = reflect(vw, normalize(normal));
        totalEmissiveRadiance += spectral(rf.x * 2.6 + rf.y * 1.3 + vMapUv.x * 0.9) * smoothstep(0.1, 0.9, rf.y) * (0.3 + 0.7 * wire) * 0.25 * (1.0 - street);
        totalEmissiveRadiance += vec3(1.0, 0.09, 0.03) * (1.0 - street) * (red * (0.07 + 0.35 * wire) + 2.2 * edgeR * (0.3 + wire));
        totalEmissiveRadiance += vec3(1.0, 0.68, 0.32) * (1.0 - street) * (gold * (0.16 + 0.7 * wire) + 2.4 * edgeG * (0.3 + wire));`);
  };
  waferMat.customProgramCacheKey = () => 'now-wafer';
  const L4 = new THREE.Group(); group.add(L4);
  {
    const pitch = 2 * R / N;
    const w = new THREE.Mesh(new THREE.CircleGeometry(R, 256), waferMat); w.rotation.x = -Math.PI / 2; w.position.set(-pitch / 2, -2, pitch / 2); L4.add(w);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(R, R * 0.997, 750, 256, 1, true), new THREE.MeshPhysicalMaterial({ color: 0x3a3e45, metalness: 1, roughness: 0.45, envMap: env, envMapIntensity: 0.4 }));
    rim.position.set(-pitch / 2, -377, pitch / 2); L4.add(rim);
  }
  const coin = (() => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(11600, 11600, 2200, 96), new THREE.MeshStandardMaterial({ color: 0xc8a060, metalness: 1, roughness: 0.32, envMap: env, envMapIntensity: 1.1 }));
    m.position.set(-19000, 1100, 4000); group.add(m);
    return gather(m, 16000, 0xffe2b0);
  })();
  await pause();

  /* what to show at a given view width (log10 µm), and the light for it */
  const objs = [virus, rbc, hair, salt, coin];
  function frame(lw, gathers, T, slip) {
    gathers = gathers.slice(); gathers[4] *= 1 - smooth(seg(lw, 5.0, 5.45));
    L0.visible = lw < 2.0; L1.visible = lw < 3.4; L2.visible = lw < 3.35; L3.visible = lw > 2.2 && lw < 5.2; L4.visible = lw > 3.3;
    const fadeL3 = 1 - smooth(seg(lw, 4.85, 5.15));
    for (const m of L3mats) { m.transparent = fadeL3 < 1; m.opacity = fadeL3; m.depthWrite = fadeL3 > 0.99; }
    const fadeL2 = 1 - smooth(seg(lw, 3.05, 3.3));
    for (const m of L2mats) { m.transparent = fadeL2 < 1; m.opacity = fadeL2; m.depthWrite = fadeL2 > 0.99; }
    objs.forEach((o, i) => setGather(o, gathers[i], T));
    // a grain of salt and smaller vanish once they are a few pixels across
    if (lw > 3.9) setGather(virus, 0, T);
    if (lw > 4.8) setGather(rbc, 0, T);
    hair.mesh.visible = hair.mesh.visible && lw < 4.3;
    const col = smooth(seg(lw, 3.1, 3.7)); key.intensity = 2.2 + 1.2 * col; hemi.intensity = 0.9 + 0.3 * col;
    wU.uRed.value = slip.red; wU.uGold.value = slip.gold;
  }
  function setSize(px) { for (const o of objs) o.u.uPx.value = Math.max(1.6, px / 420); }
  return { group, frame, setSize };
}
