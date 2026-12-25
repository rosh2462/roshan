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
  const { slateBeats, trackTransitions, driveSharedScene } = window.SceneKit;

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
  function stretchScene(section, stage, range) {
    let extra = 0;
    const measure = () => {
      extra = (parseFloat(getComputedStyle(section).getPropertyValue('--portrait-stretch')) || 0) * stage.clientHeight;
    };
    measure();
    ScrollTrigger.addEventListener('refreshInit', measure);
    const spans = () => {
      const all = range.end - range.start;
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
        end: () => `bottom ${stage.clientHeight}px`,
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
    } else if (!(compact && scene.id === 'chapter-now')) {   // (on phones chapter 06 arrives already lit: its build)
      gsap.set(stage, { autoAlpha: 0 });
      // (Creative works takes a little longer, so the lab dims under its
      // spotlight coming up: a crossfade, never a cut)
      tl.to(stage, { autoAlpha: 1, duration: scene.id === 'chapter-work' ? 0.05 : 0.012, ease: scene.id === 'chapter-work' ? 'sine.inOut' : 'none' }, 0);
    }

    scene.build(tl, { $, $$, geo, compact });
    const render = () => {
      if (!shared) return;
      section._sceneProgress = tl.progress();
      if (scene.id === 'chapter-beyond' && window.HiWiLabState) {
        const p = section._sceneProgress;
        // Drawing starts just before the lab fades up, so its first frame exists.
        HiWiLabState.visible = p > 0.435 && (compact || p < 1);
        // In the chapter, the lab is next: finish preparing it without
        // waiting for the visitor to pause (js/lab/boot.js).
        HiWiLabState.soon = p > 0.12 && p < 1;
      }
      section.dispatchEvent(new Event('sceneprogress'));
    };
    tl.eventCallback('onUpdate', render);
    ScrollTrigger.addEventListener('refresh', render);
    render();
    const stopHold = shared ? stretchScene(section, stage, range) : null;
    const stopShared = shared ? driveSharedScene(section, tl, range) : null;
    // Keep refresh listeners from accumulating when responsive layouts change.
    return () => {
      stopShared?.();
      stopHold?.();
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
   * the lab apart again. The lab's end is a gate (js/works.js): the selected
   * monitor previews NeuroMaze, and scrolling waits until it is tapped,
   * which opens chapter 04's player. Past it, the stage dims to black and
   * hands straight to the game shelf.
   */
  const BEYOND = {
    id: 'chapter-beyond',
    transitions: [[0, 0.24], [0.40, 0.48], [0.88, 1]],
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
      lab.progress = 0;

      gsap.set([kicker, role], { opacity: 0, y: 12 });
      gsap.set(beats, { opacity: 0, y: 14 });
      gsap.set(stepRail, { opacity: 0 });
      gsap.set(steps, { '--f': 0 });

      // The console fills the same stage as Scene A underneath it; it stays
      // hidden until Scene A dims, and hidden also tells the 3D to stop drawing.
      gsap.set(consoleRoot, { autoAlpha: 0 });
      // From the headset hold (HOLD_AT): the lab fades up over the clip's last frame.
      tl.to(consoleRoot, { autoAlpha: 1, duration: 0.034, ease: 'sine.inOut' }, HOLD_AT);

      tl.fromTo(lab, { progress: 0 }, { progress: 1, duration: LAB_TO - LAB_FROM, ease: 'none', immediateRender: false }, LAB_FROM);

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

      // (to 0.92: held on the finished lab, with the gate at .905.) The stage
      // dims — straight into the game shelf.
      const consoleAll = [consoleRoot, kicker, role, $('.console-beats'), stepRail];
      if (compact) {
        // Clear the labels before the stage starts travelling past the nav.
        tl.to([kicker, role, $('.console-beats'), stepRail], { opacity: 0, duration: 0.08, ease: 'sine.inOut' }, 0.91);
      } else {
        tl.to(consoleAll, { opacity: 0, duration: 0.055, ease: 'power1.in' }, 0.945);
      }
      if (prevDock) tl.set(prevDock, { display: 'none' }, 0.92);
    },
  };

  /* ---------- Chapter 04 · Creative works ----------
   * A shelf of three games on a dark stage, shot like one. A spotlight comes
   * up on the title; the camera looks down on the shelf from a little height
   * and slowly comes down level with it and in, as the cards are dealt out of
   * the depth. Then the light finds each game in turn, its colour pooling on
   * the floor, and at the end opens out over all three before the chapter
   * dims. Opening a game, and the full-screen player it opens into, belong
   * to js/works.js. Coming from the lab's monitor, works.js lands on this
   * timeline at .42 (its SHELF_AT): settled, with the light on NeuroMaze.
   */
  const WORKS = {
    id: 'chapter-work',
    transitions: [[0, 0.16], [0.9, 1]],
    build(tl, { $, $$, geo }) {
      const section = document.getElementById('chapter-work');
      const stage = $('.story-stage');
      const shelf = $('.shelf');
      const row = $('.shelf-cards');
      const cards = $$('.game-card');
      const hint = $('.shelf-hint');
      const ambient = $('.shelf-ambient');
      const floor = $('.shelf-floor');
      const spot = $('.shelf-spot');
      const turn = [-5, 0, 5];
      const swing = [-26, 0, 26];
      const drift = [0.03, 0.055, 0.04];
      // each game's colour, for the light on the floor under it
      const rgb = cards.map((c) => (c.style.getPropertyValue('--card-glow') || '244, 207, 142').split(',').map(Number));
      // a card's centre across the stage, in % (layout only: the camera's own
      // transforms are left out, so the light lands where the card settles)
      const xOf = (i) => {
        const card = cards[i];
        if (!card || !stage.clientWidth) return '50%';
        let x = card.offsetWidth / 2;
        for (let n = card; n && n !== stage; n = n.offsetParent) x += n.offsetLeft;
        return `${Math.max(0, Math.min(100, (x / stage.clientWidth) * 100)).toFixed(2)}%`;
      };

      gsap.set([ambient, floor, spot], { opacity: 0 });
      gsap.set(section, { '--spot-x': '50%', '--spot-w': 1.6, '--sr': 244, '--sg': 207, '--sb': 142 });
      // the camera: a little above the shelf, looking down at it, further back
      gsap.set(row, { transformPerspective: 1600, transformOrigin: '50% 100%', rotationX: 16, scale: 0.86, y: () => geo.ch * 0.05 });
      // the cards come out of the depth, turned toward the middle
      gsap.set(cards, {
        opacity: 0, y: () => geo.ch * 0.1, z: -320, rotationY: (i) => swing[i] || 0, rotation: (i) => turn[i] || 0,
        transformPerspective: 1100, transformOrigin: '50% 100%', '--lit': 0.3,
      });
      gsap.set(hint, { opacity: 0, y: 10 });

      // the light comes up on the title first
      // (straight away, as the lab dims: never a black frame between them)
      tl.to(spot, { opacity: 1, duration: 0.06, ease: 'sine.inOut' }, 0)
        .to(floor, { opacity: 1, duration: 0.1, ease: 'sine.out' }, 0.02);
      const dock = slateBeats(tl, $, { at: 0.02, dockAt: 0.16 });
      tl.to(ambient, { opacity: 1, duration: 0.1, ease: 'power1.out' }, 0.1)
        .to(row, { rotationX: 0, scale: 1, y: 0, duration: 0.3, ease: 'power2.inOut' }, 0.12)
        .to(cards, { opacity: 1, y: 0, z: 0, rotationY: 0, rotation: 0, duration: 0.13, stagger: 0.035, ease: 'power3.out' }, 0.17)
        .to(hint, { opacity: 1, y: 0, duration: 0.04, ease: 'power2.out' }, 0.3)
        .to(cards, { y: (i) => -geo.ch * drift[i], duration: 0.5, ease: 'none' }, 0.4)
        // and on, slowly, while the light moves along the shelf
        .to(row, { scale: 1.045, duration: 0.5, ease: 'none' }, 0.42);

      // the light narrows and finds each game in turn
      const visits = [0.3, 0.46, 0.6];
      visits.forEach((at, i) => {
        tl.to(section, {
          '--spot-x': () => xOf(i), '--spot-w': 1, '--sr': rgb[i][0], '--sg': rgb[i][1], '--sb': rgb[i][2],
          duration: 0.08, ease: 'sine.inOut',
        }, at)
          .to(cards[i], { '--lit': 1, duration: 0.06, ease: 'sine.out' }, at + 0.03);
        if (i > 0) tl.to(cards[i - 1], { '--lit': 0.5, duration: 0.06, ease: 'sine.inOut' }, at + 0.01);
      });
      // then opens out over all three
      tl.to(section, { '--spot-x': '50%', '--spot-w': 3.4, '--sr': 244, '--sg': 207, '--sb': 142, duration: 0.1, ease: 'sine.inOut' }, 0.75)
        .to(cards, { '--lit': 1, duration: 0.08, ease: 'sine.out' }, 0.77)
        .to([shelf, ambient, dock, floor, spot], { opacity: 0, duration: 0.06, ease: 'power1.in' }, 0.92);
    },
  };

  /* ---------- Chapter 05 · Education ----------
   * Type and light, like a film's title card. The one overhead beam comes
   * up on the dark stage; a place card ("Weimar, Germany"); then a bar of
   * light crosses the dark and leaves the degree behind it, a line of light
   * is drawn out beneath, and the foil catches the light once. The school
   * and the details settle in while the camera eases back. At the end the
   * line draws in, the words go, and the floor light opens into dawn.
   */
  // The title's light crossing, shared by the pinned scene and the phones' flow.
  function degreeLight(tl, $, at, len) {
    const type = $('.degree-type');
    const foil = $('.foil');
    const rule = $('.degree-rule');
    gsap.set(type, { '--reveal': 0, '--light': 0 });
    gsap.set(foil, { '--foil-x': '-40%' });
    gsap.set(rule, { scaleX: 0, opacity: 0 });
    tl.to(type, { '--light': 1, duration: len * 0.12, ease: 'sine.out' }, at)
      .to(type, { '--reveal': 1, duration: len, ease: 'power1.inOut' }, at)
      .to(type, { '--light': 0, duration: len * 0.25, ease: 'sine.in' }, at + len * 0.82)
      .to(rule, { scaleX: 1, opacity: 1, duration: len * 0.55, ease: 'power2.out' }, at + len * 0.8)
      .to(foil, { '--foil-x': '80%', duration: len * 1.3, ease: 'power1.inOut' }, at + len * 0.9);
  }

  const EDUCATION = {
    id: 'chapter-education',
    transitions: [[0, 0.18], [0.88, 1]],
    build(tl, { $, $$ }) {
      const beam = $('.grad-beam');
      const floorGlow = $('.grad-floor-glow');
      const block = $('.degree-block');
      const camera = $('.degree-camera');
      const place = $('.degree-place');
      const rule = $('.degree-rule');
      const institution = $('.degree-institution');
      const focus = $('.degree-focus');
      const strip = $('.credential-strip');
      const cells = $$('.credential-strip > *');

      gsap.set([beam, floorGlow], { opacity: 0 });
      gsap.set(place, { opacity: 0, letterSpacing: '0.6em' });
      gsap.set([institution, focus], { opacity: 0, y: 14 });
      gsap.set(strip, { opacity: 0, y: 16 });
      gsap.set(cells, { opacity: 0 });
      gsap.set(camera, { scale: 1.07 });

      tl.to(beam, { opacity: 1, duration: 0.14, ease: 'sine.inOut' }, 0.02)
        .to(floorGlow, { opacity: 1, duration: 0.14, ease: 'sine.inOut' }, 0.06);
      const dock = slateBeats(tl, $, { at: 0.03, dockAt: 0.18 });

      // the camera eases back over the whole reveal, then keeps drifting, barely
      tl.to(camera, { scale: 1, duration: 0.4, ease: 'power2.out' }, 0.18)
        .to(camera, { scale: 0.975, duration: 0.3, ease: 'none' }, 0.58);
      tl.to(place, { opacity: 1, letterSpacing: '0.34em', duration: 0.08, ease: 'power2.out' }, 0.185);
      degreeLight(tl, $, 0.22, 0.17);
      tl.to(institution, { opacity: 1, y: 0, duration: 0.05, ease: 'power2.out' }, 0.39)
        .to(focus, { opacity: 1, y: 0, duration: 0.05, ease: 'power2.out' }, 0.42)
        .to(strip, { opacity: 1, y: 0, duration: 0.05, ease: 'power2.out' }, 0.46)
        .to(cells, { opacity: 1, duration: 0.03, stagger: 0.012 }, 0.48);

      // The line draws in, the words go, and the floor light opens into dawn.
      tl.to(floorGlow, { scaleX: 1.7, opacity: 0.65, duration: 0.18, ease: 'sine.inOut' }, 0.78)
        .to(rule, { scaleX: 0, duration: 0.06, ease: 'power2.in' }, 0.86)
        .to([block, strip, dock], { opacity: 0, duration: 0.07, ease: 'power1.in' }, 0.9)
        .to(beam, { opacity: 0, duration: 0.1 }, 0.9);
    },
  };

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
      // (wider than it is tall by as much as its light is drawn narrower: css/style.css)
      .fromTo(layer, { yPercent: 12, scaleX: 1.125, scaleY: 0.8 },
        { yPercent: 0, scaleX: 1.758, scaleY: 1.25, duration: 1, ease: 'sine.inOut' }, 0);

    // Education → Now: the hall's dawn glow does not go out. It lifts off the
    // floor as a band of gold light and rises up and out of the frame, and
    // chapter 06's light then comes down out of the dark above.
    const now = document.getElementById('chapter-now');
    let rise = null;
    if (now) {
      rise = document.createElement('div');
      rise.className = 'scene-bridge scene-bridge--rise';
      rise.setAttribute('aria-hidden', 'true');
      document.body.appendChild(rise);
      const top = () => now.getBoundingClientRect().top + window.scrollY;
      const tl2 = gsap.timeline({ scrollTrigger: {
        trigger: now,
        start: () => top() - stageHeight() * 0.42,
        end: () => top() + stageHeight() * 0.3,
        scrub: 0.45,
        invalidateOnRefresh: true,
      } });
      gsap.set(rise, { autoAlpha: 0 });
      tl2.to(rise, { autoAlpha: 1, duration: 0.25, ease: 'sine.out' }, 0)
        .to(rise, { autoAlpha: 0, duration: 0.3, ease: 'sine.inOut' }, 0.45)
        .fromTo(rise, { yPercent: 30, scaleX: 1.495 },
          { yPercent: -62, scaleX: 0.91, duration: 1, ease: 'power1.in' }, 0);
    }
    return () => { layer.remove(); rise?.remove(); };
  }

  function setupCompactLabExit() {
    const section = document.getElementById('chapter-beyond');
    const next = document.getElementById('chapter-work');
    const stage = section?.querySelector('.story-stage');
    const lab = section?.querySelector('.lab-scene');
    const captions = section?.querySelector('.console-beats');
    const nav = document.querySelector('.site-mark');
    if (!stage || !lab || !captions || !next) return;
    const exitEnd = () => Math.max(
      stage.clientHeight * 0.3,
      stage.clientHeight - captions.offsetTop + (nav?.getBoundingClientRect().bottom ?? 58) + 24,
    );
    // Once the lab unpins, its final caption travels toward the fixed nav.
    // Clear the lab before that caption reaches the nav, while the next
    // chapter's heading enters in ordinary document flow.
    // Fade a separate wrapper so reversing scroll preserves the reveal
    // timeline's visibility settings for the lab and its labels.
    gsap.fromTo(lab,
      { opacity: 1, scale: 1, transformOrigin: '50% 44%' },
      { opacity: 0, scale: 1.9, ease: 'power1.in', immediateRender: false, scrollTrigger: {
        trigger: next,
        start: () => `top ${Math.max(stage.clientHeight * 0.45, exitEnd() + stage.clientHeight * 0.1)}px`,
        end: () => `top ${exitEnd()}px`,
        scrub: 0.16,
        invalidateOnRefresh: true,
      } });
  }

  /* ---------- Phones · the camera through the flowing chapters ----------
   * Works, Education and Contact are ordinary pages on a phone. So that
   * they still feel shot rather than scrolled, each block comes up out of
   * the depth (tilted back, small, in the dark) and settles as it reaches
   * the middle; as it leaves, the camera flies on past it. All from the
   * scroll position (no layout reads while scrolling).
   */
  function setupCompactCamera() {
    const sel = [
      '#chapter-work .slate', '#chapter-work .shelf',
      '#chapter-education .slate',
      '#chapter-education .degree-block', '#chapter-education .credential-strip',
      '#chapter-contact .finale-index', '#chapter-contact .reach',
    ];
    const smoothstep = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
    const triggers = [];
    const els = sel.flatMap((q) => [...document.querySelectorAll(q)]);
    // measure the blocks where they really are, not where the camera has them
    // On an Android phone the page scrolls by itself while scripts are busy, so a block moved from
    // here arrived a frame late and shook. Where the browser can tie a movement to the scrolling
    // itself, the same movement is handed over whole, and the two cannot drift apart. (Not on an
    // iPhone, which moves such things from the page's own frame either way.)
    const tied = 'ScrollTimeline' in window && !CSS.supports('-webkit-touch-callout', 'none');
    let runs = [];
    const unset = () => { runs.forEach((a) => a.cancel()); runs = []; if (!tied) gsap.set(els, { clearProps: 'transform' }); };
    ScrollTrigger.addEventListener('refreshInit', unset);
    els.forEach((el) => {
      // how far it travels while it settles: half a screen, or what the page's end leaves it
      let settle = Infinity;
      // (the screen's height is taken once per refresh: a sliding toolbar must not move the blocks)
      let vh = innerHeight || 1;
      const measure = (self) => {
        vh = innerHeight || 1;
        settle = Math.max(1, ScrollTrigger.maxScroll(window) - self.start);
        if (tied) tie(self); else apply(self);
      };
      const tie = (self) => {
        const steps = 40, frames = Array.from({ length: steps + 1 }, (_, i) => {
          const p = pose(self, (self.end - self.start) * i / steps);
          return { opacity: p.opacity, transform: `perspective(900px) translateY(${p.y.toFixed(2)}px) rotateX(${p.rotationX.toFixed(3)}deg) scale(${p.scale.toFixed(4)})` };
        });
        el.style.transformOrigin = '50% 100%';
        runs.push(el.animate(frames, { timeline: new ScrollTimeline({ source: document.scrollingElement, axis: 'block' }),
          rangeStart: `${self.start}px`, rangeEnd: `${self.end}px`, fill: 'both', easing: 'linear' }));
      };
      const pose = (self, travelled) => {                // travelled: px since the block's top met the screen's bottom
        const height = Math.max(0, self.end - self.start - vh);
        const top = vh - travelled;                      // the block's top, on screen
        const bottom = top + height;
        const enter = smoothstep((vh - top) / Math.min(vh * 0.5, settle));
        const exit = smoothstep((vh * 0.26 - bottom) / (vh * 0.32));
        return {
          rotationX: 24 * (1 - enter) - 10 * exit,
          scale: (0.8 + 0.2 * enter) * (1 + 0.16 * exit),
          y: 70 * (1 - enter) - 40 * exit,
          opacity: enter * (1 - exit),
        };
      };
      const apply = (self) => gsap.set(el, { transformPerspective: 900, transformOrigin: '50% 100%', ...pose(self, self.scroll() - self.start) });
      triggers.push(ScrollTrigger.create({
        trigger: el, start: 'top bottom', end: 'bottom top', invalidateOnRefresh: true,
        onRefresh: measure, ...(tied ? {} : { onUpdate: apply, onToggle: apply }),
      }));
    });
    return () => {
      ScrollTrigger.removeEventListener('refreshInit', unset);
      triggers.forEach((t) => t.kill());
      unset();
      gsap.set(els, { clearProps: 'transform,opacity,transformOrigin' });
    };
  }

  // Phones: chapter 05 is an ordinary page, so its title's light crossing follows the
  // block's own way up the screen.
  function setupCompactDegree() {
    const section = document.getElementById('chapter-education');
    const title = section && section.querySelector('.degree-title');
    if (!title) return null;
    const $ = (sel) => section.querySelector(sel);
    const place = $('.degree-place');
    gsap.set(place, { opacity: 0 });
    const tl = gsap.timeline({
      scrollTrigger: { trigger: title, start: 'top 88%', end: 'top 42%', scrub: 0.3 },
    });
    tl.to({}, { duration: 1 }, 0)
      .to(place, { opacity: 1, duration: 0.25, ease: 'power1.out' }, 0);
    degreeLight(tl, $, 0.12, 0.6);
    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
      gsap.set([place, $('.degree-type'), $('.degree-rule'), $('.foil')], { clearProps: 'all' });
    };
  }

  /* Chapter 03: his words stay inside the screen whatever its shape and however large the visitor
   * has set the text. They keep their place where they fit; where they don't they move up first (the
   * photograph follows them), then the line of tools gives way, and only then are they made smaller. */
  function fitWords() {
    const box = document.querySelector('.story--beyond .reveal'), copy = box?.querySelector('.reveal-copy');
    const chapter = box?.closest('.story--beyond'), tools = chapter?.querySelector('.toolkit-marquee');
    if (!copy || !tools) return;
    box.style.removeProperty('--copy-top');
    copy.style.zoom = copy.style.top = '';
    chapter.classList.remove('is-tight');
    const stage = box.offsetHeight, height = copy.offsetHeight, beside = getComputedStyle(copy).textAlign === 'left';
    if (!stage || !height) return;
    const floor = () => stage - (chapter.classList.contains('is-tight') ? 12 : tools.offsetHeight + 8);
    if (beside) {
      // (they stand in the middle, a little low: at 55% of the height)
      const room = () => 2 * Math.min(stage * 0.55 - 14, floor() - stage * 0.55);
      if (height <= room()) return;
      if (stage < 440) chapter.classList.add('is-tight');
      if (height > room()) copy.style.zoom = Math.max(0.6, room() / height).toFixed(3);
      return;
    }
    const top = copy.offsetTop, least = Math.min(214, stage * 0.36);
    if (top + height <= floor()) return;
    if (floor() - height < least) chapter.classList.add('is-tight');
    const at = Math.min(top, Math.max(least, floor() - height));
    box.style.setProperty('--copy-top', `${Math.round(at)}px`);
    if (at + height > floor()) {
      const z = Math.max(0.6, (floor() - at) / height);
      copy.style.zoom = z.toFixed(3);
      if (CSS.supports('zoom', '1')) copy.style.top = `${(at / z).toFixed(1)}px`; // (zoom shrinks its own offset too)
    }
  }

  function init() {
    // (phones only: large screens place the words by their own rules)
    if (matchMedia('(pointer: coarse), (max-width: 860px), (max-height: 600px)').matches) {
      ScrollTrigger.addEventListener('refreshInit', fitWords);
      document.fonts?.ready?.then(fitWords);
      fitWords();
    }
    const media = gsap.matchMedia();
    media.add({ compact: '(max-width: 720px), (max-height: 600px)', full: '(min-width: 721px) and (min-height: 601px)' }, (context) => {
      const compact = context.conditions.compact;
      // Projects and closing chapters read naturally in the normal flow
      // on phones and short screens; the two signature 3D scenes remain.
      const scenes = compact ? [BEYOND, NOW] : [BEYOND, WORKS, EDUCATION, NOW, CONTACT];
      const cleanup = scenes.map((scene) => setupStory(scene, compact));
      cleanup.push(setupHandoffs(compact));
      if (compact) {
        setupCompactLabExit();
        cleanup.push(setupCompactCamera());
        cleanup.push(setupCompactDegree());
      }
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
