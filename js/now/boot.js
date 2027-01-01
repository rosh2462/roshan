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
    /* Two places, each a function of the page's (js/steps.js), x counted in the chapter's own steps: c, on the way
       from the headset to its chip and the printing of it; and u, on chapter 07's way out of the headset (js/now/rest.js),
       where both lenses stand before the camera at REST.
       PRINT: where on c the light that prints the chip sets off up the silicon, where it has printed the last row, and
       where it has run on over the frame and is gone. */
    const END = 2.48, PRINT = [1.862, 2.205, 2.36], REST = 0.37;
    const me = window.Steps.chapter('chapter-now'), IN = window.Steps.table([[-1, 0], [-0.45, 0], [0, 0.44], [1, 1.19], [2, 1.87], [3, 2.42], [3.15, END]]), OUT = window.Steps.table([[3.08, 0], [4, REST], [5, 1]]);
    let c = null, u = 0, was = -1;
    // how far up the chip is printed, in its own heights (uFront, js/now/chip.js): a fifth of it when one arrives
    function front(at) {
      const [a, b, e] = PRINT, x = clamp((at - b) / (e - b)), v = 0.82 * (e - b) / (b - a);
      return 0.2 + 0.82 * clamp((at - a) / (b - a)) + v * x + (0.78 - v) * x * x;   // (it gathers speed over the frame)
    }
    let moving = false;
    function clock() {
      const x = window.Steps.rowAt(window.Steps.place()) - me.first;
      moving = x !== was; was = x;
      c = IN.at(x); u = OUT.at(x);
      state.front = front(c);
      // (what has just been printed still glows, while the light is under way)
      const k = clamp((c - PRINT[0]) / (PRINT[2] - PRINT[0])); state.fresh = smooth(clamp(k / 0.2)) * (1 - smooth(clamp((k - 0.7) / 0.3)));
      state.exit = u;
      return c;
    }

    // when each comes up, is there, starts to go and is gone
    const $ = (q) => section.querySelector(q), $$ = (q) => [...section.querySelectorAll(q)];
    const lines = [
      { parts: $$('.slate > *'), at: [0.10, 0.38, 0.58, 0.66] },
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
      window.Steps.go(window.Steps.last, 'jump');
    });
    function reach() {
      const now = u, key = now.toFixed(3);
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
        const [a, b, d, e] = ln.at, up = clamp((now - a) / (b - a));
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
    return { clock, draw, low, room, still: () => !moving };
  })();

  // Until the picture is there they run on their own, on the same clock.
  let api = null, failed = false, talking = 0, talkedAt = 0;
  function talk(now) {
    talking = 0;
    if (api || !state.visible || section.classList.contains('is-plain')) return;
    talking = requestAnimationFrame(talk);
    words.draw(words.clock());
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
