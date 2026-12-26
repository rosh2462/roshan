/* Takes the BMW chapter's picture of the 3D car's front, from exactly where the drive's camera
 * starts (FRONT in js/bmw/drive.js), so the chapter's picture and the 3D car are the same. To be
 * taken again whenever the car, its light, the floor or that place change. 2160 x 3840, as
 * BMW_SCENE.image in js/chapters.js. Writes:
 *   assets/m4-front.webp          the car in the dark, its lamps on
 *   assets/m4-front-lines.webp    its virtual prototype: the same view of its geometry, as lines (1620 x 2880)
 *   assets/m4-front-motion.jpg    smeared, for the plain camera move where there is no 3D
 * and prints where its lamps and emblem are, for BMW_SCENE, and the lamps' lines, for
 * headlightPaths in js/hero-flow.js.
 *
 *   node js/bmw/shoot-front.mjs [still] [lines]     (needs three, esbuild, playwright and sharp)
 */
import { createRequire } from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright'), sharp = require('sharp'), esbuild = require('esbuild');
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '../..');
// (in strips, twice as large as needed, and brought down: no jagged edges. With some room above
// and below each, which the floor's soft reflections need.)
const W = 2160, H = 3840, TILE = 480, ROOM = 240, only = process.argv.slice(2), wants = (x) => !only.length || only.includes(x);

