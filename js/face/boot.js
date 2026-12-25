(() => {
  // (the 3D bundle and the queue of quiet moments are shared: js/scene-idle.js)
  const SceneIdle = window.SceneIdle;
  const state = window.PortraitState = {
    progress: 0, photoOpacity: 0, visible: false, ready: false,
    noAdapt: true,
    interactive: false, frame: null, portal: null,
    dashboardRect: null, dashboardClip: null, phase: 'dashboard',
    textProgress: [0, 0, 0], textOpacity: [0, 0, 0], textOffsets: [], textEnabled: false,
    exitProgress: 0, exitTarget: null, workProgress: 0, workOpacity: 0, workActive: false,
    workOrigin: null, workOffset: { x: 0, y: 0 },
  };
  const source = document.getElementById('chapter-bosch');
  const section = document.getElementById('chapter-beyond');
  if (!source || !section || !document.documentElement.classList.contains('has-story') ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const clamp = (v) => Math.max(0, Math.min(1, v));
  const smooth = (v) => { const t = clamp(v); return t * t * (3 - 2 * t); };
  let experience;
  let layer;
  let black;
  let canvas;
  let photo;
  let hint;
  let failed = false;   // given up for this visit: the page's own photograph is the portrait
  let screenVisible = !document.hidden;
  let sampleTextTargets;
  let textReady = false;
  let layoutKey = '';
  let sampleTimer;
  let sampleGeneration = 0;
  let lastExit = -1;
  let textOffsetsKey = '';
  let wasVisible = false;
  const textNodes = [...section.querySelectorAll('.intro-pull, .intro-support, .intro-now')];
  const compact = matchMedia('(max-width: 720px), (max-height: 600px)');
  const root = document.documentElement;
  const style = (node, key, value) => {
    if (node && node.style[key] !== value) node.style[key] = value;
  };
  const cssVar = (node, key, value) => {
    const next = String(value);
    if (node.style.getPropertyValue(key) !== next) node.style.setProperty(key, next);
  };

  // The words are not formed out of the stars any more (the user found it didn't look
  // good): they come in plainly, line by line, with the page's own animation in
  // js/story.js. Set to true to bring the star-formed copy back.
  const STAR_COPY = false;
  async function sampleCopy() {
    if (!STAR_COPY || !experience || !sampleTextTargets || failed) return;
    const generation = ++sampleGeneration;
    state.textEnabled = false;
    sync();
    try {
      // Typography is sampled only after fonts/layout change. DOM text remains
      // selectable, accessible and the final sharp surface at every size.
      root.classList.add('has-particle-copy');
      const data = await sampleTextTargets(textNodes, {
        maxPoints: experience.stats().textBudget || (compact.matches ? 1800 : 4000),
      });
      if (failed || generation !== sampleGeneration) return;
      if (!data.count) throw new Error('Text targets are not measurable');
      await experience.setTextTargets(data);
      if (failed || generation !== sampleGeneration) return;
      textReady = true;
      state.textEnabled = true;
      sync();
    } catch (error) {
      if (failed || generation !== sampleGeneration) return;
      textReady = false;
      state.textEnabled = false;
      root.classList.remove('has-particle-copy');
      console.warn('Portrait: retaining native text animation.', error);
      sync();
    }
  }

  function exitMask(progress) {
    // Match the shader's right-to-left release, with a smooth local band.
    // This changes alpha only; the original photograph is never rasterized.
    if (progress <= 0) return 'none';
    return `linear-gradient(to right, ${Array.from({ length: 13 }, (_, i) => {
      const x = i / 12;
      const alpha = 1 - smooth((progress - (1 - x) * 0.35) / 0.65);
      return `rgba(0,0,0,${alpha.toFixed(4)}) ${(x * 100).toFixed(2)}%`;
    }).join(', ')})`;
  }

  /* The one box his photograph stands in, in every shape of window. css/style.css places it
     (.reveal-frame) together with the words, and everything here follows it: the stars'
     targets and the live picture. (There used to be a second rule here for when he stands
     above the words and when beside them. The two disagreed on an iPad held upright, and he
     stood on top of his own headline.) Read from the layout, so the box's own scale and fade
     on the way out (js/story.js) don't count. */
  const box = section.querySelector('.reveal-frame');
  function photoBox() {
    const css = getComputedStyle(box);
    const px = (value, otherwise) => { const n = parseFloat(value); return Number.isFinite(n) ? n : otherwise; };
    // (the used values, with their fractions; offsetLeft and offsetTop are whole pixels)
    const inset = (side, margin, otherwise) => px(css[side], otherwise - px(css[margin], 0)) + px(css[margin], 0);
    return {
      x: inset('left', 'marginLeft', box.offsetLeft),
      y: inset('top', 'marginTop', box.offsetTop),
      size: Math.max(1, px(css.width, box.offsetWidth)),
    };
  }

  function layout() {
    const width = document.documentElement.clientWidth;
    const height = section.querySelector('.story-stage').clientHeight || window.innerHeight;
    // The stars' canvas goes down to the bottom of the window with the browser's bars away.
    const full = layer?.clientHeight || height;
    const { x, y, size } = photoBox();
    const key = [width, height, full, x, y, size, compact.matches].join(':');
    if (key === layoutKey) { sync(); return; }
    layoutKey = key;
    sampleGeneration += 1;
    state.textEnabled = false;
    state.viewport = { width, height: full };
    // (the star renderer fits him into a frame with a twentieth of his size to spare on each side)
    state.frame = { x: x - size * 0.05, y: y - size * 0.05, width: size * 1.1, height: size * 1.1 };
    if (photo) {
      photo.style.left = `${x}px`;
      photo.style.top = `${y}px`;
      photo.style.width = photo.style.height = `${size}px`;
    }
    clearTimeout(sampleTimer);
    if (experience) sampleTimer = setTimeout(sampleCopy, 120);
    sync();
  }

  let photoShown = 0, photoClock = 0, photoFrame = 0;
  // The page's own photograph had already begun to stand in for a star scene that came late:
  // the live picture takes over from it, and the stars never cover a face already on screen.
  let photoHeld = false;
  function sync() {
    const bosch = source._sceneProgress || 0;
    // Both sides use the rendered camera clock. During a fast reverse flick,
    // stars return inside the actual glass before the cockpit comes back.
    const intro = bosch >= 1 ? (section._sceneProgress || 0) : 0;
    const entered = bosch >= 0.885;
    const fullView = bosch >= 0.99;
    // The departure into the lab is a scene change, never a disintegration:
    // the copy leaves line by line (rising as it fades), then the portrait's
    // light goes down as it recedes a little, and only then — after a beat
    // of darkness — does the lab come up (js/story.js, from .44).
    state.exitProgress = 0;
    const lightsDown = smooth((intro - 0.41) / 0.035);
    state.introOpacity = 1 - lightsDown;
    cssVar(section, '--portrait-copy-alpha', 1 - smooth((intro - 0.43) / 0.015));
    textNodes.forEach((node, i) => {
      const out = smooth((intro - (0.405 + i * 0.005)) / 0.025);
      cssVar(node, '--portrait-line-alpha', (1 - out).toFixed(4));
      cssVar(node, '--portrait-line-lift', `${(-14 * out * out).toFixed(2)}px`);
    });
    // Chapter 04 opens from the lab's monitor (js/works.js); the particles
    // are not part of that, so the work-title formation stays off.
    state.workProgress = 0;
    state.workOpacity = 0;
    state.workActive = false;
    state.exitTarget = { x: state.viewport.width * 0.5, y: state.viewport.height * 0.61 };
    state.progress = bosch < 1
      ? 0.22 * smooth((bosch - 0.885) / 0.105)
      // (all of it before the words begin, on the chapter's stretched first part: js/story.js)
      : 0.22 + 0.78 * clamp(intro / 0.12);
    // The photograph comes up through the gathering stars (they go out as they arrive:
    // js/face/renderer.js), so a dotted copy of his face is never held on screen. It
    // follows the scroll with about a third of a second's ease, so no flick makes it pop.
    let photoGoal = smooth((state.progress - 0.68) / 0.2);
    if (photoHeld && (photoGoal >= 1 || intro < 0.012)) photoHeld = false;
    if (photoHeld) photoGoal = 1;
    // With no stars, the page's own photograph comes up instead, as soon as the chapter opens
    // (not two dark screens later, where the star scene ends). While they are still being
    // prepared it waits a little longer, so being half a second late doesn't cost the scene.
    if (!state.ready) photoGoal = smooth((intro - (failed ? 0.012 : 0.05)) / 0.03);
    const photoNow = performance.now();
    const photoDt = photoClock ? Math.min(0.1, (photoNow - photoClock) / 1000) : 0;
    photoClock = photoNow;
    photoShown += (photoGoal - photoShown) * (1 - Math.exp(-photoDt / 0.32));
    if (Math.abs(photoGoal - photoShown) < 0.004) photoShown = photoGoal;
    state.photoOpacity = photoShown;
    if (!state.ready) cssVar(section, '--portrait-fallback', photoShown.toFixed(4));
    if (photoShown !== photoGoal && !photoFrame) photoFrame = requestAnimationFrame(() => { photoFrame = 0; sync(); });
    if (photoShown === photoGoal) photoClock = 0;
    const inIntro = intro < 0.50;
    state.textProgress = [0.12, 0.14, 0.16].map((start) => textReady ? clamp((intro - start) / 0.115) : 0);
    state.textOpacity = state.textProgress.map((progress) => smooth((progress - 0.86) / 0.14));
    const introParticles = inIntro && !photoHeld && (state.photoOpacity < 1 || state.textProgress.some((p, i) => p > 0 && state.textOpacity[i] < 1));
    state.visible = state.ready && entered && state.progress > 0 &&
      introParticles && screenVisible && !failed;
    state.interactive = state.visible && (state.progress < 0.9 ||
      state.textProgress.some((p) => p > 0 && p < 1) || state.exitProgress > 0);
    state.phase = !entered ? 'dashboard' : !fullView ? 'dashboard-portal'
      : state.progress < 0.58 ? 'galaxy' : state.progress < 0.9 ? 'assembly'
      : state.progress < 0.94 ? 'settled-particles'
      : intro >= 0.50 ? 'lab'
      : state.introOpacity < 1 ? 'lab-handoff'
      : state.photoOpacity < 1 ? 'photo-dissolve' : 'portrait';

    if (textReady) {
      // Read moving boxes before changing styles. No glyph sampling, particle
      // loops, or geometry uploads are performed during scrolling.
      // Hidden particles do not consume moving text coordinates. Measure in
      // this same sync before update() whenever they become visible again.
      // The intro copy is pinned while it forms, so its boxes are read once
      // per visible stretch (and after any layout change), not every frame.
      if (state.visible) {
        if (textOffsetsKey !== layoutKey || !wasVisible) {
          textOffsetsKey = layoutKey;
          state.textOffsets = textNodes.map((node) => {
            const rect = node.getBoundingClientRect();
            return { x: rect.x, y: rect.y };
          });
        }
      }
      wasVisible = state.visible;
      textNodes.forEach((node, i) => cssVar(node, '--particle-copy-alpha', state.textOpacity[i]));
    }
    if (state.exitProgress !== lastExit) {
      lastExit = state.exitProgress;
      const mask = exitMask(lastExit);
      style(photo, 'maskImage', mask);
      style(photo, 'webkitMaskImage', mask);
      textNodes.forEach((node) => cssVar(node, '--particle-exit-mask', mask));
    }
    const rect = state.dashboardRect;
    if (rect && !fullView) {
      const { width, height } = state.viewport;
      const x = Math.max(0, rect.x);
      const y = Math.max(0, rect.y);
      state.portal = {
        x, y, width: Math.max(1, Math.min(width, rect.x + rect.width) - x),
        height: Math.max(1, Math.min(height, rect.y + rect.height) - y), mix: 0,
      };
    } else state.portal = null;
    document.documentElement.classList.toggle('is-galaxy-reveal', bosch >= 0.855 && intro < 0.50);
    root.classList.toggle('is-portrait-intro', inIntro);
    if (layer) {
      // Nothing of it shows until it is really ready: before that the page's own photograph is
      // the portrait, and showing this layer's copy of it too put two of him on the screen
      // (on a slow phone, while the points were still being prepared).
      style(layer, 'opacity', entered && state.ready && !failed ? String(inIntro ? state.introOpacity : 0) : '0');
      layer.style.clipPath = fullView ? 'none' : state.dashboardClip || 'inset(50%)';
    }
    if (black) {
      black.style.opacity = inIntro ? String(1 - state.photoOpacity) : '0';
    }
    if (canvas) canvas.style.opacity = state.visible ? '1' : '0';
    if (photo) {
      photo.style.opacity = inIntro ? String(state.photoOpacity) : '0';
      style(photo, 'transform', lightsDown > 0 && inIntro ? `scale(${(1 - 0.035 * lightsDown).toFixed(4)})` : '');
    }
    if (hint) hint.style.opacity = photoHeld ? '0' : String(
      smooth((state.progress - 0.25) / 0.08) * (1 - smooth((state.progress - 0.58) / 0.1)),
    );
    experience?.update();
  }

  /* Preparing it. Far from the chapter every heavy step waits for a pause in the scrolling;
     once the visitor is within a couple of screens it takes the next gap between frames
     instead (someone swiping straight on never pauses, and used to arrive before the stars).
     `turn` marks each attempt: whatever an earlier one still had under way comes to nothing. */
  let near = false, loading = false, waiting = false, turn = 0, retries = 0, readyAt = 0, retryTimer = 0;
  let portraitData = null;
  const calm = (ms, limit) => SceneIdle.pauseUntil(() => near, ms, limit);
  const fetchData = () => (portraitData ||= window.loadScene3D().then((bundle) => bundle.loadPortraitAsset())
    .catch((error) => { portraitData = null; throw error; }));

  function clear() {
    turn += 1;
    sampleGeneration += 1;
    clearTimeout(sampleTimer);
    loading = state.ready = state.visible = state.textEnabled = textReady = photoHeld = false;
    root.classList.remove('has-face-portrait', 'has-particle-copy');
    experience?.dispose();
    layer?.remove();
    experience = layer = black = canvas = photo = hint = window.PortraitExperience = null;
    layoutKey = '';
    lastExit = -1;
  }

  /* A download that failed, or a graphics context the system took back (tablets do, when they
     want the memory or while another app is in front): the page's own photograph stands in at
     once, in the same place, and the stars are made again, twice at most. */
  function fallback(error) {
    if (failed) return;
    if (readyAt && performance.now() - readyAt > 60000) retries = 0;   // (it had been working)
    readyAt = 0;
    clear();
    if (retries >= 2) {
      failed = true;
      console.warn('Portrait: keeping the original photograph.', error);
    } else {
      retries += 1;
      waiting = true;
      clearTimeout(retryTimer);
      retryTimer = setTimeout(again, /context was lost/i.test(error?.message) ? 400 : 3000);
    }
    layout();
  }
  function again() {
    if (!waiting || document.hidden) return;   // (it goes on when the page is looked at again)
    waiting = false;
    if (near) load();
    else SceneIdle.run(load, 300, 1500);
  }

  async function load() {
    if (loading || waiting || failed || state.ready) return;
    loading = true;
    const mine = ++turn;
    const over = () => mine !== turn;
    try {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2');
      if (!gl) throw new Error('WebGL 2 unavailable');
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      const [bundle, data] = await Promise.all([window.loadScene3D(), fetchData()]);
      await calm(300, 1000);
      if (over()) return;
      layer = document.createElement('div');
      layer.className = 'face-portrait';
      layer.setAttribute('aria-hidden', 'true');
      black = document.createElement('div');
      black.className = 'face-portrait__black';
      canvas = document.createElement('canvas');
      canvas.className = 'face-portrait__canvas';
      photo = document.createElement('div');
      photo.className = 'face-portrait__photo';
      const crop = document.createElement('div');
      crop.className = 'face-portrait__crop';
      hint = document.createElement('p');
      hint.className = 'face-portrait__hint';
      hint.textContent = matchMedia('(pointer: coarse)').matches
        ? 'Touch to stir the stars · Scroll to reveal'
        : 'Move your cursor through the stars · Scroll to reveal';
      const image = document.createElement('img');
      image.className = 'face-portrait__image';
      image.alt = '';
      image.width = 1672;
      image.height = 941;
      image.decoding = 'async';
      image.draggable = false;
      image.src = section.querySelector('.reveal-photo--after').src;
      crop.appendChild(image);
      photo.appendChild(crop);
      layer.append(black, canvas, photo, hint);
      document.body.appendChild(layer);
      const presentation = data.presentation || bundle.portraitPresentation;
      // The detailed alpha mask follows individual edges. Applying a second
      // polygon clip would cut those antialiased curves into hard corners.
      photo.style.clipPath = presentation.maskImage ? 'none' : presentation.clipPath;
      Object.assign(image.style, presentation.imageCss);
      layoutKey = '';   // (the window hasn't changed, but there is a picture to place now)
      layout();
      await calm(300, 1000);
      if (over()) return;
      experience = bundle.startPortrait({ canvas, container: layer, state, portraitData: data,
        onError: (error) => { if (!over()) fallback(error); },
        settle: () => (near ? SceneIdle.quiet(60, 250) : SceneIdle.quiet(400, 1500)) });
      window.PortraitExperience = experience;
      // (Safari can refuse to decode ahead a picture it then shows perfectly well)
      await Promise.all([experience.ready, image.decode().catch((error) => { if (!image.naturalWidth) throw error; })]);
      if (over()) return;
      loading = false;
      readyAt = performance.now();
      photoHeld = photoShown > 0.02;
      if (!photoHeld) {
        // Ready in the middle of the scene: they come up, rather than all being there at once.
        const shown = layer;
        shown.style.transition = 'opacity .6s ease';
        setTimeout(() => { shown.style.transition = ''; }, 700);
      }
      state.ready = true;
      document.documentElement.classList.add('has-face-portrait');
      sync();   // (its layer may only show from now on)
      if (!STAR_COPY) return;
      sampleTextTargets = bundle.sampleTextTargets;
      await document.fonts.ready;
      await calm(300, 1000);
      if (over()) return;
      await sampleCopy();
      sync();
    } catch (error) { if (!over()) fallback(error); }
  }
  // From here on the page's own photograph is timed by sync(), not by js/story.js.
  root.classList.add('portrait-own-photo');
  // After the BMW bridge (order 1): prepared during an early pause.
  if (window.SceneIdle) SceneIdle.prepare(2, load);
  else setTimeout(() => fallback(new Error('scene-idle.js is missing')), 0); // (the plain photograph)
  // Its points can come ahead of that, if the 3D bundle they are read with is already here.
  window.SceneIdle?.fetchAhead(() => (window.HiWiLabBundle?.loadPortraitAsset ? fetchData() : null));

  source.addEventListener('sceneprogress', sync);
  section.addEventListener('sceneprogress', sync);
  window.addEventListener('resize', layout, { passive: true });
  window.visualViewport?.addEventListener('resize', layout, { passive: true });
  // (a tablet that is turned can announce it before the page has its new shape)
  if ('ResizeObserver' in window) new ResizeObserver(layout).observe(section.querySelector('.reveal'));
  document.addEventListener('visibilitychange', () => {
    screenVisible = !document.hidden;
    if (screenVisible) again();
    sync();
  });
  layout();
  if (!('IntersectionObserver' in window)) { near = true; load(); return; }
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    near = true;
    load();
  }, { rootMargin: '200% 0px' });
  observer.observe(source);
  observer.observe(section);
})();
