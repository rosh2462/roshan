/* Takes the still pictures of chapter 01's steps of the 3D car itself, so that a visitor whose car isn't there yet (or never
 * comes) sees the same pictures standing still. To be taken again after any change to the car, its light, or the camera's way
 * (KEYS, MOMENTS in drive.js). Two of each: for tall screens and for wide ones. Writes assets/steps/01-*.webp and prints, for
 * js/stills.js, where the lens stands in each.
 *
 * Why one picture fits every screen: at a step the camera stands in the same place on every tall screen (and on every wide
 * one); only its lens differs, and that by nothing but a size and a place. So the picture, made as large as the longest phone
 * (or the widest window) shows, sized and moved by that, lies on the live scene to the pixel.
 *
 *   node js/bmw/shoot-steps.mjs [out-folder]     (needs three, esbuild, playwright and sharp; KEEP=folder keeps the PNGs)
 */
import { createRequire } from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright'), sharp = require('sharp'), esbuild = require('esbuild');
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '../..');
const out = process.argv[2] || path.join(root, 'assets/steps');
fs.mkdirSync(out, { recursive: true });

// The steps: their place on the car's way (js/bmw/drive.js), and how long what moves by itself has been moving.
export const STEPS = [['shaders', 0.29, 0], ['parts', 0.51, 0], ['sound', 0.747, 2.6]];
/* The pictures: w x h as they are sent, `lens` the focal length in their pixels (a tall screen's is 1.02 of its width, times
   the step's own), how far right and down the middle of the view stands. Tall: as wide as the screen, and as high as the
   longest phone (2.2 : 1) needs. Wide: room for 4 : 3 as well as for 21 : 9. Twice as large is drawn, and brought down. */
const SHAPES = {
  tall: { w: 880, h: 2000, up: 0.60, across: 0.5 },
  wide: { w: 2400, h: 1240, up: 0.55, across: 0.5 },
};
const BIG = 2;

const page = `
import * as THREE from 'three';
import { startBMWDrive } from './drive.js';
const canvas = document.createElement('canvas'); document.body.append(canvas);
const none = document.createElement('canvas'); none.width = none.height = 8;
const state = { progress: 0, viewport: { width: 64, height: 128 }, sourceFrame: { x: -1e5, y: -1e5, width: 3e5, height: 3e5 } };
const set = (w, h) => { state.viewport = { width: w, height: h }; state.source = state.target = { x: 0, y: 0, width: w, height: w * 1.8 }; };
window.start = async () => {
  set(64, 128);
  const d = window.drive = startBMWDrive({ canvas, state, display: none, model: await (await fetch('/assets/bmw-drive/car.glb')).arrayBuffer(), onError: (e) => console.log(e.stack) });
  await d.ready;
};
// what moves by itself, as it is after so many seconds
window.run = (u, seconds) => { set(64, 128); drive.resize(); drive.snap(drive.when(u)); drive.seconds = 0; drive.seconds = seconds; return drive.seconds; };
window.take = (u, W, H, up, across) => {
  set(W, H); drive.resize();
  const cam = {};
  drive.draw(0, u, (camera) => {
    const P = camera.projectionMatrix.elements, lens = P[0] * W / 2, cx = W * (1 - P[8]) / 2, cy = H * (1 + P[9]) / 2;
    const X = cx + (across - 0.5) * W, Y = up * H, k = camera.near / lens;
    camera.projectionMatrix.makePerspective(-X * k, (W - X) * k, Y * k, -(H - Y) * k, camera.near, camera.far);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    // (the step's own framing, in the scene's measure: js/stills.js)
    Object.assign(cam, { lens, cx: X, cy: Y, k: lens / (H > W ? W * 1.02 : Math.min(H * 1.3, W * 0.8)), right: cx / W, down: cy / H });
  });
  const gl = canvas.getContext('webgl2'), px = new Uint8Array(W * H * 4);
  gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
  window.px = px; return cam;
};
window.rows = (W, from, to) => { let s = ''; const b = px.subarray(from * W * 4, to * W * 4); for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode.apply(null, b.subarray(i, i + 32768)); return btoa(s); };
`;
const built = await esbuild.build({ stdin: { contents: page, resolveDir: here, loader: 'js' }, bundle: true, write: false, logLevel: 'error', nodePaths: (process.env.NODE_PATH || '').split(':') });
const server = http.createServer((q, a) => {
  if (q.url === '/') { a.setHeader('content-type', 'text/html'); a.end('<!doctype html><body style="margin:0;background:#000"><script src="/shoot.js"></script>'); return; }
  if (q.url === '/shoot.js') { a.setHeader('content-type', 'text/javascript'); a.end(built.outputFiles[0].text); return; }
  fs.readFile(path.join(root, decodeURIComponent(q.url)), (e, d) => { if (e) a.statusCode = 404; a.end(d); });
}).listen(0, '127.0.0.1');
await new Promise((r) => server.on('listening', r));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const tab = await (await browser.newContext({ viewport: { width: 800, height: 600 }, deviceScaleFactor: 1 })).newPage();
tab.on('pageerror', (e) => console.log(e.message)); tab.on('console', (m) => { if (/error/i.test(m.text())) console.log(m.text().slice(0, 600)); });
await tab.goto(`http://127.0.0.1:${server.address().port}/`);
await tab.evaluate(() => start());
const BG = [8, 9, 15], list = {};   // (the page's own dark, which the live canvas is added to)
for (const [name, u, seconds] of STEPS) {
  await tab.evaluate(([a, b]) => run(a, b), [u, seconds]);
  for (const [shape, S] of Object.entries(SHAPES)) {
    const W = S.w * BIG, H = S.h * BIG;
    const cam = await tab.evaluate((a) => take(...a), [u, W, H, S.up, S.across]);
    const raw = Buffer.concat(await (async () => { const all = []; for (let y = 0; y < H; y += 200) all.push(Buffer.from(await tab.evaluate((a) => rows(...a), [W, y, Math.min(H, y + 200)]), 'base64')); return all; })());
    // (without its cover first: it is zero, and a picture brought down with it would be black)
    const solid = await sharp(raw, { raw: { width: W, height: H, channels: 4 } }).removeAlpha().flip().raw().toBuffer();
    const png = await sharp(solid, { raw: { width: W, height: H, channels: 3 } }).resize(S.w, S.h, { kernel: 'lanczos3' }).linear([1, 1, 1], BG).png().toBuffer();
    if (process.env.KEEP) fs.writeFileSync(path.join(process.env.KEEP, `01-${name}-${shape}.png`), png);
    const file = path.join(out, `01-${name}-${shape}.webp`);
    await sharp(png).webp({ quality: 82, effort: 6, smartSubsample: true }).toFile(file);
    list[`${name}-${shape}`] = { w: S.w, h: S.h, f: +(cam.lens / BIG).toFixed(2), x: +(cam.cx / BIG).toFixed(2), y: +(cam.cy / BIG).toFixed(2), k: +cam.k.toFixed(5), cx: +cam.right.toFixed(5), cy: +cam.down.toFixed(5), kb: Math.round(fs.statSync(file).size / 1024), seconds };
    console.log(name, shape, JSON.stringify(list[`${name}-${shape}`]));
  }
}
fs.writeFileSync(path.join(out, '01.json'), JSON.stringify(list, null, 1));
await browser.close(); server.close();