const page = `
import * as THREE from 'three';
import { startBMWDrive, FRONT, RINGS } from './drive.js';
const W = ${W}, H = ${H}, TILE = ${TILE}, ROOM = ${ROOM};
const canvas = document.createElement('canvas'); canvas.style.cssText = 'position:absolute;left:0;top:0;width:' + 2 * W + 'px;height:' + 2 * TILE + 'px'; document.body.append(canvas);
const none = document.createElement('canvas'); none.width = none.height = 8;
const state = { progress: 0, viewport: { width: 2 * W, height: 2 * TILE }, sourceFrame: { x: -1e5, y: -1e5, width: 3e5, height: 3e5 } };
const frame = (y) => { state.source = state.target = { x: 0, y: -2 * y, width: 2 * W, height: 2 * H }; };
window.start = async () => {
  frame(0);
  const d = window.drive = startBMWDrive({ canvas, state, display: none, model: await (await fetch('/assets/bmw-drive/car.glb')).arrayBuffer(), onError: (e) => console.log(e.stack) });
  await d.ready;
  window.take = (y) => { state.viewport.height = 2 * (TILE + 2 * ROOM); canvas.style.height = state.viewport.height + 'px'; frame(y - ROOM); d.resize(); d.draw(0); };
  // a point of the car, in the picture
  const eye = new THREE.PerspectiveCamera(); eye.position.copy(FRONT.at); eye.lookAt(FRONT.to); eye.updateMatrixWorld(true);
  const at = (x, y, z) => { const v = new THREE.Vector3(x, y, z).applyMatrix4(eye.matrixWorldInverse); return [(FRONT.cx + FRONT.f * v.x / -v.z) * W, (FRONT.cy - FRONT.f * v.y / -v.z) * W]; };
  const around = (list) => { const [x, y] = [0, 1].map((k) => [Math.min(...list.map((p) => p[k])), Math.max(...list.map((p) => p[k]))]); return { x: Math.round((x[0] + x[1]) / 2), y: Math.round((y[0] + y[1]) / 2), w: Math.round(x[1] - x[0]), h: Math.round(y[1] - y[0]) }; };
  const lamp = (side) => {
    const brow = []; for (let i = 0; i <= 14; i++) { const x = 0.53 + 0.244 * i / 14; brow.push(at(side * x, 0.6985 + 0.157 * (x - 0.53), 1.919 - 0.62 * (x - 0.53) ** 1.05)); }
    const rings = RINGS.map(([cx, cy, cz, r, foot, slope]) => {
      const list = [], lean = Math.atan(slope);
      for (let i = 0; i <= 60; i++) {
        const a = Math.PI + (i / 60) * Math.PI * 2, down = Math.cos(a - lean), e = Math.min(r, down > 0.05 ? foot / down : 9);
        const x = cx + Math.sin(a) * e, y = cy - Math.cos(a) * e;
        if (y < 0.696 + 0.157 * (x - 0.547)) list.push(at(side * x, y, cz));
      }
      return list;
    });
    if (side < 0) { brow.reverse(); rings.reverse(); }
    return [brow, ...rings];
  };
  const lamps = [lamp(-1), lamp(1)];
  const badge = []; d.scene.traverse((o) => { if (o.name === 'logo' || o.parent?.name === 'logo') { const p = o.geometry?.attributes.position; if (p) for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); if (v.z > 1.5) badge.push(at(v.x, v.y, v.z)); } } });
  return { lampL: around(lamps[0].flat()), lampR: around(lamps[1].flat()), badge: around(badge),
    ground: at(0, 0.012, 2.3)[1], paths: lamps.map((l) => l.map((p) => p.map((v) => v.map(Math.round)))) };
};

// The prototype. Every part of the car, with its own number, its surface's direction and its
// distance in two pictures; the edges between them are found below, in the script. And its mesh,
// a sheen on the surfaces turned away, and a grid it stands on.
window.lines = () => {
  state.viewport.height = 2 * TILE;
  const d = window.drive, scene = new THREE.Scene(), gl = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  canvas.style.display = 'none'; gl.setSize(2 * W, 2 * TILE); gl.domElement.style.cssText = 'position:absolute;left:0;top:0;width:' + 2 * W + 'px;height:' + 2 * TILE + 'px'; document.body.append(gl.domElement);
  let id = 0; const parts = [];
  d.scene.traverse((o) => {
    if (!o.isMesh || !o.geometry.index || d.indoors.includes(o) || !o.material.isMeshStandardMaterial && !o.material.isMeshBasicMaterial || o.material.transparent && o.name === 'x') return;
    let up = o; while (up) { if (up === d.screen) return; up = up.parent; }
    const kind = o.name || o.parent?.name || '';
    const m = new THREE.Mesh(o.geometry); m.matrixAutoUpdate = false; m.matrixWorldAutoUpdate = false; m.matrixWorld.copy(o.matrixWorld);
    m.userData = { kind, id: ++id, flat: o.geometry.attributes.position.count < 5 }; parts.push(m); scene.add(m);
  });
  const shader = (fragment, more = {}) => new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: 'varying vec3 n, p; varying float up; void main() { vec4 v = modelViewMatrix * vec4(position, 1.0); up = (modelMatrix * vec4(position, 1.0)).y; p = v.xyz; n = normalMatrix * normal; gl_Position = projectionMatrix * v; }', fragmentShader: 'varying vec3 n, p; varying float up; uniform vec3 c; uniform float over; void main() { if (up < over) discard; vec3 m = normalize(n); if (!gl_FrontFacing) m = -m; ' + fragment + ' }', ...more, uniforms: { c: { value: new THREE.Vector3() }, over: { value: -9 }, ...more.uniforms } });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShaderMaterial({ depthWrite: false, transparent: true, vertexShader: 'varying vec3 p; void main() { vec4 v = modelMatrix * vec4(position, 1.0); p = v.xyz; gl_Position = projectionMatrix * viewMatrix * v; }',
    fragmentShader: 'varying vec3 p; void main() { vec2 g = p.xz / 0.5, w = fwidth(g), l = smoothstep(w * 1.6, w * 0.4, abs(fract(g - 0.5) - 0.5)); float a = max(l.x, l.y); vec2 q = p.xz * vec2(0.3, 0.2) - vec2(0.0, 0.25); gl_FragColor = vec4(vec3(0.16, 0.36, 0.66) * a * exp(-dot(q, q)) * 0.75, 1.0); }' }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = 0.012; floor.updateMatrixWorld(true);
  const kinds = {
    normal: () => shader('gl_FragColor = vec4(m * 0.5 + 0.5, 1.0);'),
    part: (m) => shader('float z = -p.z; gl_FragColor = vec4(c.x, fract(z * 4.0), clamp((z - 3.0) / 7.0, 0.0, 1.0), 1.0);', { uniforms: { c: { value: new THREE.Vector3((m.userData.id * 37 % 251 + 4) / 255, 0, 0) } } }),
    sheen: (m) => shader('float f = pow(1.0 - abs(dot(m, normalize(p))), 2.4); gl_FragColor = vec4(c * f, 1.0);', { uniforms: { c: { value: /glass/.test(m.userData.kind) ? new THREE.Vector3(0.02, 0.05, 0.1) : new THREE.Vector3(0.1, 0.24, 0.5) } } }),
    mesh: (m) => (/paint|carbon/.test(m.userData.kind) ? new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true }) : null),
  };
  const black = new THREE.MeshBasicMaterial({ color: 0, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2 });
  window.takeLines = (kind, y) => {
    frame(y); d.resize(); d.draw(0); gl.setClearColor(0, 1); gl.autoClear = false; gl.clear();
    // (the windows are drawn closed; the lamps' glass is left out)
    for (const m of parts) { const pane = /glass/.test(m.userData.kind); m.visible = !(pane && kind === 'mesh'); if (kind === 'mesh') m.material = black; else { m.material = m.userData[kind] ||= kinds[kind](m); if (pane) m.material.uniforms.over.value = 0.86; } }
    if (kind === 'normal' || kind === 'part' || kind === 'sheen' || kind === 'mesh') { d.camera.updateMatrixWorld(true); gl.render(scene, d.camera); }
    if (kind === 'mesh') { for (const m of parts) { const w = kinds.mesh(m); m.visible = Boolean(w); if (w) m.material = w; } gl.render(scene, d.camera); }
    if (kind === 'sheen') { for (const m of parts) m.visible = false; scene.add(floor); gl.render(scene, d.camera); scene.remove(floor); }
  };
};
`;

