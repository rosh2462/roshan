/* Takes the BMW chapter's picture of the 3D car's front, from exactly where the drive's camera
 * starts (FRONT in js/bmw/drive.js), so the chapter's picture and the 3D car are the same. To be
 * taken again whenever the car, its light, the floor or that place change. 2160 x 3840, as
 * BMW_SCENE.image in js/chapters.js. Writes:
 *   assets/m4-front.webp          the car in the dark, its lamps on
 *   assets/m4-front-motion.jpg    smeared, for the plain camera move where there is no 3D
 * and prints where its lamps and emblem are, for BMW_SCENE, and the lamps' lines, for
 * headlightPaths in js/hero-flow.js.
 *
 *   node js/bmw/shoot-front.mjs     (needs three, esbuild, playwright and sharp)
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
const W = 2160, H = 3840, TILE = 480, ROOM = 240;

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

await browser.close(); server.close();
