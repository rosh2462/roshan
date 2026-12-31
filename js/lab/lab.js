import * as THREE from 'three';

import { PALETTE, SCHEDULE, LEAVE } from './config.js';
import { seg, smooth } from './timeline.js';
import { createMaterials, createEnvironment, createEnvironmentNow, applyEnvironment, paintTexture, paintAll } from './materials.js';
import { createLighting } from './lighting.js';
import { createCameraRig } from './camera-rig.js';
import { createHall } from './hall.js';
import { createPost } from './post.js';
import { compileInTurn, cardDone } from './compile.js';
import { createGrid } from './components/grid.js';
import { createFloor } from './components/floor.js';
import { createWalls } from './components/walls.js';
import { createDesks } from './components/desks.js';
import { createStorage } from './components/storage.js';
import { createIsland } from './components/island.js';
import { createWorkstation } from './components/workstation.js';
import { createProps } from './components/props.js';
import { createDeskGlow } from './components/desk-glow.js';
import { createInteraction, LIFT } from './components/interaction.js';
import { createAtmosphere } from './components/atmosphere.js';
import { releaseRoundedBoxes } from './kit.js';
import { releaseChair } from './shapes.js';

/* The HiWi laboratory: a real-time three.js scene, drawn only while it is
 * on screen, whose entire state is a function of `state.progress` (0 → 1).
 * js/story.js owns that number — it is the scrubbed GSAP timeline — so
 * scrolling forward builds the lab and scrolling back takes it apart.
 *
 * Then the camera flies into the selected monitor, whose picture is a place of its own (hall.js):
 * `state.walk`, also from js/story.js, says how far. Once the monitor's frame has left the screen
 * only that place is drawn.
 *
 * With no scroll driver (reduced motion, or GSAP unavailable) the finished
 * lab is drawn once, still, at progress 1. */

function pickQuality() {
  const coarse = matchMedia('(pointer: coarse)').matches;
  const small = Math.min(screen.width, screen.height) < 700;
  const low = coarse || small;
  return {
    low,
    // phones get 2: at 1.5 the NeuroMaze screen and the type on the monitors went soft
    maxDpr: 2,
    shadowSize: low ? 1024 : 2048,
    bloom: !low,
  };
}

/* On a device found weak (window.SceneWeak), the soft edge of a shadow is four reads of the shadow
 * map at every pixel instead of sixteen. It takes the place of three's PCFShadowMap (seventeen
 * reads), which nothing else on the site uses. */
function lighterShadows() {
  THREE.ShaderChunk.shadowmap_pars_fragment = THREE.ShaderChunk.shadowmap_pars_fragment.replace(
    /#if defined\(\s*SHADOWMAP_TYPE_PCF\s*\)[\s\S]*?#elif defined\(\s*SHADOWMAP_TYPE_PCF_SOFT\s*\)/,
    `#if defined( SHADOWMAP_TYPE_PCF )
      vec2 at = shadowCoord.xy * shadowMapSize - 0.5, f = fract( at ), d = vec2( 1.0 ) / shadowMapSize;
      vec2 uv = ( floor( at ) + 0.5 ) * d;
      shadow = mix(
        mix( texture2DCompare( shadowMap, uv, shadowCoord.z ), texture2DCompare( shadowMap, uv + vec2( d.x, 0.0 ), shadowCoord.z ), f.x ),
        mix( texture2DCompare( shadowMap, uv + vec2( 0.0, d.y ), shadowCoord.z ), texture2DCompare( shadowMap, uv + d, shadowCoord.z ), f.x ), f.y );
    #elif defined( SHADOWMAP_TYPE_PCF_SOFT )`);
  return THREE.PCFShadowMap;
}