const built = await esbuild.build({ stdin: { contents: page, resolveDir: here, loader: 'js' }, bundle: true, write: false, logLevel: 'error', nodePaths: (process.env.NODE_PATH || '').split(':') });
const server = http.createServer((q, a) => {
  if (q.url === '/') { a.setHeader('content-type', 'text/html'); a.end('<!doctype html><body style="margin:0;background:#000"><script src="/shoot.js"></script>'); return; }
  if (q.url === '/shoot.js') { a.setHeader('content-type', 'text/javascript'); a.end(built.outputFiles[0].text); return; }
  fs.readFile(path.join(root, decodeURIComponent(q.url)), (e, d) => { if (e) a.statusCode = 404; a.end(d); });
}).listen(0, '127.0.0.1');
await new Promise((r) => server.on('listening', r));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const tab = await (await browser.newContext({ viewport: { width: 2 * W, height: 2 * (TILE + 2 * ROOM) }, deviceScaleFactor: 1 })).newPage();
tab.on('pageerror', (e) => console.log(e.message)); tab.on('console', (m) => { if (/error/i.test(m.text())) console.log(m.text().slice(0, 600)); });
await tab.goto(`http://127.0.0.1:${server.address().port}/`);
const where = await tab.evaluate(() => start());
const out = (name) => path.join(root, 'assets', name), keep = (name, png) => process.env.KEEP && fs.writeFileSync(path.join(process.env.KEEP, name), png);
const whole = (strips) => sharp({ create: { width: W, height: H, channels: 3, background: '#000' } }).composite(strips).png().toBuffer();
const rows = []; for (let y = 0; y < H; y += TILE) rows.push(y);

if (wants('still')) {
  console.log(JSON.stringify(where));
  // (as the page draws it, the canvas is a little darker: the page's own dark is laid over it)
  const back = [8, 9, 15].map((v) => 1 / (1 - v / 255)), strips = [];
  for (const y of rows) {
    await tab.evaluate((v) => take(v), y);
    strips.push({ input: await sharp(await tab.screenshot({ clip: { x: 0, y: 2 * ROOM, width: 2 * W, height: 2 * TILE } })).removeAlpha().resize(W, TILE, { kernel: 'lanczos3' }).linear(back, [0, 0, 0]).png().toBuffer(), left: 0, top: y });
  }
  const still = await whole(strips); keep('front.png', still);
  await sharp(still).webp({ quality: 92, effort: 6, smartSubsample: true }).toFile(out('m4-front.webp'));
  await sharp(await sharp(still).resize(1080, 30, { fit: 'fill' }).png().toBuffer()).resize(1080, 1920, { fit: 'fill', kernel: 'cubic' }).jpeg({ quality: 84 }).toFile(out('m4-front-motion.jpg'));
}

