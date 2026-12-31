/* Entry point for chapter 06 · Now (a plain classic script, like every other
 * script on this site, so the page works opened straight from disk too).
 *
 * The scene itself is js/now/now.js, bundled with the other 3D chapters into js/lab/lab.bundle.js
 * (shared three.js). Two more things are downloaded, the headset and a picture of the light inside the
 * chip that opens (assets/now/chip-light); all else is made in code. It is prepared once the scenes
 * before it are ready, or when the visitor is within a few screens of the chapter, built and its shaders
 * compiled in small slices, so a visitor scrolling past never meets a long freeze.
 *
 * The words live here, not with the 3D, and so does the chapter's clock, so they never wait for it: on
 * a slow line the chapter reads as words over its dark stage, with the line of light it opens on, until
 * the picture is there. If the 3D can't start at all, the chapter becomes a short ordinary page of the
 * same words.
 */
(() => {
  const base = document.currentScript.src;
  const section = document.getElementById('chapter-now');
  const stage = section && section.querySelector('.now-scene');
  const canvas = section && section.querySelector('.now-canvas');
  if (!section || !stage || !canvas) return;
  // Without the scroll story (reduced motion, or GSAP missing) the chapter is an ordinary page
  // and its 3D is never shown: building it would only cost, and would take the words with it.
  if (!document.documentElement.classList.contains('has-story')) return;

  const state = (window.NowState = window.NowState || { progress: 0, visible: false });

  /* ---------------- the words, and the clock ---------------- */
  const words = (() => {
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const smooth = (t) => t * t * (3 - 2 * t);
    /* c: how many screens into the chapter the visitor is (an iPad's; on a phone the same story takes a
       tenth less, css/style.css). It follows the scroll as js/bmw/drive.js does, like a camera on a
       spring: a jerky or hard scroll still reads as one smooth move, and a still page is still. After a
       jump (the dial, a link) it is simply there. */
    const SHUT = 1.8, OPEN = 2.12, W = 15;   // (where the chip opens, and how long it takes until it is closed again)
    let END = 5.85;
    let c = null, pace = 0;
    /* While the chip is open the picture has a top speed. One swipe carries the page from one text to the
       next, and the chip would have opened before anyone had seen it. So the camera brakes ahead of that
       stretch (CALM: from, to, screens a second as it opens and as it closes) and comes gently to its rest.
       Who scrolls slowly never meets this, and who is off to somewhere much further (`hurry`) isn't kept
       waiting. */
    let CALM = [SHUT, 4.35, 0.68, 0.80], calm = false, aimed = 0, own = 0;
    function most(way) {
      if (!CALM || (way > 0 ? c > CALM[1] : c < CALM[0])) return Infinity;
      return Math.sqrt(CALM[c < 3.13 ? 2 : 3] ** 2 + 6 * Math.max(0, way > 0 ? CALM[0] - c : c - CALM[1]));
    }
    /* Then chapter 07's way out of the headset (js/now/rest.js): u, how far through it, 0..1. It begins
       as this chapter comes to its last picture, and on the way back this chapter waits for it and then
       goes on no faster than a slow turn (`hold`), so the two are one move, without a stop between them.
       However hard the flick it takes about two seconds, unless the visitor is already far back. */
    const PACE = 0.42, PUSH = 1.6;
    let u = 0, run = 0, was = 0, hold = 0, jumped = false;
    addEventListener('scenesettle', () => { jumped = true; });   // (js/chapters.js: the dial, a link)
    function clock(dt) {
      const told = clamp(state.progress || 0) * END, out = clamp(state.leave || 0), at = told + out * 1.8;
      const jump = jumped || c === null || dt >= 1 || Math.abs(at - was) > 1.5;
      was = at; jumped = false;
      if (jump) hold = 0; else if (u > 0.03) hold = END; else if (hold) hold -= (1.3 + 3 * clamp(hold - told - 0.5)) * dt;
      if (u <= 0.03 && hold <= told) hold = 0;
      const goal = hold || told;
      if (jump) { c = goal; pace = own = 0; calm = false; } else {
        const x = c - goal, e = Math.exp(-W * dt), k = (pace + W * x) * dt, to = goal + (x + k) * e, v = (pace - W * k) * e, way = -Math.sign(x);
        const hurry = 1 + 2 * Math.max(0, Math.abs(at - c) - 2.8) + 7 * clamp((1.1 - told) / 0.9);
        own += ((goal - aimed) / (dt || 1) - own) * (1 - Math.exp(-dt * 12));   // (how fast the page itself goes)
        if (calm || Math.max(way * v, way * (to - c) / (dt || 1)) > most(way) * hurry) {
          const n = Math.ceil(dt / 0.017) || 1, h = dt / n, from = c;
          for (let i = 0; i < n; i++) {
            const left = Math.max(0, way * (goal - c)), rest = hold ? left : Math.max(0, way * (at - c)), page = Math.max(0, way * own);
            const want = Math.min(most(way) * hurry, page + Math.sqrt(2 * hurry * rest), page + 8 * left);
            pace += clamp(way * want - pace, -6 * hurry * h, 6 * hurry * h);
            c += pace * h;
          }
          calm = way * (to - from) > way * (c - from);   // (until the spring is the slower one again)
        }
        if (!calm) {
          c = to; pace = v;
          // (in the hardest flick it is towed along, this far behind: it never cuts to another picture)
          if (Math.abs(c - goal) > 1.4) c = goal + Math.sign(c - goal) * 1.4;
        }
        if (Math.abs(c - goal) < 1e-4 && Math.abs(pace) < 1e-3) { c = goal; pace = 0; calm = false; }
      }
      aimed = goal;
      const to = c > END - 0.04 ? out : 0;
      if (jump) { u = to; run = 0; } else {
        // (it goes slowly past the one line there is to read on the way)
        const slow = to > u ? 1 - 0.6 * smooth(clamp((u - 0.19) / 0.05)) * (1 - smooth(clamp((u - 0.30) / 0.05))) : 1;
        const back = 3 * clamp(END - told - 0.3), most = PACE * slow + back, push = PUSH * (1 + back / PACE), n = Math.ceil(dt / 0.034) || 1, h = dt / n;
        for (let i = 0; i < n; i++) {
          const left = to - u, want = Math.sign(left) * Math.min(most, Math.sqrt(1.3 * push * Math.abs(left)), 9 * Math.abs(left));
          run += clamp(want - run, -push * h, push * h);
          u = clamp(u + run * h);
        }
        if (Math.abs(to - u) < 3e-4 && Math.abs(run) < 0.01) { u = to; run = 0; }
      }
      state.exit = u;
      return c;
    }

    // when each comes up, is there, starts to go and is gone
    const $ = (q) => section.querySelector(q), $$ = (q) => [...section.querySelectorAll(q)];
    const CHIPS = [1.08, 1.17, 1.40, 1.46];      // Inside, it runs on chips.
    const SWITCHES = [2.90, 3.00, 3.36, 3.42];   // Billions of tiny switches.
    const TIMES = [CHIPS, SWITCHES,
      [4.52, 4.68, 5.42, 5.50],   // Why VR
    ];
    let lines = [
      { parts: $$('.slate > *'), at: [0.28, 0.42, 0.90, 0.96] },
      ...$$('.moment').map((m, i) => ({ parts: [...m.children], at: TIMES[i], disc: i === 2 })),
      // (the small one in the corner comes once the large one has gone: on a phone it stands in the same place.
      // It is away while the chip's face or the copper in it fills the picture)
      { parts: $$('.slate-dock'), at: [0.98, 1.06, 5.52, 5.62], away: [[1.46, 1.54, 2.90, 3.00], [3.36, 3.42, 4.32, 4.42]], dock: true },
    ];

    // (beside the disc there is room for its words a little sooner than above it)
    const beside = matchMedia('(min-aspect-ratio: 1/1)'), early = (ln) => (ln.disc && beside.matches ? 0.1 : 0);

    // Chapter 07's words: up as the headset comes to rest on the table, one after another. (On the way
    // back they go with the scroll itself: their page moves on before the picture does.)
    const contact = document.getElementById('chapter-contact');
    const last = contact ? [...contact.querySelectorAll('.finale > *:not(.reach), .reach > *, .finale-footer')].map((el, i) => ({ el, from: 0.62 + i * 0.022 })) : [];
    contact?.addEventListener('focusin', () => {
      if (u > 0.8 || section.classList.contains('is-plain')) return;
      scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }); jumped = true;
    });
    function reach() {
      const now = Math.min(u, (state.leave || 0) + 0.25), key = now.toFixed(3);
      if (key === reach.last) return;
      reach.last = key;
      for (const { el, from } of last) {
        const k = smooth(clamp((now - from) / 0.07));
        el.style.opacity = k.toFixed(3); el.style.transform = `translate3d(0, ${((1 - k) * 16).toFixed(1)}px, 0)`;
      }
      contact?.classList.toggle('is-there', now > 0.7);
    }

    // One line stands under the two lenses for a moment, before the camera goes round the headset.
    const lastLine = $('.now-last'), SAID = [0.215, 0.245, 0.325, 0.355];
    function say() {
      const k = smooth(clamp((u - SAID[0]) / (SAID[1] - SAID[0]))) * (1 - smooth(clamp((u - SAID[2]) / (SAID[3] - SAID[2])))), key = k.toFixed(3);
      if (key !== say.last) lastLine.style.opacity = say.last = key;
    }

    // One part after another, by opacity and place alone.
    function draw(now) {
      reach(); say();
      for (const ln of lines) {
        const [a, b, d, e] = ln.at, up = clamp((now + early(ln) - a) / (b - a));
        let off = smooth(clamp((now - d) / (e - d)));
        if (ln.away) for (const w of ln.away) off = Math.max(off, smooth(clamp((now - w[0]) / (w[1] - w[0]))) * (1 - smooth(clamp((now - w[2]) / (w[3] - w[2])))));
        const key = `${up.toFixed(3)}|${off.toFixed(3)}`;
        if (key === ln.last) continue;
        ln.last = key;
        const n = ln.parts.length, late = n > 1 ? 0.45 : 0;
        ln.parts.forEach((el, i) => {
          const k = smooth(clamp((up - (i / n) * late) / (1 - late)));
          el.style.opacity = (k * (1 - off)).toFixed(3);
          el.style.transform = `translate3d(0, ${ln.dock ? 0 : ((1 - k) * 20 - off * 12).toFixed(1)}px, 0)`;
        });
      }
    }
    // without the headset the wafer has the first part to itself, and nothing is said about what is inside
    // or about its lenses
    function noHeadset() {
      lastLine.hidden = true;
      for (const ln of lines) if (ln.at === CHIPS) ln.parts[0].parentNode.hidden = true;
      lines = lines.filter((ln) => ln.at !== CHIPS);
    }
    // Without the picture of its light the chip stays shut: the chapter is that much shorter, and goes straight
    // on to the wafer. (Whoever is there already, or past it, stays before the very same picture.)
    async function shut() {
      if (!lines.some((ln) => ln.at === SWITCHES)) return;
      if (!state.visible) await window.SceneIdle.quiet(200, 2500);
      const range = section._sceneRange, told = clamp(state.progress || 0) * END, y = scrollY;
      const past = range ? clamp(told - SHUT, 0, OPEN) / END * (range.end - range.start) : 0;
      for (const ln of lines) if (ln.at === SWITCHES) ln.parts[0].parentNode.hidden = true;
      lines = lines.filter((ln) => ln.at !== SWITCHES);
      const sooner = (t) => (t > SHUT + OPEN ? t - OPEN : t);
      for (const ln of lines) {
        ln.at = ln.at.map(sooner);
        if (ln.away) ln.away = [[ln.away[0][0], ln.away[0][1], ...ln.away[1].slice(2).map(sooner)]];
      }
      END -= OPEN; CALM = null; jumped = true;
      section.classList.add('is-shut');
      if (past) scrollTo({ top: y - past, behavior: 'instant' });
      window.ScrollTrigger?.refresh();
    }
    /* The line of light the chapter opens on is the page's own (.light-line): the very one chapter 05
       ends with. The 3D draws the same one from the moment it moves. */
    const lamp = $('.light-line');
    let shown = null;
    function line(on) { if (lamp && on !== shown) { shown = on; lamp.classList.toggle('is-on', on); } }

    // Where each text is fully up, on the chapter's own 0..1 (js/stops.js).
    window.NowStops = () => lines.filter((ln) => !ln.dock).map((ln) => [(ln.at[1] - early(ln)) / END, ln.at[2] / END]);
    // (and that of the line under the lenses, on chapter 07's)
    window.NowLastStop = () => (section.classList.contains('is-plain') || lastLine.hidden ? null : SAID.slice(1, 3));
    // how far down the picture they reach (0..1): on a tall screen it has to keep clear of them. All of them, or one;
    // or 'few', two lines and a small one, which is what the headset leaves room for
    function low(which = '') {
      const s = canvas.getBoundingClientRect(), all = $$('.moment' + (which === 'few' ? '' : which)).filter((m) => !m.hidden), px = (el, what) => parseFloat(getComputedStyle(el)[what]) || 0;
      if (which !== 'few') return Math.max(...all.map((m) => m.getBoundingClientRect().bottom - s.top)) / Math.max(1, s.height);
      const text = $('.moment-text'), note = $('.moment-note');
      return (all[0].getBoundingClientRect().top - s.top + 2 * px(text, 'lineHeight') + px(note, 'marginTop') + px(note, 'lineHeight')) / Math.max(1, s.height);
    }
    // and the place chapter 07's words leave for the headset, in shares of the picture: [left, right, top, bottom]
    function room() {
      const box = (q) => contact.querySelector(q).getBoundingClientRect(), s = box('.story-stage'), a = box('.finale'), b = box('.finale-footer');
      const w = Math.max(1, s.width), h = Math.max(1, s.height), end = (a.right - s.left) / w, tall = w < h;
      // (on a phone the dial's hint comes up just over the last lines)
      return tall ? [0.05, 0.95, (box('.reach').bottom - s.top + 14) / h, (b.top - s.top - (w > 480 ? 10 : 36)) / h] : [end, 1, 0, 1];
    }
    return { clock, draw, noHeadset, shut, line, low, room, still: () => pace === 0 && run === 0 };
  })();

  // Until the picture is there they run on their own, on the same clock.
  let api = null, failed = false, talking = 0, talkedAt = 0;
  function talk(now) {
    talking = 0;
    if (api || !state.visible || section.classList.contains('is-plain')) return;
    talking = requestAnimationFrame(talk);
    const c = words.clock(talkedAt ? Math.min(0.5, (now - talkedAt) / 1000) : 1);
    words.draw(c);
    words.line(c < (failed ? 0.05 : 0.28));   // (it waits for the picture, but never behind the words)
    talkedAt = now;
  }

  /* ---------------- if the 3D can't start ---------------- */
  /* The words are the chapter then: a short ordinary page of them (.is-plain, css/style.css).
     That changes the length of the page, so it waits until the visitor is above the chapter,
     and pauses; someone already in it reads the words over the dark stage as they scroll. */
  const goPlain = () => {
    if (section.classList.contains('is-plain') || section.getBoundingClientRect().top < innerHeight) return;
    section.classList.add('is-plain');
    document.documentElement.classList.add('now-is-plain');
    window.ScrollTrigger?.refresh();
  };
  const shorten = () => window.SceneIdle.quiet(200, 2500).then(goPlain);
  function fail(err) {
    console.warn('Now chapter: 3D scene unavailable —', err);
    failed = true;
    stage.classList.add('is-failed');
    shorten();
  }

  /* ---------------- loading ---------------- */
  /* The light inside the opening chip, worked out beforehand (js/now/inside.js): four grey pictures under each
     other, of numbers, not colours, so nothing may be converted. A page opened from disk can't fetch, and takes
     the copy that is a script. */
  async function chipLight() {
    const url = (type) => new URL(`../../assets/now/chip-light.${type}?v=1`, base).href;
    const fetched = async () => { const r = await fetch(url('webp')); if (!r.ok) throw new Error(`the chip's light: ${r.status}`); return r.blob(); };
    const script = () => new Promise((resolve, reject) => {
      const el = document.createElement('script');
      el.src = url('js');
      el.onload = () => {
        resolve(new Blob([Uint8Array.from(atob(window.NowAssets['chip-light']), (c) => c.charCodeAt(0))], { type: 'image/webp' }));
        delete window.NowAssets['chip-light'];
      };
      el.onerror = () => reject(new Error("could not load the chip's light"));
      document.head.appendChild(el);
    });
    return createImageBitmap(await (location.protocol === 'file:' ? script() : fetched().catch(script)), { colorSpaceConversion: 'none' });
  }
  let loading = null, near = false, tries = 0;
  const close = () => near || state.visible || state.soon;
  function load() {
    if (loading) return loading;
    loading = (async () => {
      try {
        if (!window.canScene3D()) throw new Error('WebGL 2 unavailable');
        // the headset it opens on: the same model the site's opening puts on (failing soft: the wafer alone)
        const model = window.loadQuestModel().catch((e) => { console.warn('Now chapter: no headset model —', e); return null; });
        const light = chipLight(); light.catch(() => {});   // (now.js waits for it, and does without it)
        const bundle = await window.loadScene3D().catch((e) => { e.again = true; throw e; });
        // one step per frame; far from the chapter, steps also wait for a pause in the scrolling, so
        // that it isn't built in the middle of someone's first swipes through the chapters above it.
        // A `heavy` one waits longer for it; if every step did, someone who never stops would find the
        // chapter unready.
        const step = (heavy) => window.SceneIdle.pauseUntil(close, 120, heavy ? 600 : 200);
        // A heavy one also lets chapter 04's room finish its own first drawing. In a fast scroll the two
        // met on the graphics card, and the page stood still for up to half a second. (Never when the
        // visitor is already here, and never for long.)
        const pause = async (heavy) => {
          for (const until = performance.now() + 1500; heavy && window.HiWiLabState?.drawing && !state.visible && performance.now() < until;) await new Promise((r) => setTimeout(r, 40));
          return step(heavy);
        };
        const quest = await model;
        // (someone already in it sees the picture come up behind the words instead of cutting in)
        if (state.visible) stage.classList.add('is-late');
        api = await bundle.startNow({ canvas, stage, state, words, quest, light, pause });
        window.NowScene = api;
        stage.classList.add('is-ready');
        api.wake();
      } catch (err) {
        // A download that failed (a weak connection) is tried once more, when the visitor is near.
        if (err.again && !tries++) {
          loading = null;
          if (close()) setTimeout(load, 1500);
          return;
        }
        fail(err);
      }
    })();
    return loading;
  }
  // js/story.js calls this whenever state.visible (the chapter is on screen) or state.soon (it is
  // within a few screens) changes.
  state.changed = () => {
    if (api) { api.fit(); api.wake(); return; }
    if (failed) { if (!state.visible) shorten(); } else if (close()) load();
    if (state.visible && !talking) { talkedAt = 0; talking = requestAnimationFrame(talk); }
  };
  state.changed();

  // After the BMW bridge, the portrait and the lab, without waiting long for a pause in the
  // scrolling: someone scrolling straight on should find it ready when they arrive.
  window.SceneIdle?.prepare(4, load, 300, 700);
  if (!('IntersectionObserver' in window)) { load(); return; }
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    near = true;
    load();
  }, { rootMargin: '600% 0px 600% 0px' });
  io.observe(section);
})();
