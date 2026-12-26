/* Takes the Bosch chapter's picture of the car's own cabin, from exactly where the drive's camera
 * stops (COCKPIT in js/bmw/drive.js), so the chapter's picture and the 3D car are the same.
 * To be taken again whenever the car, the cabin's surfaces or light, the display or that place
 * change (after node js/build-scenes.mjs). The picture is 1221 x 2442 units (BOSCH_SCENE.image in
 * js/chapters.js), more than any screen shows of it. Writes:
 *   assets/m4-cockpit-off@2x.webp    all of it, the display off
 *   assets/m4-cockpit-display.webp   the display, on
 *   assets/m4-cockpit-near.webp      the display's surroundings, the display off, for when the camera
 *   assets/m4-cockpit-near@2x.webp   leans in to it: four and six pixels to a unit (NEAR)
 *   assets/m4-cockpit-lit.webp       all of it, the display on: the page without motion
 *   assets/m4-cockpit-motion.jpg     smeared, for the plain camera move where there is no 3D
 * and prints where the display and the red strip are in it, for BOSCH_SCENE.
 *
 *   node js/bmw/shoot-cockpit.cjs      (needs playwright and sharp)
 */
const { chromium } = require('playwright'), sharp = require('sharp');
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '../..'), W = 1221, H = 2442, TILE = 407;
const NEAR = [331, 1040, 560, 420];   // left, top, width, height (BOSCH_SCENE.near)

