(() => {
  /* ---------- Story chapters: 03 Beyond · 04 Works · 05 Education · 06 Now · 07 Contact ----------
   * Full-bleed scenes, built the way the car chapters are (see
   * js/chapters.js): one dominant surface fills the whole frame, the camera
   * moves through it, and the words arrive as title cards over it — never a
   * small illustration in a box. Each chapter opens with the shared slate
   * and hands off to the next with no visible gap (.has-story .story
   * overlaps the one before it by a screen).
   *
   * The markup and CSS describe each chapter's finished state as an
   * ordinary page. This file hides what's about to be revealed and plays it
   * in; without it (reduced motion, or GSAP failing to load) nothing is
   * hidden and nothing is pinned.
   */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || !window.SceneKit) return;

  gsap.registerPlugin(ScrollTrigger);
  const { addReads, trackTransitions, driveSharedScene } = window.SceneKit;
  const clamp01 = (x) => Math.min(1, Math.max(0, x));
  const smooth = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
  const seg = (x, a, b) => clamp01((x - a) / (b - a));
  const mix = (a, b, t) => a + (b - a) * t;

  document.documentElement.classList.add('has-story');
  // (Chapter 03's headset clip, js/headset.js, has moved on: the headset is now chapter 01's
  // goggles, js/bmw/goggles.js. Without the has-headset class the clip and its hold are off.)

  /* The portrait's own time. Chapter 03 is the old chapter plus `--portrait-stretch`
   * screens of scroll, all of it given to the first stretch of the timeline (to FACE_T):
   * the flight through the stars and the face gathering, coming into focus and developing
   * into the photograph, before any of the words begin. After it, everything runs exactly
   * as before. (HOLD_AT: where the lab fades up.) */
  const HOLD_AT = 0.446;
  const FACE_T = 0.12;
  /* Where the camera leaves the lab, into its monitor (WALK, below). What is left of this timeline
   * after it, half a screen, is empty: its stage stands on under chapter 04 (--tail: var(--walk)). */
  const LEAVE_AT = 0.9;
  function stretchScene(section, stage, range) {
    let extra = 0;
    const measure = () => {
      extra = (parseFloat(getComputedStyle(section).getPropertyValue('--portrait-stretch')) || 0) * stage.clientHeight;
    };
    measure();
    ScrollTrigger.addEventListener('refreshInit', measure);
    const spans = () => {
      const all = range.end - range.start - (range._readsPx || 0);
      const base = all - extra;
      return { all, base, face: FACE_T * base + extra };
    };
    range._remap = (p) => {
      const { all, base, face } = spans();
      if (!(extra > 0 && base > 0)) return p;
      const x = p * all;
      return x < face ? FACE_T * x / face : FACE_T + (x - face) / base;
    };
    range._unmap = (t) => {
      const { all, base, face } = spans();
      if (!(extra > 0 && base > 0)) return t;
      return (t <= FACE_T ? t / FACE_T * face : face + (t - FACE_T) * base) / all;
    };
    return () => {
      ScrollTrigger.removeEventListener('refreshInit', measure);
      range._remap = range._unmap = null;
    };
  }

  function setupStory(scene, compact = false) {
    const section = document.getElementById(scene.id);
    const stage = section && section.querySelector('.story-stage');
    if (!stage) return;
    const $ = (sel) => section.querySelector(sel);
    const $$ = (sel) => [...section.querySelectorAll(sel)];

    const geo = { cw: 0, ch: 0 };
    const measure = () => {
      geo.cw = stage.clientWidth;
      geo.ch = stage.clientHeight;
    };
    measure();
    ScrollTrigger.addEventListener('refreshInit', measure);

    const shared = scene.id === 'chapter-beyond';
    const screens = (name) => (parseFloat(getComputedStyle(section).getPropertyValue(name)) || 0) * stage.clientHeight;
    const scrollConfig = {
        trigger: section,
        // (--early: chapter 06's stage is there that much before the chapter begins, css/style.css)
        start: () => `top+=${screens('--early')} top`,
        // (--tail: chapter 03 is over that much before its stage lets go, css/style.css)
        end: () => `bottom ${stage.clientHeight + screens('--tail') + (shared ? screens('--late') : 0)}px`,
        scrub: shared ? false : compact ? 0.28 : 0.45,
        invalidateOnRefresh: true,
        onUpdate: (self) => trackTransitions(scene, self),
        onToggle: (self) => trackTransitions(scene, self),
        onRefresh: (self) => trackTransitions(scene, self),
    };
    const tl = gsap.timeline(shared ? { paused: true } : { scrollTrigger: scrollConfig });
    const range = shared ? ScrollTrigger.create(scrollConfig) : tl.scrollTrigger;
    // The chapter dial (js/dial.js) lands each chapter at a point of its range.
    if (!shared) section._sceneRange = range;

    // All beat positions use the same 0..1 interval, including the final hold.
    tl.to({}, { duration: 1 }, 0);
    const portraitHandoff = scene.id === 'chapter-beyond' && window.SceneKit.boschPortrait;
    if (portraitHandoff) {
      // Keep opacity under the camera's clock, and only switch visibility
      // once the next stage reaches its resting position. Using the single
      // viewport stage also avoids compositing the whole long chapter.
      gsap.set(stage, { visibility: 'hidden' });
      tl.set(stage, { visibility: 'visible' }, 0.012);
      // The display now covers the viewport. The stage beneath it has the
      // same black surface, so release the bridge without another fade.
      tl.set(portraitHandoff.layer, { autoAlpha: 0 }, 0.016);
    } else if (shared) {   // (chapter 06 says itself when it is seen; 07 is clear, over 06's picture)
      gsap.set(stage, { autoAlpha: 0 });
      tl.to(stage, { autoAlpha: 1, duration: 0.012, ease: 'none' }, 0);
    }

    const undo = scene.build(tl, { $, $$, geo, compact, screens });
    const render = () => {
      if (!shared) return;
      section._sceneProgress = tl.progress();
      if (scene.id === 'chapter-beyond' && window.HiWiLabState) {
        const p = section._sceneProgress;
        // Drawing starts just before the lab fades up, so its first frame exists.
        HiWiLabState.near = p > 0.435;
        if (walk) walk.look();
        else HiWiLabState.visible = HiWiLabState.near;
        // In the chapter, the lab is next: finish preparing it without
        // waiting for the visitor to pause (js/lab/boot.js).
        HiWiLabState.soon = p > 0.12 && p < 1;
      }
      section.dispatchEvent(new Event('sceneprogress'));
    };
    tl.eventCallback('onUpdate', render);
    ScrollTrigger.addEventListener('refresh', render);
    render();
    const stopHold = scene.id === 'chapter-beyond' ? stretchScene(section, stage, range) : null;
    const stopReads = scene.reads ? addReads(section, stage, range, scene.reads) : null;
    section._stops = scene.stops;
    const stopShared = shared ? driveSharedScene(section, tl, range) : null;
    // Keep refresh listeners from accumulating when responsive layouts change.
    return () => {
      undo?.();
      stopShared?.();
      stopReads?.();
      stopHold?.();
      section._stops = null;
      if (section._sceneRange === range) section._sceneRange = null;
      ScrollTrigger.removeEventListener('refreshInit', measure);
      ScrollTrigger.removeEventListener('refresh', render);
      trackTransitions(scene, { isActive: false, progress: 0 });
      // (a trigger that is taken away never says it has ended: without this the 3D went on drawing
      // behind other chapters after a turn of the tablet or a change of split view)
      if (scene.id === 'chapter-now' && window.NowState) {
        NowState.visible = NowState.soon = false;
        NowState.changed?.();
      }
    };
  }

  /* ---------- Chapter 03 · Beyond ----------
   * Two full-bleed scenes on one chapter. First, a sharp still portrait on
   * the dark stage, with the introduction arriving as a pull-quote and toolkit
   * as a thin marquee at the edge. The stage dims, and a second scene wakes:
   * the HiWi laboratory, built in real-time 3D (js/lab/) as the visitor
   * scrolls — a university computer lab assembled piece by piece (Blender),
   * lit and switched on (Unity), then walked into and used: the camera moves
   * to a workstation and selects its monitor (XR interaction). Each contribution arrives as its own
   * oversized statement while the lab answers it, and scrolling back takes
   * the lab apart again. At its end the selected monitor shows NeuroMaze (a tap
   * on it goes on to the games, js/works.js), and the camera flies into it: WALK.
   */
  const BEYOND = {
    id: 'chapter-beyond',
    transitions: [[0, 0.24], [0.40, 0.48], [0.88, 1]],
    // the introduction; the lab brought into Unity; the monitor picked out, before the camera leaves
    // (its other caption is up for long enough)
    reads: [[0.32, 0.405, 0.5], [0.72, 0.762, 0.5], [0.889, LEAVE_AT, 0.2]],
    stops: [[0.312, 0.405], [0.53, 0.675], [0.715, 0.762], [0.81, LEAVE_AT]],
    build(tl, { $, $$, geo, compact }) {
      // Scene A holds a single, sharp portrait while the introduction
      // settles in. The particles arrive through the dashboard display;
      // this image never needs to be blurred or relit.
      const dock = $('.slate-dock');
      const pull = $('.intro-pull');
      const support = $('.intro-support');
      const now = $('.intro-now');
      const marquee = $('.toolkit-marquee');

      // This chapter skips the shared big title card entirely (never
      // animated in, so never visible) — only the small dock ever shows,
      // so nothing large ever sits over him. His name and role are the
      // hero's headline already; this chapter doesn't repeat them.
      gsap.set($$('.slate-index, .slate-org, .slate-role, .slate-lede'), { opacity: 0 });
      gsap.set(dock, { opacity: 0, x: -8 });
      gsap.set([pull, support, now], { opacity: 0, y: 16 });
      gsap.set(marquee, { opacity: 0 });
      gsap.set($('.reveal-photo--after'), { opacity: 0 });

      tl.to(dock, { opacity: 1, x: 0, duration: 0.035, ease: 'power2.out' }, 0.235);

      // The unchanged photograph remains the accessible fallback. Its gate
      // also prevents an early portrait if WebGL or a lazy asset is unavailable.
      // Match face/boot.js: particle progress .84 is the photo's first frame.
      // (js/face/boot.js: the progress the photo starts at, .84, back on this timeline)
      const photoStart = (0.40 + ((0.78 - 0.22) / 0.78 - 0.3077) / 0.6923 * 0.60) * FACE_T;
      tl.fromTo($('.reveal-photo--after'), { opacity: 0 }, {
        opacity: 1, duration: FACE_T - photoStart, ease: 'sine.inOut', immediateRender: false,
      }, photoStart);

      // The introduction follows the quiet handoff, leaving the photograph
      // unobstructed when the chapter first arrives.
      tl.to(pull, { opacity: 1, y: 0, duration: 0.04, ease: 'power2.out' }, 0.245)
        .to(support, { opacity: 1, y: 0, duration: 0.035, ease: 'power2.out' }, 0.265)
        .to(now, { opacity: 1, y: 0, duration: 0.035, ease: 'power2.out' }, 0.285)
        .to(marquee, { opacity: 1, duration: 0.04, ease: 'power1.out' }, 0.28);

      // (to 0.405: held.) A scene change, not a crossfade: the lines leave
      // in turn, rising as they fade; then the portrait's light goes down as
      // it recedes a touch. The lab comes up after a beat of darkness (.44).
      // (With the particle portrait, js/face/boot.js plays the same beats.)
      tl.to([pull, support, now], { opacity: 0, y: -14, duration: 0.025, stagger: 0.005, ease: 'power1.in' }, 0.405)
        .to($('.reveal-frame'), { opacity: 0, scale: 0.965, duration: 0.035, ease: 'sine.inOut' }, 0.41)
        .to(marquee, { opacity: 0, duration: 0.03, ease: 'sine.inOut' }, 0.41)
        .to(dock, { opacity: 0, duration: 0.03, ease: 'power1.in' }, 0.41);

      this.buildConsole(tl, { $, $$, geo, compact }, dock);
    },

    buildConsole(tl, { $, $$, geo, compact }, prevDock) {
      const kicker = $('.console-kicker');
      const role = $('.console-role');
      const beats = $$('.console-beat');
      const steps = $$('.lab-steps li');
      const stepRail = $('.lab-steps');
      const consoleRoot = $('.console');

      // The lab is real-time 3D (js/lab/). All it reads is one number — how
      // far through its stretch of this timeline we are — and it is written
      // here, so scrolling forward builds the lab and scrolling back takes
      // it apart. LAB_FROM..LAB_TO is that stretch; at() places a moment of
      // the lab (0..1) on the timeline.
      //
      // The captions below are timed in the lab's own terms and must stay in
      // step with SCHEDULE in js/lab/config.js: the room is modelled and
      // built in Blender by 0.5; its lighting turns from a modelling viewport
      // into a lit Unity scene (0.53–0.67); then the camera walks in and picks
      // out an object (0.72 onward).
      const LAB_FROM = 0.46;
      const LAB_TO = 0.9;
      const at = (l) => LAB_FROM + l * (LAB_TO - LAB_FROM);
      const span = (a, b) => (b - a) * (LAB_TO - LAB_FROM);
      const lab = (window.HiWiLabState = window.HiWiLabState || { progress: 0 });
      lab.progress = lab.goal = 0;

      gsap.set([kicker, role], { opacity: 0, y: 12 });
      gsap.set(beats, { opacity: 0, y: 14 });
      gsap.set(stepRail, { opacity: 0 });
      gsap.set(steps, { '--f': 0 });

      // The console fills the same stage as Scene A underneath it; it stays
      // hidden until Scene A dims, and hidden also tells the 3D to stop drawing.
      gsap.set(consoleRoot, { autoAlpha: 0 });
      // From the headset hold (HOLD_AT): the lab fades up over the clip's last frame.
      tl.to(consoleRoot, { autoAlpha: 1, duration: 0.034, ease: 'sine.inOut' }, HOLD_AT);

      tl.fromTo(lab, { goal: 0 }, { goal: 1, duration: LAB_TO - LAB_FROM, ease: 'none', immediateRender: false, onUpdate: () => walk?.build() }, LAB_FROM);

      tl.to([kicker, role], { opacity: 1, y: 0, duration: 0.04, stagger: 0.015, ease: 'power2.out' }, at(0.02))
        .to(stepRail, { opacity: 1, duration: 0.03, ease: 'power1.out' }, at(0.04))
        // (the camera walks in now, and the room comes up to where they stand: they go with the second caption)
        .to([kicker, role], { opacity: 0, y: -10, duration: 0.02, ease: 'power1.in' }, at(0.7) - 0.005);

      // One caption per stage: it arrives as the stage begins and leaves as
      // the next one does, while its segment of the rail fills.
      const stages = [
        [0.05, 0.5], // 01 — Blender: the lab is modelled and assembled
        [0.53, 0.7], // 02 — Unity: the same room, lit and running in the engine
        [0.73, 1], // 03 — XR: the camera walks in; the monitor is selected
      ];
      stages.forEach(([a, b], i) => {
        tl.to(beats[i], { opacity: 1, y: 0, duration: 0.03, ease: 'power2.out' }, at(a));
        if (i < stages.length - 1) {
          tl.to(beats[i], { opacity: 0, y: -10, duration: 0.02, ease: 'power1.in' }, at(b) - 0.005);
        }
        tl.to(steps[i], { '--f': 1, duration: span(a, b), ease: 'none' }, at(a));
      });

      if (prevDock) tl.set(prevDock, { display: 'none' }, 0.92);
    },
  };

  /* ---------- Chapter 04 · Creative works ----------
   * The lab's camera goes in through the monitor's glass and through the ring in NeuroMaze's picture
   * (js/lab/ring.js). Out of the dark behind it comes a river of star dust, which gathers into the first
   * game's picture, stands still, lets go, and glides on to the next: three games, one at a time, and then
   * the dust in the sunbeam of chapter 05 (js/dust/). Nothing here turns or goes sideways: a picture stands
   * where it stands, and only what is small moves.
   *
   * `DustState.at` says where the dust is: 0 nothing yet; 1, 2, 3 a game's picture, whole and still; 4 the
   * letters in the sun (from there on setupWall has it). Chapter 04's own stage lies over chapter 03's, which
   * stands still under it (--walk, css/works.css), with the words and the links; where its pictures are laid
   * out the dust's are drawn. Without the dust these show themselves.
   *
   * All of it follows one clock, `c`, in seconds at its usual pace. The page is scrolled by hand and goes as
   * fast as it likes; the clock follows it softly, and never faster than it can be watched.
   */
  const WALK = {
    // in screens of scroll, from where the lab is left: through the ring; and where each game's picture
    // stands (a swipe stops there, the dial lands on the first). Between them the dust is on its way.
    wide: { ring: 1.82, stands: [[2.5, 2.92], [3.44, 3.86], [4.38, 4.76]] },
    upright: { ring: 1.54, stands: [[2.14, 2.54], [3.06, 3.46], [3.98, 4.36]] },
    // without the 3D there is nothing to fly through
    flat: { ring: 0.3, stands: [[0.7, 1.1], [1.55, 1.95], [2.4, 2.75]] },
    // and in seconds: to the ring (on the way there the dust begins to come out of it); on to the first picture;
    // from one to the next; and on into the sun
    RING: 1.5, POURS: 0.8, MOUTH: 0.42, FIRST: 1.2, NEXT: 1.6, SUN: 2.1,
    BRAKE: 1.6, SPRING: 15,                // seconds of it a second squared; as the car's camera (js/bmw/drive.js)
    AHEAD: 2.4,                            // the page this far ahead: it hurries after it,
    HURRY: 1.45,                           // but never faster than this: a passage takes 1.1 seconds at the least
  };
  const through = (list, x) => {           // straight from point to point of a list of [x, y]
    let i = 1;
    while (i < list.length - 1 && x > list[i][0]) i++;
    const [a, b] = list[i - 1], [d, e] = list[i];
    return d > a ? b + (e - b) * clamp01((x - a) / (d - a)) : e;
  };
  let walk = null;
  function setupWalk(compact) {
    const section = document.getElementById('chapter-work');
    const beyond = document.getElementById('chapter-beyond');
    const stage = section?.querySelector('.story-stage');
    if (!stage || !beyond) return null;
    const $ = (sel) => section.querySelector(sel);
    const games = [...section.querySelectorAll('.game')].map((el) => ({ el, picture: el.querySelector('.game__picture'), lines: [...el.querySelector('.game__words').children], links: [...el.querySelectorAll('a, button')] }));
    const heading = [...$('.slate').children], dock = $('.slate-dock');
    const scene = beyond.querySelector('.lab-scene');
    const labStage = beyond.querySelector('.labspace'), consoleRoot = beyond.querySelector('.console');
    const lab = (window.HiWiLabState = window.HiWiLabState || { progress: 0 });
    const wall = (window.DegreeState = window.DegreeState || { shown: false });
    const dust = (window.DustState = window.DustState || { at: 0, shown: false, boxes: [], hover: [0, 0, 0], lifted: -1, mouth: null, beam: null, head: null });
    const scenery = { id: 'chapter-work', transitions: [[0, 0.45], [0.8, 1]] };
    const late = () => parseFloat(getComputedStyle(section).getPropertyValue('--late')) || 0;   // (its stage goes on under chapter 05: css/works.css)

    const range = ScrollTrigger.create({
      trigger: section, start: 'top top', end: () => `bottom ${stage.clientHeight * (1 + late())}px`, invalidateOnRefresh: true,
      onUpdate: (self) => trackTransitions(scenery, self), onToggle: (self) => trackTransitions(scenery, self),
    });
    section._sceneRange = range;

    // ---- where on the clock a place of the page is, and what the dust does at that moment
    const { RING } = WALK, FIRST = RING + WALK.FIRST, LAST = FIRST + 2 * WALK.NEXT, END = LAST + WALK.SUN, DUSK = LAST + 0.36 * WALK.SUN;   // (the first picture, the last, the letters; and where there is only gold dust yet)
    const ways = [[0, 0], [WALK.POURS, 0], [RING, WALK.MOUTH], [FIRST, 1], [LAST, 3], [END, 4]];
    let S = 1, y0 = 0, first = 0, end = 5, under = 0, above = 0, plan = WALK.wide, flat = false, places = [[0, 0], [1, END]];
    function measure() {
      flat = document.documentElement.classList.contains('has-no-lab');
      const from = beyond._sceneRange;
      if (!from || !(from.end > from.start)) return;
      S = stage.clientHeight || 1;
      y0 = from.start + from._unmap(LEAVE_AT) * (from.end - from.start);
      end = (range.end - y0) / S;
      under = late();
      above = parseFloat(getComputedStyle(document.getElementById('chapter-education')).getPropertyValue('--early')) || 0;
      plan = flat ? WALK.flat : matchMedia('(max-aspect-ratio: 9/10)').matches ? WALK.upright : WALK.wide;   // (as --walk in css/works.css)
      places = [[0, 0], [plan.ring, RING], ...plan.stands.flatMap(([a, b], i) => [[a, FIRST + i * WALK.NEXT], [b, FIRST + i * WALK.NEXT]]), [end + (compact ? WALL.phone : WALL.wide).comes, END]];
      // the chapter's own measure, for the dial and the stops: 0.5 is before the first game
      first = (range.start - y0) / S;
      const p = (x) => (x - first) / (end - first), rest = p(plan.stands[0][0] + 0.1);
      range._unmap = (t) => (t < 0.5 ? rest * t * 2 : rest + (1 - rest) * (t * 2 - 1));
      range._remap = (q) => (q < rest ? q / rest / 2 : 0.5 + (q - rest) / (1 - rest) / 2);
      section._stops = plan.stands.map(([a, b]) => [range._remap(p(a)), range._remap(p(b))]);
      // (from the layout alone, so no movement of its own counts)
      dust.boxes = games.map(({ picture }) => { let x = 0, y = 0; for (let n = picture; n && n !== stage; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } return { x, y, w: picture.offsetWidth, h: picture.offsetHeight }; });
      Object.assign(open, { x: stage.clientWidth / 2, y: S / 2, r: Math.hypot(stage.clientWidth, S) });
      lab.ring?.layout();
      jump();
    }

    // ---- what a moment of it looks like
    const pose = { fly: 0, step: 0 }, open = { x: 0, y: 0, r: 0 };   // (open: behind the ring nothing hides any of the dust)
    const set = new Map(); let home = 1;   // (home: is the stage at its place? A hard flick back may take it away before the last picture is gone: then there are no words)
    // (each has its moments to come and to go; those of the way back are others: there too the words go before the picture
    // does, and come as it is nearly whole. From the one to the other it changes softly, wherever somebody turns round)
    const lit = (up, gone) => up * (1 - gone), high = (up, gone) => (1 - up) * 14 - gone * 8;
    function line(el, up, gone, up2, gone2) {
      const v = mix(lit(up, gone), lit(up2, gone2), back) * home, y = mix(high(up, gone), high(up2, gone2), back), said = `${v.toFixed(3)} ${y.toFixed(1)}`;
      if (set.get(el) === said) return;
      set.set(el, said);
      el.style.opacity = v.toFixed(3);
      el.style.transform = y ? `translate3d(0, ${y.toFixed(1)}px, 0)` : 'none';
    }
    let drawn = NaN, words = NaN, shaded = '', blank = null, past = null, plain = null, on = null, asked = -1;   // (asked: the game a hand has just asked for)
    function show(c, now) {
      const at = through(ways, c), q = clamp01(at - 3), dusty = Boolean(window.Dust && made && !window.Dust.fail);
      pose.fly = clamp01(c / RING);
      pose.step++;
      home = 1 - smooth(seg(first - where, 0.01, 0.1));
      // the words come as the picture is nearly whole, one line after the other, and are gone before the next ones come
      // (without the dust they come and go with their picture)
      if (plain !== !dusty) { plain = !dusty; section.classList.toggle('is-dusty', dusty); }
      const come = (x, i) => (plain ? smooth(seg(x, 0, 0.3)) : smooth(seg(x, i * 0.05, 0.17 + i * 0.05))), go = (x, i) => (plain ? smooth(seg(x, 0.1, 0.4)) : smooth(seg(x, i * 0.015, 0.10 + i * 0.015)));
      const stand = (el, n, early, i) => line(el, come(at - n + early, i), go(at - n, i), come(n + early - at, i), go(n - at, i));
      heading.forEach((el, i) => stand(el, 1, 0.44, i));
      line(dock, come(at - 1.3, 0), go(at - 3, 0), come(3.32 - at, 0), go(1.72 - at, 0));
      games.forEach(({ lines }, i) => lines.forEach((el, k) => stand(el, i + 1, 0.32, k)));
      const near = Math.round(at), reach = near >= 1 && near <= 3 && home > 0.5 && Math.abs(at - near) < 0.12 ? near - 1 : -1;
      if (reach !== on) { on = reach; if (on === asked) asked = -1; games.forEach(({ el }, i) => el.classList.toggle('is-here', i === on)); }
      // (without the dust: one picture goes and the next one comes)
      if (plain) games.forEach(({ picture }, i) => { picture.style.opacity = (1 - smooth(seg(Math.abs(at - 1 - i), 0.12, 0.54))).toFixed(3); });

      // chapter 03's own words, and the shade under them, go as the camera leaves
      const away = Math.min(c / RING * plan.ring, 1), left = smooth(seg(away, 0, 0.2)), shade = (1 - smooth(seg(away, 0, 0.5))).toFixed(3);
      if (left !== words) {
        words = left;
        scene.classList.toggle('is-leaving', left > 0);
        scene.style.setProperty('--words', (1 - left).toFixed(3));
      }
      if (shade !== shaded) { shaded = shade; scene.style.setProperty('--shade', shade); }
      if (past !== pose.fly > 0.7) { past = pose.fly > 0.7; scene.classList.toggle('is-past', past); }   // (no sign of loading behind the games)
      // (behind the ring there is only the page's own black. On the way back the lab's canvas is given its
      // size again: until it is drawn nothing of it is shown)
      if (c >= RING && !blank) lab.sharp = false;
      const want = c >= RING || Boolean(live && lab.ring && !lab.sharp && blank !== false);
      if (want !== blank) { blank = want; consoleRoot.style.visibility = want ? 'hidden' : ''; }

      wall.come?.(q);
      look();
      // (chapter 05's own clock has the dust from its letters on)
      if (c < END || dust.at < 4) {
        dust.at = at; dust.shown = at > 0;
        if (c >= RING) dust.mouth = open;   // (the lab, which tells it before, may never have drawn: a jump)
        dust.lifted = games.findIndex(({ picture }) => picture.classList.contains('is-lifted'));
        if (dusty && c < END) window.Dust.draw(now);   // (from there on setupWall does; a page that is past it all needs none)
      }
    }
    // whether the lab's canvas is looked at at all
    function look() {
      // (over: the letters of chapter 05 stand there, and the page is not on its way back. away: the lab is left
      // for good: from the second game on it lets its large buffers go, for those to come. On the way back it
      // gets them again, and draws, a second and a half before it is seen)
      const over = c >= END - 1e-4 && goal >= END - 0.02, back = goal < FIRST && goal < c - 0.02;
      const seen = Boolean(lab.near) && (c < RING || (back && c < FIRST + 0.4)), gone = c > FIRST + WALK.NEXT * (lab.away ? 0.3 : 0.6);
      if (gone !== Boolean(lab.away)) { lab.away = gone; if (gone) window.SceneIdle?.claim('dust'); lab.ring?.fit(); }
      const turned = over !== Boolean(lab.over);
      lab.over = over;
      if (seen !== lab.visible) {
        lab.visible = seen;
        beyond.dispatchEvent(new Event('sceneprogress'));
      }
      if (turned) { if (over) window.SceneIdle?.claim('degree'); window.NowSoon?.(); }   // (chapter 06 may take its own canvas)
    }

    // ---- the clock
    let c = 0, v = 0, goal = 0, where = 0, ahead = 0, last = 0, raf = 0, held = false, hurried = false, more = false, waits = 0, stirred = 0, odd = false, back = 0, backs = 0;
    // (back: is it on its way back, 0 or 1, and softly from the one to the other)
    // (ahead: how many screens the page is past the place where the letters of chapter 05 stand)
    const seek = () => { where = (window.scrollY - y0) / S; goal = through(places, where); ahead = Math.max(0, where - places.at(-1)[0]); hurried = where > end + under; };
    /* The lab's own number. It is chapter 03's, but the lab stands finished for as long as the camera
     * is away from it; when a quick hand is back in chapter 03 before the camera is back in the lab,
     * it catches up from there without a jump. */
    function build(dt = 0) {
      const g = lab.goal || 0;
      if (c > 0.0005) { held = true; lab.progress = 1; return; }
      if (held) {
        const gap = lab.progress - g;
        const stepBy = dt * (0.5 + 4 * Math.max(0, gap - 0.4));
        if (gap <= stepBy) held = false;
        else { lab.progress -= stepBy; return; }
      }
      lab.progress = g;
    }
    function step(now) {
      if (now === last) return more;   // (the lab's loop has already done this frame; if it stops, this one goes on)
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      seek();
      let to = goal;
      if (!c && lab.progress < 1) to = 0;                                   // (the lab is not finished yet)
      if (wall.leaves) to = END;                                            // (chapter 05's own way on is not back yet)
      else if (to > LAST && c <= LAST && !wall.ready?.(now)) to = LAST;     // (its wall is not made yet)
      // (on the way back to the lab: its picture is being drawn again)
      if (to < RING && c >= RING && live && lab.ring && !lab.sharp) { waits ||= now; if (now - waits < 1500) to = RING; } else waits = 0;
      // (faster than any of this: the page is where chapter 04's stage, or chapter 05's, is gone already)
      if (goal >= END && ((hurried && c < END) || ahead > (wall.until ?? 0))) { c = END; v = 0; }
      if (c > DUSK && where < end - above) { c = DUSK; to = goal; }
      for (let left = dt; left > 0; left -= 0.008) {
        const h = Math.min(left, 0.008), gap = to - c, far = Math.abs(gap), dusty = c > RING;
        const late = Math.max(0, far + 1.5 * ahead - WALK.AHEAD), most = Math.min(1 + 2.5 * late ** 2, dusty ? WALK.HURRY : 2.4);
        const limit = Math.min(most, Math.sqrt(2 * WALK.BRAKE * far) * (1 + Math.min(1, late))), quick = dusty ? 4 : 8;
        const pull = (WALK.SPRING ** 2 * gap - 2 * WALK.SPRING * v) * h;
        v = Math.min(limit, Math.max(-limit, v + Math.min(quick * h, Math.max(-quick * h, pull))));
        c += v * h;
      }
      if (Math.abs(to - c) < 2e-4 && Math.abs(v) < 2e-3) { c = to; v = 0; }
      c = Math.min(END, Math.max(0, c));
      if (Math.abs(v) > 0.02) backs = v < 0 ? 1 : 0;
      back += Math.max(-dt * 5, Math.min(dt * 5, backs - back));
      build(dt);
      let busy = c !== to || back !== backs || to !== goal || (held && c <= 0.0005) || (to === 0 && goal > 0) || (blank && c < RING);
      games.forEach(({ picture }, i) => {
        const want = i === on && picture.classList.contains('is-hover') ? 1 : 0, was = dust.hover[i];
        if (was === want) return;
        dust.hover[i] = Math.abs(want - was) < 0.01 ? want : was + (want - was) * (1 - Math.exp(-dt * 9));
        busy = true;
      });
      if (c !== drawn || busy || touched || blank === null) { drawn = c; stirred = now; touched = odd = false; show(c, now); }
      // (standing still, a few loose stars drift on for some seconds, and come to a stop: js/dust/dust.js. Every
      // second picture is enough for them; further down the page there is nothing of it)
      else if (c && c < END && (odd = !odd)) show(c, now);
      const drifts = c > WALK.POURS && c < END && !plain && now - stirred < 15000 && !document.documentElement.matches('.is-player-covered, .is-court-covered');
      return (more = Boolean(busy || drifts));
    }
    let touched = false;
    const frame = (now) => { raf = 0; if (step(now)) wake(); };
    function wake() { if (!raf) raf = requestAnimationFrame(frame); }
    const touch = () => { touched = true; wake(); };
    // At once, where the page is: after a jump (the dial, a link) and when the page is measured anew.
    function jump() {
      seek();
      c = goal; v = 0; held = false; drawn = c;
      blank = null;
      build();
      show(c, performance.now());
      wake();
    }
    lab.walk = pose;
    lab.tick = step;
    let made = false;
    const dustMade = () => { window.Dust?.ready?.then(() => { made = true; touch(); }, () => {}); };
    dustMade();
    dust.changed = () => { touch(); wall.changed?.(); };   // (the dust is there, or has lost its graphics, or has them again)

    // the games by hand: a swipe across goes to the next one, a link reached by keyboard comes to the front
    section._show = (i, how = 'smooth') => {
      asked = i === on ? -1 : i;
      window.scrollTo({ top: Math.round(y0 + (plan.stands[i][0] + (i ? 0.16 : 0.1)) * S), behavior: how });
      if (how === 'instant') window.SceneKit.settle();
    };
    let down = null;
    // (anywhere on the screen: between two games there is nothing of this stage under the finger)
    const onDown = (e) => { down = e.touches.length === 1 && e.target.closest?.('.story-stage') ? [e.touches[0].clientX, e.touches[0].clientY] : null; };
    const onUp = (e) => {
      // (the dust may still be on its way there: the next one counts from where it is going)
      const from = asked >= 0 ? asked : on;
      if (!down || from < 0) return;
      const x = e.changedTouches[0].clientX - down[0], y = e.changedTouches[0].clientY - down[1], i = from - Math.sign(x);
      if (Math.abs(x) > 36 && Math.abs(x) > 1.6 * Math.abs(y)) { if (i >= 0 && i < games.length) section._show(i); } else if (Math.abs(y) > 12) asked = -1;
    };
    const onFocus = (e) => { const i = games.findIndex(({ links }) => links.includes(e.target)); if (i >= 0 && i !== on) section._show(i, on < 0 ? 'instant' : 'smooth'); };
    const events = [[window, 'scroll', wake], [window, 'scenesettle', jump], [window, 'worksplayer', touch], [window, 'courtopen', touch], [window, 'load', dustMade],
      [window, 'touchstart', onDown], [window, 'touchend', onUp], [section, 'focusin', onFocus], [section, 'lifted', touch]];
    events.forEach(([el, type, fn]) => el.addEventListener(type, fn, { passive: true }));
    // (the lab may come alive, or fail, while this is already on the screen; its canvas fades in, .lab-canvas)
    let live = labStage.classList.contains('is-live'), coming = 0;
    const watch = new MutationObserver(() => {
      const now = labStage.classList.contains('is-live');
      clearTimeout(coming);
      if (labStage.classList.contains('is-failed') && !flat) {
        document.documentElement.classList.add('has-no-lab');   // (css/works.css: a shorter chapter)
        ScrollTrigger.refresh();
      }
      if (now && !live) coming = setTimeout(() => { live = true; touch(); }, 850);
      else { live = now; touch(); }
    });
    watch.observe(labStage, { attributes: true, attributeFilter: ['class'] });
    ScrollTrigger.addEventListener('refresh', measure);
    walk = { build, look };
    return () => {
      walk = null;
      cancelAnimationFrame(raf);
      watch.disconnect();
      clearTimeout(coming);
      events.forEach(([el, type, fn]) => el.removeEventListener(type, fn));
      ScrollTrigger.removeEventListener('refresh', measure);
      range.kill();
      trackTransitions(scenery, { isActive: false, progress: 0 });
      section._sceneRange = section._stops = section._show = null;
      lab.walk = lab.tick = null;
      lab.over = lab.away = dust.shown = false; dust.changed = null;
      section.classList.remove('is-dusty');
      scene.classList.remove('is-leaving', 'is-past');
      consoleRoot.style.removeProperty('visibility');
      games.forEach(({ el, picture }) => { el.classList.remove('is-here'); picture.style.removeProperty('opacity'); });
      for (const el of set.keys()) ['opacity', 'transform'].forEach((k) => el.style.removeProperty(k));
    };
  }

  /* ---------- Chapter 05 · Education ----------
   * My degree in metal letters on a wall in the sun (js/degree/degree.js). Chapter 04's clock brings the sun
   * (setupWalk: `come`, 0 to 1), as its star dust turns gold; then the page's words come up in the shade under
   * the letters. From then on the scroll says where in the chapter the visitor is; the picture follows calmly,
   * however hard the swipe was.
   *
   * It ends in the dark: the sun goes as it came, and the dust that hung in it flies on. That chapter's stage
   * lies over this one, as black, from then on; the dust lands on its headset, and there its own light comes
   * (NowState.light). All of that is one clock, this one: DustState.at from 4 to 5 (js/dust).
   */
  const WALL = {
    // in screens: until all of the sun is there; (the letters can be read;) from there to the headset in its light; and a moment
    wide: { comes: 0.68, shut: 0.98, last: 0.02 },
    phone: { comes: 0.60, shut: 0.90, last: 0.02 },
    DARK: 0.5,                             // so far on that way the sun is gone,
    LIT: 0.6,                              // and from here on the headset's light comes, as the dust lands
    SHUTS: 2.1, LEAST: 1.15,               // seconds for that way: in a calm swipe, and however hard it was
    SPRING: 15,
    AHEAD: 0.9,                            // the page this many screens ahead: it hurries after it
    PATIENCE: 2500,                        // ms to wait for a wall that is not made yet,
    MISSED: 4000,                          // and for a headset
  };
  function setupWall(compact) {
    const section = document.getElementById('chapter-education');
    const stage = section?.querySelector('.story-stage');
    if (!stage) return null;
    const $ = (sel) => section.querySelector(sel);
    const canvas = $('.degree-wall'), notes = $('.degree-notes');
    const rows = [...notes.children], part = compact ? WALL.phone : WALL.wide;
    const wall = (window.DegreeState = window.DegreeState || { shown: false });
    const dust = (window.DustState = window.DustState || { at: 0, shown: false, boxes: [], hover: [0, 0, 0], lifted: -1, mouth: null, beam: null, head: null });
    const next = (window.NowState = window.NowState || { progress: 0, visible: false });
    const early = () => parseFloat(getComputedStyle(section).getPropertyValue('--early')) || 0;
    const scenery = { id: 'chapter-education', transitions: [[0, 0.3], [0.62, 1]] };
    const range = ScrollTrigger.create({
      // (--early: its stage is there that much before, over the end of chapter 04, css/style.css)
      trigger: section, start: () => `top+=${early() * stage.clientHeight} top`, end: () => `bottom ${stage.clientHeight}px`, invalidateOnRefresh: true,
      onUpdate: (self) => trackTransitions(scenery, self), onToggle: (self) => trackTransitions(scenery, self),
    });
    section._sceneRange = range;

    let S = 1, end = 2.3, over = 0, shut = [1, 2], plain = false;
    function measure() {
      S = stage.clientHeight || 1;
      // (--over: its stage stands that much longer, for a way that is not over yet when the page has come to its end)
      over = parseFloat(getComputedStyle(section).getPropertyValue('--over')) || 0;
      const all = (range.end - range.start) / S, follows = document.documentElement.classList.contains('now-is-plain');
      end = all - over;
      // (without its 3D chapter 06 is an ordinary page that follows this one: then the sun stays)
      shut = follows ? [end, end + 1] : [end - part.last - part.shut, end - part.last];
      // the chapter's own measure, for the dial and the stops: 0.5 is where everything can be read
      const rest = (part.comes + 0.3 * (shut[0] - part.comes)) / all;
      range._unmap = (t) => (t < 0.5 ? rest * t * 2 : rest + (1 - rest) * (t * 2 - 1));
      range._remap = (p) => (p < rest ? p / rest / 2 : 0.5 + (p - rest) / (1 - rest) / 2);
      section._stops = [[range._remap((part.comes + 0.02) / all), range._remap((shut[0] - 0.05) / all)]];
      wall.until = end + over - part.comes;                     // (chapter 04's clock counts from where all of the sun is there)
      wall.lip = parseFloat(getComputedStyle(canvas).scrollMarginBottom) || 0;
      wall.scene?.fit().then(() => wall.changed?.());
      place();
      jump();
    }
    // the page's words stand under the letters, in the shade
    function place() {
      const at = plain ? null : wall.scene?.place;
      dust.beam = at ? at.beam : null;
      notes.classList.toggle('is-placed', Boolean(at));
      if (!at) return;
      notes.style.setProperty('--left', `${at.left.toFixed(1)}px`);
      const room = S - wall.lip - at.low - notes.offsetHeight;
      notes.style.setProperty('--top', `${(at.low + Math.max(4, Math.min(Math.max(12, room * (at.tall ? 0.5 : 0.42)), room - 14))).toFixed(1)}px`);
    }

    // ---- what a moment of it looks like
    const now = { come: 0, close: 0, rest: 0 };
    let q = 0, way = 0;                                          // how far the sun has come; how far it is from there to chapter 06's headset
    let shown = null, drawn = NaN, here = null, late = false, letting = false, dusty = false;
    function show(s, still) {
      way = seg(s, shut[0], shut[1]);
      now.come = q; now.close = clamp01(way / WALL.DARK);
      now.rest = seg(s, part.comes, shut[0]);
      wall.leaves = way > 0;                                     // (chapter 04 waits for this)
      wall.dark = shown && way >= WALL.DARK;                     // (chapter 06's stage may be there)
      next.light = shown ? seg(way, WALL.LIT, 1) : 1;
      const waits = shown && !plain && !wall.scene;
      wall.drawing = shown && way < WALL.DARK && !plain && !waits;
      // (somebody jumped here before it was made: it comes up behind the words)
      if (waits !== late) section.classList.toggle('is-late', late = waits);
      if (wall.drawing) { if (!wall.scene.draw(now, still)) setPlain(true); }   // (the graphics card has let it go)
      else if (window.SceneIdle?.leaving('degree') && !letting) {
        // (its canvas goes in the next pause, not in the very picture in which the next chapter takes over)
        letting = true;
        window.SceneIdle.quiet(250).then(() => { letting = false; if (!wall.drawing) wall.scene?.release(); });
      }
      window.NowCover?.();
      // (at first this stage is only as black as what it lies over; the sun comes after that)
      stage.style.opacity = shown ? smooth(seg(q, 0.12, 0.34)).toFixed(3) : '0';
      stage.style.pointerEvents = shown && q > 0.32 ? '' : 'none';
      // without the wall: the same light on a plain page (css/style.css)
      if (plain || waits) stage.style.setProperty('--day', (smooth(seg(q, 0.35, 0.9)) * (1 - smooth(now.close))).toFixed(3));
      rows.forEach((row, i) => {
        const up = smooth(seg(q, 0.81 + i * 0.018, 0.87 + i * 0.018)), v = up * (1 - smooth(seg(way, 0, 0.15)));
        row.style.opacity = v.toFixed(3);
        row.style.transform = up < 1 ? `translate3d(0, ${((1 - up) * 14).toFixed(1)}px, 0)` : 'none';
      });
      const reach = shown && q > 0.98 && way < 0.1;
      if (reach !== here) { here = reach; section.classList.toggle('is-here', reach); }
    }
    // the star dust, from where it hangs in the sun to where it lands on the headset (before that it is chapter 04's)
    function blow(time) {
      if (q < 1) { dusty = false; return; }
      dust.at = 4 + way; dust.shown = Boolean(shown && way < 1 && scrollY < range.end);
      if (dust.shown || dusty) window.Dust?.draw?.(time);
      dusty = dust.shown;
    }
    // a step of the sun on its way in (drawn at once, in the same picture as the dust)
    wall.come = (to) => {
      if (to === q) return;
      // (a page that is past all of this already: no sun for a blink of an eye)
      if (to === 1 && q < 0.5) { where(); if (goal >= shut[1]) { s = goal; v = 0; } }
      if (to === 1) dusty = true;   // (the dust is this clock's now, and may have to go)
      if (!q) { window.SceneIdle?.claim('degree'); if (plain && wall.scene && !wall.failed) setPlain(false); }   // (made since it was last here)
      q = to;
      if (wall.failed) setPlain(true);
      came = true; look();
      if (shown || touched) { touched = settled = false; drawn = s; show(s, false); }
      wake();
    };
    // may it come? (Somebody faster than the wall is made waits a moment, and gets the plain page then.)
    wall.ready = (time) => {
      if (wall.scene || plain) return true;
      waiting ||= time;
      if (!wall.failed && time - waiting < WALL.PATIENCE) return false;
      waiting = 0; setPlain(true);
      return true;
    };
    // without the wall: the same words, on a page of the same light (css/style.css, .is-plain)
    function setPlain(on) {
      if (plain === on) return;
      plain = wall.plain = on;
      wall.drawing = false;
      section.classList.toggle('is-plain', on);
      place();
    }

    // ---- the clock
    let s = 0, v = 0, goal = 0, last = 0, raf = 0, waiting = 0, blown = 0, stirred = 0, missed = 0, came = false, touched = false;
    const where = () => { const y = window.scrollY - range.start; goal = Math.min(end, Math.max(part.comes, y / S)); return y; };
    // whether anything of it is to be seen
    function look() {
      const y = window.scrollY - range.start, on = q > 0 && y > -early() * S && y < (end + over + 1) * S;
      if (on === shown) return;
      shown = wall.shown = on;
      touched = true;
    }
    function step(time) {
      raf = 0;
      const dt = Math.min(0.05, Math.max(0, (time - last) / 1000)), before = goal, y = where();
      last = time;
      look();
      let to = q < 1 ? part.comes : goal;                        // (the sun is still on its way in)
      const held = window.NowState?.covers && goal < shut[1];
      if (held) to = shut[1];                                    // (chapter 06 has not come back to its first picture yet)
      // (or is not made yet: the dust stays a ribbon in the dark until there is a headset to land on, for a moment)
      const dark = shut[0] + WALL.DARK * part.shut, pends = !next.made && shown && to > dark && s <= dark + 0.01 && y < (end + over - 0.15) * S;
      if (!pends) missed = 0; else { missed ||= time; if (time - missed < WALL.MISSED) to = dark; }
      if (plain && wall.scene && !wall.failed && (!shown || wall.dark)) setPlain(false);
      if (shown && !plain && !wall.scene) wall.ready(time); else if (wall.scene) waiting = 0;
      // (a page so fast that chapter 06's stage is gone before its headset is: then there is only the dust of it)
      if (next.home === false && goal < shut[0]) s = Math.min(s, shut[0] + WALL.LIT * part.shut);
      const out = y > (end + over - 0.15) * S;                   // (its stage is about to go: then nothing holds it up)
      const past = Math.max(0, y / S - shut[1], shut[0] - y / S), quick = (far) => 1 + 6 * Math.max(0, far - WALL.AHEAD);
      for (let left = dt; left > 0; left -= 0.008) {
        const h = Math.min(left, 0.008), gap = to - s;
        v += (WALL.SPRING ** 2 * gap - 2 * WALL.SPRING * v) * h;
        const limit = out ? Infinity : s > shut[0] || (s === shut[0] && gap > 0) ? Math.min(part.shut / WALL.LEAST, part.shut / WALL.SHUTS * quick(past)) : 3 * quick(Math.abs(gap));
        v = Math.min(limit, Math.max(-limit, v));
        s += v * h;
      }
      if (Math.abs(to - s) < 3e-4 && Math.abs(v) < 3e-3) { s = to; v = 0; }
      if (!shown) { s = to; v = 0; }                             // (nobody sees it)
      const still = s === to && goal === before && !came, waits = shown && !plain && !wall.scene;
      came = false;
      if (s !== drawn || touched) { drawn = s; stirred = time; touched = false; show(s, still); settled = still; }
      else if (still && !settled) { settled = true; show(s, true); }
      // (while nothing else moves, what floats in the sun does with half as many pictures)
      if (!still || time - blown > 30) { blown = time; blow(time); }
      if (!still || waits || held || pends || (dust.shown && q >= 1 && time - stirred < 25000)) wake();   // (by then what floats in the sun has come to a stop: js/dust/dust.js)
    }
    let settled = false;
    function wake() { if (!raf) raf = requestAnimationFrame(step); }
    function touch() { touched = true; wake(); }
    // At once, where the page is: after a jump (the dial, a link) and when the page is measured anew.
    function jump() {
      where(); look();
      s = q < 1 ? part.comes : goal; v = 0;
      wall.leaves = s > shut[0];
      touch();
    }
    wall.changed = () => { place(); touch(); };
    // (the link reached by keyboard from elsewhere: to where it can be seen)
    const onFocus = () => {
      if (here) return;
      window.scrollTo({ top: Math.round(range.start + range._unmap(0.5) * (range.end - range.start)), behavior: 'instant' });
      window.SceneKit.settle();
    };
    const on = [[window, 'scroll', wake], [window, 'scenesettle', jump], [notes, 'focusin', onFocus]];
    on.forEach(([el, type, fn]) => el.addEventListener(type, fn, { passive: true }));
    ScrollTrigger.addEventListener('refresh', measure);
    return () => {
      cancelAnimationFrame(raf);
      on.forEach(([el, type, fn]) => el.removeEventListener(type, fn));
      ScrollTrigger.removeEventListener('refresh', measure);
      range.kill();
      trackTransitions(scenery, { isActive: false, progress: 0 });
      section._sceneRange = section._stops = wall.changed = wall.come = wall.ready = null;
      wall.shown = wall.drawing = wall.dark = wall.leaves = false; next.light = 1;
      section.classList.remove('is-here', 'is-late');
      [stage, ...rows].forEach((el) => ['opacity', 'transform', 'pointer-events', '--day'].forEach((name) => el.style.removeProperty(name)));
    };
  }

  /* ---------- Chapter 06 · Now ----------
   * The current role. In the dark after chapter 05's sun stands a headset; it turns to glass, the camera goes
   * to the one thing that is lit in it, its main chip, and starts back again. Real-time 3D (js/now/), driven by one number written here; what happens when, the words' comings
   * and goings with it, is js/now/boot.js's.
   */
  const NOW = {
    id: 'chapter-now',
    transitions: [[0, 0.04], [0.984, 1]],
    stops: [],   // (its words: NowStops, js/now/boot.js)
    build(tl, { $, screens }) {
      const state = (window.NowState = window.NowState || { progress: 0, visible: false });
      state.visible = state.soon = false;   // (the triggers below say so again if it is on screen)
      const section = document.getElementById('chapter-now'), stage = $('.story-stage');
      const start = (at) => () => `top+=${screens('--early')} ${at()}`;
      // where the scroll is; js/now/boot.js follows it at the pace of a camera
      let over = 0;
      const note = (self) => { state.late = ahead(scrollY - self.start); state.progress = state.late ? 0 : self.progress; };
      // (a page much faster than the sun of chapter 05 is here before it has gone: this chapter has not begun, and its
      // stage stays away until it is dark there, or that chapter's stage is gone)
      const ahead = (y) => {
        const wall = window.DegreeState || {};
        return y < over && (window.HiWiLabState?.over === false || Boolean(wall.shown && !wall.dark));
      };
      const range = ScrollTrigger.create({ trigger: section, start: start(() => 'top'), end: () => `bottom ${stage.clientHeight + screens('--exit')}px`, invalidateOnRefresh: true, onUpdate: note, onRefresh: note });
      let on = null, early = 0, raf = 0, made = false, gone = false, inside = false;
      // (on screen; or, the page being far above it already, still seen on the way back)
      const seen = () => { const v = inside || Boolean(on); if (v !== state.visible) { state.visible = v; state.changed?.(); } };
      // Draw only while the chapter is on screen. (`changed` tells js/now/boot.js.) If the next chapter
      // keeps this stage for its own first move (--exit), that is to the page's end and a little beyond it:
      // at its last pixel a trigger that ends there is already over.
      ScrollTrigger.create({
        trigger: section, start: start(() => 'bottom'), end: () => (screens('--exit') ? ScrollTrigger.maxScroll(window) + 99 : 'bottom top'), invalidateOnRefresh: true,
        onToggle: (self) => { inside = self.isActive; seen(); },
      });
      // Once all of chapter 05's sun is there, and the lab has let its own canvas go
      // (setupWalk): finish preparing it without waiting for pauses, and hold its full-size buffers (still, a
      // screen past its end, for someone turning back from Contact).
      const education = document.getElementById('chapter-education');
      let soon = null;
      const say = window.NowSoon = () => {
        const near = Boolean(soon?.isActive) && window.HiWiLabState?.over !== false;
        if (near !== state.soon) { state.soon = near; state.changed?.(); }
      };
      soon = ScrollTrigger.create({
        trigger: education, start: () => `top+=${(parseFloat(getComputedStyle(education).getPropertyValue('--early')) || 0) * stage.clientHeight} top`,
        endTrigger: section, end: () => `bottom ${-innerHeight}px`, invalidateOnRefresh: true, onToggle: say, onRefresh: say,
      });
      /* This stage lies over chapter 05's, and is there as soon as the sun has gone from that one (setupWall): both are
       * black then. On the way back this one stays until its first picture is there again, however fast the page
       * went, and chapter 05 waits for that. */
      const show = () => {
        state.unseen = !on;      // (then its picture isn't drawn either)
        stage.style.visibility = on || made ? 'visible' : 'hidden';
        stage.style.opacity = on ? '1' : '0.002'; stage.style.pointerEvents = on ? '' : 'none';
      };
      // (shown for the first time, all its layers were made in that one picture, and the page stood still there. So
      // they are made in a pause, once its scene is ready, and from then on it is there, as good as invisible)
      window.SceneIdle.prepare(5, () => { made = true; if (!gone) show(); });
      function cover() {
        raf = 0;
        const y = scrollY - range.start, open = on === true && Boolean(state.begun);
        const late = y >= 0 && !open && ahead(y);
        state.home = y > -early;                              // (is the stage at its place?)
        const want = y >= 0 ? !late : state.home && (open || Boolean(window.DegreeState?.dark));
        if (y >= 0) note(range);
        if (want !== on) { on = want; show(); }
        state.covers = on && open;
        state.above = Math.max(0, -y / stage.clientHeight);   // (how far the page is above this chapter already)
        seen();
        if ((on && y < 0) || late) wake();
      }
      window.NowCover = cover;
      function wake() { if (!raf) raf = requestAnimationFrame(cover); }
      const events = ['scroll', 'scenesettle'];
      events.forEach((type) => addEventListener(type, wake, { passive: true }));
      const measure = () => { early = screens('--early'); over = screens('--over'); cover(); };
      ScrollTrigger.addEventListener('refresh', measure);
      return () => {
        cancelAnimationFrame(raf);
        events.forEach((type) => removeEventListener(type, wake));
        ScrollTrigger.removeEventListener('refresh', measure);
        gone = true;
        stage.style.visibility = stage.style.opacity = stage.style.pointerEvents = '';
        window.NowCover = window.NowSoon = null;
        state.covers = state.unseen = false; state.home = true;
      };
    },
  };

  /* ---------- Chapter 07 · Contact ----------
   * What chapter 06 showed was in a headset: the camera backs out of its lens, it is put down on a
   * table, and beside it is how to get in touch. This section lies over chapter 06's last picture, on
   * whose canvas all of it is drawn (js/now/rest.js), and only says how far the scroll is; how fast
   * that is followed, and when the words come up, is js/now/boot.js's.
   */
  const CONTACT = {
    id: 'chapter-contact',
    transitions: [[0, 0.75]],
    build() {
      const state = (window.NowState = window.NowState || { progress: 0, visible: false });
      const note = (self) => { state.leave = self.progress; };
      ScrollTrigger.create({ trigger: '#chapter-contact', start: 'top top', end: 'max', invalidateOnRefresh: true, onUpdate: note, onRefresh: note });
    },
  };

  function init() {
    const media = gsap.matchMedia();
    media.add({ compact: '(max-width: 720px), (max-height: 600px)', full: '(min-width: 721px) and (min-height: 601px)' }, (context) => {
      const compact = context.conditions.compact;
      const cleanup = [BEYOND, NOW, CONTACT].map((scene) => setupStory(scene, compact));
      cleanup.push(setupWalk(compact));
      cleanup.push(setupWall(compact));
      ScrollTrigger.refresh();
      return () => cleanup.forEach((dispose) => dispose?.());
    });
  }

  function whenViewportReady(cb, attempts = 0) {
    if (window.innerHeight > 0 || attempts > 120) cb();
    else requestAnimationFrame(() => whenViewportReady(cb, attempts + 1));
  }
  // As js/chapters.js: built after the first painted frame rather than at
  // window `load` (every image and font); ScrollTrigger re-measures at load.
  // Queued after the photo scenes, which register first.
  requestAnimationFrame(() => requestAnimationFrame(() => whenViewportReady(init)));
})();