export async function startLab({ canvas, stage, state, pause: yieldToPage = null }) {
  performance.mark('hiwi:start');
  const quality = pickQuality();
  const driven = document.documentElement.classList.contains('has-story');
  let disposed = false;
  let contextAvailable = true;
  let contextGeneration = 0;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    // The post pipeline smooths its own edges (FXAA); the direct path used
    // on phones has no post, so it takes the hardware's multisampling.
    antialias: !quality.bloom,
    powerPreference: 'high-performance',
    alpha: false,
    stencil: false,
    // A still (reduced-motion) lab is drawn once; keep that frame on screen
    // in engines that drop an undrawn WebGL canvas. Driven mode redraws.
    preserveDrawingBuffer: !driven,
  });
  renderer.debug.checkShaderErrors = false; // (reading each program's log holds the page)
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  let light = !!window.SceneWeak; // drawn with less work (see govern())
  renderer.shadowMap.type = light ? lighterShadows() : THREE.PCFSoftShadowMap;
  // The shadow texture is full resolution. Rebuild it when a caster changes,
  // rather than drawing the stationary room again for every dust frame.
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.setClearColor(PALETTE.bg, 1);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(PALETTE.bg);
  // Only pose() changes object transforms; drifting dust changes a vertex
  // buffer. Refresh matrices there once instead of once per render pass.
  scene.matrixWorldAutoUpdate = false;
  // Building the room is a few hundred milliseconds of work in all. It is
  // done in pieces, each started in a pause (the caller's `pause`, which
  // knows how close the visitor is), so no single piece holds up the page.
  const idle = window.SceneIdle;
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  if (!yieldToPage) yieldToPage = (ms = 200, limit = 900) => (idle ? idle.quiet(ms, limit) : wait(ms));
  // Each piece's main-thread time, for tuning (state.buildLog).
  const buildLog = (state.buildLog = []);
  let pieceAt = performance.now();
  // Inside a large piece (the furniture): a frame's pause whenever it has worked for a few
  // milliseconds. Whole, one of them held a slow phone for a fifth of a second mid-swipe.
  // (Phones and tablets only: a computer makes each in a frame or two, and there the pauses only
  // moved the room's first drawing into a fast scroll.)
  const inBits = matchMedia('(pointer: coarse)').matches;
  let restAt = performance.now();
  const rest = async () => {
    if (!inBits || performance.now() - restAt < 6 || state.visible || !idle?.nextGap) return;
    await idle.nextGap();
    restAt = performance.now();
  };
  const piece = async (name) => {
    buildLog.push({ step: name, ms: Math.round(performance.now() - pieceAt) });
    await yieldToPage();
    pieceAt = restAt = performance.now();
  };
  // The buffers the size of the screen (4x smoothed: 80 MB on a foldable, 200 on a big tablet) are
  // held only while the visitor is within a few screens of the chapter; further away they are
  // parked at next to nothing (see fit()). In screens: on the way to it, and past it (less, as
  // chapter 06, with its own large buffers, begins under two screens after it).
  const AHEAD = 2.5, PAST = 1.5;
  const chapter = stage.closest('.story');
  const isNear = (ahead = AHEAD, past = PAST) => {
    const r = (chapter || stage).getBoundingClientRect(), H = window.innerHeight;
    return r.top < H * (1 + ahead) && r.bottom > -H * past;
  };
  let nearby = typeof IntersectionObserver === 'undefined' || isNear();
  let parked = !nearby;
  // Size the drawing buffer now, while nothing is queued on the GPU. Sized
  // after the environment below, the canvas had to wait for that render to
  // finish first: a quarter-second stall on the main thread.
  if (parked) renderer.setDrawingBufferSize(4, 4, 1);
  else renderer.setDrawingBufferSize(Math.max(1, stage.clientWidth), Math.max(1, stage.clientHeight),
    Math.min(window.devicePixelRatio || 1, quality.maxDpr));
  await piece('renderer');
  // The reflection map is made later, in a pause of its own (see below).
  const materials = createMaterials();
  const monitorAt = new THREE.Vector3(); // (known once the workstation is built)
  const cameraRig = createCameraRig(monitorAt);
  const { camera } = cameraRig;
  const lighting = createLighting(scene, quality);
  const shadowLight = lighting.group.children.find((light) => light.castShadow && light.shadow);
  const shadowInputs = new Float64Array(48).fill(NaN);
  const shadowInputMatrices = shadowLight ? [shadowLight.matrixWorld.elements,
    shadowLight.target.matrixWorld.elements, shadowLight.shadow.camera.projectionMatrix.elements] : [];

  const grid = createGrid();
  const floor = createFloor({ materials });
  await piece('grid+floor');
  const walls = createWalls({ materials });
  await piece('walls');
  const desks = await createDesks({ materials, rest });
  await piece('desks');
  const storage = await createStorage({ materials, rest });
  await piece('storage');
  const island = await createIsland({ materials, rest });
  await piece('island');
  const workstation = await createWorkstation({ materials, rest });
  await piece('workstation');
  const props = await createProps({ materials, rest });
  await piece('props');
  const atmosphere = createAtmosphere({ quality });
  releaseRoundedBoxes();
  releaseChair();
  await piece('atmosphere');
  let requestInteractionFrame = () => {};
  const interaction = createInteraction({ workstation, stage,
    onChange: () => requestInteractionFrame(),
    // The NeuroMaze preview leads on to chapter 04: js/works.js glides to the
    // shelf with NeuroMaze in front; without it the page simply goes there.
    onOpen: () => {
      if (window.WorksPlayer?.showShelf?.(0)) return;
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById('chapter-work')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    },
    isAvailable: () => !disposed && contextAvailable && !document.hidden && (!driven || shouldRun()),
  });

  const components = [grid, atmosphere, floor, walls, desks, storage, island, workstation, props, interaction];
  components.forEach((c) => scene.add(c.group));

  // Where the lamps are, and the glow of the monitors, for the Unity lighting.
  lighting.setPractical(desks.lampPositions[0], workstation.lampPosition);
  monitorAt.copy(workstation.target.center);
  const glowAt = [new THREE.Vector3(0, 0.02, 0.5), new THREE.Vector3(0.3, 0.75, -4.1)].map((v) => v.add(monitorAt)); // just in front of its screen; at the back wall
  const bulbs = [...desks.bulbs, workstation.bulb];
  // Post-processing (bloom on the lit parts, FXAA) on capable devices;
  // phones draw straight to the screen.
  await piece('assemble');
  // The reflection map: its shaders compile while it renders, the one piece
  // that can't be cut smaller, so it waits a moment for a pause in the
  // scrolling (at most 0.8 s: waiting longer left the lab still compiling
  // as the visitor arrived), or goes at once if the visitor gets there first.
  await yieldToPage(250, 800, true);
  pieceAt = performance.now();
  applyEnvironment(scene, await createEnvironment(renderer));
  await piece('environment');
  // What is behind the monitor's glass. (Its pictures are the games' own, assets/works; pages opened
  // from disk can't hand picture files to WebGL and take the copies that are a script.)
  const hall = createHall({
    renderer, glass: workstation.target.preview.glass, coarse: quality.low,
    games: () => state.games?.() || null,
    pictures: async () => {
      if (location.protocol !== 'file:') return ['neuromaze-room.webp', 'neuromaze-card.webp?v=2', 'escapequest-card.webp?v=2', 'loopshoot-card.webp?v=2'].map((f) => `assets/works/${f}`);
      await new Promise((done) => document.head.appendChild(Object.assign(document.createElement('script'), { src: 'assets/works/hall-pictures.js', onload: done, onerror: done })));
      return window.HallPictures || [];
    },
    onPicture: () => { stale = true; },
  });
  const deskGlow = createDeskGlow({ ...workstation.desk, glass: monitorAt, pictures: hall.pictures });
  scene.add(deskGlow.group);
  let stale = true;      // (the hall has to be drawn again although nothing in it has moved)
  let inRoom = true, inHall = false; // which of the two are to be drawn
  await piece('hall');
  function drawHall() {
    renderer.autoClear = false;
    if (inRoom) renderer.clearDepth();
    else {   // (#050507: for post.js as light, with alpha 0, which leaves it alone; else as the screen's own number)
      renderer.state.buffers.color.setClear(...(post ? [0.00152, 0.00152, 0.00212, 0] : [5 / 255, 5 / 255, 7 / 255, 1]), false);
      renderer.clear();
      renderer.setClearColor(PALETTE.bg, 1);
    }
    // (straight to the canvas, the hall's alpha of 0 would let the page shine through)
    const gl = renderer.getContext();
    if (!post) gl.colorMask(true, true, true, false);
    renderer.render(hall.scene, hall.camera);
    if (!post) gl.colorMask(true, true, true, true);
    renderer.autoClear = true;
  }
  const post = quality.bloom ? createPost(renderer, scene, camera, drawHall) : null;
  let bloomOn = !!post;

  // ---- sizing ------------------------------------------------------------
  let dpr = Math.min(window.devicePixelRatio || 1, quality.maxDpr);
  const size = { w: 0, h: 0, x: 0, y: 0 };
  let poseRevision = 0;
  // Whether the drawing buffer needs resizing (resizing it, even to the same
  // size, makes the canvas wait for the GPU).
  const drawingBuffer = new THREE.Vector2();
  const bufferIs = (w, h, d) => {
    renderer.getDrawingBufferSize(drawingBuffer);
    return drawingBuffer.x === Math.floor(w * d) && drawingBuffer.y === Math.floor(h * d) && renderer.getPixelRatio() === d;
  };
  function resize() {
    if (disposed) return;
    const w = Math.max(1, stage.clientWidth);
    const h = Math.max(1, stage.clientHeight);
    const buffer = parked ? [4, 4, 1] : [w, h, dpr];
    const fits = bufferIs(...buffer), same = w === size.w && h === size.h;
    if (same && fits) return;
    size.w = w;
    size.h = h;
    size.x = stage.offsetLeft;
    size.y = stage.offsetTop;
    // setPixelRatio() also resizes the bitmap. Update both together once.
    if (!fits) renderer.setDrawingBufferSize(...buffer);
    post?.setSize(...buffer);
    if (!same) {
      cameraRig.resize(w, h);
      poseRevision++;
    }
    layoutHall();
    state.sharp = false;
    // A new size clears the picture: draw it again at once. (Driven mode has nothing
    // to keep until it has drawn once: its first draw waits for the visitor.)
    if (!driven || (drawn > 0 && primed)) drawFrame();
    return true;
  }
  function layoutHall() {
    const { fov, dist } = cameraRig.end();
    hall.layout(size.w, size.h, fov, dist);
    stale = true;
  }
  /* Parked about three seconds after the visitor has gone, and back at full size, and drawn, before
     they are here again. While it is still being compiled it stays small (a new size would hold the
     page until the graphics card was done); start() sizes it in any case, so a jump of the dial
     straight into the room never finds it empty. */
  let parking = 0;
  let prepared = false;
  const letGo = () => {
    // (`over`: the page has gone on into chapter 05, whose wall stands before all of it: js/story.js)
    if (disposed || parked || (nearby && !state.over) || running) return;
    clearTimeout(parking);
    parking = 0;
    parked = true;
    state.sharp = false;
    resize();
  };
  window.SceneIdle?.holds('lab', letGo);
  function unpark() {
    clearTimeout(parking);
    parking = 0;
    if (!disposed) window.SceneIdle?.claim('lab');
    if (!parked || disposed) return;
    parked = false;
    if (driven) L = target();
    resize();
    if (driven && !primed) prepare(); // (the graphics were taken away meanwhile)
  }
  function arrive() {
    if (parked && prepared && !state.over && isNear(0.25, 0.25)) { nearby = true; unpark(); }
  }
  function fit() {
    if (nearby) {
      window.SceneIdle?.claim('lab');
      clearTimeout(parking);
      parking = 0;
      // (in a pause of the scrolling if there is one soon: the first picture at a new size is a slow one)
      if (prepared && parked && !state.over) (idle ? idle.quiet(120, 400) : Promise.resolve()).then(() => { if (nearby && !state.over) unpark(); });
    } else if (!running && window.SceneIdle?.leaving('lab')) {
      letGo();
    } else if (!parked && !parking) {
      parking = setTimeout(() => {
        parking = 0;
        if (disposed) return;
        if (running) { fit(); return; } // (still on the screen: a moment longer)
        // (in a pause: letting go of that much memory can hold the page for a moment)
        (window.SceneIdle ? window.SceneIdle.quiet(250, 8000) : Promise.resolve()).then(() => {
          if (disposed || parked || nearby || running) return;
          parked = true;
          state.sharp = false;
          resize();
        });
      }, 3000);
    }
  }
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  ro?.observe(stage);
  if (!ro) window.addEventListener('resize', resize, { passive: true });

  // ---- drawing -----------------------------------------------------------
  let L = 0;
  let time = 0;
  let posedProgress = NaN;
  let posedRevision = -1;
  let posedWalk = null, posedStep = -1;
  let shadowDue = false;
  let shadowHeld = false;
  let shadowUpdates = 0;
  let matrixUpdates = 0;

  // Whether anything that casts a shadow has moved, come or gone since the shadows were last drawn
  // (every caster on show, and where it is, compared with what was noted then).
  const casts = [];
  function castersMoved() {
    let n = 0, moved = false;
    const note = (v) => { if (casts[n] !== v) { casts[n] = v; moved = true; } n++; };
    scene.traverseVisible((o) => {
      if (!o.isMesh || !o.castShadow) return;
      note(o.id);
      if (o.isInstancedMesh) note(o.instanceMatrix.version);
      const m = o.matrixWorld.elements;
      for (let i = 0; i < 15; i++) if (i % 4 !== 3) note(m[i]);
    });
    if (casts.length !== n) { casts.length = n; moved = true; }
    return moved;
  }

  // What shines or reflects by itself goes down with the lamps: the pictures (window, whiteboard,
  // the other screens) and the room's reflection in metal and plastic.
  const RED_AIR = new THREE.Color(post ? 0x240613 : 0x1b030b);
  let shining = null, dimmed = 0;
  function dim(out) {
    if (out === dimmed && !out) return;   // (the window sets its own daylight with every pose)
    dimmed = out;
    if (!shining) {
      const found = new Set();
      scene.traverse((o) => { if (o.material && !Array.isArray(o.material)) found.add(o.material); });
      shining = [...found].filter((m) => m.userData.picture || m.userData.reflects);
    }
    for (const m of shining) {
      // (not black: what light there is, is the game's red)
      if (m.userData.picture) m.color.setRGB(1 - 0.86 * out, 1 - 0.975 * out, 1 - 0.965 * out).multiplyScalar(m.userData.picture);
      else m.envMapIntensity = 0.55 * (1 - 0.9 * out);
    }
  }

  // Puts everything where it belongs for this moment; says whether anything to be seen has changed.
  const AT_REST = { fly: 0, side: 0, drift: 0, lit: [0.9, 0.9, 0.9] };
  function pose(progress, t, preview = false) {
    const walk = (driven && state.walk) || AT_REST;
    const walked = walk !== posedWalk || walk.step !== posedStep;
    const changed = progress !== posedProgress || posedRevision !== poseRevision || walked;
    // 0 while the lab is being modelled; 1 once it is a lit Unity scene.
    const unity = smooth(seg(progress, ...SCHEDULE.unity));
    const leave = Math.min(1, walk.fly / LEAVE.over);
    const screenOn = workstation.target.preview;
    // (behind the frame, on the way in, the room is not seen any more)
    inRoom = walk.fly === 0 || hall.view(walk).z > hall.place.open;
    if (changed && inRoom) {
      grid.update(progress);
      floor.update(progress);
      walls.update(progress, t);
      desks.update(progress);
      storage.update(progress);
      island.update(progress);
      props.update(progress);
      // These poses, materials and lights depend only on progress/size.
      const lamps = smooth(seg(leave, ...LEAVE.lamps));
      bulbs.forEach((b) => (b.mat.emissiveIntensity = (0.2 + 2.4 * unity) * (1 - lamps)));
      const out = smooth(seg(leave, ...LEAVE.lights)), glow = smooth(seg(leave, ...LEAVE.glow));
      dim(out);
      scene.background.setHex(PALETTE.bg).lerp(RED_AIR, glow);
      floor.glow(glow);
      deskGlow.update(out, glow);
      workstation.shade(glow);
      lighting.update({ unity, out, lamps, glow, glowAt });
    }
    if (inRoom) {
      atmosphere.update(progress, t);
      workstation.animate(t);
    }
    if (changed) {
      workstation.update(progress);
      monitorAt.y = workstation.target.center.y + LIFT;
      cameraRig.update(progress, walk.fly > 0 ? hall.view(walk) : null);
    }
    const interactionChanged = interaction.update(progress, camera, size, preview, leave);
    if (changed) {
      post?.setGrade(unity * (1 - 0.4 * smooth(seg(leave, ...LEAVE.glow))));   // (one colour of light: no richer than it is)
      posedProgress = progress;
      posedRevision = poseRevision;
      posedWalk = walk;
      posedStep = walk.step;
    }
    inHall = screenOn.open > 0;
    monitorAt.y = workstation.target.center.y + workstation.target.group.position.y;
    if (inHall && (changed || stale)) hall.update(walk, camera, monitorAt, screenOn.open);
    if (!inRoom) return changed;
    if (changed || interactionChanged) {
      scene.updateMatrixWorld();
      matrixUpdates++;
      if (castersMoved()) shadowDue = true;
    }
    // (on a weak device every second step of the building, and always the last)
    if (shadowDue && (!light || shadowHeld || !changed)) {
      renderer.shadowMap.needsUpdate = true;
      shadowDue = shadowHeld = false;
    } else shadowHeld = shadowDue;
    return true;
  }

  // Draw whatever pose the scene is currently in. The canvas stays hidden
  // (and a spinner shows) until the first frame exists.
  let live = false;
  function checkShadowInputs() {
    if (!shadowLight) return;
    shadowLight.updateWorldMatrix(true, false);
    shadowLight.target.updateWorldMatrix(true, false);
    // These are stable in the original scene. Keep the cache correct if a
    // light/target or the shadow camera is moved by a future interaction.
    let index = 0;
    for (const values of shadowInputMatrices) {
      for (const value of values) {
        if (value !== shadowInputs[index]) {
          shadowInputs[index] = value;
          renderer.shadowMap.needsUpdate = true;
        }
        index++;
      }
    }
    if (shadowLight.shadow.needsUpdate) renderer.shadowMap.needsUpdate = true;
  }
  // One picture that cannot be drawn (a missing browser feature) never costs the visitor the room:
  // each is tried once, and the rest go on.
  function paintRest() {
    for (;;) {
      try { paintAll(); return; } catch (err) { console.warn('HiWi lab: a picture could not be drawn \u2014', err); }
    }
  }
  function render(reveal = true) {
    if (disposed || !contextAvailable || parked) return;
    paintRest(); // (normally done already, while the lab prepared)
    checkShadowInputs();
    const updateShadow = renderer.shadowMap.enabled && renderer.shadowMap.needsUpdate;
    if (post) post.render(inRoom, inHall);
    else {
      if (inRoom) renderer.render(scene, camera);
      if (inHall) drawHall();
    }
    stale = inHall && hall.moved;
    state.sharp = true;   // (what is on the canvas is this moment's picture, at full size)
    if (updateShadow) shadowUpdates++;
    if (reveal && !live) {
      performance.mark('hiwi:live');
      live = true;
      stage.classList.add('is-live');
    }
  }
  function drawFrame(always = true) {
    if (disposed) return false;
    // (in the hall nothing moves by itself: at rest there is nothing to draw)
    if (!pose(L, time) && !stale && !always) return false;
    render();
    return true;
  }

  // ---- run loop: only while the lab is actually visible ------------------
  let running = false;
  let raf = 0;
  let last = 0;
  let frames = 0;
  let inView = false;
  let drawn = 0; // frames actually drawn (for diagnostics)
  const parallel = renderer.extensions.has('KHR_parallel_shader_compile');
  let primed = !driven; // has the pose the visitor arrived at been compiled?
  let priming = false;
  let wake = () => {}; // re-check whether the loop should run (set below)
  let io = null;
  let pollTimer = 0;
  let poll = () => {};
  let layoutFrame = 0;
  let fontFrame = 0;

  // The timeline hides the console (visibility) before it arrives and fades
  // it (opacity) after; either way there is nothing to draw.
  const host = stage.parentElement;
  const cssVisible = () =>
    getComputedStyle(canvas).visibility !== 'hidden' && parseFloat(getComputedStyle(host).opacity) > 0.01;
  const visible = () => typeof state.visible === 'boolean' ? state.visible : cssVisible();
  const shouldRun = () => !disposed && contextAvailable && inView && !document.hidden && visible();

  function target() {
    return typeof state.override === 'number' ? state.override : state.progress;
  }
  requestInteractionFrame = () => {
    if (disposed || !contextAvailable) return;
    // The active loop consumes input on its next frame. A reduced-motion
    // still responds to a tap/keyboard activation with one new still frame.
    if (!running && (!driven || shouldRun())) {
      L = target();
      drawFrame();
    }
  };

  function frame(now) {
    if (disposed || !running) return;
    raf = requestAnimationFrame(frame);
    state.tick?.(now);   // (the flight's own clock, js/story.js: this frame's place first)
    const ms = now - last;
    const dt = Math.min(0.05, ms / 1000 || 0.016);
    last = now;
    time += dt;

    // Leaving the stage is a boolean; whether the timeline has hidden the
    // console is a style read, so that one is only checked now and then.
    if (!contextAvailable || !inView || document.hidden ||
        (typeof state.visible === 'boolean' ? !state.visible : frames++ % 10 === 0 && !cssVisible())) {
      stop();
      return;
    }

    // The chapter timeline already smooths wheel input. Read that pose
    // directly so the geometry, camera and DOM captions remain in sync.
    const was = L;
    L = target();
    if (L !== was || state.walk?.step !== step) movedAt = now;
    step = state.walk?.step;
    govern(ms);
    // On a weak device the drifting dust alone doesn't need every frame: it is
    // left cooler for the scroll that comes next.
    if (light && now - movedAt > 200 && now - drawnAt < 27) return;
    drawnAt = now;

    if (drawFrame(!state.sharp || !live)) drawn++;
  }

  /* A device that cannot keep up, once and for good: from then on the shadows follow the building
   * every second frame, and at rest every second frame is left out. Neither can be seen, so it can
   * happen at any moment; the resolution and the picture stay as they are. The scenes made after
   * this one are told (window.SceneWeak). `gap` is the screen's own time between frames, taken
   * before the lab draws anything: a screen that only shows 30 a second is not slow. */
  let slowSpells = 0, step = 0, movedAt = 0, drawnAt = 0, gap = 0, timed = false;
  const spell = [];
  function timeScreen() {
    if (timed) return;
    timed = true;
    const gaps = [];
    const beat = (was) => requestAnimationFrame((t) => {
      if (was) gaps.push(t - was);
      if (gaps.length < 30) beat(t);
      else gap = gaps.sort((a, b) => a - b)[3];
    });
    beat(0);
  }
  function govern(ms) {
    if (light || !gap || !(ms > 0) || ms > 250) return; // (a stall from elsewhere says nothing)
    if (spell.push(ms) < 40) return;
    // the average, without the few slowest; slow twice in a row, so a busy moment doesn't count
    const kept = spell.sort((a, b) => a - b).slice(0, 35);
    spell.length = 0;
    const slow = kept.reduce((a, b) => a + b, 0) / kept.length > Math.max(21, Math.min(gap, 34) * 1.28);
    slowSpells = slow ? slowSpells + 1 : 0;
    if (slowSpells < 2) return;
    light = true;
    window.SceneWeak = 1;
  }

  function start() {
    if (disposed || !contextAvailable || running) return;
    // First arrival: a draw would compile every shader this pose needs on the
    // main thread, and the page would freeze for seconds. Compile them off the
    // main thread first (where the browser allows), then start drawing.
    if (!primed) {
      if (priming) return;
      priming = true;
      // The visitor is here: finish preparing without waiting for a pause.
      urgent = true;
      hurry();
      const generation = contextGeneration;
      pose(target(), time);
      prepare().then(() => {
        if (disposed || !contextAvailable || generation !== contextGeneration) return;
        performance.mark('hiwi:primed');
        primed = true;
        priming = false;
        wake();
      });
      return;
    }
    unpark();
    running = true;
    last = performance.now();
    L = target(); // resume where the scroll is, don't sweep there from a stale pose
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
    raf = 0;
  }

  if (driven) {
    // Wake when the stage is on screen; sleep when it isn't. The scene is
    // hidden by the timeline (visibility) outside its own stretch of the
    // chapter, so poll gently for that while the stage is in view.
    const origStop = stop;
    poll = () => {
      clearTimeout(pollTimer);
      pollTimer = 0;
      if (disposed || !contextAvailable || !inView || document.hidden) { origStop(); return; }
      if (shouldRun()) start();
      else {
        origStop();
        // Older scroll drivers have no explicit visibility clock. They keep
        // the former gentle poll; the shared driver wakes on the same frame.
        if (typeof state.visible !== 'boolean') pollTimer = setTimeout(poll, 200);
      }
    };
    document.addEventListener('visibilitychange', poll);
    wake = poll;
    // When the loop stops itself because the scene went hidden, resume
    // polling so it wakes again on the way back.
    stop = () => {
      origStop();
      if (!disposed) poll();
    };
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver((entries) => {
        if (disposed) return;
        inView = entries[entries.length - 1].isIntersecting;   // (a busy page is told of several moments at once: the last one counts)
        if (inView) poll();
        else stop();
      });
      io.observe(stage);
    } else {
      inView = true;
      poll();
    }
    chapter?.addEventListener('sceneprogress', poll);
  } else {
    // Still: draw the finished lab once the layout is real.
    L = 1;
    state.progress = 1;
    layoutFrame = requestAnimationFrame(() => { layoutFrame = 0; resize(); });
    document.fonts?.ready.then(() => {
      if (!disposed) fontFrame = requestAnimationFrame(() => { fontFrame = 0; drawFrame(); });
    });
  }

  function contextLost(e) {
    if (disposed) return;
    e.preventDefault();
    contextAvailable = false;
    contextGeneration++;
    primed = false;
    priming = false;
    preparation = null;
    standIns.length = 0;
    stop();
  }
  function contextRestored() {
    if (disposed) return;
    contextAvailable = true;
    // The reflections were drawn by the graphics card itself, so they went with the old context
    // and nothing can upload them again: without this the room came back darker.
    applyEnvironment(scene, createEnvironmentNow(renderer));
    poseRevision++;
    renderer.shadowMap.needsUpdate = true;
    if (driven) wake();
    else drawFrame();
  }
  canvas.addEventListener('webglcontextlost', contextLost);
  canvas.addEventListener('webglcontextrestored', contextRestored);

  resize();
  buildLog.push({ step: 'post+size', ms: Math.round(performance.now() - pieceAt) });

  /* Compile every shader ahead of the visitor. A material's program is
   * compiled the first time it is drawn — on some drivers a 100–400 ms stall,
   * right as the lab builds — and three.js keys a program by what it draws
   * into. So the room is compiled against the offscreen target it really
   * renders to (not the screen), the shadow pass's depth variants through
   * stand-in meshes, and the post passes on their own; then the painted
   * textures are uploaded. compile() visits every object whether or not it is
   * built yet, so one pass covers every stage of the story.
   *
   * It never gets in the visitor's way: each step waits for a pause in the
   * scrolling, and someone landing straight in the chapter (urgent) has it
   * all compiled at once, before the first frame is drawn. */
  const keyTarget = new THREE.WebGLRenderTarget(1, 1);
  const standIns = [];
  const prepareLog = (state.prepareLog = []); // per-step timings, for tuning
  let urgent = false;
  let hurry = () => {};
  const hurried = new Promise((resolve) => { hurry = resolve; });
  const pause = (ms, limit = 4000) => (urgent ? Promise.resolve()
    : Promise.race([hurried, yieldToPage(ms, limit)]));

  function compileFor(objects, toScreen, lightsFrom = null) {
    const target = toScreen ? null : keyTarget;
    if (!parallel) {
      return compileInTurn(renderer, { objects, camera, lights: lightsFrom, target,
        gap: () => (idle?.pauseUntil ? idle.pauseUntil(() => urgent, 80, 160) : yieldToPage(0, 0)) });
    }
    const previous = renderer.getRenderTarget();
    renderer.setRenderTarget(target);
    try {
      return renderer.compileAsync(objects, camera, lightsFrom);
    } finally {
      renderer.setRenderTarget(previous);
    }
  }
  // The shadow pass draws every caster with one depth material per facing
  // (and per map/instancing); compile those same variants with the room's
  // lights. The stand-ins stay referenced so the programs are kept.
  function shadowStandIns() {
    const flip = { [THREE.FrontSide]: THREE.BackSide, [THREE.BackSide]: THREE.FrontSide, [THREE.DoubleSide]: THREE.DoubleSide };
    const group = new THREE.Group();
    const seen = new Set();
    scene.traverse((o) => {
      if (!o.isMesh || !(o.castShadow || o.userData.shadowCaster) || !o.material || Array.isArray(o.material)) return;
      const m = o.material;
      const side = m.shadowSide ?? flip[m.side];
      const key = [side, !!m.map, !!o.isInstancedMesh, !!o.instanceColor].join();
      if (seen.has(key)) return;
      seen.add(key);
      const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side, map: m.map || null });
      const proxy = o.isInstancedMesh ? new THREE.InstancedMesh(o.geometry, depth, 1) : new THREE.Mesh(o.geometry, depth);
      if (o.instanceColor) proxy.instanceColor = o.instanceColor;
      group.add(proxy);
    });
    standIns.push(group);
    return group;
  }
  let quad = null;
  function postStandIns(toScreen) {
    const group = new THREE.Group();
    quad ||= new THREE.PlaneGeometry(2, 2);
    for (const [material, screen] of post.programs()) if (screen === toScreen) group.add(new THREE.Mesh(quad, material));
    standIns.push(group);
    return group;
  }
  // three reads a program's logs and uniforms on its first use; do that in a
  // pause too, rather than inside the first frame that needs it.
  function firstUse(objects) {
    objects.traverse((o) => {
      const list = !o.material ? [] : Array.isArray(o.material) ? o.material : [o.material];
      for (const m of list) renderer.properties.get(m).currentProgram?.getUniforms();
    });
  }
  function sceneTextures() {
    const textures = new Set();
    scene.traverse((o) => {
      const list = !o.material ? [] : Array.isArray(o.material) ? o.material : [o.material];
      for (const m of list) {
        const values = [...Object.values(m), ...Object.values(m.uniforms || {}).map((u) => u?.value)];
        for (const value of values) if (value?.isTexture && !value.isRenderTargetTexture) textures.add(value);
      }
    });
    return [...textures];
  }
  /* The first drawing of anything is slow on many graphics cards, even with its program made: the
   * driver finishes the program and takes in the shapes only then. All in the room's first frame,
   * that held a fast scroll for almost half a second. So everything is drawn once here, unseen and
   * at next to no size, a few things at a time, and the card is let finish in between.
   * (Each is drawn through a stand-in that is always "there", as most of the room isn't built yet.
   * Computers only: phones and tablets gained nothing by it, and it cost them memory.) */
  async function firstDrawing(current) {
    if (live || inBits) return;
    const stand = new THREE.Scene(), tiny = post ? new THREE.WebGLRenderTarget(8, 8, { type: THREE.HalfFloatType }) : null;
    stand.matrixWorldAutoUpdate = false;
    stand.fog = scene.fog; stand.environment = scene.environment;
    const lights = [], firsts = [], others = [], seen = new Set();
    const alone = { visible: { value: true }, frustumCulled: { value: false }, children: { value: [] }, matrixWorldAutoUpdate: { value: false } };
    scene.updateMatrixWorld();
    scene.traverse((o) => {
      if (o.isLight) lights.push(Object.create(o, alone));
      else if ((o.isMesh || o.isPoints || o.isLine || o.isSprite) && o.material) {
        // (the first with each program is the slow one; the rest only bring their shapes)
        const m = Array.isArray(o.material) ? o.material[0] : o.material;
        const key = [renderer.properties.get(m).currentProgram?.id, m.side, m.transparent, m.blending, !!o.castShadow].join();
        (seen.has(key) ? others : firsts).push(Object.create(o, alone));
        seen.add(key);
      }
    });
    const turns = [];
    for (let i = 0; i < firsts.length; i += 3) turns.push(firsts.slice(i, i + 3));
    for (let i = 0; i < others.length; i += 40) turns.push(others.slice(i, i + 40));
    turns.push(null);   // (the hall)
    firstTurns = turns.length;
    try {
      for (const things of turns) {
        if (!current()) return;
        const before = renderer.getRenderTarget();
        renderer.setRenderTarget(tiny);
        try {
          if (things) {
            stand.children = [...lights, ...things];
            renderer.shadowMap.needsUpdate = true;
            renderer.render(stand, camera);
          } else {
            hall.update(AT_REST, camera, monitorAt, 1);
            hall.scene.traverse((o) => { o.visible = true; });
            renderer.render(hall.scene, hall.camera);
            stale = true;
          }
        } finally { renderer.setRenderTarget(before); }
        await cardDone(renderer, 400);
        if (idle?.nextGap) await idle.nextGap();
      }
      if (current() && !live) { post?.render(true, true); await cardDone(renderer, 400); }
    } finally {
      stand.children = [];
      tiny?.dispose();
      renderer.shadowMap.needsUpdate = true;   // (the shadows drawn meanwhile were not the room's)
    }
  }
  let firstTurns = 0;
  let preparation = null;
  function prepare() {
    if (preparation) return preparation;
    const generation = contextGeneration;
    preparation = (async () => {
      // The room is handed to the driver one part at a time (with the room's
      // lights), each in its own pause, so no single hand-over holds the page;
      // the parts then compile side by side, as one batch would.
      const steps = [
        ...scene.children.filter((o) => !o.isLight).map((o, i) => [`room${i}`, () => compileFor(o, !post, scene), true]),
        ['room', () => compileFor(scene, !post)],
        ['hall', () => compileFor(hall.scene, !post)],
        ['shadows', () => compileFor(shadowStandIns(), false, scene)],
        post && ['post', () => compileFor(postStandIns(false), false).then(() => compileFor(postStandIns(true), true))],
      ].filter(Boolean);
      const handed = [];
      const started = performance.now();
      for (const [name, step, alongside] of steps) {
        await pause(300);
        if (disposed || generation !== contextGeneration) return false;
        const t0 = performance.now();
        const done = step();
        prepareLog.push({ step: name, sync: Math.round(performance.now() - t0) });
        if (alongside && parallel) { handed.push(done); continue; }
        await Promise.all(handed.splice(0));
        await done;
        prepareLog.push({ step: name, ms: Math.round(performance.now() - started), programs: renderer.info.programs?.length });
      }
      await Promise.race([hall.ready, wait(4000)]);
      for (const objects of [scene, hall.scene, ...standIns]) {
        await pause(150, 1500);
        if (disposed || generation !== contextGeneration) return false;
        const t0 = performance.now();
        firstUse(objects);
        prepareLog.push({ step: 'firstUse', ms: Math.round(performance.now() - t0) });
      }
      for (const texture of [...sceneTextures(), ...hall.textures()]) {
        await pause(150, 1500);
        if (disposed || generation !== contextGeneration) return false;
        const t0 = performance.now();
        try { paintTexture(texture); } catch (err) { console.warn('HiWi lab: a picture could not be drawn \u2014', err); }
        renderer.initTexture(texture);
        prepareLog.push({ step: 'texture', ms: Math.round(performance.now() - t0) });
      }
      prepareLog.push({ step: 'textures', programs: renderer.info.programs?.length });
      await pause(150, 1500);
      const t0 = performance.now();
      try { await firstDrawing(() => !disposed && contextAvailable && generation === contextGeneration); }
      catch (err) { console.warn('HiWi lab: first drawing skipped \u2014', err); }
      prepareLog.push({ step: 'firstDrawing', turns: firstTurns, ms: Math.round(performance.now() - t0), programs: renderer.info.programs?.length });
      return true;
    })().catch((err) => {
      if (!disposed) console.warn('HiWi lab: shader preparation skipped —', err);
      return false;
    });
    return preparation;
  }
  // The page's own things over the hall (the games' names and links) are placed by this: js/story.js
  // (measured by the page before the observer has told of the new size, in a slow turn of the device)
  state.hall = { onPage: hall.onPage, place: hall.place, layout: () => { if (!resize()) layoutHall(); } };
  const warm = driven ? prepare() : Promise.resolve(false);
  if (!driven) hall.ready.then(() => drawFrame());
  warm.then(() => { prepared = true; fit(); });
  let nearIo = null;
  if (typeof IntersectionObserver !== 'undefined') {
    nearIo = new IntersectionObserver((entries) => {
      nearby = entries[entries.length - 1].isIntersecting;
      if (nearby) timeScreen();
      fit();
    }, { rootMargin: `${PAST * 100}% 0px ${AHEAD * 100}% 0px` });
    nearIo.observe(chapter || stage);
    // (an observer is told only after the frame has been shown: a jump of the dial straight into
    // the room is met here, before it)
    window.addEventListener('scroll', arrive, { passive: true });
  }

  return {
    warm,
    renderer,
    scene,
    camera,
    quality,
    workstation,
    // Project the selected monitor's lit picture into the page, where
    // js/works.js pops NeuroMaze out of it. Only read when it is pressed,
    // never in the render loop.
    screenRect() {
      const mesh = workstation.target.preview.mesh;
      const bounds = stage.getBoundingClientRect();
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      const box = mesh.geometry.boundingBox;
      mesh.updateWorldMatrix(true, false);
      const corners = [box.min.x, box.max.x].flatMap((x) => [box.min.y, box.max.y].map((y) =>
        new THREE.Vector3(x, y, (box.min.z + box.max.z) / 2).applyMatrix4(mesh.matrixWorld).project(camera),
      ));
      const xs = corners.map((v) => bounds.left + (v.x * 0.5 + 0.5) * bounds.width);
      const ys = corners.map((v) => bounds.top + (-v.y * 0.5 + 0.5) * bounds.height);
      return { x: Math.min(...xs), y: Math.min(...ys), width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys) };
    },
    // Diagnostics (used when tuning performance; harmless in production).
    stats: () => ({ running, inView, drawn, dpr, bloom: bloomOn, L, shadowUpdates, matrixUpdates,
      contextAvailable, parked, light, gap, manualInput: interaction.stats() }),
    tune: ({ dpr: d, bloom: b, shadows: s } = {}) => {
      if (disposed) return;
      if (typeof d === 'number') dpr = d;
      if (typeof b === 'boolean' && post) {
        bloomOn = b;
        post.setBloom(b);
      }
      if (typeof s === 'boolean') {
        renderer.shadowMap.enabled = s;
        renderer.shadowMap.needsUpdate = true;
        scene.traverse((o) => o.material && (o.material.needsUpdate = true));
      }
      if (!resize() && !running && (!driven || drawn > 0)) drawFrame();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      stop();
      clearTimeout(pollTimer);
      hurry();
      keyTarget.dispose();
      cancelAnimationFrame(layoutFrame);
      cancelAnimationFrame(fontFrame);
      ro?.disconnect();
      window.removeEventListener('resize', resize);
      io?.disconnect();
      nearIo?.disconnect();
      window.removeEventListener('scroll', arrive);
      clearTimeout(parking);
      chapter?.removeEventListener('sceneprogress', poll);
      document.removeEventListener('visibilitychange', poll);
      canvas.removeEventListener('webglcontextlost', contextLost);
      canvas.removeEventListener('webglcontextrestored', contextRestored);
      interaction.dispose();
      state.hall = null;
      hall.dispose();
      post?.dispose();
      renderer.dispose();
    },
  };
}
