/* Entry point for chapter 06 · Now (a plain classic script, like every other
 * script on this site, so the page works opened straight from disk too).
 *
 * The scene itself is js/now/now.js (with js/now/city.js and js/now/post.js), bundled
 * with the other 3D chapters into js/lab/lab.bundle.js (shared three.js). Nothing else
 * is downloaded: the city is made in code. It is prepared once the scenes before it are
 * ready, or when the visitor is within a few screens of the chapter, built and its
 * shaders compiled in small slices, so a visitor scrolling past never meets a long
 * freeze.
 *
 * The words live here, not with the 3D, so they never wait for it: on a slow line the
 * chapter reads as words over its dark stage until the picture fades in behind them. If the
 * 3D can't start at all, the chapter becomes a short ordinary page of the same words.
 */
(() => {
  const section = document.getElementById('chapter-now');
  const stage = section && section.querySelector('.now-scene');
  const canvas = section && section.querySelector('.now-canvas');
  if (!section || !stage || !canvas) return;
  // Without the scroll story (reduced motion, or GSAP missing) the chapter is an ordinary page
  // and its 3D is never shown: building it would only cost, and would take the words with it.
  if (!document.documentElement.classList.contains('has-story')) return;

  const state = (window.NowState = window.NowState || { progress: 0, reveal: 0, visible: false });

  /* ---------------- the words: one short line at a time ---------------- */
  const words = (() => {
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const seg = (p, a, b) => clamp((p - a) / (b - a));
    const smooth = (t) => t * t * (3 - 2 * t);
    /* Monotone cubic (Fritsch–Carlson): smooth speed through every key, no overshoot. */
    function pchip(xs, ys, endSlope = 1, startSlope = 0) {
      const n = xs.length, h = [], d = [], m = new Array(n).fill(0);
      for (let k = 0; k < n - 1; k++) { h[k] = xs[k + 1] - xs[k]; d[k] = (ys[k + 1] - ys[k]) / h[k]; }
      for (let k = 1; k < n - 1; k++) {
        if (d[k - 1] * d[k] <= 0) continue;
        const w1 = 2 * h[k] + h[k - 1], w2 = h[k] + 2 * h[k - 1];
        m[k] = (w1 + w2) / (w1 / d[k - 1] + w2 / d[k]);
      }
      m[0] = d[0] * startSlope; m[n - 1] = d[n - 2] * endSlope;
      return (x) => {
        if (x <= xs[0]) return ys[0];
        if (x >= xs[n - 1]) return ys[n - 1] + m[n - 1] * (x - xs[n - 1]);
        let k = 0; while (x > xs[k + 1]) k++;
        const t = (x - xs[k]) / h[k], t2 = t * t, t3 = t2 * t;
        return (2 * t3 - 3 * t2 + 1) * ys[k] + (t3 - 2 * t2 + t) * h[k] * m[k] + (-2 * t3 + 3 * t2) * ys[k + 1] + (t3 - t2) * h[k] * m[k + 1];
      };
    }

    /* One clock for the whole chapter: c = s through the X-ray (0..1), then 1 + q through the
       city. PACE says where it is after so many screens of scrolling (of PACE_LEN), so the
       story can linger on what matters (the job, the reveal, the mistake and its undoing) and
       pass quickly over the travel between. The picture and the words both run on c: they
       slow down and speed up together, and can't drift apart. */
    // the city's own clock runs past 1 a little at the end: the camera rises over the relit city
    const Q_END = 1.14;
    const PACE_LEN = 9.5;
    const PACE = [
      [0.45, 0], [1.75, 0.34],                  // out of the lens; round to the front as the title goes
      [2.3, 0.6], [3.1, 0.935], [3.23, 1.03],   // the scan; the dive into its chip, and straight on through (both sides ease to a stop there)
      [3.65, 1.135], [4.25, 1.27],              // the city wakes; low between the towers
      [5.05, 1.4], [5.45, 1.47],                // up to a fingertip, and a moment there
      [5.9, 1.55], [6.3, 1.64], [6.65, 1.71],   // the chip; back down over the city
      [7.07, 1.765], [7.5, 1.843], [8.0, 1.857],// the mistake, the dark, held
      [8.32, 1.905], [8.7, 2], [9.5, 1 + Q_END],// the rewind; rising over the lit city
    ];
    let pace = pchip(PACE.map((k) => k[0] / PACE_LEN), PACE.map((k) => k[1]), 0.4, 0);
    // when each line comes up, is fully there, starts to go and is gone: the X-ray's, on s ...
    const XL = [[0.33, 0.37, 0.48, 0.52], [0.58, 0.62, 0.73, 0.76], [0.77, 0.8, 0.91, 0.95]];
    // ... and the city's, on q
    const LINES = [
      [0.12, 0.15, 0.225, 0.265],     // Imagine a city…
      [0.33, 0.37, 0.445, 0.475],     // …smaller than your fingernail.
      [0.49, 0.515, 0.61, 0.63],      // It's a microchip. (Your phone runs on one.)
      [0.655, 0.68, 0.735, 0.752],    // Building them takes years of training.
      [0.757, 0.775, 0.845, 0.856],   // One mistake, and the lights go out. (held through the dark)
      [0.86, 0.878, 0.965, 0.985],    // In VR, you can undo it. (as the rewind begins, not after it)
    ];
    // the last line comes up as the camera rises, and stays to the end of the chapter
    const TIMES = [...XL, ...LINES.map((w) => w.map((q) => 1 + q)), [2, 2.03, 9, 10]];

    // (each line is split into single words, which come and go one after another)
    const split = (el) => {
      for (const n of [...el.childNodes]) {
        if (n.nodeType === 3) {
          const f = document.createDocumentFragment();
          for (const part of n.textContent.split(/(\s+)/)) {
            if (!part) continue;
            if (/^\s+$/.test(part)) { f.append(part); continue; }
            const sp = document.createElement('span'); sp.className = 'w'; sp.textContent = part; f.append(sp);
          }
          n.replaceWith(f);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') split(n);
      }
    };
    let lines = [...section.querySelectorAll('.now-card')].map((card, i) => {
      split(card);
      return { card, at: TIMES[i], words: [...card.querySelectorAll('.w')], sIn: 0, sOut: 0, last: '' };
    }).filter((ln) => ln.at);

    /* The words follow the scroll a moment behind it (about 80 ms), so a jerky
       or fast scroll still reads as one smooth movement, and a still page is
       perfectly still. Each word rises out of a soft blur, a little after the
       one before it, and drifts up and away as the line leaves.
       Returns how much of a line is showing. */
    function draw(c, dt) {
      const k = 1 - Math.exp(-dt * 12);
      let any = 0;
      for (const ln of lines) {
        const w = ln.at, tIn = seg(c, w[0], w[1]), tOut = seg(c, w[2], w[3]);
        ln.sIn += (tIn - ln.sIn) * k; ln.sOut += (tOut - ln.sOut) * k;
        if (Math.abs(tIn - ln.sIn) < 1e-3) ln.sIn = tIn;
        if (Math.abs(tOut - ln.sOut) < 1e-3) ln.sOut = tOut;
        const v = smooth(ln.sIn) * (1 - smooth(ln.sOut));
        if (v > any) any = v;
        const key = `${ln.sIn.toFixed(3)}|${ln.sOut.toFixed(3)}|${(v > 0 ? seg(c, w[1], Math.min(1 + Q_END, w[2])) : 0).toFixed(3)}`;
        if (key === ln.last) continue;
        ln.last = key;
        ln.card.style.opacity = v > 0.001 ? '1' : '0';
        if (v <= 0.001) continue;
        ln.card.style.transform = `translate3d(0, ${((0.5 - seg(c, w[1], Math.min(1 + Q_END, w[2]))) * 10).toFixed(1)}px, 0)`;
        const n = ln.words.length;
        ln.words.forEach((el, j) => {
          const st = (j / Math.max(1, n)) * 0.45;
          const a = smooth(seg(ln.sIn, st, st + 0.55)), b = smooth(seg(ln.sOut, st * 0.6, st * 0.6 + 0.6));
          el.style.opacity = (a * (1 - b)).toFixed(3);
          const blur = (1 - a) * 6 + b * 4;
          el.style.transform = `translate3d(0, ${((1 - a) * 12 - b * 10).toFixed(1)}px, 0)`;
          el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : 'none';
        });
      }
      return any;
    }
    // without the headset the city has the chapter to itself
    function noHeadset() {
      const keys = [[3.23, 1], ...PACE.filter((k) => k[1] > 1.1)], a = keys[0][0], b = PACE_LEN - a;
      pace = pchip(keys.map((k) => 0.1 + 0.9 * (k[0] - a) / b), keys.map((k) => k[1]), 0.4, 0);
      const xray = (ln) => ln.card.classList.contains('now-card--x');
      lines.filter(xray).forEach((ln) => ln.card.remove());
      lines = lines.filter((ln) => !xray(ln));
    }
    // Where each line is fully up, on the chapter's own 0..1 (js/stops.js).
    window.NowStops = () => {
      const back = (c) => { let a = 0, b = 1; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (pace(m) < c) a = m; else b = m; } return (a + b) / 2; };
      return lines.map((ln) => [back(ln.at[1]), Math.min(0.955, back(ln.at[2]))]).filter(([a, b]) => b > a);
    };
    return { clock: () => pace(clamp(state.progress || 0)), draw, noHeadset, Q_END };
  })();

  // Until the picture is there they run on their own, on the same clock.
  let api = null, talking = 0, talkedAt = 0;
  function talk(now) {
    talking = 0;
    if (api || !state.visible || section.classList.contains('is-plain')) return;
    talking = requestAnimationFrame(talk);
    words.draw(words.clock(), talkedAt ? Math.min(0.1, (now - talkedAt) / 1000) : 1);
    talkedAt = now;
  }

  /* ---------------- if the 3D can't start ---------------- */
  /* The words are the chapter then: a short ordinary page of them (.is-plain, css/style.css).
     That changes the length of the page, so it waits until the visitor is above the chapter,
     and pauses; someone already in it reads the words over the dark stage as they scroll. */
  let failed = false;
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
    stage.classList.remove('is-loading');
    stage.classList.add('is-failed');
    shorten();
  }

  /* ---------------- loading ---------------- */
  let loading = null, near = false, tries = 0;
  const close = () => near || state.visible || state.soon;
  function load() {
    if (loading) return loading;
    stage.classList.add('is-loading');
    loading = (async () => {
      try {
        if (!window.canScene3D()) throw new Error('WebGL 2 unavailable');
        // the headset it opens on: the same model the site's opening puts on (failing soft: the city alone)
        const model = window.loadQuestModel().catch((e) => { console.warn('Now chapter: no headset model —', e); return null; });
        const bundle = await window.loadScene3D().catch((e) => { e.again = true; throw e; });
        const ui = { scrim: section.querySelector('.now-scrim'), rew: section.querySelector('.now-rew') };
        // one step per frame; far from the chapter, steps also wait for a pause in the scrolling
        // (they used to go on after two frames whatever the visitor was doing, so the city was built
        // in the middle of someone's first swipes through the chapters above it). A `heavy` one waits
        // longer for it; if every step did, someone who never stops would find the chapter unready.
        const step = (heavy) => window.SceneIdle.pauseUntil(close, 120, heavy ? 600 : 200);
        // A heavy one also lets chapter 04's room finish its own first drawing. In a fast scroll the two
        // met on the graphics card, and the page stood still for up to half a second. (Never when the
        // visitor is already here, and never for long.)
        const pause = async (heavy) => {
          for (const until = performance.now() + 1500; heavy && window.HiWiLabState?.drawing && !state.visible && performance.now() < until;) await new Promise((r) => setTimeout(r, 40));
          return step(heavy);
        };
        const quest = await model;
        api = await bundle.startNow({ canvas, stage, state, ui, words, quest, pause });
        window.NowScene = api;
        stage.classList.remove('is-loading');
        stage.classList.add('is-ready');       // (the picture fades up: css/style.css)
        api.wake();
      } catch (err) {
        // A download that failed (a weak connection) is tried once more, when the visitor is near.
        if (err.again && !tries++) {
          loading = null;
          stage.classList.remove('is-loading');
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
