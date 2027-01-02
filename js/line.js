/* The page's one queue for everything it downloads after its own scripts (loaded first, before all others).
 *
 * Each file says which chapter it is for (`at`: 1 = chapter 01 ..) and how many chapters earlier it is wanted (`ahead`: a still
 * picture more than one, a live scene hardly any); the queue takes what comes next for the visitor, one large file at a time, so that the line is never
 * shared by something that can wait. When they run
 * ahead, a large file that is now less urgent stands aside and goes on later from where it was.
 *
 * A line that breaks is no failure. What has come is kept, and the rest is asked for again (`Range`), after 1, 2, 4, 8 and
 * then every 15 seconds, and at once when the phone says it is online or the page is looked at again. A line that is dead
 * without saying so (a tunnel) is noticed by its silence. Only a file the server doesn't have is given up.
 */
(() => {
  const LARGE = 250e3, TOGETHER = 4, SILENT = 9000;
  const jobs = [];
  let place = 0, timer = 0;
  const line = (window.Line = { jobs, log: [] });
  // how soon it is needed: what lies ahead, nearest first; what the visitor has passed, last
  const wait = (job) => (job.at > place - 0.5 ? job.at - job.ahead - place : 50 + place - job.at);
  const going = () => jobs.filter((j) => j.under);

  function pump() {
    clearTimeout(timer);
    const now = performance.now();
    const open = jobs.filter((j) => !j.under && !j.done).sort((a, b) => wait(a) - wait(b));
    let next = Infinity;
    for (const job of open) {
      if (job.until > now) { next = Math.min(next, job.until); continue; }
      const busy = going(), large = busy.find((j) => j.size >= LARGE);
      if (large && wait(job) + 0.9 < wait(large) && large.ranges) { large.under.abort('aside'); }
      else if (large ? job.size >= LARGE || wait(job) > wait(large) : job.size >= LARGE && busy.length) break;
      if (going().length >= TOGETHER) break;
      run(job);
      if (job.size >= LARGE) break;
    }
    if (next < Infinity) timer = setTimeout(pump, next - now + 5);
  }

  async function run(job) {
    const stop = new AbortController(); job.under = stop;
    let heard = performance.now();
    const ear = setInterval(() => { if (performance.now() - heard > SILENT) stop.abort('silent'); }, 1000);
    try {
      const headers = job.got ? { Range: `bytes=${job.got}-` } : {};
      const answer = await fetch(job.url, { signal: stop.signal, headers });
      heard = performance.now();
      if (answer.status === 404 || answer.status === 410) { job.done = true; job.no(new Error(`${job.url}: ${answer.status}`)); return; }
      if (!answer.ok) throw new Error(String(answer.status));
      if (answer.status !== 206) { job.parts = []; job.got = 0; }   // (all of it again)
      const reader = answer.body.getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        heard = performance.now(); job.parts.push(value); job.got += value.byteLength; job.tries = 0; job.heard?.(job.got);
      }
      job.done = true; jobs.splice(jobs.indexOf(job), 1);
      line.log.push([job.url.split('/').pop(), Math.round(performance.now())]);
      job.yes(new Blob(job.parts, { type: job.type }));
    } catch (error) {
      if (!job.ranges) { job.parts = []; job.got = 0; }   // (what came packed can't be gone on with)
      const aside = stop.signal.reason === 'aside';
      job.until = aside ? 0 : performance.now() + Math.min(15000, 1000 * 2 ** job.tries++);
    } finally {
      clearInterval(ear); job.under = null; job.parts = job.done ? null : job.parts;
      pump();
    }
  }

  /* A file as a blob. size: about how large it is; ranges: it is sent as it is (pictures, models), so it can be gone on with. */
  line.get = (url, { at = place, size = 50e3, type = '', ranges = true, ahead = 0, heard = null } = {}) => {
    const href = new URL(url, document.baseURI).href, same = jobs.find((j) => j.url === href && !j.done);
    if (same) { same.at = Math.max(same.at, at); pump(); return same.promise; }
    const job = { url: href, at, ahead, size, type, ranges, heard, parts: [], got: 0, tries: 0, until: 0, under: null, done: false };
    job.promise = new Promise((yes, no) => { job.yes = yes; job.no = no; });
    jobs.push(job); queueMicrotask(pump);
    return job.promise;
  };
  /* A picture, whole and unpacked before it is shown anywhere: never half of it. */
  const pictures = new Map(), disk = location.protocol === 'file:';   // (opened from disk: the browser fetches nothing, but shows pictures)
  const direct = async (url) => { const image = new Image(); image.src = url; await image.decode(); return image; };
  line.picture = (url, options) => {
    if (!pictures.has(url)) pictures.set(url, disk ? direct(url) : line.get(url, { type: 'image/webp', ...options }).then(async (blob) => {
      const image = new Image(); image.src = URL.createObjectURL(blob); await image.decode(); return image;
    }));
    return pictures.get(url);
  };
  /* A model: sent packed (.gz beside it) to a browser that can unpack it, whatever the server does by itself. */
  line.model = async (url, { zip, ...options } = {}) => {
    if (!zip || typeof DecompressionStream !== 'function') return (await line.get(url, options)).arrayBuffer();
    const blob = await line.get(url.replace(/(\.glb)/, '$1.gz'), { ...options, size: zip }), head = new Uint8Array(await blob.slice(0, 2).arrayBuffer());
    // (a server may have unpacked it on the way already)
    return head[0] === 0x1f && head[1] === 0x8b ? new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : blob.arrayBuffer();
  };
  /* A script, downloaded once and then run. */
  line.script = (url, options) => (disk ? Promise.resolve(null) : line.get(url, { type: 'text/javascript', ranges: false, ...options })).then((blob) => new Promise((yes, no) => {
    const script = document.createElement('script'); script.src = blob ? URL.createObjectURL(blob) : url;
    script.onload = yes; script.onerror = () => no(new Error(`could not run ${url}`)); document.head.append(script);
  }));
  /* Where the visitor is. */
  line.here = (at) => { if (Math.abs(at - place) < 0.3) return; place = at; pump(); };
  /* The pictures the page's own markup names (data-picture, data-at, data-size in KB): shown when they are whole. */
  const put = (el, image) => { if (el.tagName === 'IMG') el.src = image.src; else el.style.backgroundImage = `url(${image.src})`; };
  line.fill = (root = document) => {
    for (const el of root.querySelectorAll('[data-picture]')) {
      const url = el.dataset.picture, small = innerWidth < 700 && el.dataset.small, at = +el.dataset.at || 0;
      // (a phone: first as sharp as the step at rest shows it; the full one, for the camera going close, when its chapter is next)
      if (small) line.picture(small, { at, ahead: +el.dataset.ahead || 0, size: 130e3 }).then((image) => { if (!el.dataset.full) for (const one of document.querySelectorAll(`[data-picture="${url}"]`)) put(one, image); }, () => {});
      if (small && 'enough' in el.dataset) continue;   // (a phone never shows more of it)
      line.picture(url, { at, ahead: small ? 0.3 : +el.dataset.ahead || 0, size: (+el.dataset.size || 60) * 1e3, type: /jpg/.test(url) ? 'image/jpeg' : 'image/webp' })
        .then((image) => { el.dataset.full = '1'; for (const one of document.querySelectorAll(`[data-picture="${url}"]`)) put(one, image); }, () => {});
    }
  };
  line.fill();
  // (which chapter they are in, until the page's steps say so themselves)
  const chapters = ['hero', 'bmw-chapter', 'chapter-bosch', 'chapter-beyond', 'chapter-work', 'chapter-education', 'chapter-now', 'chapter-contact'].map((id) => document.getElementById(id));
  let late = 0;
  addEventListener('scroll', () => { late ||= setTimeout(() => { late = 0; let n = 0; chapters.forEach((el, i) => { if (el && el.getBoundingClientRect().top < innerHeight / 2) n = i; }); line.here(n); }, 150); }, { passive: true });
  const again = () => { for (const job of jobs) { job.until = 0; job.tries = 0; } pump(); };
  addEventListener('online', again);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) again(); });
})();