if (wants('lines')) {
  await tab.evaluate(() => lines());
  const w = 2 * W, h = 2 * TILE, strips = [];
  for (const y of rows) {
    if (y + TILE < 1100) continue;
    const raw = {};
    for (const kind of ['normal', 'part', 'sheen', 'mesh']) {
      await tab.evaluate((a) => takeLines(...a), [kind, y]);
      raw[kind] = await sharp(await tab.screenshot({ clip: { x: 0, y: 0, width: 2 * W, height: 2 * TILE } })).removeAlpha().raw().toBuffer();
    }
    const { normal: n, part: p, sheen: s, mesh: m } = raw, o = Buffer.alloc(w * h * 3), R = 2;
    const far = (i) => p[i + 2] + 0;
    for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) {
      const i = (v * w + u) * 3; let edge = 0;
      const u0 = Math.max(0, u - R), u1 = Math.min(w - 1, u + R), v0 = Math.max(0, v - R), v1 = Math.min(h - 1, v + R);
      for (const [a, b] of [[(v * w + u0) * 3, (v * w + u1) * 3], [(v0 * w + u) * 3, (v1 * w + u) * 3], [(v0 * w + u0) * 3, (v1 * w + u1) * 3]]) {
        const bend = Math.abs(n[a] - n[b]) + Math.abs(n[a + 1] - n[b + 1]) + Math.abs(n[a + 2] - n[b + 2]);
        const step = Math.abs(far(a) - far(b)), other = p[a] !== p[b] ? 1 : 0;
        edge = Math.max(edge, Math.min(1, Math.max(0, bend - 44) / 110), Math.min(1, Math.max(0, step - 2) / 5), other * 0.62);
      }
      const row = y + v / 2, high = Math.min(1, Math.max(0.16, (row - 1420) / 430)), low = Math.min(1, Math.max(0.16, (2660 - row) / 150));
      const k = edge * high * low, mesh = m[i] / 255 * 0.2 * high * low;
      for (let c = 0; c < 3; c++) o[i + c] = Math.min(255, [92, 168, 255][c] * k + [92, 168, 255][c] * mesh * (1 - k) + s[i + c] * (0.4 + 0.6 * high));
    }
    strips.push({ input: await sharp(o, { raw: { width: w, height: h, channels: 3 } }).resize(W, TILE, { kernel: 'lanczos3' }).png().toBuffer(), left: 0, top: y });
  }
  // the lamps, bright, with a glow
  const d = where.paths.flat().map((l) => 'M' + l.map((q) => q.join(' ')).join('L')).join('');
  const lamps = (width, color, more = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" ${more}/>`;
  const { x, y } = where.badge, roundel = `<g fill="none" stroke="#8fcbff" stroke-width="3.2"><ellipse cx="${x}" cy="${y}" rx="28" ry="17"/><path d="M${x - 28} ${y}h56M${x} ${y - 17}v34"/></g>`;
  const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><filter id="g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16"/></filter></defs>${lamps(20, '#3f8cff', 'filter="url(#g)" opacity=".75"')}${lamps(11, '#7cc4ff')}${lamps(4.5, '#e8f7ff')}${roundel}</svg>`);
  const lines = await sharp(await whole(strips)).composite([{ input: svg, blend: 'screen' }]).png().toBuffer(); keep('front-lines.png', lines);
  await sharp(lines).resize(1620, 2880, { kernel: 'lanczos3' }).webp({ quality: 80, effort: 6, smartSubsample: true }).toFile(out('m4-front-lines.webp'));
}
await browser.close(); server.close();
