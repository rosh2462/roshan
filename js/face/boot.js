(() => {
  // (the shared queue and downloads, window.SceneIdle and loadScene3D: js/scene-idle.js)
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
  let glow;
  let flash;
  let hint;
  let presentation;
  let bounds;
  let failed = false;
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
  // (a tablet held upright: he stands above the words, see css/style.css)
  const upright = matchMedia('(min-width: 721px) and (max-width: 860px) and (min-height: 601px), (min-width: 721px) and (max-aspect-ratio: 1/1)');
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

  function layout() {
    const width = document.documentElement.clientWidth;
    const height = section.querySelector('.story-stage').clientHeight || window.innerHeight;
    const key = `${width}:${height}:${compact.matches}:${upright.matches}`;
    if (key === layoutKey) { sync(); return; }
    layoutKey = key;
    sampleGeneration += 1;
    state.textEnabled = false;
    state.viewport = { width, height };
    const portrait = (width <= 720 && height > width) || upright.matches;
    const introTop = parseFloat(getComputedStyle(section.querySelector('.reveal-copy')).top);
    state.frame = portrait
      ? { x: 0, y: 84, width, height: Math.max(130, Math.min(height * 0.5, (introTop || height * 0.52) - 104)) }
      : { x: width * 0.025, y: 80, width: width * 0.48, height: Math.max(150, height - 108) };
    // (the cut-out has more empty room on its right: moved by that much, I stand in the middle over the words there)
    if (portrait) state.frame.x = 0.074 * CROP.width * plainScale(state.frame);

    if (photo && presentation && bounds) {
      // This is the same frontal fit used by the point shader. Use the native
      // image at full resolution, never a canvas screenshot or a 3D texture.
      const frame = state.frame;
      const sizeX = bounds.max[0] - bounds.min[0];
      const sizeY = bounds.max[1] - bounds.min[1];
      const halfHeight = Math.max(sizeY, sizeX / (frame.width / frame.height)) * 0.55;
      const scale = frame.height / (2 * halfHeight) * sizeY / presentation.sourceRect.height;
      const photoWidth = presentation.sourceRect.width * scale;
      const photoHeight = presentation.sourceRect.height * scale;
      photo.style.left = `${frame.x + (frame.width - photoWidth) / 2}px`;
      photo.style.top = `${frame.y + (frame.height - photoHeight) / 2}px`;
      photo.style.width = `${photoWidth}px`;
      photo.style.height = `${photoHeight}px`;
    }
    placePlain();
    if (glow && state.frame) {
      const frame = state.frame;
      const size = Math.max(frame.width, frame.height) * 1.1;
      glow.style.left = `${frame.x + frame.width / 2 - size / 2}px`;
      glow.style.top = `${frame.y + frame.height * 0.42 - size / 2}px`;
      glow.style.width = glow.style.height = `${size}px`;
      if (flash) {
        flash.style.setProperty('--fx', `${frame.x + frame.width / 2}px`);
        flash.style.setProperty('--fy', `${frame.y + frame.height * 0.4}px`);
      }
    }
    clearTimeout(sampleTimer);
    if (experience) sampleTimer = setTimeout(sampleCopy, 120);
    sync();
  }

  /* The page's own photograph is the portrait until the stars are ready (and wherever they can't
     be). It stands exactly where the stars' copy of it will, at the same size and in the same
     light, so the one taking over from the other can't be seen. (It used to fill the stage by the
     style sheet's own measure: he jumped when the stars were ready after the visitor.)
     The numbers are js/face/asset.js's sourceRect, and the bounds in portrait-depth.bin. */
  const plain = section.querySelector('.reveal-photo--after');
  const CROP = { left: 150, top: 37, width: 662.9574468085107, height: 663 };
  const BOX = { x: 1.9998716115951538, y: 2 };
  const plainScale = (frame) => frame.height / (1.1 * Math.max(BOX.y, BOX.x / (frame.width / frame.height))) * BOX.y / CROP.height;
  function placePlain() {
    const holder = plain?.parentElement;
    if (!holder || !state.frame) return;
    const frame = state.frame;
    const scale = plainScale(frame);
    let x = 0, y = 0;   // (where the holder stands on the stage, whatever the scroll is doing to it)
    for (let node = holder; node && !node.classList.contains('story-stage'); node = node.offsetParent) { x += node.offsetLeft; y += node.offsetTop; }
    const left = frame.x + (frame.width - CROP.width * scale) / 2 - x;
    const top = frame.y + (frame.height - CROP.height * scale) / 2 - y;
    const px = (key, value) => plain.style.setProperty(key, `${value.toFixed(3)}px`);
    px('--plain-x', left - CROP.left * scale); px('--plain-y', top - CROP.top * scale);
    px('--plain-w', 1672 * scale); px('--plain-h', 941 * scale);
    // (and the same soft edge along the bottom)
    holder.style.setProperty('--plain-fade', `${(top + CROP.height * scale * 0.915).toFixed(3)}px`);
    holder.style.setProperty('--plain-end', `${(top + CROP.height * scale).toFixed(3)}px`);
  }
  if (plain) root.classList.add('has-plain-portrait');

  let photoShown = 0, photoClock = 0, photoFrame = 0;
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
    const photoGoal = smooth((state.progress - 0.68) / 0.2);
    const photoNow = performance.now();
    const photoDt = photoClock ? Math.min(0.1, (photoNow - photoClock) / 1000) : 0;
    photoClock = photoNow;
    photoShown += (photoGoal - photoShown) * (1 - Math.exp(-photoDt / 0.32));
    if (Math.abs(photoGoal - photoShown) < 0.004) photoShown = photoGoal;
    state.photoOpacity = photoShown;
    if (photoShown !== photoGoal && !photoFrame) photoFrame = requestAnimationFrame(() => { photoFrame = 0; sync(); });
    if (photoShown === photoGoal) photoClock = 0;
    const inIntro = intro < 0.50;
    state.textProgress = [0.12, 0.14, 0.16].map((start) => textReady ? clamp((intro - start) / 0.115) : 0);
    state.textOpacity = state.textProgress.map((progress) => smooth((progress - 0.86) / 0.14));
    const introParticles = inIntro && (state.photoOpacity < 1 || state.textProgress.some((p, i) => p > 0 && state.textOpacity[i] < 1));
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
    // (the photograph's own fade, until the stars' copy has it: see placePlain)
    if (plain) cssVar(plain, '--plain-photo', inIntro ? state.photoOpacity.toFixed(4) : '0');
    if (canvas) canvas.style.opacity = state.visible ? '1' : '0';
    if (photo) {
      photo.style.opacity = inIntro ? String(state.photoOpacity) : '0';
      style(photo, 'transform', lightsDown > 0 && inIntro ? `scale(${(1 - 0.035 * lightsDown).toFixed(4)})` : '');
    }
    if (hint) hint.style.opacity = String(
      smooth((state.progress - 0.25) / 0.08) * (1 - smooth((state.progress - 0.58) / 0.1)),
    );
    experience?.update();
  }

  function fallback(error) {
    if (failed) return;
    failed = true;
    sampleGeneration += 1;
    state.ready = false;
    state.visible = false;
    document.documentElement.classList.remove('has-face-portrait');
    root.classList.remove('has-particle-copy');
    clearTimeout(sampleTimer);
    experience?.dispose();
    layer?.remove();
    console.warn('Portrait: keeping the original photograph.', error);
  }

  /* When its steps may run. While the headset waits to be put on, in quiet moments: nothing else
     is going on then, and most visitors have the stars ready before they have even tapped. Not
     while the headset goes on or the name forms. After that in quiet moments again, and from the
     moment the visitor has set off down the page, one step between each two frames: waiting for
     them to stop only made the stars arrive after them. */
  const opening = document.querySelector('.opening');
  const busy = () => {
    if (window.OpeningActive) return !opening?.classList.contains('is-waiting');
    const intro = window.HeroIntroState;
    return !!intro && !intro.completed && !intro.fallback && scrollY < 40;
  };
  const near = () => !window.OpeningActive && scrollY > 40;
  async function pause(ms = 200, limit = 800) {
    const since = performance.now();
    // (the name takes three seconds; never held for good if something goes wrong with it)
    while (busy() && (window.OpeningActive || performance.now() - since < 12000)) await new Promise((resolve) => setTimeout(resolve, 100));
    await SceneIdle.pauseUntil(near, ms, limit);
  }

  let loadStarted = false;
  async function load() {
    if (loadStarted || failed) return;
    loadStarted = true;
    try {
      if (!window.canScene3D()) return;
      const bundle = await window.loadScene3D();
      const asset = bundle.loadPortraitAsset();
      asset.catch(() => {});
      // Each heavy step waits for a pause of its own.
      await pause();
      layer = document.createElement('div');
      layer.className = 'face-portrait';
      layer.setAttribute('aria-hidden', 'true');
      black = document.createElement('div');
      black.className = 'face-portrait__black';
      canvas = document.createElement('canvas');
      canvas.className = 'face-portrait__canvas';
      photo = document.createElement('div');
      photo.className = 'face-portrait__photo';
      glow = document.createElement('div');
      glow.className = 'face-portrait__glow';
      flash = document.createElement('div');
      flash.className = 'face-portrait__flash';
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
      window.Line.picture(section.querySelector('.reveal-photo--after').dataset.picture, { at: 3, ahead: 2.3, size: 57e3 }).then((whole) => { image.src = whole.src; }, () => {});
      crop.appendChild(image);
      photo.appendChild(crop);
      layer.append(black, canvas, photo, hint);
      document.body.appendChild(layer);
      const portraitData = await asset;
      presentation = portraitData.presentation || bundle.portraitPresentation;
      bounds = portraitData.bounds;
      // The detailed alpha mask follows individual edges. Applying a second
      // polygon clip would cut those antialiased curves into hard corners.
      photo.style.clipPath = presentation.maskImage ? 'none' : presentation.clipPath;
      Object.assign(image.style, presentation.imageCss);
      layoutKey = '';
      lastExit = -1;
      layout();
      await pause();
      if (failed) return;
      experience = bundle.startPortrait({ canvas, container: layer, state, portraitData, onError: fallback,
        settle: () => pause() });
      window.PortraitExperience = experience;
      await window.Line.picture(section.querySelector('.reveal-photo--after').dataset.picture, { at: 3, ahead: 2.3 });
      await Promise.all([experience.ready, image.decode()]);
      if (failed) return;
      // Someone already among the stars' first seconds sees them come up, not appear.
      if (source._sceneProgress >= 0.885 && state.photoOpacity < 0.02) {
        layer.style.transition = 'opacity .6s ease-out';
        setTimeout(() => { layer.style.transition = ''; }, 700);
      }
      state.ready = true;
      document.documentElement.classList.add('has-face-portrait');
      sync();   // (its layer may only show from now on)
      sampleTextTargets = bundle.sampleTextTargets;
      if (!STAR_COPY) return;
      await document.fonts.ready;
      await pause();
      if (failed) return;
      await sampleCopy();
      sync();
    } catch (error) { fallback(error); }
  }
  // After the BMW bridge (order 1): prepared during an early pause.
  SceneIdle.prepare(2, load);
  if (window.OpeningActive && opening) {
    let waited = 0;
    const watch = setInterval(() => {
      if (loadStarted || !window.OpeningActive) { clearInterval(watch); return; }
      waited = opening.classList.contains('is-waiting') && !document.hidden ? waited + 200 : 0;
      // (after the smoke's programs, which js/bmw-smoke.js makes in the same wait)
      if (waited >= 1600) { clearInterval(watch); load(); }
    }, 200);
  }

  source.addEventListener('sceneprogress', sync);
  section.addEventListener('sceneprogress', sync);
  window.addEventListener('resize', layout, { passive: true });
  window.visualViewport?.addEventListener('resize', layout, { passive: true });
  document.addEventListener('visibilitychange', () => { screenVisible = !document.hidden; sync(); });
  layout();
  if (!('IntersectionObserver' in window)) { load(); return; }
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    load();
  }, { rootMargin: '100% 0px' });
  observer.observe(source);
})();
