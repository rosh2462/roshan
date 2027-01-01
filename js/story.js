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
   * One flight, from the lab's monitor to the games and round them: the lab's camera goes in through
   * the monitor's glass, through the ring in NeuroMaze's picture, and on into the hall whose three
   * lights were already to be seen in it (js/lab/hall.js). The light goes from game to game, and the
   * camera walks on along the hall's wall, to where the next chapter's stands in it (js/degree/passage.js:
   * one camera for both, and this clock for both, until it has come to rest before the letters there).
   *
   * All of it is told by one number, `s`, in screens of scroll from where the lab is left. On an
   * upright phone the games stand wider than the screen, and the page's scroll moves the camera
   * along them instead. Chapter 04's own stage lies over chapter 03's, which stands still under it
   * (--walk, css/works.css): it holds the words, and each game's link exactly over its panel.
   *
   * The flight has a clock of its own. The page is scrolled by hand and goes as fast as it likes;
   * the camera follows it like a camera, on a spring, and never faster than a flight can be watched.
   */
  const WALK = {
    // the flight; where it rests (a swipe stops there, the dial lands there), and the light's round of
    // the games; how long before the chapter's end the camera leaves them (it arrives in the next: WALL)
    wide: { fly: 2.6, rest: [2.62, 3.1], leave: 1.02 },
    upright: { fly: 2.6, rest: [2.62, 3.1], leave: 0.72 },
    tall: { fly: 2.2, rest: [2.24, 2.5], leave: 0.58 },
    // without the 3D there is nothing to fly through: the cards come up at once
    flat: { fly: 0.8, rest: [0.82, 1.3], leave: 0.47 },
    TIME: 2.15,                            // the whole flight takes this many seconds at least (and a moment to slow down)
    BRAKE: 1.6, SPRING: 15,                // screens a second squared; as the car's camera (js/bmw/drive.js)
    AHEAD: 2.4,                            // the page this far ahead: the camera hurries after it
  };
  let walk = null;
  function setupWalk(compact) {
    const section = document.getElementById('chapter-work');
    const beyond = document.getElementById('chapter-beyond');
    const stage = section?.querySelector('.story-stage');
    if (!stage || !beyond) return null;
    const $ = (sel) => section.querySelector(sel);
    const cards = [...section.querySelectorAll('.game-card')];
    const row = $('.shelf-cards'), title = $('.slate'), dock = $('.slate-dock'), hint = $('.shelf-hint'), ball = $('.shelf-ball__ball');
    const shelf = $('.shelf'), scene = beyond.querySelector('.lab-scene');
    const labStage = beyond.querySelector('.labspace'), consoleRoot = beyond.querySelector('.console');
    const lab = (window.HiWiLabState = window.HiWiLabState || { progress: 0 });
    const wall = (window.DegreeState = window.DegreeState || { shown: false });
    const scenery = { id: 'chapter-work', transitions: [[0, 0.45], [0.8, 1]] };
    const late = () => parseFloat(getComputedStyle(section).getPropertyValue('--late')) || 0;   // (its stage goes on under chapter 05: css/works.css)

    const range = ScrollTrigger.create({
      trigger: section, start: 'top top', end: () => `bottom ${stage.clientHeight * (1 + late())}px`, invalidateOnRefresh: true,
      onUpdate: (self) => trackTransitions(scenery, self), onToggle: (self) => trackTransitions(scenery, self),
    });
    section._sceneRange = range;

    // ---- measured with the page: where the flight begins, and how long each part of it is
    let S = 1, y0 = 0, under = 0, above = 0, plan = WALK.wide, tall = false, flat = false, end = 5, visits = [3, 4], at = [], low = { x: 0, y: 0 };
    // (go: the way into chapter 05, from the games to its letters; there from `door` on its wall is seen, and from `shut` on nothing else)
    let way = null, go = [4, 5.6], door = 4.7, shut = 5;
    const pose = { fly: 0, side: 0, drift: 0, round: 0, lit: [0.9, 0.9, 0.9], words: 1, pass: null, step: 0 };
    // (the row as it comes to rest, from the layout alone, so no movement of its own counts)
    const place = (el) => { let x = 0, y = 0; for (let n = el; n && n !== stage; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } return { x, y, w: el.offsetWidth, h: el.offsetHeight }; };
    lab.games = () => cards.map(place);
    function measure() {
      flat = document.documentElement.classList.contains('has-no-lab');
      const from = beyond._sceneRange;
      if (!from || !(from.end > from.start)) return;
      S = stage.clientHeight || 1;
      y0 = from.start + from._unmap(LEAVE_AT) * (from.end - from.start);
      end = (range.end - y0) / S;
      under = late();
      above = parseFloat(getComputedStyle(document.getElementById('chapter-education')).getPropertyValue('--early')) || 0;
      tall = cards[2].offsetLeft + cards[2].offsetWidth > stage.clientWidth;
      plan = flat ? WALK.flat : tall ? WALK.tall : stage.clientWidth < S * 0.9 ? WALK.upright : WALK.wide;
      go = [end - plan.leave, end + (compact ? WALL.phone : WALL.wide).comes];
      visits = tall ? [plan.fly, go[0]] : [plan.rest[1], go[0]];
      // an upright phone: the camera stands before each game in turn
      const each = (visits[1] - visits[0]) / 3;
      at = cards.map((_, i) => visits[0] + each * i);
      // the chapter's own measure, for the dial and the stops: 0.5 is where the flight comes to rest
      const first = (range.start - y0) / S, p = (s) => (s - first) / (end - first), rest = p(plan.rest[0] + 0.1);
      range._unmap = (t) => (t < 0.5 ? rest * t * 2 : rest + (1 - rest) * (t * 2 - 1));
      range._remap = (q) => (q < rest ? q / rest / 2 : 0.5 + (q - rest) / (1 - rest) / 2);
      const t = (s) => range._remap(p(s));
      section._stops = tall ? at.map((a, i) => [t(a + (i ? 0.42 : 0.04) * each), t(a + (i < 2 ? 0.55 : 0.95) * each)]) : [[t(plan.rest[0]), t(plan.rest[1])]];
      low = place(hint);
      row.style.transformOrigin = `50% ${S / 2 - row.offsetTop}px`;
      lab.hall?.layout();
      find();
      jump();
    }
    // the way into chapter 05, with the hall's own lens (without the 3D bundle there is neither hall nor wall)
    function find() {
      const make = window.HiWiLabBundle?.passage;
      if (!make) { door = go[0] + 0.02; shut = go[1]; return; }
      const hall = lab.hall?.place;
      way = hall ? make(stage.clientWidth, S, hall.f, hall.eye * hall.f / hall.rest) : make(stage.clientWidth, S, S * (tall ? 1.02 : 1.3));
      way.hall = Boolean(lab.hall);
      const s = (q) => go[0] + q * (go[1] - go[0]);
      door = s(way.comes); shut = s(way.covers);
    }

    // ---- what a moment of the flight looks like
    let drawn = NaN, words = NaN, shaded = '', blank = null, withHall = null, here = null, past = null, arrive = null;
    const lit = cards.map(() => 0.9), over = cards.map(() => 0), told = [];
    function show(s) {
      pose.fly = clamp01(s / plan.fly);
      const q = seg(s, go[0], go[1]);
      if (q > 0 && (!way || way.hall !== Boolean(lab.hall))) find();
      pose.pass = q > 0 && way ? way.at(q) : null;
      const n = (s - visits[0]) / (visits[1] - visits[0]) * 3;   // which game the light is on
      const going = smooth(seg(s, go[0] - 0.12, go[0] + 0.12));
      pose.drift = tall ? 0 : smooth(seg(s, visits[0], go[0]));
      // (an upright phone: a stand before each, and the way from one to the next)
      pose.side = tall ? smooth(seg(n, 0.55, 1.35)) + smooth(seg(n, 1.55, 2.35)) : 0;
      pose.round = tall ? pose.side % 1 : clamp01(n / 3);
      cards.forEach((card, i) => {
        let v;
        if (tall) v = 0.45 + 0.55 * (1 - smooth(Math.abs(pose.side - i) / 0.7));
        else {
          const on = smooth(seg(n, i - 0.12, i + 0.22)) * (1 - smooth(seg(n, i + 0.88, i + 1.22)));
          const busy = smooth(seg(n, -0.12, 0.22)) * (1 - smooth(seg(n, 2.88, 3.1)));
          v = 0.9 + busy * (0.16 * on - 0.38 * (1 - on));
        }
        lit[i] = v + (0.95 - v) * going;
        // (under the cursor: full light. While the player has it, it is not on the wall.)
        pose.lit[i] = card.classList.contains('is-lifted') ? 0.05 : lit[i] + (1.12 - lit[i]) * over[i];
        const said = lit[i].toFixed(2);
        if (said !== told[i]) card.style.setProperty('--lit', told[i] = said);
      });
      // (the words go as the camera sets off)
      const gone = pose.words = 1 - smooth(seg(s, go[0], go[0] + 0.22));
      pose.step++;

      const hall = lab.hall && live ? lab.hall : null;
      if (Boolean(hall) !== withHall) {
        withHall = Boolean(hall);
        section.classList.toggle('is-in-hall', withHall);
      }
      const on = lab.hall ? lab.hall.onPage(pose) : null;
      // the row of links goes with the panels (without the 3D the cards are the panels)
      const k = on ? on.k : flat ? 0.8 + 0.2 * smooth(pose.fly) : 0.14 + 0.86 * smooth(pose.fly) ** 1.6;
      const x = on ? on.x : tall ? -pose.side * (cards[1].offsetLeft - cards[0].offsetLeft) : 0;
      const seen = pose.pass;
      row.style.transform = seen ? `perspective(${way.f}px) translateZ(${way.f}px) rotateY(${seen.turn.toFixed(5)}rad) translate3d(${(x / k - seen.goneX).toFixed(2)}px, ${seen.goneY.toFixed(2)}px, ${(-way.f / k - seen.goneZ).toFixed(2)}px)`
        : q > 0 ? `translate3d(${(x - 1.5 * smooth(q) * stage.clientWidth).toFixed(1)}px, 0, 0) scale(${k.toFixed(5)})`
          : Math.abs(k - 1) < 1e-4 && Math.abs(x) < 0.01 ? 'none' : `translate3d(${x.toFixed(3)}px, 0, 0) scale(${k.toFixed(5)})`;
      if (on) {
        ball.style.setProperty('--ball', `${(on.ball.x - low.x).toFixed(2)}px ${(on.ball.y - low.y).toFixed(2)}px`);
        ball.style.setProperty('--ball-size', `${(on.ball.r * 2).toFixed(2)}px`);
      }

      // the words
      // (without the hall the cards are the panels, and stay on the wall)
      const names = smooth(withHall ? seg(pose.fly, 0.8, 0.95) : flat ? seg(pose.fly, 0.3, 0.7) : seg(pose.fly, 0.45, 0.7)) * (withHall ? gone : s < shut ? 1 : 0);
      const head = smooth(flat ? seg(pose.fly, 0.55, 0.9) : seg(pose.fly, 0.74, 0.92)) * gone * (tall ? 1 - smooth(seg(pose.side, 0.1, 0.4)) : 1);
      const small = tall ? smooth(seg(pose.side, 0.45, 0.75)) * gone : 0;
      const last = smooth(seg(pose.fly, 0.9, 1)) * gone;
      fade(row, names); fade(title, head, 14); fade(dock, small); fade(hint, last, 10);
      const reach = pose.fly > 0.97 && gone > 0.6;
      if (reach !== here) { here = reach; section.classList.toggle('is-here', reach); }
      if (arrive && s === goal && reach) { arrive(); arrive = null; }

      // chapter 03's own words, and the shade under them, go as the camera leaves
      const left = smooth(seg(s, 0, 0.2));
      if (left !== words) {
        words = left;
        scene.classList.toggle('is-leaving', left > 0);
        scene.style.setProperty('--words', (1 - left).toFixed(3));
      }
      const beyondLab = pose.fly > 0.5;
      if (past !== beyondLab) { past = beyondLab; scene.classList.toggle('is-past', past); }   // (no sign of loading behind the cards)
      const shade = (1 - smooth(seg(s, 0, 0.5))).toFixed(3);
      if (shade !== shaded) {
        shaded = shade;
        scene.style.setProperty('--shade', shade);
      }

      // (on the way back the hall's canvas is given its size again: until it is drawn nothing of it is shown)
      const want = Boolean(withHall && !lab.sharp && blank !== false);
      if (want !== blank) { blank = want; consoleRoot.style.visibility = want ? 'hidden' : ''; }
      wall.come?.(q, pose.pass);
      look();
    }
    const fades = new Map();
    function fade(el, v, rise = 0) {
      if (fades.get(el) === v) return;
      fades.set(el, v);
      el.style.opacity = v.toFixed(3);
      el.style.visibility = v > 0.002 ? 'visible' : 'hidden';
      if (rise) el.style.transform = v < 1 ? `translate3d(0, ${((1 - v) * rise).toFixed(1)}px, 0)` : 'none';
    }
    // whether the lab's canvas is looked at at all
    function look() {
      // (over: the camera has come to rest in chapter 05, and the page is not on its way back)
      const over = s >= go[1] - 1e-4 && goal >= go[1] - 0.02, seen = Boolean(lab.near) && !(s >= shut && goal >= shut);
      const turned = over !== Boolean(lab.over);
      lab.over = over;
      if (seen !== lab.visible) {
        lab.visible = seen;
        beyond.dispatchEvent(new Event('sceneprogress'));
      }
      if (turned) { if (over) window.SceneIdle?.claim('degree'); window.NowSoon?.(); }   // (the hall lets its canvas go, and chapter 06 may take its own)
    }

    // ---- the clock
    let s = 0, v = 0, goal = 0, ahead = 0, last = 0, raf = 0, held = false, hurried = false, more = false;
    // (ahead: how far the page is past the place where the camera comes to rest in chapter 05)
    const seek = () => { const at = (window.scrollY - y0) / S; goal = Math.min(go[1], Math.max(0, at)); ahead = Math.max(0, at - go[1]); hurried = at > end + under; };
    /* The lab's own number. It is chapter 03's, but the lab stands finished for as long as the camera
     * is away from it; when a quick hand is back in chapter 03 before the camera is back in the lab,
     * it catches up from there without a jump. */
    function build(dt = 0) {
      const g = lab.goal || 0;
      if (s > 0.0005) { held = true; lab.progress = 1; return; }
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
      if (!s && lab.progress < 1) to = 0;                                   // (the lab is not finished yet)
      if (wall.leaves) to = go[1];                                          // (chapter 05's own way on is not back yet)
      else if (to > door && s <= door && !wall.ready?.(now)) to = door;     // (its wall is not made yet)
      else if (s >= shut && withHall && !lab.sharp && !hurried) to = Math.max(to, shut);   // (the hall's picture is being drawn again)
      // (faster than any camera: one of the two stages is gone already)
      if (goal >= go[1] && ((hurried && s < shut) || ahead > (wall.until ?? 0))) { s = go[1]; v = 0; }
      if (s > door && goal < end - above) { s = door; to = goal; }
      for (let left = dt; left > 0; left -= 0.008) {
        const h = Math.min(left, 0.008), gap = to - s, far = Math.abs(gap);
        const late = Math.max(0, far + 1.5 * ahead - WALK.AHEAD), most = plan.fly / WALK.TIME * (1 + 2.5 * late ** 2);
        const limit = Math.min(most, Math.sqrt(2 * WALK.BRAKE * far) * (1 + late)), quick = 8 + 12 * ahead;
        const pull = (WALK.SPRING ** 2 * gap - 2 * WALK.SPRING * v) * h;
        v = Math.min(limit, Math.max(-limit, v + Math.min(quick * h, Math.max(-quick * h, pull))));
        s += v * h;
      }
      if (Math.abs(to - s) < 2e-4 && Math.abs(v) < 2e-3) { s = to; v = 0; }
      s = Math.min(go[1], Math.max(0, s));
      build(dt);
      let busy = s !== to || to !== goal || (held && s <= 0.0005) || (to === 0 && goal > 0);
      cards.forEach((card, i) => {
        const want = card.classList.contains('is-hover') || card.matches(':focus-visible') || card.classList.contains('is-called') ? 1 : 0;
        if (over[i] === want) return;
        const near = Math.abs(want - over[i]) < 0.01;
        over[i] = near ? want : over[i] + (want - over[i]) * (1 - Math.exp(-dt * 11));
        busy = true;
      });
      if (s !== drawn || busy || touched || blank !== false) { drawn = s; touched = false; show(s); }
      return (more = Boolean(busy));
    }
    let touched = false;
    const frame = (now) => { raf = 0; if (step(now)) wake(); };
    function wake() { if (!raf) raf = requestAnimationFrame(frame); }
    const touch = () => { touched = true; wake(); };
    // At once, where the page is: after a jump (the dial, a link) and when the page is measured anew.
    function jump() {
      seek();
      s = goal; v = 0; held = false; drawn = s;
      blank = null;
      build();
      show(s);
      wake();
    }
    lab.walk = pose;
    lab.tick = step;

    // the games by hand: a swipe across goes to the next one, a link reached by keyboard comes to the front
    const yOf = (i) => (tall ? y0 + (at[i] + (i ? 0.5 : 0.1) * (visits[1] - visits[0]) / 3) * S : y0 + (plan.rest[0] + 0.1) * S);
    section._show = (i, how = 'smooth', then = null) => {
      arrive = then;
      window.scrollTo({ top: Math.round(yOf(i)), behavior: how });
      if (how === 'instant') window.SceneKit.settle();
    };
    let down = null;
    const onDown = (e) => { down = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; };
    const onUp = (e) => {
      if (!down || !tall || !here) return;
      const x = e.changedTouches[0].clientX - down[0], y = e.changedTouches[0].clientY - down[1];
      const i = Math.round(pose.side) - Math.sign(x);
      if (Math.abs(x) > 36 && Math.abs(x) > 1.6 * Math.abs(y) && i >= 0 && i < cards.length) section._show(i);
    };
    const onFocus = (e) => { const i = cards.indexOf(e.target); if (i >= 0 && tall && e.target.matches(':focus-visible') && Math.round(pose.side) !== i) section._show(i); touch(); };
    const on = [[window, 'scroll', wake], [window, 'scenesettle', jump], [window, 'worksplayer', touch], [stage, 'touchstart', onDown], [stage, 'touchend', onUp],
      [row, 'focusin', onFocus], [row, 'focusout', touch], [row, 'pointerover', touch], [row, 'pointerout', touch]];
    on.forEach(([el, type, fn]) => el.addEventListener(type, fn, { passive: true }));
    // (the lab may come alive, or fail, while this is already on the screen)
    // (and its canvas fades in, .lab-canvas: until that is done the cards keep their own pictures)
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
      on.forEach(([el, type, fn]) => el.removeEventListener(type, fn));
      ScrollTrigger.removeEventListener('refresh', measure);
      range.kill();
      trackTransitions(scenery, { isActive: false, progress: 0 });
      section._sceneRange = section._stops = section._show = null;
      lab.walk = lab.tick = lab.games = null;
      lab.over = false;
      section.classList.remove('is-in-hall', 'is-here');
      scene.classList.remove('is-leaving', 'is-past');
      [row, title, dock, hint, consoleRoot].forEach((el) => ['opacity', 'visibility', 'transform', 'transform-origin'].forEach((k) => { if (el !== consoleRoot || k === 'visibility') el.style.removeProperty(k); }));
    };
  }

  /* ---------- Chapter 05 · Education ----------
   * My degree in metal letters on a wall in the sun (js/degree/degree.js), at the end of chapter 04's
   * hall. The camera comes along from there: that is chapter 04's clock still (setupWalk), which says for
   * each picture where it is (`come`); until it is past the wall's edge, this stage is cut off there. The
   * page's words come up in the shade under the letters.
   *
   * From then on the scroll says where in the chapter the visitor is; the picture follows as the car's
   * camera does, however hard the swipe was.
   *
   * It ends where the wall does: the camera goes on along it, and behind its edge chapter 06's headset
   * stands. That chapter's stage lies over this one, cut off at the edge, and its camera goes the same
   * way (NowState.pass), so the two canvases are one picture.
   */
  const WALL = {
    // in screens: until the camera stands before the letters; (they can be read;) the way along the wall; and a moment
    wide: { comes: 0.68, shut: 0.98, last: 0.02 },
    phone: { comes: 0.60, shut: 0.90, last: 0.02 },
    SHUTS: 2.1,                            // seconds, at the least
    SPRING: 15,
    AHEAD: 0.9,                            // the page this far ahead: it hurries after it
    DONE: 0.45,                            // a page that goes on steadily finds the camera there, so many screens after the end,
    MOST: 2.5,                             // but never faster than this (screens a second): the stage waits for it (--over)
    PATIENCE: 2500,                        // ms to wait for a wall that is not made yet
  };
  function setupWall(compact) {
    const section = document.getElementById('chapter-education');
    const stage = section?.querySelector('.story-stage');
    if (!stage) return null;
    const $ = (sel) => section.querySelector(sel);
    const canvas = $('.degree-wall'), words = $('.degree-words'), notes = $('.degree-notes');
    const beyond = document.querySelector('#chapter-now .story-stage');
    const rows = [...notes.children], part = compact ? WALL.phone : WALL.wide;
    const wall = (window.DegreeState = window.DegreeState || { shown: false });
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
      const all = (range.end - range.start) / S;
      end = all - over;
      shut = [end - part.last - part.shut, end - part.last];
      // the chapter's own measure, for the dial and the stops: 0.5 is where everything can be read
      const rest = (part.comes + 0.3 * (shut[0] - part.comes)) / all;
      range._unmap = (t) => (t < 0.5 ? rest * t * 2 : rest + (1 - rest) * (t * 2 - 1));
      range._remap = (p) => (p < rest ? p / rest / 2 : 0.5 + (p - rest) / (1 - rest) / 2);
      section._stops = [[range._remap((part.comes + 0.02) / all), range._remap((shut[0] - 0.05) / all)]];
      wall.until = end + over - part.comes;                     // (chapter 04's clock counts from where this camera stands)
      wall.lip = parseFloat(getComputedStyle(canvas).scrollMarginBottom) || 0;
      wall.scene?.fit().then(() => wall.changed?.());
      place();
      jump();
    }
    // the page's words stand under the letters, in the shade
    function place() {
      const at = plain ? null : wall.scene?.place;
      notes.classList.toggle('is-placed', Boolean(at));
      if (!at) return;
      notes.style.setProperty('--left', `${at.left.toFixed(1)}px`);
      const room = S - wall.lip - at.low - notes.offsetHeight;
      notes.style.setProperty('--top', `${(at.low + Math.max(4, Math.min(Math.max(12, room * (at.tall ? 0.5 : 0.42)), room - 14))).toFixed(1)}px`);
    }

    // ---- what a moment of it looks like
    const now = { pass: null, close: 0, rest: 0 };
    let q = 0, edge = 1;                                         // how far the camera is on its way here, and where the wall begins then
    let shown = null, drawn = NaN, here = null, late = false, letting = false;
    function show(s, still) {
      now.close = seg(s, shut[0], shut[1]);
      now.rest = seg(s, part.comes, shut[0]);
      wall.leaves = now.close > 0;                               // (chapter 04 waits for this)
      wall.closed = shown && now.close === 1;                    // (chapter 06 may take over)
      const waits = shown && !plain && !wall.scene;
      wall.drawing = shown && now.close < 1 && !plain && !waits;
      // (somebody jumped here before it was made: it comes up behind the words)
      if (waits !== late) section.classList.toggle('is-late', late = waits);
      if (wall.drawing) { if (!wall.scene.draw(now, still)) setPlain(true); }   // (the graphics card has let it go)
      else if (window.SceneIdle?.leaving('degree') && !letting) {
        // (its canvas goes in the next pause, not in the very picture in which the next chapter takes over)
        letting = true;
        window.SceneIdle.quiet(250).then(() => { letting = false; if (!wall.drawing) wall.scene?.release(); });
      }
      // where this stage begins: at the wall's edge. (The plain page has none: it comes in as a sheet.)
      const from = shown ? Math.max(0, edge) : 0;
      stage.style.clipPath = from && !plain ? `inset(0 0 0 ${(100 * from).toFixed(3)}%)` : '';
      stage.style.transform = from && plain ? `translate3d(${(100 * from).toFixed(2)}%, 0, 0)` : '';
      // where chapter 06's stage begins: at the wall's other edge (js/degree/degree.js, `way`)
      const next = (window.NowState = window.NowState || { progress: 0, visible: false }), passing = wall.drawing && now.close > 0;
      next.pass = passing ? { ...wall.scene.way } : null;
      wall.door = passing ? next.pass.edge : wall.closed ? 0 : 1;
      beyond.style.clipPath = passing && next.pass.edge > 0 ? `inset(0 0 0 ${(100 * Math.min(1, next.pass.edge)).toFixed(3)}%)` : '';
      window.NowCover?.();
      if (plain) words.style.opacity = (1 - smooth(seg(now.close, 0.3, 0.75))).toFixed(3);
      rows.forEach((row, i) => {
        const up = smooth(seg(q, 0.81 + i * 0.018, 0.87 + i * 0.018)), v = up * (1 - smooth(seg(now.close, 0, 0.20)));
        row.style.opacity = v.toFixed(3);
        row.style.transform = up < 1 ? `translate3d(0, ${((1 - up) * 14).toFixed(1)}px, 0)` : 'none';
      });
      const reach = shown && q > 0.98 && now.close < 0.1;
      if (reach !== here) { here = reach; section.classList.toggle('is-here', reach); }
    }
    // a step of the camera on its way from chapter 04 (drawn at once: the hall draws the same moment)
    wall.come = (to, pass) => {
      if (to >= 1) pass = null;
      if (to === q && now.pass === pass) return;
      if (!q) window.SceneIdle?.claim('degree');
      q = to; now.pass = pass;
      if (wall.failed) setPlain(true);
      edge = q >= 1 ? 0 : pass && !wall.failed ? pass.edge : 1 - smooth(seg(q, 0.1, 0.6));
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
      if (!on) words.style.opacity = '';
      place();
    }

    // ---- the clock
    let s = 0, v = 0, goal = 0, pace = 0, last = 0, raf = 0, waiting = 0, came = false, touched = false;
    const where = () => { const y = window.scrollY - range.start; goal = Math.min(end, Math.max(part.comes, y / S)); return y; };
    // whether anything of it is to be seen
    function look() {
      const y = window.scrollY - range.start, on = q > 0 && edge < 1 && y > -early() * S && y < (end + over + 1) * S;
      if (on === shown) return;
      shown = wall.shown = on;
      stage.style.opacity = on ? '1' : '0';
      stage.style.pointerEvents = on ? '' : 'none';
      touched = true;
    }
    function step(time) {
      raf = 0;
      const dt = Math.min(0.05, Math.max(0, (time - last) / 1000)), before = goal, y = where();
      last = time;
      look();
      let to = q < 1 ? part.comes : goal;                        // (chapter 04's camera is still on its way here)
      const held = window.NowState?.covers && goal < shut[1];
      if (held) to = shut[1];                                    // (chapter 06 has not come back to its first picture yet)
      if (plain && wall.scene && !wall.failed && (!shown || now.close === 1)) setPlain(false);
      if (shown && !plain && !wall.scene) wall.ready(time); else if (wall.scene) waiting = 0;
      const out = y > (end + over - 0.15) * S;                   // on the way out nothing holds it up,
      // and before that it goes as fast as it must to be there when the page is
      if (dt) pace += ((goal - before) / dt - pace) * (1 - Math.exp(-dt * 25));
      let must = 0, aim = to;
      if (pace > 0.05 && goal > shut[0] - 0.1 && to === goal) must = Math.min(WALL.MOST, (shut[1] - s) * pace / Math.max(0.02, end + WALL.DONE - y / S));
      const spring = WALL.SPRING * (out || must ? 1.7 : 1);
      if (must) aim = Math.min(end, Math.max(0, to + pace * 2 / spring));   // (a spring is always this much late)
      for (let left = dt; left > 0; left -= 0.008) {
        const h = Math.min(left, 0.008), gap = aim - s, far = Math.abs(gap);
        v += (spring ** 2 * gap - 2 * spring * v) * h;
        const limit = out ? Infinity : Math.max(must, (s > shut[0] ? part.shut / WALL.SHUTS : 3) * (1 + 6 * Math.max(0, far - WALL.AHEAD)));
        v = Math.min(limit, Math.max(-limit, v));
        s += v * h;
      }
      if (Math.abs(to - s) < 3e-4 && Math.abs(v) < 3e-3) { s = to; v = 0; }
      if (!shown) { s = to; v = 0; }                             // (nobody sees it)
      const still = s === to && goal === before && !came, waits = shown && !plain && !wall.scene;
      came = false;
      if (s !== drawn || touched) { drawn = s; touched = false; show(s, still); settled = still; }
      else if (still && !settled) { settled = true; show(s, true); }
      if (!still || waits || held) wake();
    }
    let settled = false;
    function wake() { if (!raf) raf = requestAnimationFrame(step); }
    function touch() { touched = true; wake(); }
    // At once, where the page is: after a jump (the dial, a link) and when the page is measured anew.
    function jump() {
      where(); look();
      s = q < 1 ? part.comes : goal; v = pace = 0;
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
      wall.shown = wall.drawing = wall.closed = wall.leaves = false;
      section.classList.remove('is-here', 'is-late');
      [stage, words, ...rows].forEach((el) => ['opacity', 'transform', 'clip-path', 'pointer-events'].forEach((name) => el.style.removeProperty(name)));
    };
  }

  /* ---------- Chapter 06 · Now ----------
   * The current role. Behind the end of chapter 05's wall stands a headset; it turns to glass, the camera goes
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
      // (a page much faster than the camera is here before it: this chapter has not begun, and its stage stays away,
      // until the edge of chapter 05's wall is seen, or that chapter's stage is gone)
      const ahead = (y) => {
        const wall = window.DegreeState || {};
        return y < over && !wall.plain && (window.HiWiLabState?.over === false || Boolean(wall.shown && (wall.door ?? 1) >= 1));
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
      // Once the camera stands before chapter 05's letters, and the games' hall has let its own canvas go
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
      /* This stage lies over chapter 05's, which cuts it off at the edge of its wall (setupWall) and says from
       * when on that edge can be seen. On the way back this one stays until its first picture is there again,
       * however fast the page went, and chapter 05 waits for that. */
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
        const want = y >= 0 ? !late : y > -early && (open || (window.DegreeState?.door ?? 1) < 1);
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
        stage.style.visibility = stage.style.opacity = stage.style.pointerEvents = stage.style.clipPath = '';
        window.NowCover = window.NowSoon = null;
        state.covers = state.unseen = false;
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
