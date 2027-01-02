/* Entry point for chapter 06 · Now (a plain classic script, like every other
 * script on this site, so the page works opened straight from disk too).
 *
 * The scene itself is js/now/now.js, bundled with the other 3D chapters into js/lab/lab.bundle.js
 * (shared three.js). One more thing is downloaded, the headset; all else is made in code. It is prepared once the scenes
 * before it are ready, or when the visitor is within a few screens of the chapter, built and its shaders
 * compiled in small slices, so a visitor scrolling past never meets a long freeze.
 *
 * The words live here, not with the 3D, and so does the chapter's clock, so they never wait for it: on
 * a slow line the chapter reads as words over its dark stage, until the picture is there. If the 3D can't start at all, the chapter becomes a short ordinary page of the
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
  // (a phone may take the graphics away: then the words stand on the dark stage, not before a white square)
  canvas.addEventListener('webglcontextlost', () => { canvas.style.visibility = 'hidden'; });

  /* ---------------- the words, and the clock ---------------- */
  const words = (() => {
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const smooth = (t) => t * t * (3 - 2 * t);
    /* c: how many screens into the chapter the visitor is (an iPad's; on a phone the same story takes a
       tenth less, css/style.css). It follows the scroll as js/bmw/drive.js does, like a camera on a
       spring: a jerky or hard scroll still reads as one smooth move, and a still page is still. After a
       jump (the dial, a link) it is simply there. */
    const END = 2.48, W = 15;
    let c = null, pace = 0;
    /* The light that prints the chip has a follower of its own, p, a place on the same clock: quicker than the
       camera, so that it sticks to the finger, and without weight, so that it never goes too far and comes back.
       PRINT: where on the clock it sets off up the silicon, where it has printed the last row, and where it has
       run on over the frame and is gone. However hard the flick, that takes its time (LASTS, in seconds). The camera
       follows the light, so it never leaves a chip that isn't finished; and the light waits for the camera (NEAR). */
    const PRINT = [1.862, 2.205, 2.36], LASTS = [0.85, 0.50], NEAR = 0.16;
    let p = 0, fresh = 0;
    // how far up the chip is printed, in its own heights (uFront, js/now/chip.js): a fifth of it when one arrives
    function front(at) {
      const [a, b, e] = PRINT, x = clamp((at - b) / (e - b)), v = 0.82 * (e - b) / (b - a);
      return 0.2 + 0.82 * clamp((at - a) / (b - a)) + v * x + (0.78 - v) * x * x;   // (it gathers speed over the frame)
    }
    function follow(goal, dt, haste) {
      const [a, b, e] = PRINT, was = front(p), n = Math.ceil(dt * 120) || 1, h = dt / n;
      for (let i = 0; i < n; i++) {
        // (before and after there is nothing of it to see: there it is where the scroll is)
        if ((p <= a && goal <= a) || (p >= e && goal >= e)) { p = goal; break; }
        p = clamp(p, a, e);
        const to = goal > p ? Math.min(goal, Math.max(p, c + NEAR)) : Math.max(goal, Math.min(p, c - NEAR)), left = Math.abs(to - p);
        const top = haste * (p < b || (p === b && to < p) ? (b - a) / LASTS[0] : (e - b) / LASTS[1]);
        p = left < 2e-4 ? to : p + Math.sign(to - p) * Math.min(left * (1 - Math.exp(-30 * h)), Math.min(top, Math.sqrt(9 * left)) * h);
      }
      const quick = dt ? clamp(Math.abs(front(p) - was) / dt) : 0;
      fresh += (quick - fresh) * (1 - Math.exp(-(quick > fresh ? 14 : 5) * dt));
      if (fresh < 0.004) fresh = 0;
    }
    /* Then chapter 07's way out of the headset (js/now/rest.js): u, how far through it, 0..1. It begins
       as this chapter comes to its last picture, and on the way back this chapter waits for it and then
       goes on no faster than a slow turn (`hold`), so the two are one move, without a stop between them.
       However hard the flick it takes about two seconds, unless the visitor is already far back. */
    const PACE = 0.42, PUSH = 1.6;
    /* Where both lenses stand before the camera it rests (REST, js/now/rest.js), for as long as the visitor
       does not scroll on: a stretch of the page (HOLD) in which it hardly turns (DRIFT: just enough that the picture
       answers whoever scrolls), and then it sets off gently. */
    const REST = 0.35, HOLD = [0.33, 0.52], DRIFT = 0.08;
    const way = (x) => (x < HOLD[0] ? REST * x / HOLD[0] : REST + DRIFT * (x - HOLD[0]) + (1 - REST - DRIFT * (1 - HOLD[0])) * clamp((x - HOLD[1]) / (1 - HOLD[1])) ** 1.4);
    let waited = false, u = 0, run = 0, was = 0, hold = 0, jumped = false, passed = 1, rising = false;
    addEventListener('scenesettle', () => { jumped = true; });   // (js/chapters.js: the dial, a link)
    function clock(dt) {
      // (until all of its light is there, this chapter has not begun: js/story.js)
      const dark = state.light < 1, told = dark ? 0 : clamp(state.progress || 0) * END, out = way(clamp(state.leave || 0)), at = told + out * 1.8;
      const jump = jumped || c === null || dt >= 1 || (Math.abs(at - was) > 1.5 && !waited);
      passed = jump ? 1 : dt;
      was = at; jumped = false; waited = Boolean(dark || state.late);   // (let go after chapter 05: no jump, the camera goes after the page)
      if (jump) hold = 0; else if (u > 0.03) hold = END; else if (hold) hold -= (1.3 + 3 * clamp(hold - told - 0.5)) * dt;
      if (u <= 0.03 && hold <= told) hold = 0;
      const far = Math.max(0, Math.abs(at - c) - 1.5 + 2 * (state.above || 0));   // (left far behind, it hurries: but over the print only on the way back)
      if (jump) { c = p = hold || told; pace = fresh = 0; } else {
        follow(hold || told, dt, at < c ? 1 + 2 * far : 1);
        const goal = p;
        const x = c - goal, e = Math.exp(-W * dt), k = (pace + W * x) * dt, to = goal + (x + k) * e, v = (pace - W * k) * e;
        // (and it has a top speed, so one swipe doesn't rush through a picture nobody has seen yet; a lower one on the way to the chip and back)
        const most = 1.15 * (1 - 0.38 * smooth(clamp((c - 1.30) / 0.14)) * (1 - smooth(clamp((c - 1.76) / 0.10)))) * (1 + 2 * far) * dt;
        pace = Math.abs(to - c) > most ? Math.sign(to - c) * most / (dt || 1) : v; c += clamp(to - c, -most, most);
        if (Math.abs(c - goal) < 1e-4 && Math.abs(pace) < 1e-3) { c = goal; pace = 0; }
      }
      state.front = front(p); state.fresh = fresh;
      state.begun = c > 0.02;                     // (chapter 05 waits with its wall until this is over: js/story.js)
      const to = c > END - 0.10 ? out : 0;
      if (jump) { u = to; run = 0; } else {
        // (the first part of it goes more slowly: there is a line to read)
        const slow = u < REST ? 0.62 : 1;
        const back = 3 * clamp(END - told - 0.3), most = PACE * slow + back, push = PUSH * (1 + back / PACE), n = Math.ceil(dt / 0.034) || 1, h = dt / n;
        for (let i = 0; i < n; i++) {
          // (it slows down more and more softly and is there: a last little step at the end would be seen)
          const left = to - u, want = Math.sign(left) * Math.min(most, 2.1 * (1 + back) * Math.abs(left) ** 0.75);
          run += clamp(want - run, -push * h, push * h);
          u = clamp(u + run * h);
        }
        if (Math.abs(to - u) < 1e-5 && Math.abs(run) < 0.002) { u = to; run = 0; }
      }
      state.exit = u;
      return c;
    }

    // when each comes up, is there, starts to go and is gone
    const $ = (q) => section.querySelector(q), $$ = (q) => [...section.querySelectorAll(q)];
    const lines = [
      { parts: $$('.slate > *'), at: [0.02, 0.20, 0.58, 0.66], calm: 0.75, up: 0 },   // (calm: the seconds it takes at the least: it follows the dust's soft landing)
      { parts: [...$('.moment').children], at: [0.76, 1.02, 1.36, 1.44] },   // It teaches people how computer chips are made.
      // (the small one in the corner comes once the large one has gone: on a phone it stands in the same place)
      { parts: $$('.slate-dock'), at: [0.70, 0.78, 1.36, 1.44], dock: true },
    ];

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

    /* The other lines each go by what they speak of: the first comes with the camera, on the clock; the small one under
       it once the last row is printed, and it is gone before the light takes the pattern away again (`front`); the next
       two on the way out (u): over the headset, and under it when both lenses can be seen. */
    const said = [
      { el: $('.now-light'), by: () => c, at: [1.60, 1.76], gone: [0.02, 0.07] },
      { el: $('.now-self'), by: () => state.front, at: [1.40, 1.78], gone: [0.02, 0.07] },
      { el: $('.now-why'), by: () => u, at: [0.07, 0.13], gone: [0.368, 0.425] },
      { el: $('.now-last'), by: () => u, at: [0.29, 0.34], gone: [0.368, 0.425] },
    ];
    function say() {
      for (const ln of said) {
        const up = smooth(clamp((ln.by() - ln.at[0]) / (ln.at[1] - ln.at[0]))), k = up * (1 - smooth(clamp((u - ln.gone[0]) / (ln.gone[1] - ln.gone[0])))), key = k.toFixed(3);
        if (key === ln.last) continue;
        ln.last = key; ln.el.style.opacity = key; ln.el.style.transform = `translate3d(0, ${((1 - up) * 14).toFixed(1)}px, 0)`;
      }
    }

    // One part after another, by opacity and place alone.
    function draw(now) {
      reach(); say();
      for (const ln of lines) {
        const [a, b, d, e] = ln.at; let up = clamp((now - a) / (b - a));
        if (ln.calm) { const to = up; up = ln.up = Math.min(to, ln.up + passed / ln.calm); rising = up < to; }
        const off = smooth(clamp((now - d) / (e - d)));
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

    // Where each text is fully up, on the chapter's own 0..1 (js/stops.js); and of the chip that is printed: as one
    // arrives, and finished. (The light sets off right where the page comes to rest: the next touch already moves it.)
    const RESTS = [[1.838, 1.90], [2.368, 2.43]];
    window.NowStops = () => [...lines.filter((ln) => !ln.dock).map((ln) => [ln.at[1], ln.at[2]]), ...RESTS].map(([a, b]) => [a / END, b / END]);
    // (and that of the two lines over and under the lenses, on chapter 07's)
    window.NowLastStop = () => (section.classList.contains('is-plain') ? null : HOLD);
    // how far down the picture the chapter's one text beside the headset reaches (0..1): on a tall screen it keeps clear of it
    function low() {
      const m = $('.moment'), s = canvas.getBoundingClientRect();
      return (m.getBoundingClientRect().bottom - s.top) / Math.max(1, s.height);
    }
    // and the place chapter 07's words leave for the headset, in shares of the picture: [left, right, top, bottom]
    function room() {
      const box = (q) => contact.querySelector(q).getBoundingClientRect(), s = box('.story-stage'), a = box('.finale'), b = box('.finale-footer');
      const w = Math.max(1, s.width), h = Math.max(1, s.height), end = (a.right - s.left) / w, tall = w < h;
      // (on a phone the dial's hint comes up just over the last lines)
      // (measured as if they had not come up yet, whenever it is asked: the headset must not change its size)
      const low = b.top - s.top + 16 - new DOMMatrixReadOnly(getComputedStyle(contact.querySelector('.finale-footer')).transform).m42;
      return tall ? [0.05, 0.95, (box('.reach').bottom - s.top + 14) / h, (low - (w > 480 ? 10 : 36)) / h] : [end, 1, 0, 1];
    }
    return { clock, draw, low, room, still: () => pace === 0 && run === 0 && fresh === 0 && !rising };
  })();

  // Until the picture is there they run on their own, on the same clock.
  let api = null, failed = false, talking = 0, talkedAt = 0;
  function talk(now) {
    talking = 0;
    if (api || !state.visible || section.classList.contains('is-plain')) return;
    talking = requestAnimationFrame(talk);
    const c = words.clock(talkedAt ? Math.min(0.5, (now - talkedAt) / 1000) : 1);
    words.draw(c);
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
    failed = state.made = true;
    stage.classList.add('is-failed');
    shorten();
  }

  /* ---------------- loading ---------------- */
  let loading = null, near = false, tries = 0;
  const close = () => near || state.visible || state.soon;
  function load() {
    if (loading) return loading;
    loading = (async () => {
      try {
        if (!window.canScene3D()) throw new Error('WebGL 2 unavailable');
        // the headset it opens on: the same model the site's opening puts on (failing soft: the chip alone)
        const model = window.loadQuestModel().catch((e) => { console.warn('Now chapter: no headset model —', e); return null; });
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
        api = await bundle.startNow({ canvas, stage, state, words, quest, pause });
        window.NowScene = api; state.made = true;   // (js/story.js: the star dust may have been waiting for it)
        // (someone already in it sees the picture come up behind the words instead of cutting in)
        stage.classList.toggle('is-late', Boolean(state.visible));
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
  }, { rootMargin: '600% 0px 300% 0px' });
  io.observe(section);
})();
