/* Takes the Bosch chapter's picture of the car's own cabin, from exactly where the drive's camera
 * stops (COCKPIT in js/bmw/drive.js), so the chapter's picture and the 3D car are the same.
 * To be taken again whenever the car, the cabin's surfaces or light, the display or that place
 * change (after node js/build-scenes.mjs). Writes, 1882 x 3344:
 *   assets/m4-cockpit-off@2x.webp, assets/m4-cockpit-on@2x.webp (the display off, and on)
 *   assets/m4-cockpit-motion.jpg (smeared, for the plain camera move where there is no 3D)
 * and prints where the display and the red strip are in it, for BOSCH_SCENE in js/chapters.js.
 *
 *   node js/bmw/shoot-cockpit.cjs      (needs playwright and sharp)
 */
const { chromium } = require('playwright'), sharp = require('sharp');
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '../..'), W = 1882, H = 3344;

(async () => {
  const server = http.createServer((q, a) => {
    if (q.url === '/') { a.setHeader('content-type', 'text/html'); a.end('<!doctype html><body style="margin:0;background:#000"><script src="/js/lab/lab.bundle.js"></script>'); return; }
    fs.readFile(path.join(root, decodeURIComponent(q.url)), (e, d) => { if (e) a.statusCode = 404; a.end(d); });
  }).listen(0, '127.0.0.1');
  await new Promise((r) => server.on('listening', r));
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  // (drawn twice as large, and brought down: no jagged edges)
  const page = await (await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2 })).newPage();
  page.on('pageerror', (e) => console.log(e.message));
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  const where = await page.evaluate(async ([W, H]) => {
    const sheet = async (url) => {
      const c = document.createElement('canvas'); c.width = c.height = 8;
      if (url) { const i = new Image(); i.src = url; await i.decode(); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); }
      return c;
    };
    const canvas = document.createElement('canvas'); canvas.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px`; document.body.append(canvas);
    const all = { x: 0, y: 0, width: W, height: H }, wide = { x: -2 * W, y: -2 * H, width: 5 * W, height: 5 * H };
    const d = window.drive = HiWiLabBundle.startBMWDrive({ canvas, display: await sheet('/assets/bmw-drive/display.webp'), photos: { front: { canvas: await sheet(), part: [0, 0, 1, 1] } },
      state: { progress: 0, viewport: { width: W, height: H }, source: all, target: all, sourceFrame: wide, targetFrame: wide },
      model: await (await fetch('/assets/bmw-drive/car.glb')).arrayBuffer(), onError: (e) => console.log(e.stack) });
    await d.ready; d.draw(1); d.camera.updateMatrixWorld(true);
    d.camera.matrixWorldInverse.copy(d.camera.matrixWorld).invert();
    const px = (v) => { v.applyMatrix4(d.camera.matrixWorldInverse).applyMatrix4(d.camera.projectionMatrix); return [(v.x + 1) / 2 * 941, (1 - v.y) / 2 * 1672].map((n) => +n.toFixed(1)); };
    const point = (o, i) => o.position.clone().fromBufferAttribute(o.geometry.attributes.position, i).applyMatrix4(o.matrixWorld);
    const picture = d.screen.getObjectByName('picture'); picture.updateWorldMatrix(true, false);
    const strip = [];
    d.scene.traverse((o) => { if (o.isMesh && (o.name === 'strip' || o.parent.name === 'strip')) { o.updateWorldMatrix(true, false); for (let i = 0; i < o.geometry.attributes.position.count; i++) { const v = point(o, i); if (v.z > 0.29 && Math.abs(v.x) < 0.7) strip.push(px(v)); } } });
    const line = {}; for (const [x, y] of strip) { const k = Math.round(x / 40) * 40; if (x > -20 && x < 961) (line[k] ||= []).push(y); }
    return { glass: [0, 1, 3, 2].map((i) => px(point(picture, i))), strip: Object.entries(line).map(([x, ys]) => [+x, +(ys.reduce((a, b) => a + b) / ys.length).toFixed(1)]).sort((a, b) => a[0] - b[0]) };
  }, [W, H]);
  console.log(JSON.stringify(where));
  // (as the page draws it, the canvas is a little darker: the page's own dark is laid over it)
  const back = [8, 9, 15].map((v) => 1 / (1 - v / 255));
  for (const on of [false, true]) {
    await page.evaluate((on) => { drive.screen.getObjectByName('picture').visible = on; drive.draw(1); }, on);
    const shot = await sharp(await page.screenshot()).removeAlpha().resize(W, H, { kernel: 'lanczos3' }).linear(back, [0, 0, 0]).png().toBuffer();
    // (only the display is ever shown of the picture with the display on: the rest of it is left out)
    const [left, top] = [0, 1].map((k) => Math.floor(Math.min(...where.glass.map((p) => p[k]))) * 2 - 12);
    const [width, height] = [0, 1].map((k) => Math.ceil(Math.max(...where.glass.map((p) => p[k]))) * 2 + 12 - [left, top][k]);
    const picture = on ? sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite([{ input: await sharp(shot).extract({ left, top, width, height }).toBuffer(), left, top }]) : sharp(shot);
    await picture.webp({ quality: 89, effort: 6, smartSubsample: true }).toFile(path.join(root, `assets/m4-cockpit-${on ? 'on' : 'off'}@2x.webp`));
    if (!on) {
      const smear = await sharp(shot).resize(940, 30, { fit: 'fill' }).png().toBuffer();
      await sharp(smear).resize(940, 1670, { fit: 'fill', kernel: 'cubic' }).linear(1.6, 0).jpeg({ quality: 84 }).toFile(path.join(root, 'assets/m4-cockpit-motion.jpg'));
    }
    if (process.env.KEEP) fs.writeFileSync(path.join(process.env.KEEP, `cockpit-${on ? 'on' : 'off'}.png`), shot);
  }
  await browser.close(); server.close();
})().catch((e) => { console.error(e); process.exit(1); });