(async () => {
  const server = http.createServer((q, a) => {
    if (q.url === '/') { a.setHeader('content-type', 'text/html'); a.end('<!doctype html><body style="margin:0;background:#000"><script src="/js/lab/lab.bundle.js"></script>'); return; }
    fs.readFile(path.join(root, decodeURIComponent(q.url)), (e, d) => { if (e) a.statusCode = 404; a.end(d); });
  }).listen(0, '127.0.0.1');
  await new Promise((r) => server.on('listening', r));
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  // (in strips, twice as large as needed, and brought down: no jagged edges)
  const page = await (await browser.newContext({ viewport: { width: 2 * W, height: 2 * TILE }, deviceScaleFactor: 2 })).newPage();
  page.on('pageerror', (e) => console.log(e.message));
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  const where = await page.evaluate(async ([W, H, TILE]) => {
    const sheet = async (url) => {
      const c = document.createElement('canvas'); c.width = c.height = 8;
      if (url) { const i = new Image(); i.src = url; await i.decode(); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); }
      return c;
    };
    const canvas = document.createElement('canvas'); canvas.style.cssText = `position:absolute;left:0;top:0;width:${2 * W}px;height:${2 * TILE}px`; document.body.append(canvas);
    // (part of the picture from (x, y), enlarged so many times, fills the canvas)
    const state = { progress: 0, viewport: { width: 2 * W, height: 2 * TILE }, sourceFrame: { x: -1e4, y: -1e4, width: 3e4, height: 3e4 } };
    window.frame = (x, y, zoom) => { state.source = state.target = { x: -x * zoom, y: -y * zoom, width: W * zoom, height: H * zoom }; };
    frame(0, 0, 2);
    const d = window.drive = HiWiLabBundle.startBMWDrive({ canvas, state, display: await sheet('/assets/bmw-drive/display.webp'), photos: { front: { canvas: await sheet(), part: [0, 0, 1, 1] } },
      model: await (await fetch('/assets/bmw-drive/car.glb')).arrayBuffer(), onError: (e) => console.log(e.stack) });
    await d.ready;
    window.take = (x, y, zoom, on) => { frame(x, y, zoom); d.screen.getObjectByName('picture').visible = on; d.resize(); d.draw(1); };
    take(0, 0, 2, true); d.camera.updateMatrixWorld(true);
    d.camera.matrixWorldInverse.copy(d.camera.matrixWorld).invert();
    const px = (v) => { v.applyMatrix4(d.camera.matrixWorldInverse).applyMatrix4(d.camera.projectionMatrix); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * TILE].map((n) => +n.toFixed(1)); };
    const point = (o, i) => o.position.clone().fromBufferAttribute(o.geometry.attributes.position, i).applyMatrix4(o.matrixWorld);
    const picture = d.screen.getObjectByName('picture'); picture.updateWorldMatrix(true, false);
    const strip = [];
    d.scene.traverse((o) => { if (o.isMesh && (o.name === 'strip' || o.parent.name === 'strip')) { o.updateWorldMatrix(true, false); for (let i = 0; i < o.geometry.attributes.position.count; i++) { const v = point(o, i); if (v.z > 0.29 && Math.abs(v.x) < 0.7) strip.push(px(v)); } } });
    const line = {}; for (const [x, y] of strip) { const k = Math.round(x / 40) * 40; if (x > -20 && x < W + 20) (line[k] ||= []).push(y); }
    return { glass: [0, 1, 3, 2].map((i) => px(point(picture, i))), strip: Object.entries(line).map(([x, ys]) => [+x, +(ys.reduce((a, b) => a + b) / ys.length).toFixed(1)]).sort((a, b) => a[0] - b[0]) };
  }, [W, H, TILE]);
  // (as the page draws it, the canvas is a little darker: the page's own dark is laid over it)
  const back = [8, 9, 15].map((v) => 1 / (1 - v / 255));
  const shoot = async (x, y, zoom, on) => {
    await page.evaluate((a) => take(...a), [x, y, zoom, on]);
    return sharp(await page.screenshot()).removeAlpha().resize(2 * W, 2 * TILE, { kernel: 'lanczos3' }).linear(back, [0, 0, 0]).png().toBuffer();
  };
  const strips = [];
  for (let y = 0; y < H; y += TILE) strips.push({ input: await shoot(0, y, 2, false), left: 0, top: 2 * y });
  const off = await sharp({ create: { width: 2 * W, height: 2 * H, channels: 3, background: '#000' } }).composite(strips).png().toBuffer();
  // the display, three pixels to a unit
  const [x0, y0] = [0, 1].map((k) => Math.floor(Math.min(...where.glass.map((p) => p[k]))) - 4);
  const [w, h] = [0, 1].map((k) => Math.ceil(Math.max(...where.glass.map((p) => p[k]))) + 4 - [x0, y0][k]);
  const on = await sharp(await shoot(x0, y0, 3, true)).extract({ left: 0, top: 0, width: 3 * w, height: 3 * h }).png().toBuffer();
  // the close-up, each pixel of it out of four
  const [nx, ny, nw, nh] = NEAR, Z = 6, pieces = [], across = Math.floor(2 * W / Z), down = Math.floor(2 * TILE / Z);
  for (let y = 0; y < nh; y += down) for (let x = 0; x < nw; x += across) {
    const cw = Math.min(across, nw - x) * Z, ch = Math.min(down, nh - y) * Z;
    pieces.push({ input: await sharp(await shoot(nx + x, ny + y, Z, false)).extract({ left: 0, top: 0, width: cw, height: ch }).png().toBuffer(), left: x * Z, top: y * Z });
  }
  const plain = await sharp({ create: { width: nw * Z, height: nh * Z, channels: 3, background: '#000' } }).composite(pieces).removeAlpha().png().toBuffer();
  // (soft towards its edges: the two pictures' compression differs by a shade in the dark)
  const w0 = nw * Z, h0 = nh * Z, soft = Buffer.alloc(w0 * h0), rim = 34 * Z, ease = (d) => { const t = Math.min(1, d / rim); return t * t * (3 - 2 * t); };
  for (let y = 0; y < h0; y++) for (let x = 0; x < w0; x++) soft[y * w0 + x] = Math.round(255 * ease(Math.min(x, w0 - 1 - x)) * ease(Math.min(y, h0 - 1 - y)));
  const near = await sharp(plain).joinChannel(soft, { raw: { width: w0, height: h0, channels: 1 } }).png().toBuffer();
  console.log(JSON.stringify({ ...where, lit: [x0, y0, w, h], near: NEAR }));
  const out = (name) => path.join(root, 'assets', name);
  await sharp(off).webp({ quality: 89, effort: 6, smartSubsample: true }).toFile(out('m4-cockpit-off@2x.webp'));
  await sharp(on).webp({ quality: 90, effort: 6, smartSubsample: true }).toFile(out('m4-cockpit-display.webp'));
  await sharp(near).webp({ quality: 88, alphaQuality: 90, effort: 5, smartSubsample: true }).toFile(out('m4-cockpit-near@2x.webp'));
  await sharp(near).resize(nw * 4, nh * 4, { kernel: 'lanczos3' }).webp({ quality: 88, alphaQuality: 90, effort: 5, smartSubsample: true }).toFile(out('m4-cockpit-near.webp'));
  const lit = await sharp(off).composite([{ input: await sharp(on).resize(2 * w, 2 * h).png().toBuffer(), left: 2 * x0, top: 2 * y0 }]).png().toBuffer();
  await sharp(lit).resize(W, H).linear([1, 1, 1], [0, 0, 0]).webp({ quality: 86, effort: 6 }).toFile(out('m4-cockpit-lit.webp'));
  const smear = await sharp(off).resize(940, 34, { fit: 'fill' }).png().toBuffer();
  await sharp(smear).resize(940, 1880, { fit: 'fill', kernel: 'cubic' }).linear(1.6, 0).jpeg({ quality: 84 }).toFile(out('m4-cockpit-motion.jpg'));
  if (process.env.KEEP) { fs.writeFileSync(path.join(process.env.KEEP, 'cockpit-off.png'), off); fs.writeFileSync(path.join(process.env.KEEP, 'cockpit-lit.png'), lit); }
  await browser.close(); server.close();
})().catch((e) => { console.error(e); process.exit(1); });
