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
  const { addReads, slateBeats, trackTransitions, driveSharedScene } = window.SceneKit;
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
    const scrollConfig = {
        trigger: section,
        start: 'top top',
        // (--tail: chapter 03 is over that much before its stage lets go, css/style.css)
        end: () => `bottom ${stage.clientHeight * (1 + (parseFloat(getComputedStyle(section).getPropertyValue('--tail')) || 0))}px`,
        scrub: shared ? false : compact ? 0.28 : 0.45,
        invalidateOnRefresh: true,
        onUpdate: (self) => trackTransitions(scene, self),
        onToggle: (self) => trackTransitions(scene, self),
        onRefresh: (self) => trackTransitions(scene, self),
    };
    // A scene with extra time to read (addReads, js/chapters.js) is played by a tween that
    // follows the scroll, so the scroll can pass slowly over some of it.
    const reads = scene.reads;
    const played = reads && !shared;
    const tl = gsap.timeline(shared || played ? { paused: true } : { scrollTrigger: scrollConfig });
    let range = shared ? ScrollTrigger.create(scrollConfig) : tl.scrollTrigger;
    let player = null;
    if (played) {
      const head = { p: 0 };
      const play = () => tl.progress(range?._remap ? range._remap(head.p) : head.p);
      player = gsap.fromTo(head, { p: 0 }, { p: 1, duration: 1, ease: 'none', immediateRender: false, onUpdate: play, scrollTrigger: scrollConfig });
      range = player.scrollTrigger;
      // (as the shared clock does: measured from its first pose, then put back where it was)
      player._rewind = () => { tl.progress(0, true); tl.invalidate(); };
      player._play = play;
    }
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
    } else if (!(compact && scene.id === 'chapter-now')) {   // (on phones chapter 06 arrives already lit: its build)
      gsap.set(stage, { autoAlpha: 0 });
      tl.to(stage, { autoAlpha: 1, duration: 0.012, ease: 'none' }, 0);
    }

    scene.build(tl, { $, $$, geo, compact });
    if (player) {
      ScrollTrigger.addEventListener('refreshInit', player._rewind);
      ScrollTrigger.addEventListener('refresh', player._play);
    }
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
    const stopReads = reads ? addReads(section, stage, range, reads) : null;
    section._stops = scene.stops;
    const stopShared = shared ? driveSharedScene(section, tl, range) : null;
    // Keep refresh listeners from accumulating when responsive layouts change.
    return () => {
      stopShared?.();
      stopReads?.();
      stopHold?.();
      section._stops = null;
      if (player) {
        ScrollTrigger.removeEventListener('refreshInit', player._rewind);
        ScrollTrigger.removeEventListener('refresh', player._play);
      }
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
        .to(stepRail, { opacity: 1, duration: 0.03, ease: 'power1.out' }, at(0.04));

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
   * lights were already to be seen in it (js/lab/hall.js). The light goes from game to game, the
   * camera walks round the end of the row, and edge-on the three are one line of light: the picture
   * the next chapter begins with (.light-line, css/works.css).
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
    // the flight; where it rests (a swipe stops there, the dial lands there); the light's round of the
    // games; round the end of the row; the line stands still for the last `line`
    wide: { fly: 2.6, rest: [2.62, 3.1], fold: 0.9, line: 0.12 },
    tall: { fly: 2.2, rest: [2.24, 2.5], fold: 0.7, line: 0.12 },
    // without the 3D there is nothing to fly through: the cards come up at once
    flat: { fly: 0.8, rest: [0.82, 1.3], fold: 0.35, line: 0.12 },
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
    const shelf = $('.shelf'), line = $('.light-line'), scene = beyond.querySelector('.lab-scene');
    const labStage = beyond.querySelector('.labspace'), consoleRoot = beyond.querySelector('.console');
    const lab = (window.HiWiLabState = window.HiWiLabState || { progress: 0 });
    const scenery = { id: 'chapter-work', transitions: [[0, 0.45], [0.8, 1]] };

    const range = ScrollTrigger.create({
      trigger: section, start: 'top top', end: () => `bottom ${stage.clientHeight}px`, invalidateOnRefresh: true,
      onUpdate: (self) => trackTransitions(scenery, self), onToggle: (self) => trackTransitions(scenery, self),
    });
    section._sceneRange = range;

    // ---- measured with the page: where the flight begins, and how long each part of it is
    let S = 1, y0 = 0, plan = WALK.wide, tall = false, flat = false, end = 5, visits = [3, 4], fold = [4, 5], at = [], low = { x: 0, y: 0 };
    const pose = { fly: 0, side: 0, fold: 0, drift: 0, round: 0, lit: [0.9, 0.9, 0.9], step: 0 };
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
      tall = cards[2].offsetLeft + cards[2].offsetWidth > stage.clientWidth;
      plan = flat ? WALK.flat : tall ? WALK.tall : WALK.wide;
      fold = [end - plan.line - plan.fold, end - plan.line];
      visits = tall ? [plan.fly, fold[0]] : [plan.rest[1], fold[0]];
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
      // (a hard swipe on from the games: round the row to the line, and not past it in the same breath)
      if (matchMedia('(hover: none) and (pointer: coarse)').matches) section._stops.push([t(end - plan.line + 0.02), t(end - 0.02)]);
      row.style.transformOrigin = `50% ${S / 2 - row.offsetTop}px`;
      lab.hall?.layout();
      jump();
    }

    // ---- what a moment of the flight looks like
    let drawn = NaN, words = NaN, shaded = '', lineOn = null, withHall = null, here = null, arrive = null;
    const lit = cards.map(() => 0.9), over = cards.map(() => 0), told = [];
    function show(s) {
      pose.fly = clamp01(s / plan.fly);
      pose.fold = seg(s, fold[0], fold[1]);
      const n = (s - visits[0]) / (visits[1] - visits[0]) * 3;   // which game the light is on
      const going = smooth(seg(s, fold[0] - 0.12, fold[0] + 0.12));
      pose.drift = tall ? 0 : smooth(seg(s, visits[0], fold[0]));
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
      row.style.transform = Math.abs(k - 1) < 1e-4 && Math.abs(x) < 0.01 ? 'none' : `translate3d(${x.toFixed(3)}px, 0, 0) scale(${k.toFixed(5)})`;
      if (on) {
        ball.style.setProperty('--ball', `${(on.ball.x - low.x).toFixed(2)}px ${(on.ball.y - low.y).toFixed(2)}px`);
        ball.style.setProperty('--ball-size', `${(on.ball.r * 2).toFixed(2)}px`);
      }

      // the words
      const gone = 1 - smooth(seg(s, fold[0], fold[0] + 0.14));
      const names = smooth(withHall ? seg(pose.fly, 0.8, 0.95) : flat ? seg(pose.fly, 0.3, 0.7) : seg(pose.fly, 0.45, 0.7)) * gone;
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
      const shade = (1 - smooth(seg(s, 0, 0.5))).toFixed(3);
      if (shade !== shaded) {
        shaded = shade;
        scene.style.setProperty('--shade', shade);
      }

      // the end: the page's own line takes over from the last picture, and holds until a sharp one is
      // there again on the way back
      const want = s >= fold[1] - 1e-4 || (lineOn === true && withHall && !lab.sharp);
      if (want !== lineOn) {
        lineOn = want;
        line.style.visibility = want ? 'visible' : 'hidden';
        consoleRoot.style.visibility = want ? 'hidden' : '';
      }
      // (without the 3D nothing folds into it: it comes up when the cards have gone)
      if (flat) fade(line, smooth(seg(s, fold[0] + 0.11, fold[1])));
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
      const past = goal >= end - 0.02 && s >= fold[1] - 1e-4;
      lab.over = past;
      const seen = Boolean(lab.near) && !past;
      if (seen === lab.visible) return;
      lab.visible = seen;
      beyond.dispatchEvent(new Event('sceneprogress'));
    }

    // ---- the clock
    let s = 0, v = 0, goal = 0, last = 0, raf = 0, held = false, hurried = false;
    const seek = () => { const y = window.scrollY; goal = Math.min(end, Math.max(0, (y - y0) / S)); hurried = y > y0 + (end + 0.06) * S; };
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
      if (now === last) return;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      seek();
      let to = goal;
      if (!s && lab.progress < 1) to = 0;                                   // (the lab is not finished yet)
      if (lineOn && withHall && !lab.sharp && !hurried) to = Math.max(to, fold[1]);   // (its picture is being drawn again)
      if (hurried && goal >= end) { s = end; v = 0; }                        // (the next chapter covers it)
      for (let left = dt; left > 0; left -= 0.008) {
        const h = Math.min(left, 0.008), gap = to - s, far = Math.abs(gap);
        const most = plan.fly / WALK.TIME * (1 + 2.5 * Math.max(0, far - WALK.AHEAD) ** 2);
        const limit = Math.min(most, Math.sqrt(2 * WALK.BRAKE * far) * (1 + Math.max(0, far - WALK.AHEAD)));
        const pull = (WALK.SPRING ** 2 * gap - 2 * WALK.SPRING * v) * h;
        v = Math.min(limit, Math.max(-limit, v + Math.min(8 * h, Math.max(-8 * h, pull))));
        s += v * h;
      }
      if (Math.abs(to - s) < 2e-4 && Math.abs(v) < 2e-3) { s = to; v = 0; }
      s = Math.min(end, Math.max(0, s));
      build(dt);
      let busy = s !== to || (held && s <= 0.0005) || (to === 0 && goal > 0);
      cards.forEach((card, i) => {
        const want = card.classList.contains('is-hover') || card.matches(':focus-visible') || card.classList.contains('is-called') ? 1 : 0;
        if (over[i] === want) return;
        const near = Math.abs(want - over[i]) < 0.01;
        over[i] = near ? want : over[i] + (want - over[i]) * (1 - Math.exp(-dt * 11));
        busy = true;
      });
      if (s !== drawn || busy || touched || lineOn === null) { drawn = s; touched = false; show(s); }
      return busy || (lineOn && withHall && !lab.sharp && goal < fold[1]);
    }
    let touched = false;
    const frame = (now) => { raf = 0; if (step(now)) wake(); };
    function wake() { if (!raf) raf = requestAnimationFrame(frame); }
    const touch = () => { touched = true; wake(); };
    // At once, where the page is: after a jump (the dial, a link) and when the page is measured anew.
    function jump() {
      seek();
      s = goal; v = 0; held = false; drawn = s;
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
      scene.classList.remove('is-leaving');
      [row, title, dock, hint, line, consoleRoot].forEach((el) => ['opacity', 'visibility', 'transform', 'transform-origin'].forEach((k) => { if (el !== consoleRoot || k === 'visibility') el.style.removeProperty(k); }));
    };
  }

  /* ---------- Chapter 05 · Education ----------
   * My degree in metal letters on a wall (js/degree/degree.js). It begins with the line of light that
   * chapter 04 ends in: the gap between two shutters. One opens, and the sun goes over the letters while
   * the camera goes back from the wall; the page's words come up in the shade under them; then the other
   * shutter closes the light to a line again, for chapter 06.
   *
   * The scroll says where in it the visitor is; the picture follows as the car's camera does, and takes
   * its time to open however hard the swipe was.
   */
  const WALL = {
    // in screens: the line; it opens; everything stands and can be read; it closes; the line
    wide: { line: 0.09, open: 0.59, shut: 0.5, last: 0.12 },
    phone: { line: 0.09, open: 0.51, shut: 0.38, last: 0.12 },
    OPENS: 1.35, SHUTS: 1,                 // seconds, at the least
    SPRING: 15,
    AHEAD: 0.9,                            // the page this far ahead: it hurries after it
    PATIENCE: 2500,                        // ms the line stands for a wall that is not made yet
  };
  function setupWall(compact) {
    const section = document.getElementById('chapter-education');
    const stage = section?.querySelector('.story-stage');
    if (!stage) return null;
    const $ = (sel) => section.querySelector(sel);
    const canvas = $('.degree-wall'), line = $('.light-line'), words = $('.degree-words'), notes = $('.degree-notes');
    const rows = [...notes.children], part = compact ? WALL.phone : WALL.wide;
    const wall = (window.DegreeState = window.DegreeState || { shown: false });
    const scenery = { id: 'chapter-education', transitions: [[0, 0.3], [0.72, 1]] };
    const range = ScrollTrigger.create({
      trigger: section, start: 'top top', end: () => `bottom ${stage.clientHeight}px`, invalidateOnRefresh: true,
      onUpdate: (self) => trackTransitions(scenery, self), onToggle: (self) => trackTransitions(scenery, self),
    });
    section._sceneRange = range;

    let S = 1, end = 2.3, open = [0, 1], shut = [1, 2], plain = false;
    function measure() {
      S = stage.clientHeight || 1;
      end = (range.end - range.start) / S;
      open = [part.line, part.line + part.open];
      shut = [end - part.last - part.shut, end - part.last];
      // the chapter's own measure, for the dial and the stops: 0.5 is where everything can be read
      const rest = (open[1] + 0.3 * (shut[0] - open[1])) / end;
      range._unmap = (t) => (t < 0.5 ? rest * t * 2 : rest + (1 - rest) * (t * 2 - 1));
      range._remap = (p) => (p < rest ? p / rest / 2 : 0.5 + (p - rest) / (1 - rest) / 2);
      section._stops = [[range._remap((open[1] + 0.02) / end), range._remap((shut[0] - 0.05) / end)]];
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
    const now = { open: 0, close: 0, rest: 0 };
    let shown = null, lineOn = null, drawn = NaN, here = null;
    function show(s, still) {
      now.open = seg(s, open[0], open[1]);
      now.close = seg(s, shut[0], shut[1]);
      now.rest = seg(s, open[1], shut[0]);
      const lit = now.open > 0 && now.close < 1;
      wall.drawing = shown && lit && !plain;
      if (wall.drawing) {
        if (lineOn !== false) window.SceneIdle?.claim('degree');
        if (!wall.scene.draw(now, still)) setPlain(true);        // (the graphics card has let it go)
      } else if (window.SceneIdle?.leaving('degree')) wall.scene?.release();
      const on = !lit;
      if (on !== lineOn) { lineOn = on; line.style.visibility = on ? 'visible' : 'hidden'; }
      const there = smooth(seg(now.open, 0.25, 0.7)) * (1 - smooth(seg(now.close, 0.3, 0.75)));
      if (plain) words.style.opacity = there.toFixed(3);
      rows.forEach((row, i) => {
        const up = smooth(seg(now.open, 0.7 + i * 0.05, 0.86 + i * 0.05)), v = up * (1 - smooth(seg(now.close, 0, 0.26)));
        row.style.opacity = v.toFixed(3);
        row.style.transform = up < 1 ? `translate3d(0, ${((1 - up) * 14).toFixed(1)}px, 0)` : 'none';
      });
      const reach = shown && now.open > 0.95 && now.close < 0.1;
      if (reach !== here) { here = reach; section.classList.toggle('is-here', reach); }
    }
    // without the wall: the same words, on a page of the same light (css/style.css, .is-plain)
    function setPlain(on) {
      if (plain === on) return;
      plain = on;
      wall.drawing = false;
      section.classList.toggle('is-plain', on);
      if (!on) words.style.opacity = '';
      place();
    }

    // ---- the clock
    let s = 0, v = 0, goal = 0, pace = 0, last = 0, raf = 0, waits = 0, touched = false;
    function step(time) {
      raf = 0;
      const dt = Math.min(0.05, Math.max(0, (time - last) / 1000));
      last = time;
      const y = window.scrollY - range.start, before = goal;
      goal = Math.min(end, Math.max(0, y / S));
      // (chapter 04 has closed to its line first; and once its own stage scrolls away, in any case)
      const closed = window.HiWiLabState?.over !== false || y > 0.004 * S;
      const on = y >= 0 && y < (end + 1) * S && closed;
      if (on !== shown) {
        shown = wall.shown = on;
        stage.style.opacity = on ? '1' : '0';
        stage.style.pointerEvents = on ? '' : 'none';
        touched = true;
      }
      let to = goal;
      if (!wall.scene && !plain && s > open[0] && s < shut[1]) { s = open[0]; v = 0; }   // (jumped into, before it is made)
      const idle = s <= open[0] || s >= shut[1];
      if (idle && plain && wall.scene && !wall.failed) setPlain(false);
      if (idle && !plain && shown && to > open[0] && to < shut[1] && !wall.scene) {
        // it is not made yet: the line stands a moment longer
        waits ||= time;
        if (wall.failed || time - waits > WALL.PATIENCE) setPlain(true);
        else to = s <= open[0] ? Math.min(to, open[0]) : Math.max(to, shut[1]);
      } else waits = 0;
      const out = goal <= open[0] || goal >= shut[1];            // on the way out nothing holds it up,
      // and before that it goes as fast as it must to be a line again when the page gets there
      if (dt) pace += ((goal - before) / dt - pace) * (1 - Math.exp(-dt * 25));
      let must = 0, aim = to;
      if (pace > 0.05 && goal > shut[0] - 0.1) must = (shut[1] - s) * pace / Math.max(0.02, end - 0.05 - goal);
      else if (pace < -0.05 && goal < open[1] + 0.1) must = (open[0] - s) * pace / Math.max(0.02, goal - 0.03);
      const spring = WALL.SPRING * (out || must ? 1.7 : 1);
      if (must && !waits) aim = Math.min(end, Math.max(0, to + pace * 2 / spring));   // (a spring is always this much late)
      for (let left = dt; left > 0; left -= 0.008) {
        const h = Math.min(left, 0.008), gap = aim - s, far = Math.abs(gap);
        v += (spring ** 2 * gap - 2 * spring * v) * h;
        const most = s < open[1] ? part.open / WALL.OPENS : s > shut[0] ? part.shut / WALL.SHUTS : 3;
        const limit = out ? Infinity : Math.max(must, most * (1 + 6 * Math.max(0, far - WALL.AHEAD)));
        v = Math.min(limit, Math.max(-limit, v));
        s += v * h;
      }
      if (Math.abs(to - s) < 3e-4 && Math.abs(v) < 3e-3) { s = to; v = 0; }
      if (!shown) { s = goal; v = 0; }                            // (nobody sees it: it is where the page is)
      const still = s === to && goal === before;
      if (s !== drawn || touched) { drawn = s; touched = false; show(s, still); settled = still; }
      else if (still && !settled) { settled = true; show(s, true); }
      if (!still || waits) wake();
    }
    let settled = false;
    function wake() { if (!raf) raf = requestAnimationFrame(step); }
    function touch() { touched = true; wake(); }
    // At once, where the page is: after a jump (the dial, a link) and when the page is measured anew.
    function jump() {
      goal = Math.min(end, Math.max(0, (window.scrollY - range.start) / S));
      s = goal; v = pace = 0;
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
      section._sceneRange = section._stops = wall.changed = null;
      wall.shown = wall.drawing = false;
      section.classList.remove('is-here');
      [stage, line, words, ...rows].forEach((el) => ['opacity', 'visibility', 'transform', 'pointer-events'].forEach((name) => el.style.removeProperty(name)));
    };
  }

  /* ---------- Chapter 06 · Now ----------
   * The current role. Out of the dark, the slate; behind it light comes down
   * and becomes a city at night, a story anyone can follow (a city of light
   * that turns out to be a microchip, a mistake that puts its lights out, a
   * rewind), and the camera rises over the whole lit city: a flight simulator,
   * for chips. Real-time 3D (js/now/), driven by one number written here.
   * The scene's own pacing (js/now/now.js, PACE) says where the story lingers.
   */
  const NOW = {
    id: 'chapter-now',
    transitions: [[0, 0.062], [0.955, 1]],
    reads: [[0.066, 0.105, 0.3]],
    stops: [[0.062, 0.105]],   // the title card (the story's lines: NowStops, js/now/boot.js)
    build(tl, { $, compact }) {
      const state = (window.NowState = window.NowState || { progress: 0, reveal: 0, visible: false });
      state.progress = 0;
      state.visible = state.soon = false;   // (the triggers below say so again if it is on screen)
      const scene = $('.now-scene');
      const section = document.getElementById('chapter-now');
      // The slate comes up over the dark as the light begins to come down behind it.
      // (each line is fully up before any of them starts to go)
      slateBeats(tl, $, { at: 0.004, dockAt: 0.125, duration: 0.03, stagger: 0.01 });
      tl.fromTo(state, { progress: 0 }, { progress: 1, duration: 1, ease: 'none', immediateRender: false }, 0);
      if (compact) {
        // Phones: Contact follows in the page's ordinary flow. The lit city goes up with the page,
        // its light sinking as Contact's dust rises under it, so no empty black screen comes between.
        const out = { trigger: section, start: 'bottom bottom', end: () => `bottom ${innerHeight * 0.3}px`, scrub: true, invalidateOnRefresh: true };
        // ... and it arrives the same way: the dust is already streaming as Education leaves.
        gsap.fromTo($('.now-canvas'), { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: {
          trigger: section, start: 'top 85%', end: 'top 25%', scrub: true, invalidateOnRefresh: true } });
        gsap.fromTo($('.now-scene'), { opacity: 1 }, { opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: out });
        tl.to($('.slate-dock'), { opacity: 0, duration: 0.03 }, 0.97);
      } else {
        tl.to([scene, $('.now-cards'), $('.slate-dock')], { opacity: 0, duration: 0.032, ease: 'power1.in' }, 0.968);
        // ... flying on into the city as it goes dark, rather than just fading
        tl.fromTo(scene, { scale: 1 }, { scale: 1.45, duration: 0.045, ease: 'power2.in', immediateRender: false }, 0.955);
      }
      // Draw only while the chapter is on screen. (`changed` tells js/now/boot.js.)
      ScrollTrigger.create({
        trigger: section, start: 'top bottom', end: 'bottom top',
        onToggle: (self) => { state.visible = self.isActive; state.changed?.(); },
      });
      // Within a few screens: finish preparing it without waiting for pauses, and hold its full-size
      // buffers (still, a screen past its end, for someone turning back from Contact).
      ScrollTrigger.create({
        trigger: section, start: () => `top ${innerHeight * 3}px`, end: () => `bottom ${-innerHeight}px`, invalidateOnRefresh: true,
        onToggle: (self) => { state.soon = self.isActive; state.changed?.(); },
      });
    },
  };

  /* ---------- Chapter 07 · Contact ----------
   * The site opens with gold dust gathering into the name; it closes the same
   * way. The city's light rises as gold dust and gathers into the closing line
   * (js/contact-light.js, on this timeline), the type comes up out of it, and
   * one clear way to get in touch follows (the address to copy), over a low gold
   * glow. It ends on the page's last frame, everything in place.
   */
  const CONTACT = {
    id: 'chapter-contact',
    transitions: [[0, 0.3]],
    build(tl, { $, $$ }) {
      const horizon = $('.dawn-horizon');
      const sky = $('.dawn-sky');
      const sun = $('.dawn-sun');
      const index = $('.finale-index');
      const title = $('.finale-title');
      const lede = $('.finale-lede');
      const rows = $$('.reach > *');
      const footer = $('.finale-footer');

      gsap.set(horizon, { scaleX: 0.3 });
      gsap.set(sky, { opacity: 0.12 });
      gsap.set(sun, { opacity: 0.2, yPercent: 12 });
      gsap.set([index, title, lede, ...rows, footer], { opacity: 0, y: 18 });

      // the light gathers into the title over 0.04-0.34 (js/contact-light.js); the type comes up as it lands
      gsap.set(title, { y: 0, filter: 'blur(6px)' });
      tl.to(horizon, { scaleX: 1, duration: 0.3, ease: 'power2.inOut' }, 0.02)
        .to(sun, { opacity: 1, yPercent: 0, duration: 0.6, ease: 'power2.out' }, 0.05)
        .to(sky, { opacity: 1, duration: 0.4, ease: 'power1.inOut' }, 0.1)
        .to(index, { opacity: 1, y: 0, duration: 0.06, ease: 'power2.out' }, 0.06)
        .to(title, { opacity: 1, filter: 'blur(0px)', duration: 0.1, ease: 'power1.inOut' }, 0.32)
        .to(lede, { opacity: 1, y: 0, duration: 0.07, ease: 'power2.out' }, 0.44)
        .to(rows, { opacity: 1, y: 0, duration: 0.07, stagger: 0.05, ease: 'power2.out' }, 0.5)
        .to(footer, { opacity: 1, y: 0, duration: 0.06, ease: 'power2.out' }, 0.64);
      // and while the way to get in touch is read, the dawn keeps coming up
      tl.to(sun, { yPercent: -10, scale: 1.12, duration: 0.35, ease: 'none' }, 0.65)
        .to(horizon, { scaleX: 1.18, duration: 0.5, ease: 'none' }, 0.5);
      document.getElementById('chapter-contact')._contactTl = tl;
    },
  };

  // The dawn's light survives the cut into the closing chapter. The layer is
  // fixed only during its short handoff; it never receives input, and
  // reverses with the rest of the scene.
  function setupHandoffs(compact) {
    const target = document.getElementById('chapter-contact');
    if (compact || !target) return () => {};
    const layer = document.createElement('div');
    layer.className = 'scene-bridge scene-bridge--dawn';
    layer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(layer);
    const stageHeight = () => document.querySelector('.chapter-zoom-bg').clientHeight;
    const boundary = () => target.getBoundingClientRect().top + window.scrollY;
    const tl = gsap.timeline({ scrollTrigger: {
      trigger: target,
      start: () => boundary() - stageHeight() * 0.48,
      end: () => boundary() + stageHeight() * 0.68,
      scrub: 0.45,
      invalidateOnRefresh: true,
    } });
    gsap.set(layer, { autoAlpha: 0 });
    tl.to(layer, { autoAlpha: 0.6, duration: 0.22, ease: 'sine.out' }, 0)
      .to(layer, { autoAlpha: 0, duration: 0.3, ease: 'sine.inOut' }, 0.7)
      .fromTo(layer, { yPercent: 12, scale: 0.8 },
        { yPercent: 0, scale: 1.25, duration: 1, ease: 'sine.inOut' }, 0);
    return () => layer.remove();
  }

  /* ---------- Phones · the flowing chapter ----------
   * Contact is an ordinary page on a phone, and the finger moves it:
   * the browser scrolls a page by itself, a picture ahead of any script, so whatever a script
   * moved or scaled on the way shook against it. Each block only comes up out of the dark as
   * it enters and goes back into it as it leaves. All from the scroll position (no layout
   * reads while scrolling).
   */
  function setupCompactLight() {
    const sel = [
      '#chapter-contact .finale-index', '#chapter-contact .reach',
    ];
    const smoothstep = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
    const els = sel.flatMap((q) => [...document.querySelectorAll(q)]);
    const triggers = els.map((el) => {
      const apply = (self) => {
        const vh = innerHeight || 1;
        const travelled = self.scroll() - self.start;    // px since the block's top met the screen's bottom
        const height = Math.max(0, self.end - self.start - vh);
        const bottom = vh - travelled + height;          // the block's bottom, on screen
        const enter = smoothstep(travelled / (vh * 0.34));
        const exit = smoothstep((vh * 0.26 - bottom) / (vh * 0.32));
        gsap.set(el, { opacity: enter * (1 - exit) });
        el.style.willChange = self.isActive ? 'opacity' : '';
      };
      return ScrollTrigger.create({
        trigger: el, start: 'top bottom', end: 'bottom top', invalidateOnRefresh: true,
        onUpdate: apply, onRefresh: apply, onToggle: apply,
      });
    });
    return () => {
      triggers.forEach((t) => t.kill());
      gsap.set(els, { clearProps: 'opacity,willChange' });
    };
  }

  function init() {
    const media = gsap.matchMedia();
    media.add({ compact: '(max-width: 720px), (max-height: 600px)', full: '(min-width: 721px) and (min-height: 601px)' }, (context) => {
      const compact = context.conditions.compact;
      // Projects and closing chapters read naturally in the normal flow
      // on phones and short screens; the two signature 3D scenes remain.
      const scenes = compact ? [BEYOND, NOW] : [BEYOND, NOW, CONTACT];
      const cleanup = scenes.map((scene) => setupStory(scene, compact));
      cleanup.push(setupWalk(compact));
      cleanup.push(setupWall(compact));
      cleanup.push(setupHandoffs(compact));
      if (compact) cleanup.push(setupCompactLight());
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
