/* Takes the pictures of js/stills.js off the page itself: every step, finished and at rest, without its words. To be run again
 * after any change to what a step looks like (the car, a light, the order of the steps, the intro's name).
 *
 *   node js/shoot-stills.mjs [set ..] [step ..]      e.g. "phone 14 15"; without any: all of them
 *
 * Writes assets/stills/<set>/NN.webp, and into js/stills.js where the wall of chapter 05 has its letters. Raise VERSION there
 * afterwards. Needs playwright and sharp. BUDGET=seconds: stop after so long and say where (it takes some minutes a set
 * without a graphics card).
 */
import { createRequire } from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url), { chromium } = require('playwright'), sharp = require('sharp');
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SETS = { phone: [390, 745, 2, true], tablet: [820, 1106, 1.5, true], wide: [1180, 770, 1.6, false] };
// the words, and what lies over the page. (The name of step 0 is drawn: it stays. So do the wall's letters and the lab's label.)
const WORDS = `.dial, .progress-rail, .scroll-hint, .slate, .slate-dock, .moments, .bmw-drive__words, .contrib-list, .reveal-copy, .toolkit-marquee, .console-beats, .console-kicker, .console-role,
  .lab-steps, .game__words, .degree-notes, .now-print, .now-light, .now-self, .now-why, .now-last, .finale, .finale-footer, .face-portrait__hint, .chapter-content, .skip-link, .quick`;

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const server = http.createServer((q, a) => {
  const file = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  fs.readFile(file, (e, d) => { if (e) a.statusCode = 404; a.setHeader('content-type', types[path.extname(file)] || 'application/octet-stream'); a.end(d); });
}).listen(0, '127.0.0.1');
await new Promise((r) => server.on('listening', r));
const asked = process.argv.slice(2), sets = asked.filter((a) => SETS[a]), only = asked.filter((a) => /^\d+$/.test(a)).map(Number);
const until = Date.now() + 1000 * (process.env.BUDGET || 3600);

for (const set of sets.length ? sets : Object.keys(SETS)) {
  const [width, height, deviceScaleFactor, touch] = SETS[set], out = path.join(root, 'assets/stills', set);
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const tab = await (await browser.newContext({ viewport: { width, height }, deviceScaleFactor, hasTouch: touch, isMobile: touch })).newPage();
  tab.on('pageerror', (e) => console.log('error', e.message));
  await tab.addInitScript(() => { try { sessionStorage.setItem('rm-opening-seen', String(Date.now())); } catch {} });
  await tab.goto(`http://127.0.0.1:${server.address().port}/?stills=none`, { waitUntil: 'load' });
  await tab.waitForTimeout(7000);   // (the name has come)
  const count = await tab.evaluate(() => Steps.list.length);
  for (const k of only.length ? only : Array.from({ length: count }, (_, i) => i)) {
    if (Date.now() > until) { console.log('stopped before', set, k); break; }
    await tab.evaluate((i) => { Steps.go(i, 'jump'); window.__since = 0; }, k);
    // (until all that the step needs is there, and then until what was still on its way has come to rest)
    await tab.waitForFunction(() => { const ok = Stills.live && Stills.needs[Math.round(Steps.at)].every((name) => Stills.has(name)); if (!ok) window.__since = 0; else window.__since ||= performance.now(); return ok && performance.now() - window.__since > 5000; }, null, { timeout: 120000, polling: 200 });
    await tab.evaluate((words) => { document.getElementById('shoot')?.remove(); const s = document.createElement('style'); s.id = 'shoot'; s.textContent = `:is(${words}), :is(${words}) * { visibility: hidden !important; } .step-stills { display: none !important; }`; document.head.append(s); }, WORDS);
    await tab.waitForTimeout(700);
    const png = await tab.screenshot({ type: 'png', timeout: 90000 });
    const kb = (await sharp(png).webp({ quality: 74, effort: 6, smartSubsample: true }).toFile(path.join(out, `${String(k).padStart(2, '0')}.webp`))).size / 1000;
    const beam = await tab.evaluate(() => { const at = window.DegreeState?.scene?.place; return Steps.list[Math.round(Steps.at)].chapter === 'chapter-education' && at ? { left: +(at.left / innerWidth).toFixed(4), low: +((at.low - Steps.screen / 2) / innerWidth).toFixed(4), tall: Boolean(at.tall) } : null; });
    if (beam) { const file = path.join(root, 'js/stills.js'); fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace(new RegExp(`(\\n    ${set}: )\\{[^}]*\\}`), `$1${JSON.stringify(beam).replace(/"/g, '').replace(/:/g, ': ').replace(/,/g, ', ').replace('{', '{ ').replace('}', ' }')}`)); }
    await tab.evaluate(() => document.getElementById('shoot').remove());
    console.log(set, k, await tab.evaluate((i) => Steps.list[i].name, k), `${Math.round(kb)} KB`);
  }
  await browser.close();
}
server.close();
