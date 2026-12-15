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

  /* The headset hold. Chapter 03 is the old chapter plus `--headset-hold`
   * screens of scroll (css/style.css). Over that extra stretch the timeline
   * stands still on the dark beat between the portrait and the lab
   * (HOLD_AT) while the clip plays; before it nothing has moved, after it
   * the lab runs exactly as before. The clip itself runs a little longer,
   * from as the portrait's light goes down (CLIP_FROM) to while the lab
   * fades up over its last frame (CLIP_TO). Its progress is published as
   * section._headsetProgress. */
  const HOLD_AT = 0.446;
  const CLIP_FROM = 0.418;
  const CLIP_TO = 0.49;
  function holdScene(section, stage, range) {
    let hold = 0;
    const measure = () => {
      hold = (parseFloat(getComputedStyle(section).getPropertyValue('--headset-hold')) || 0) * stage.clientHeight;
    };
    measure();
    ScrollTrigger.addEventListener('refreshInit', measure);
    const spans = () => {
      const all = range.end - range.start;
      return { all, base: all - hold };
    };
    range._remap = (p) => {
      const { all, base } = spans();
      if (!(hold > 0 && base > 0)) { section._headsetProgress = 0; return p; }
      const x = p * all;
      const at = HOLD_AT * base;
      const from = at - (HOLD_AT - CLIP_FROM) * base;
      const length = hold + (CLIP_TO - CLIP_FROM) * base;
      section._headsetProgress = Math.max(0, Math.min(1, (x - from) / length));
      return x < at ? x / base : x < at + hold ? HOLD_AT : (x - hold) / base;
    };
    range._unmap = (t) => {
      const { all, base } = spans();
      if (!(hold > 0 && base > 0)) return t;
      return (t <= HOLD_AT ? t * base : t * base + hold) / all;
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
    } else {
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
        HiWiLabState.soon = p > 0.12;
      }
      section.dispatchEvent(new Event('sceneprogress'));
    };
    tl.eventCallback('onUpdate', render);
    ScrollTrigger.addEventListener('refresh', render);
    render();
    const stopHold = shared ? holdScene(section, stage, range) : null;
    const stopShared = shared ? driveSharedScene(section, tl, range) : null;
    // Keep refresh listeners from accumulating when responsive layouts change.
    return () => {
      stopShared?.();
      stopHold?.();
      if (section._sceneRange === range) section._sceneRange = null;
      ScrollTrigger.removeEventListener('refreshInit', measure);
      ScrollTrigger.removeEventListener('refresh', render);
      trackTransitions(scene, { isActive: false, progress: 0 });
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
      const photoStart = (0.48 + ((0.84 - 0.22) / 0.78 - 0.3077) / 0.6923 * 0.52) * 0.235;
      tl.fromTo($('.reveal-photo--after'), { opacity: 0 }, {
        opacity: 1, duration: 0.235 - photoStart, ease: 'sine.inOut', immediateRender: false,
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
   * The same stage the hero opened on: one beam, drifting dust. The degree
   * arrives as massive type, then a foil-stamp sweep catches the light
   * across it, the institution and focus settle in beneath, and a thin
   * credential strip holds the details and the one link out. The hall
   * dims at the end.
   */
  const EDUCATION = {
    id: 'chapter-education',
    transitions: [[0, 0.18], [0.88, 1]],
    build(tl, { $, $$ }) {
      const hall = $('.grad-hall');
      const seats = $('.grad-seats');
      const beam = $('.grad-beam');
      const dust = $('.grad-dust');
      const floorGlow = $('.grad-floor-glow');
      const block = $('.degree-block');
      const foil = $('.foil');
      const institution = $('.degree-institution');
      const focus = $('.degree-focus');
      const strip = $('.credential-strip');
      const cells = $$('.credential-strip > *');
      // the graduation cap made of light (js/education-cap.js) follows this same timeline
      document.getElementById('chapter-education')._eduTl = tl;

      gsap.set([seats, floorGlow], { opacity: 0 });
      gsap.set(beam, { opacity: 0 });
      gsap.set(dust, { opacity: 0 });
      gsap.set(foil, { opacity: 0, y: 20 });
      gsap.set([institution, focus], { opacity: 0, y: 16 });
      gsap.set(strip, { opacity: 0, y: 16 });
      gsap.set(cells, { opacity: 0 });
      gsap.set(foil, { '--foil-x': '-40%' });

      tl.to(seats, { opacity: 1, duration: 0.1, ease: 'power1.out' }, 0.01)
        .to(beam, { opacity: 1, duration: 0.12, ease: 'power1.out' }, 0.02)
        .to(dust, { opacity: 1, duration: 0.18, ease: 'power1.out' }, 0.04)
        .to(floorGlow, { opacity: 1, duration: 0.12, ease: 'power1.out' }, 0.05);
      const dock = slateBeats(tl, $, { at: 0.03, dockAt: 0.18 });

      // 0.05-0.34: the cap gathers out of the light (js/education-cap.js); the degree comes in beside it
      tl.to(foil, { opacity: 1, y: 0, duration: 0.05, ease: 'power2.out' }, 0.3)
        .to(foil, { '--foil-x': '80%', duration: 0.16, ease: 'power1.inOut' }, 0.34)
        .to(institution, { opacity: 1, y: 0, duration: 0.04, ease: 'power2.out' }, 0.36)
        .to(focus, { opacity: 1, y: 0, duration: 0.04, ease: 'power2.out' }, 0.39)
        .to(strip, { opacity: 1, y: 0, duration: 0.04, ease: 'power2.out' }, 0.42)
        .to(cells, { opacity: 1, duration: 0.02, stagger: 0.01 }, 0.44);

      // The floor light opens into dawn as the text leaves the stage.
      tl.to(floorGlow, { scaleX: 1.7, opacity: 0.65, duration: 0.18, ease: 'sine.inOut' }, 0.78)
        .to([block, strip, dock], { opacity: 0, duration: 0.07, ease: 'power1.in' }, 0.9)
        .to([seats, beam, dust], { opacity: 0, duration: 0.1 }, 0.9);
    },
  };

  /* ---------- Chapter 06 · Now ----------
   * The current role. Out of the dark, the slate; behind it light comes down
   * and becomes a city at night, a story anyone can follow (a city of light
   * that turns out to be a microchip, a mistake that puts its lights out, a
   * rewind), and the camera rises over the whole lit city: a flight simulator,
   * for chips. Real-time 3D (js/now/), driven by one number written here.
   * NOW_FROM..NOW_TO is the stretch of the chapter the scene's clock spans.
   */
  const NOW_FROM = 0.06;
  const NOW_TO = 0.94;
  const NOW = {
    id: 'chapter-now',
    transitions: [[0, 0.051], [0.94, 1]],
    build(tl, { $ }) {
      const state = (window.NowState = window.NowState || { progress: 0, reveal: 0, visible: false });
      state.from = NOW_FROM;
      state.to = NOW_TO;
      state.progress = 0;
      const scene = $('.now-scene');
      const section = document.getElementById('chapter-now');
      // The slate comes up over the dark as the light begins to come down behind it.
      // (each line is fully up before any of them starts to go)
      slateBeats(tl, $, { at: 0.004, dockAt: 0.14 });
      tl.fromTo(state, { progress: 0 }, { progress: 1, duration: NOW_TO - NOW_FROM, ease: 'none', immediateRender: false }, NOW_FROM);
      tl.to([scene, $('.now-cards'), $('.slate-dock')], { opacity: 0, duration: 0.045, ease: 'power1.in' }, 0.955);
      // ... flying on into the city as it goes dark, rather than just fading
      tl.fromTo(scene, { scale: 1 }, { scale: 1.45, duration: 0.06, ease: 'power2.in', immediateRender: false }, 0.94);
      // Draw only while the chapter is on screen.
      ScrollTrigger.create({
        trigger: section, start: 'top bottom', end: 'bottom top',
        onToggle: (self) => { state.visible = self.isActive; if (self.isActive) state.wake?.(); },
      });
      // Within a few screens: finish preparing it without waiting for pauses (js/now/boot.js).
      ScrollTrigger.create({
        trigger: section, start: () => `top ${innerHeight * 3}px`, end: 'bottom top',
        onToggle: (self) => { state.soon = self.isActive; },
      });
    },
  };

  /* ---------- Chapter 07 · Contact ----------
   * The site opens with gold dust gathering into the name; it closes the same
   * way. The city's light rises as gold dust and gathers into the closing line
   * (js/contact-light.js, on this timeline), the type comes up out of it, and
   * the way to get in touch follows, set like end credits, over a low gold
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
      const rows = $$('.credits li');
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
        .to(rows, { opacity: 1, y: 0, duration: 0.06, stagger: 0.03, ease: 'power2.out' }, 0.5)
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
        .fromTo(rise, { yPercent: 30, scaleX: 1.15 },
          { yPercent: -62, scaleX: 0.7, duration: 1, ease: 'power1.in' }, 0);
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

  /* ---------- Phones · Creative works as a trailer ----------
   * Each game gets its moment: its card grows until it fills the whole
   * screen, its art slowly pushing in, its name set big over it; it holds
   * for a beat, then shrinks back into a card and the next one grows. After
   * the third, the shelf follows in the page, to tap and play.
   */
  function setupCompactTrailer() {
    const section = document.getElementById('chapter-work');
    const shelf = section?.querySelector('.shelf');
    const cards = section ? [...section.querySelectorAll('.game-card')] : [];
    if (!shelf || !cards.length) return () => {};
    const trailer = document.createElement('div');
    trailer.className = 'works-trailer';
    trailer.setAttribute('aria-hidden', 'true');
    const frame = document.createElement('div');
    frame.className = 'works-trailer__frame';
    trailer.append(frame);
    const shots = cards.map((card) => {
      const art = card.querySelector('.game-card__art');
      const shot = document.createElement('div');
      shot.className = 'trailer-shot';
      shot.style.setProperty('--glow', card.style.getPropertyValue('--card-glow') || '226, 162, 78');
      const img = document.createElement('div');
      img.className = 'trailer-shot__art';
      img.style.backgroundImage = art ? art.style.backgroundImage : '';
      const shade = document.createElement('div');
      shade.className = 'trailer-shot__shade';
      const text = document.createElement('div');
      text.className = 'trailer-shot__text';
      const index = document.createElement('span');
      index.className = 'trailer-shot__index';
      index.textContent = card.querySelector('.game-card__index')?.textContent || '';
      const title = document.createElement('span');
      title.className = 'trailer-shot__title';
      title.textContent = card.querySelector('.game-card__title')?.textContent || '';
      const genre = document.createElement('span');
      genre.className = 'trailer-shot__genre';
      genre.textContent = card.querySelector('.game-card__genre')?.textContent || '';
      text.append(index, title, genre);
      shot.append(img, shade, text);
      frame.append(shot);
      return { shot, img, parts: [index, title, genre] };
    });
    shelf.parentNode.insertBefore(trailer, shelf);

    // the card's own shape, in the middle of the screen
    const CARD = 'inset(24% 17% 24% 17% round 22px)';
    const FULL = 'inset(0% 0% 0% 0% round 0px)';
    const tl = gsap.timeline({ scrollTrigger: {
      trigger: trailer, start: 'top 65%', end: 'bottom bottom', scrub: 0.3, invalidateOnRefresh: true,
    } });
    tl.to({}, { duration: 1 }, 0);
    const n = shots.length;
    const lead = 0.1;              // the first card comes up while the frame settles
    const span = (1 - lead) / n;
    shots.forEach(({ shot, img, parts }, i) => {
      const s = lead + i * span;
      const grow = i === 0 ? 0 : s - span * 0.18;
      gsap.set(shot, { clipPath: CARD, autoAlpha: 0, scale: 0.9 });
      gsap.set(img, { scale: 1.35 });
      gsap.set(parts, { autoAlpha: 0, y: 36 });
      tl.to(shot, { autoAlpha: 1, duration: i === 0 ? 0.05 : 0.03, ease: 'sine.out' }, grow);
      tl.to(shot, { clipPath: FULL, scale: 1, duration: span * 0.32, ease: 'power3.inOut' }, i === 0 ? lead * 0.6 : grow);
      tl.to(img, { scale: 1.04, duration: span * 1.1, ease: 'none' }, grow);
      tl.to(parts, { autoAlpha: 1, y: 0, duration: span * 0.2, stagger: span * 0.06, ease: 'power2.out' }, (i === 0 ? lead * 0.6 : grow) + span * 0.24);
      // let go: the name leaves, and the shot shrinks back into a card
      // (the last one stays a card, and leaves with the frame, into the shelf below)
      const last = i === n - 1;
      const out = s + span * (last ? 0.66 : 0.62);
      tl.to(parts, { autoAlpha: 0, y: -24, duration: span * 0.14, stagger: span * 0.03, ease: 'power1.in' }, out);
      tl.to(shot, { clipPath: CARD, scale: 0.86, duration: span * 0.3, ease: 'power3.inOut' }, out + span * 0.1);
      if (!last) tl.to(shot, { autoAlpha: 0, duration: span * 0.12, ease: 'sine.in' }, out + span * 0.3);
    });
    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
      trailer.remove();
    };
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
      '#chapter-education .slate', '#chapter-education .grad-cap',
      '#chapter-education .degree-block', '#chapter-education .credential-strip',
      '#chapter-contact .finale-index', '#chapter-contact .credits',
    ];
    const smoothstep = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
    const triggers = [];
    const els = sel.flatMap((q) => [...document.querySelectorAll(q)]);
    // measure the blocks where they really are, not where the camera has them
    const unset = () => gsap.set(els, { clearProps: 'transform' });
    ScrollTrigger.addEventListener('refreshInit', unset);
    els.forEach((el) => {
      const apply = (self) => {
        const vh = innerHeight || 1;
        const travelled = self.scroll() - self.start;    // px since the block's top met the screen's bottom
        const height = Math.max(0, self.end - self.start - vh);
        const top = vh - travelled;                      // the block's top, on screen
        const bottom = top + height;
        const enter = smoothstep((vh - top) / (vh * 0.5));
        const exit = smoothstep((vh * 0.26 - bottom) / (vh * 0.32));
        gsap.set(el, {
          transformPerspective: 900,
          transformOrigin: '50% 100%',
          rotationX: 24 * (1 - enter) - 10 * exit,
          scale: (0.8 + 0.2 * enter) * (1 + 0.16 * exit),
          y: 70 * (1 - enter) - 40 * exit,
          opacity: enter * (1 - exit),
        });
      };
      triggers.push(ScrollTrigger.create({
        trigger: el, start: 'top bottom', end: 'bottom top', invalidateOnRefresh: true,
        onUpdate: apply, onRefresh: apply, onToggle: apply,
      }));
    });
    return () => {
      ScrollTrigger.removeEventListener('refreshInit', unset);
      triggers.forEach((t) => t.kill());
      gsap.set(els, { clearProps: 'transform,opacity' });
    };
  }

  function init() {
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
        cleanup.push(setupCompactTrailer(), setupCompactCamera());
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
