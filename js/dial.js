(() => {
  /* ---------- The chapter dial ----------
   * Navigation is a machined rotary knob in the bottom-right corner, in the
   * spirit of a car's iDrive controller. At rest its knurled rotor turns with
   * the page (45° per chapter) and the cap shows the chapter number.
   *
   * Touched, hovered or focused, it opens into a large corner wheel whose hub
   * sits just past the corner of the screen, so a thumb lands on the grip band
   * rather than on the hub. The chapters are printed around the wheel and roll
   * past a fixed index. Turning it travels through the site: slow turns scrub
   * the scenes live, each chapter's landing pose is a detent the wheel clicks
   * into, a flick coasts on and settles, and long jumps cut through black
   * while the lit dial lands in the dark.
   *
   * The labels are real links (keyboard, screen readers, no-script visits).
   * Nothing here measures layout per frame: geometry is read once per open,
   * pointer-down or refresh, and the page position comes from the scene
   * clock (js/chapters.js) rather than from scrollY.
   */
  const dial = document.getElementById('siteDial');
  if (!dial) return;

  const root = document.documentElement;
  const knob = dial.querySelector('.dial-knob');
  const knobRotor = dial.querySelector('.dial-knob__rotor');
  const odo = dial.querySelector('.dial-knob__odo');
  const bezelTicks = [...dial.querySelectorAll('.dial-knob__bezel i')];
  const wheel = dial.querySelector('.dial-wheel');
  const wheelRotor = dial.querySelector('.dial-wheel__rotor');
  const wheelTicks = [...dial.querySelectorAll('.dial-wheel__tick')];
  const indexMark = dial.querySelector('.dial-wheel__index');
  const scrim = dial.querySelector('.dial-scrim');
  const labels = [...dial.querySelectorAll('.dial-label')];
  const readout = dial.querySelector('.dial-readout');
  const roles = readout ? [...readout.children] : [];
  const preview = dial.querySelector('.dial-preview');
  const coach = dial.querySelector('.dial-coach');
  const live = document.getElementById('dialLive');
  const nowText = document.getElementById('dialNow');
  const veil = document.querySelector('.dial-veil');
  const veilCard = veil?.querySelector('.dial-veil__card');
  const mark = document.querySelector('.site-mark');
  const soundButton = dial.querySelector('.dial-sound');
  const touchPad = dial.querySelector('.dial-wheel__touch');
  const blur = dial.querySelector('.dial-wheel__blur');
  const halo = dial.querySelector('.dial-knob__halo');
  const pulse = dial.querySelector('.dial-wheel__pulse');
  const fieldCanvas = dial.querySelector('.dial-field');
  // Clicks and haptics (js/dial-feel.js); the dial works without them.
  const feel = window.DialFeel || null;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const compact = matchMedia('(max-width: 720px), (max-height: 600px)');
  const landscapePhone = matchMedia('(max-height: 500px) and (pointer: coarse)');

  /* ---- the chapters ---- */
  const HASHES = ['top', 'journey', 'bosch', 'beyond', 'work', 'education', 'now', 'contact'];
  const NAMES = ['Intro', 'BMW', 'Bosch', 'Beyond', 'Creative works', 'Education', 'Now', 'Contact'];
  const ROLES = ['Roshan M', 'VR Developer', 'UI/UX Developer', 'The person & the lab', "Things I've built", 'The foundation', 'XR Researcher', "Let's build together"];
  const SECTIONS = [null, 'bmw-chapter', 'chapter-bosch', 'chapter-beyond', 'chapter-work', 'chapter-education', 'chapter-now', 'chapter-contact'];
  const HEADINGS = ['#hero .hero-title', '#bmw-chapter .slate-org', '#chapter-bosch .slate-org', '#chapter-beyond .slate-org',
    '#chapter-work .slate-org', '#chapter-education .slate-org', '#chapter-now .slate-org', '#chapter-contact .finale-title'];
  // Where each chapter is best seen, as progress through its own scroll range:
  // BMW lit with its slate in, Bosch's display booted under its slate, the
  // introduction beside the portrait, the shelf settled, the credential in,
  // the headset waiting to be handled with its slate in.
  const LAND_P = [0, 0.41, 0.35, 0.34, 0.42, 0.5, 0.085, 1];
  const ACCENT = ['#e2a24e', '#6db2ff', '#ff5a4e', '#e8b566', '#f4cf8e', '#e8b566', '#ffcc4d', '#f4cf8e'];

  /* ---- the dial's constants ---- */
  const STEP = 15;          // degrees between detents on the wheel
  const FINE = STEP / 4;    // the ratchet between them: three fine ticks and a detent
  const LAST = 7;
  const MAX = STEP * LAST;  // 105°
  const IDX = 50;           // the fixed index, in degrees from 9 o'clock towards 12
  const K_ALPHA = 60;       // where the knob sits on the open wheel's grip band
  const R = { grip: 132, rim: 182, label: 216, readout: 282, tick: 173, index: 191, scrim: 470, pad: 192 };
  const MOUSE_PIVOT = 46;
  const NOTCH_A = 0.55;
  const RUBBER_MAX = 10, RUBBER_SOFT = 16;
  const SLOP_TOUCH = 6, SLOP_OPEN = 4, SLOP_MOUSE = 3, TAP_MS = 320, HOLD_MS = 280;
  const VEL_WINDOW = 100, VEL_STALE = 60, VEL_CAP = 720, FLING_MIN = 120, FLING_LAMBDA = 8;
  const COAST_MIN = 4, COAST_MAX = 16;
  const SEAT_ZETA = 0.7, SEAT_WN = 14, SEAT_OVERSHOOT = 2.5;
  const FOLLOW_WN = 16, GLIDE_WN = 6.5, VMAX_STAGE = 4.5, GLIDE_MAX_DETENTS = 1.5;
  const FLY_ON = 18.75, FLY_OFF = 11.25, DWELL_MS = 350, DWELL_SPEED = 20;
  const VEIL_IN = 200, VEIL_OUT = 420, VEIL_CAP = 900, CALM_FRAME = 37, VEIL_HOLD = 380, VEIL_HOLD_LIVE = 110;
  // the chapter card shows only on full black; it leaves before the black lifts
  const CARD_OUT = 140;
  const DWELL_DIRECT_MS = 240, SETTLE_MS = 420;
  const HOVER_INTENT = 120, LEAVE_COLLAPSE = 600, TOUCH_IDLE = 2200, SCROLL_COLLAPSE = 600, ARRIVE_COLLAPSE = 700;

  // Can it be seen at all? (older browsers have to be asked step by step)
  const showing = (el) => {
    if (el.checkVisibility) return el.checkVisibility({ opacityProperty: true, visibilityProperty: true, checkOpacity: true, checkVisibilityCSS: true });
    if (getComputedStyle(el).visibility !== 'visible') return false;
    for (let n = el; n; n = n.parentElement) if (parseFloat(getComputedStyle(n).opacity) === 0) return false;
    return true;
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rad = (d) => d * Math.PI / 180;
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch (error) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (error) { /* private mode */ } },
  };

  /* ---- landings: page position of each chapter's detent ---- */
  let L = [0, 1, 2, 3, 4, 5, 6];
  let landDirty = true;
  let stageH = innerHeight;
  const maxScroll = () => (typeof ScrollTrigger !== 'undefined'
    ? ScrollTrigger.maxScroll(window)
    : Math.max(0, root.scrollHeight - innerHeight));
  function anchorY(id) {
    const el = document.getElementById(id);
    if (!el) return null;
    return el.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0);
  }
  function rangeY(sectionId, p) {
    const range = document.getElementById(sectionId)?._sceneRange;
    if (!range || !Number.isFinite(range.start) || !Number.isFinite(range.end) || range.end <= range.start) return null;
    // LAND_P is a point of the chapter's timeline; a held scene maps it back.
    return range.start + (range._unmap ? range._unmap(p) : p) * (range.end - range.start);
  }
  function landings() {
    if (!landDirty) return L;
    landDirty = false;
    const max = maxScroll();
    const out = [0];
    for (let k = 1; k <= LAST; k += 1) {
      let y;
      if (k === LAST) y = rangeY(SECTIONS[k], 0) !== null ? max : anchorY(HASHES[k]);
      else y = reduce.matches ? anchorY(HASHES[k]) : (rangeY(SECTIONS[k], LAND_P[k]) ?? anchorY(HASHES[k]));
      out.push(clamp(y ?? max, 0, max));
    }
    for (let k = 1; k <= LAST; k += 1) out[k] = Math.max(out[k], out[k - 1] + 1);
    L = out;
    stageH = innerHeight;
    return L;
  }
  // Page position for a wheel angle, and the angle for a page position:
  // straight lines between the detents.
  function Y(theta) {
    const l = landings();
    const u = clamp(theta, 0, MAX) / STEP;
    const k = Math.min(LAST - 1, Math.floor(u));
    return l[k] + (l[k + 1] - l[k]) * (u - k);
  }
  function Theta(y) {
    const l = landings();
    if (y <= l[0]) return 0;
    for (let k = 0; k < LAST; k += 1) {
      if (y < l[k + 1]) return STEP * (k + (y - l[k]) / (l[k + 1] - l[k]));
    }
    return MAX;
  }

  // Whether the scene between two chapters is ready to be scrubbed through
  // (its shaders compiled, its assets in). Unready spans are cut through.
  function spanReady(k) {
    if (k === 0) { const h = window.HeroIntroState; return !h || h.completed || !!h.fallback; }
    if (k === 1) { const b = window.BMWBridgeState; return !b || b.ready; }
    if (k === 2) return !root.classList.contains('has-story') || !!window.PortraitState?.ready || !window.PortraitState;
    if (k === 3) return !root.classList.contains('has-story') || window.HiWiLabState?.warmed === true;
    return true;
  }
  function pathReady(a, b) {
    const lo = Math.floor(Math.min(a, b) / STEP + 1e-6);
    const hi = Math.ceil(Math.max(a, b) / STEP - 1e-6);
    for (let k = lo; k < hi; k += 1) if (!spanReady(k)) return false;
    return true;
  }

  /* ---- geometry: one read per open / pointer-down / refresh ---- */
  let s = 1, sl = 1;
  const K = { x: 0, y: 0 };
  const P = { x: 0, y: 0 };
  function scale() {
    if (landscapePhone.matches) return clamp(innerHeight / 440, 0.76, 0.92);
    if (innerWidth <= 720) return clamp(innerWidth / 390, 0.9, 1.08);
    return innerWidth >= 1440 ? 1.2 : 1.12;
  }
  // Which hand opened the wheel, a mouse or a finger (null: the keyboard). A
  // laptop with a touch screen, or a tablet with a trackpad, has both.
  let hand = null;
  function measure() {
    s = scale();
    // The wheel shrinks on small screens, the chips around it don't: their
    // ring keeps its full radius so neighbours never touch.
    sl = Math.max(s, 1);
    // The knob's resting place, not where a tuck or a press has moved it to
    // (the dial is fixed to the viewport, so its offsets are screen positions).
    K.x = knob.offsetLeft + knob.offsetWidth / 2;
    K.y = knob.offsetTop + knob.offsetHeight / 2;
    // Under a thumb the hub sits past the corner, so the thumb is on the grip
    // band; with a mouse it comes on screen, and the wheel shows more of itself.
    const mouse = hand ? hand === 'mouse' : finePointer.matches;
    const reach = mouse && innerWidth > 720 ? MOUSE_PIVOT : R.grip;
    P.x = K.x + reach * s * Math.cos(rad(K_ALPHA));
    P.y = K.y + reach * s * Math.sin(rad(K_ALPHA));
    dial.style.setProperty('--s', s.toFixed(3));
    dial.style.setProperty('--px', `${P.x.toFixed(1)}px`);
    dial.style.setProperty('--py', `${P.y.toFixed(1)}px`);
    const box = Math.min(innerWidth, 640 * s);
    const boxH = Math.min(innerHeight, 640 * s);
    dial.style.setProperty('--scrim-w', `${box.toFixed(0)}px`);
    dial.style.setProperty('--scrim-h', `${boxH.toFixed(0)}px`);
    dial.style.setProperty('--scrim-x', `${(P.x - (innerWidth - box)).toFixed(1)}px`);
    dial.style.setProperty('--scrim-y', `${(P.y - (innerHeight - boxH)).toFixed(1)}px`);
    const a = rad(IDX);
    if (readout) readout.style.transform = `translate3d(${(P.x - R.readout * sl * Math.cos(a)).toFixed(1)}px, ${(P.y - R.readout * sl * Math.sin(a)).toFixed(1)}px, 0) translate(-100%, -100%)`;
    dial.style.setProperty('--pad-r', `${(R.pad * s).toFixed(1)}px`);
    // The sound switch sits on the wheel's outer ring, clear of the chapters.
    if (soundButton) {
      const b = rad(IDX + 31);
      const bx = clamp(P.x - (R.readout - 6) * sl * Math.cos(b), 26, innerWidth - 26);
      const by = clamp(P.y - (R.readout - 6) * sl * Math.sin(b), 26, innerHeight - 26);
      soundButton.style.transform = `translate3d(${bx.toFixed(1)}px, ${by.toFixed(1)}px, 0) translate(-50%, -50%)`;
    }
    field.size(box, boxH, P.x - (innerWidth - box), P.y - (innerHeight - boxH));
  }

  /* ---- state ---- */
  let shown = false;
  let open = false;
  let pinned = false;
  let theta = 0;          // the wheel's angle, degrees (0 = Intro, 90 = Contact)
  let omega = 0;          // its angular velocity, degrees per second
  let target = null;      // the detent it is seating into, in degrees
  let motion = 'idle';    // idle · drag · coast · seat · sweep
  let owner = 'page';     // page: the dial follows the page; dial: the page follows the dial
  let thetaPage = 0;
  let current = -1;       // chapter shown on the knob
  let detent = -1;        // detent under the index while turning
  let page = 'none';      // none · follow · glide · cut · arrive
  let yw = window.scrollY, vy = 0, yGoal = 0, goalK = 0, goalSource = 'pointer', lastWritten = -1;
  let flying = false, dwellSince = 0, arriveAt = 0;
  let gesture = null;
  let suppressClick = false, touchOpenedAt = -1e9;
  let previewing = false;
  let wheelPending = null, wheelTimer = 0, wheelAcc = 0, wheelLastStep = 0, wheelLastEvent = 0;
  let hoverTimer = 0, leaveTimer = 0, idleTimer = 0, arriveTimer = 0, scrollTimer = 0;
  let endBuzzed = false;
  let rotorShown = NaN;
  let fineAt = NaN, spin = 0, spinTheta = 0;
  let pendingAfterRefresh = null;
  let userScrolled = false;
  const loadedAt = performance.now();

  const usable = () => shown && !root.classList.contains('is-player-open');
  const travelling = () => page === 'glide' || page === 'cut';

  /* ---- iPhone: a real switch under the finger ----
   * Safari gives a page no vibration, only the system tick of a switch the
   * finger itself touches. So an invisible <input switch> lies over the knob,
   * and over the wheel itself while it is open (the chapters around it stay
   * plain links); a tap on it is acted on in onUp, and while turning it is
   * shuttled under the thumb so every click ticks (js/dial-feel.js). */
  let tapLayer = null;
  if (feel?.switchHaptics) {
    tapLayer = document.createElement('input');
    tapLayer.type = 'checkbox';
    tapLayer.setAttribute('switch', '');
    tapLayer.className = 'dial-tap';
    tapLayer.tabIndex = -1;
    tapLayer.setAttribute('aria-hidden', 'true');
    dial.append(tapLayer);
    dial.classList.add('has-tap');
  }

  /* ---- the sound switch ---- */
  function toggleSound(type) {
    if (!feel) return;
    feel.setMuted(!feel.muted);
    soundButton?.setAttribute('aria-pressed', String(!feel.muted));
    if (!feel.muted) feel.grab(type);
    if (!finePointer.matches) touchIdle();
  }
  if (soundButton && feel) {
    soundButton.setAttribute('aria-pressed', String(!feel.muted));
    soundButton.addEventListener('click', (event) => toggleSound(event.pointerType || 'mouse'));
  } else soundButton?.remove();

  /* ---- the field: dust around the open wheel, stirred as it turns ----
   * A few dozen motes in the dark around the wheel, like the site's own
   * particles: they drift, and a turn drags them round with it, the inner
   * ones most. Runs only while the wheel is open. */
  const field = (() => {
    const c = fieldCanvas;
    const g = c?.getContext?.('2d');
    if (!g || reduce.matches) { c?.remove(); return { size() {}, start() {}, stop() {} }; }
    let W = 0, H = 0, cx = 0, cy = 0, dpr = 1, raf = 0, alpha = 0, live = false, last = 0, prev = 0, blurShown = 0;
    let dots = [];
    function seed() {
      let r = 0.137;
      const n = innerWidth <= 720 ? 54 : 84;
      dots = Array.from({ length: n }, (_, i) => {
        r = (r * 9301 + 49297) % 233280 / 233280;
        const u = (i + r) / n;
        return {
          r: R.rim + 18 + (R.scrim * 0.95 - R.rim - 18) * Math.pow(u, 1.45),
          a: (i * 137.508) % 360,
          w: 0,
          w0: (1.5 + 4 * ((i * 0.618) % 1)) * (i % 7 === 0 ? -1 : 1),
          size: 0.8 + 1.3 * ((i * 0.381) % 1),
          tw: i * 1.7,
          warm: i % 3 === 0,
        };
      });
    }
    function size(w, h, x, y) {
      cx = x; cy = y;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      if (w === W && h === H && ratio === dpr) return;
      dpr = ratio; W = w; H = h;
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      c.style.width = `${w}px`;
      c.style.height = `${h}px`;
      if (!dots.length) seed();
    }
    function draw(now) {
      raf = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      alpha += ((live ? 1 : 0) - alpha) * (1 - Math.exp(-dt * (live ? 5 : 10)));
      // The wheel's own turning speed, smoothed: what stirs the dust.
      const raw = dt > 0 ? (theta - prev) / dt : 0;
      prev = theta;
      spin += (clamp(raw, -900, 900) - spin) * (1 - Math.exp(-dt * 10));
      const b = clamp((Math.abs(spin) - 90) / 520, 0, 0.6);
      if (blur && Math.abs(b - blurShown) > 0.02) { blurShown = b; blur.style.opacity = b.toFixed(2); }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);
      if (!live && alpha < 0.01) { alpha = 0; c.hidden = true; return; }
      const warm = ACCENT[clamp(current, 0, LAST)];
      const fadeFrom = R.scrim * 0.6 * s, fadeTo = R.scrim * 0.95 * s;
      const t = now / 1000;
      for (const d of dots) {
        const follow = 0.55 * Math.pow(R.rim / d.r, 1.3);
        d.w += (d.w0 + spin * follow - d.w) * (1 - Math.exp(-dt * 4));
        d.a += d.w * dt;
        const rr = d.r * s;
        const fade = 1 - clamp((rr - fadeFrom) / (fadeTo - fadeFrom), 0, 1);
        const o = alpha * fade * (0.6 + 0.4 * Math.sin(t * 1.6 + d.tw)) * (d.warm ? 1 : 0.62);
        if (o < 0.02) continue;
        const ar = rad(d.a);
        const x = cx - rr * Math.cos(ar), y = cy - rr * Math.sin(ar);
        g.globalAlpha = o;
        if (Math.abs(d.w) > 45) {
          // Fast: a short arc of light behind each mote.
          const tail = rad(clamp(d.w * 0.06, -40, 40));
          g.strokeStyle = d.warm ? warm : '#e9e4da';
          g.lineWidth = d.size * 1.1;
          g.beginPath();
          if (tail > 0) g.arc(cx, cy, rr, Math.PI + ar - tail, Math.PI + ar);
          else g.arc(cx, cy, rr, Math.PI + ar, Math.PI + ar - tail);
          g.stroke();
        } else {
          g.fillStyle = d.warm ? warm : '#e9e4da';
          g.beginPath();
          g.arc(x, y, d.size, 0, Math.PI * 2);
          g.fill();
        }
      }
      g.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    }
    return {
      size,
      start() {
        live = true;
        c.hidden = false;
        prev = theta;
        if (!raf) { last = 0; raf = requestAnimationFrame(draw); }
      },
      stop() { live = false; if (!raf) raf = requestAnimationFrame(draw); },
    };
  })();

  /* ---- making room: the knob tucks into the corner over content ----
   * When the page comes to rest with text, a link, a card or a picture under
   * the knob, it steps into the corner's margin as a small lit jewel (the
   * chapter's light still showing), and comes back when the page rests
   * somewhere clear. It never changes size mid-scroll: reading happens at
   * rest, and a control that shrinks and grows as you scroll only pulls the
   * eye. On a first visit it stays a jewel until the story has been seen
   * (quiet), so the scenes play without a control in the corner. */
  const tuck = (() => {
    let items = null, timer = 0, on = false, held = false, quiet = false, covering = false, movedAt = 0, second = 0;
    const range = document.createRange();
    const SKIP = '.dial, .site-mark, .dial-veil, .player, .visually-hidden, script, style, noscript, template';
    function collect() {
      const map = new Map();
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) => (n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
      });
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        const el = n.parentElement;
        if (!el || el.closest(SKIP)) continue;
        if (!map.has(el)) map.set(el, { el, texts: [] });
        map.get(el).texts.push(n);
      }
      document.body.querySelectorAll('a, button, input, select, textarea, img, video, .game-card').forEach((el) => {
        if (!el.closest(SKIP)) map.set(el, { el, texts: null, media: el.matches('img, video') });
      });
      items = [...map.values()];
    }
    function zone() {
      const pad = 10;
      const x = knob.offsetLeft, y = knob.offsetTop, w = knob.offsetWidth, h = knob.offsetHeight;
      return { l: x - pad, t: y - pad, r: x + w + pad, b: y + h + pad };
    }
    const meets = (r, z) => r.width > 0 && r.height > 0 && r.right > z.l && r.left < z.r && r.bottom > z.t && r.top < z.b;
    function covered() {
      if (!items) collect();
      const z = zone();
      const big = innerWidth * innerHeight * 0.45;
      for (const item of items) {
        const r = item.el.getBoundingClientRect();
        if (!meets(r, z)) continue;
        // A full-bleed picture is a backdrop, not something to read.
        if (item.media && r.width * r.height > big) continue;
        if (!showing(item.el)) continue;
        if (!item.texts) return true;
        for (const node of item.texts) {
          range.selectNodeContents(node);
          for (const box of range.getClientRects()) if (meets(box, z)) return true;
        }
      }
      return false;
    }
    function apply() {
      const value = !held && (quiet || covering);
      if (value === on) return;
      on = value;
      dial.classList.toggle('is-tucked', value);
      if (value) hideCoach();
    }
    function run() {
      timer = 0;
      if (!shown || open || gesture || held || travelling()) return;
      const still = performance.now() - movedAt;
      if (still < SETTLE_MS) { timer = setTimeout(run, SETTLE_MS - still + 20); return; }
      covering = !root.classList.contains('is-player-open') && covered();
      apply();
      // Scrubbed scenes can drift a little longer: one more look.
      clearTimeout(second);
      second = setTimeout(() => {
        if (!shown || open || gesture || held || travelling() || performance.now() - movedAt < SETTLE_MS) return;
        covering = !root.classList.contains('is-player-open') && covered();
        apply();
      }, 900);
    }
    return {
      // The page moved: decide once it has come to rest.
      moved() { movedAt = performance.now(); if (!timer) timer = setTimeout(run, SETTLE_MS); },
      check() { if (!timer) timer = setTimeout(run, 0); },
      // While the dial is in hand it is always full size.
      hold() { held = true; covering = false; apply(); },
      release() { held = false; apply(); this.moved(); },
      setQuiet(value) { quiet = value; apply(); },
      reset() { items = null; },
      get on() { return on; },
    };
  })();

  /* ---- the feel of turning: a ratchet you hear and, under a thumb, feel ---- */
  // How fast the wheel is turning, degrees per second: the finger's speed
  // while dragging, the wheel's own as it coasts and seats.
  const turnSpeed = () => (gesture?.engaged ? gesture.speed || 0 : omega);
  const turnType = () => gesture?.type;
  const turnX = () => gesture?.x;
  function ratchet(angle) {
    // Fine ticks sit between the detents: 3.75° apart, the detents' own
    // crossings (7.5°, 22.5°, ...) left to the heavier detent click.
    const at = Math.floor((clamp(angle, -1, MAX + 1) - STEP / 2) / FINE);
    if (Number.isNaN(fineAt)) { fineAt = at; return; }
    if (at === fineAt) return;
    const crossed = at > fineAt ? at : fineAt;
    fineAt = at;
    if (((crossed % 4) + 4) % 4 === 0) return;
    feel?.fine(turnSpeed(), turnType(), turnX());
    nudgePad(1.12);
  }
  // The pad under the thumb gives a little with every click.
  const padDot = touchPad?.firstElementChild;
  function nudgePad(amount) {
    if (!padDot?.animate || !dial.classList.contains('is-gripping') || reduce.matches) return;
    padDot.animate([{ scale: amount }, { scale: 1 }], { duration: amount > 1.15 ? 200 : 130, easing: 'cubic-bezier(.2,.7,.3,1)' });
  }

  /* ---- writing the dial: transforms and opacity only ---- */
  function setCurrent(k) {
    if (k === current) return;
    current = k;
    dial.style.setProperty('--dial-accent', ACCENT[k]);
    dial.style.setProperty('--dial-accent-rgb', ACCENT[k].match(/\w\w/g).map((h) => parseInt(h, 16)).join(', '));   // (for browsers before color-mix)
    mark?.style.setProperty('--mark-accent', ACCENT[k]);
    odo.style.setProperty('--k', k);
    bezelTicks.forEach((tick, i) => tick.classList.toggle('is-on', i === k));
    labels.forEach((link, i) => {
      if (i === k) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    if (nowText) nowText.textContent = `0${k} ${NAMES[k]}`;
    // The knob's halo catches the new chapter's light.
    if (halo?.animate && shown && !reduce.matches) halo.animate([{ opacity: 1, scale: 1.18 }, { opacity: 0.55, scale: 1 }], { duration: 900, easing: 'cubic-bezier(.2,.7,.3,1)' });
  }
  function setDetent(k, quiet) {
    if (k === detent) return;
    const first = detent < 0;
    detent = k;
    labels.forEach((link, i) => link.classList.toggle('is-current', i === k));
    wheelTicks.forEach((tick, i) => tick.classList.toggle('is-on', i === k));
    roles.forEach((role, i) => role.classList.toggle('is-on', i === k));
    if (first || !open) return;
    if (!reduce.matches) indexMark?.animate?.([{ scale: 1 }, { scale: 1.35 }, { scale: 1 }], { duration: 140, easing: 'ease-out' });
    if (!quiet) {
      feel?.detent(k, turnSpeed(), turnType(), turnX());
      nudgePad(1.24);
    }
    if (preview && !preview.hidden && previewOn()) fillPreview(k);
  }
  function writeRotor(angle) {
    const rho = -135 + 3 * clamp(angle, -12, MAX + 12);
    if (Math.abs(rho - rotorShown) < 0.1) return;
    rotorShown = rho;
    knobRotor.style.transform = `rotate(${rho.toFixed(2)}deg)`;
  }
  function writeWheel() {
    if (!open) return;
    wheelRotor.style.transform = `rotate(${theta.toFixed(2)}deg)`;
    const settled = motion === 'idle';
    labels.forEach((link, k) => {
      const alpha = IDX + theta - STEP * k;
      const off = Math.abs(alpha - IDX);
      let opacity = off <= 4 ? 1 : Math.max(0, 1 - (off - 4) / 38);
      // Further out than a chapter and a half, a chip shows only its number,
      // like the figures on a watch's scale; its name grows in near the index.
      const far = opacity > 0.001 && off > (link._far ? 19 : 21);
      if (far !== !!link._far) { link._far = far; link.classList.toggle('is-far', far); link._w = 0; }
      if (opacity <= 0.001) {
        if (link._o !== 0) { link._o = 0; link.style.opacity = '0'; link.style.visibility = 'hidden'; }
        if (link._reach) { link._reach = false; link.classList.remove('is-reachable'); }
        return;
      }
      const a = rad(alpha);
      let x = P.x - R.label * sl * Math.cos(a);
      let y = P.y - R.label * sl * Math.sin(a);
      if (settled) { x = Math.round(x); y = Math.round(y); }
      const tx = -50 - 50 * Math.cos(a);
      const ty = -50 - 50 * Math.sin(a);
      // The chapter at the index grows a little as it arrives.
      const grow = 1 + 0.1 * Math.max(0, 1 - off / 10);
      // A chip the screen's edge would cut fades away instead.
      if (off > 6) {
        if (!link._w) { link._w = link.offsetWidth; link._h = link.offsetHeight; }
        const cx = x + (tx / 100 + 0.5) * link._w, cy = y + (ty / 100 + 0.5) * link._h;
        const hw = link._w * grow / 2, hh = link._h * grow / 2;
        const margin = Math.min(cx - hw, cy - hh, innerWidth - cx - hw, innerHeight - cy - hh);
        opacity *= clamp((margin - 2) / 14, 0, 1);
      }
      link.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(${tx.toFixed(1)}%, ${ty.toFixed(1)}%) scale(${grow.toFixed(3)})`;
      if (link._o === 0) link.style.visibility = '';
      link._o = opacity;
      link.style.opacity = opacity.toFixed(3);
      const reachable = opacity >= 0.25;
      if (reachable !== link._reach) { link._reach = reachable; link.classList.toggle('is-reachable', reachable); }
    });
  }
  function render() {
    const angle = owner === 'dial' || motion !== 'idle' ? theta : thetaPage;
    if (motion !== 'sweep') writeRotor(angle);
    const k = clamp(Math.round(angle / STEP), 0, LAST);
    // Only a turn of the dial itself clicks; the knob riding along with a
    // scrolled page stays silent.
    const turning = open && owner === 'dial' && (motion === 'drag' || motion === 'coast' || motion === 'seat');
    if (turning) ratchet(angle); else fineAt = NaN;
    if (owner === 'dial') { setCurrent(k); setDetent(k, !turning); }
    if (open) writeWheel();
  }

  /* ---- following the page ---- */
  function chapterFor(t) {
    // Hysteresis: the number changes three quarters of the way to the next
    // chapter, and back again only below seventy percent.
    const u = t / STEP;
    let k = current < 0 ? clamp(Math.floor(u + 0.25), 0, LAST) : current;
    if (u - k >= 0.75) k = clamp(Math.floor(u + 0.25), 0, LAST);
    else if (u < k - 0.3) k = clamp(Math.floor(u + 0.3), 0, LAST);
    return k;
  }
  function syncFromPage(y) {
    const before = thetaPage;
    thetaPage = Theta(y);
    place?.seen();
    noteSeen(before, thetaPage);
    if (owner !== 'page') return;
    if (motion === 'idle') theta = thetaPage;
    const k = chapterFor(thetaPage);
    setCurrent(k);
    if (open && motion === 'idle') setDetent(clamp(Math.round(thetaPage / STEP), 0, LAST), true);
    render();
    tuck.moved();
    if (firstVisit && thetaPage >= MAX - 0.5) finishStory();
  }

  /* ---- what the visitor has already watched ----
   * A chapter's arrival plays the first time the page travels into it. After
   * that, the dial goes straight there through a quick dip to black instead
   * of replaying the particles; so does every move back up the page. Native
   * scrolling still plays everything, every time. */
  const seenSpan = new Array(LAST).fill(false);
  function noteSeen(from, to) {
    // Only continuous travel counts: a cut jumps, and plays nothing.
    if (!(to > from) || to - from > STEP * 0.6 || veil.classList.contains('is-on')) return;
    for (let k = 0; k < LAST; k += 1) {
      const end = (k + 0.9) * STEP;
      if (from < end && to >= end) seenSpan[k] = true;
    }
  }
  function seen(a, b) {
    const lo = Math.floor(Math.min(a, b) / STEP + 1e-6);
    const hi = Math.ceil(Math.max(a, b) / STEP - 1e-6);
    for (let k = lo; k < hi; k += 1) if (!seenSpan[k]) return false;
    return true;
  }
  // Whether a move from one angle to another should skip the scenes between.
  const direct = (from, to) => !reduce.matches && (to < from - 1 || seen(from, to));
  const pageY = () => (window.SceneKit?.scrollPosition ? window.SceneKit.scrollPosition() : window.scrollY);
  window.addEventListener('sceneclock', () => { if (shown) syncFromPage(pageY()); });
  // Without the scene clock (reduced motion, or GSAP unavailable) the dial
  // reads the scroll position sampled before any scene writes.
  let rawY = window.scrollY, rawFrame = 0;
  let place = null;   // the visitor's place, kept when the window changes size (below)
  window.addEventListener('scroll', () => {
    rawY = window.scrollY;
    if (travelling() && page === 'glide' && Math.abs(rawY - lastWritten) > 2) takeOver();
    if (open && !gesture && !travelling() && owner === 'page') {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => collapse(), SCROLL_COLLAPSE);
    }
    if (window.SceneKit?.scrollPosition || rawFrame) return;
    rawFrame = requestAnimationFrame(() => { rawFrame = 0; if (shown) syncFromPage(rawY); });
  }, { passive: true, capture: true });
  ['wheel', 'touchstart', 'keydown'].forEach((type) => window.addEventListener(type, (event) => {
    if (event.target?.closest?.('.dial')) return;
    userScrolled = true;
    if (travelling() && !gesture) takeOver();
  }, { passive: true, capture: true }));

  /* ---- the frame loop: runs only while something moves ---- */
  let running = false, lastT = 0, rafId = 0, avgDt = 1 / 60;
  const useTicker = () => typeof gsap !== 'undefined' && gsap.ticker;
  function wake() {
    if (running) return;
    running = true;
    lastT = performance.now();
    if (useTicker()) gsap.ticker.add(frame, false, true);
    else rafId = requestAnimationFrame(rafFrame);
  }
  function sleep() {
    if (!running) return;
    running = false;
    if (useTicker()) gsap.ticker.remove(frame);
    else cancelAnimationFrame(rafId);
  }
  function rafFrame() { frame(); if (running && !useTicker()) rafId = requestAnimationFrame(rafFrame); }
  function frame() {
    const now = performance.now();
    // (one long frame slows the wheel for a moment instead of throwing it on; a phone that is always
    // slow gets its real frame time, or everything here would run in slow motion)
    const raw = Math.max(0, (now - lastT) / 1000);
    lastT = now;
    avgDt += (Math.min(raw, 0.1) - avgDt) * 0.12;
    const dt = Math.min(raw, clamp(avgDt * 1.2, 0.034, 0.1));
    stepWheel(dt);
    stepPage(dt, now);
    render();
    if (owner === 'dial') window.SceneIdle?.note?.();
    if (motion === 'idle' && page === 'none' && !gesture) {
      if (owner === 'dial' && !previewing && wheelPending === null) owner = 'page';
      sleep();
    }
  }

  function stepWheel(dt) {
    if (motion === 'coast') {
      const gap = target - theta;
      if (Math.abs(gap) < 1.5 || Math.abs(omega) < 40 || Math.sign(gap) !== Math.sign(omega)) { motion = 'seat'; }
      else {
        const lambda = clamp(Math.abs(omega) / Math.abs(gap), COAST_MIN, COAST_MAX);
        const decay = Math.exp(-lambda * dt);
        theta += omega * (1 - decay) / lambda;
        omega *= decay;
      }
    }
    if (motion === 'seat') {
      if (reduce.matches) { theta = target; omega = 0; motion = 'idle'; return; }
      const sub = 1 / 240;
      let left = dt;
      while (left > 0) {
        const h = Math.min(sub, left);
        const a = -SEAT_WN * SEAT_WN * (theta - target) - 2 * SEAT_ZETA * SEAT_WN * omega;
        omega += a * h;
        theta += omega * h;
        left -= h;
      }
      // A ball detent clicks in: a little overshoot, never a wobble.
      if (Math.abs(theta - target) > SEAT_OVERSHOOT && Math.sign(theta - target) === Math.sign(omega)) {
        theta = target + Math.sign(theta - target) * SEAT_OVERSHOOT;
        omega *= -0.3;
      }
      if (Math.abs(theta - target) < 0.05 && Math.abs(omega) < 2) {
        theta = target; omega = 0; motion = 'idle';
      }
    }
  }

  function writeScroll(y) {
    const max = maxScroll();
    const v = Math.round(clamp(y, 0, max));
    if (v === lastWritten && Math.abs(window.scrollY - v) < 1) return;
    lastWritten = v;
    window.scrollTo(0, v);
  }
  function spring(goal, dt, wn) {
    const vmax = VMAX_STAGE * stageH;
    let left = dt;
    while (left > 0) {
      const h = Math.min(1 / 120, left);
      const a = wn * wn * (goal - yw) - 2 * wn * vy;
      vy = clamp(vy + a * h, -vmax, vmax);
      yw += vy * h;
      left -= h;
    }
  }
  function stepPage(dt, now) {
    if (page === 'follow') {
      if (!gesture) return;
      const want = clamp(theta, 0, MAX);
      const at = Theta(yw);
      const gap = Math.abs(want - at);
      const ready = pathReady(at, want);
      // A resting thumb has no speed: measured each frame, not only on moves.
      gesture.speed = velocity(gesture.samples, now);
      const resting = Math.abs(gesture.speed) < DWELL_SPEED;
      // Over chapters already watched the page holds still on its chapter,
      // then dips to black onto the chapter the wheel comes to rest on.
      if (direct(at, want)) {
        const k = clamp(Math.round(want / STEP), 0, LAST);
        if (gap < 1 || Math.abs(at - k * STEP) < 0.5) {
          if (flying) { flying = false; showPreview(false); }
          return;
        }
        if (!flying) { flying = true; dwellSince = now; showPreview(true); }
        if (!resting) dwellSince = now;
        else if (now - dwellSince > DWELL_DIRECT_MS && !cutting) { dwellSince = now; cutTo(L[k], { live: true, k }); }
        return;
      }
      if (!flying && (gap > FLY_ON || !ready)) { flying = true; dwellSince = now; showPreview(true); }
      else if (flying && gap < FLY_OFF && ready) { flying = false; showPreview(false); }
      if (flying) {
        // Holding still on a chapter while the page waits: go there now.
        if (!resting) dwellSince = now;
        else if (now - dwellSince > DWELL_MS && !cutting) {
          dwellSince = now;
          cutTo(Y(want), { live: true, k: clamp(Math.round(want / STEP), 0, LAST) });
        }
        return;
      }
      spring(Y(want), dt, FOLLOW_WN);
      writeScroll(yw);
      return;
    }
    if (page === 'glide') {
      spring(yGoal, dt, GLIDE_WN);
      if (Math.abs(yw - yGoal) < 0.6 && Math.abs(vy) < 6) { yw = yGoal; vy = 0; writeScroll(yw); arrive(); return; }
      writeScroll(yw);
      return;
    }
    if (page === 'arrive') {
      const caught = Math.abs(pageY() - yGoal) < 1 || now - arriveAt > 1200;
      if (caught && motion === 'idle') { page = 'none'; owner = 'page'; syncFromPage(pageY()); tuck.check(); }
    }
  }

  /* ---- committing a move: glide to a neighbour, cut through black for more ---- */
  function commit(k, { source = 'pointer', cut = false } = {}) {
    k = clamp(k, 0, LAST);
    landings();
    place?.drop();
    owner = 'dial';
    goalK = k;
    goalSource = source;
    yGoal = L[k];
    const from = window.scrollY;
    yw = page === 'glide' || page === 'follow' ? yw : from;
    if (page !== 'glide' && page !== 'follow') vy = 0;
    const distance = Math.abs(k - Theta(from) / STEP);
    showPreview(false);
    flying = false;
    if (reduce.matches) {
      writeScroll(yGoal);
      yw = yGoal;
      window.SceneKit?.settle?.();
      arrive();
      return;
    }
    // Glide when the page is all but there, or on into a chapter not yet
    // watched; otherwise dip to black and arrive.
    const near = distance <= 0.35;
    const story = distance <= GLIDE_MAX_DETENTS && !direct(Theta(from), k * STEP);
    if (!cut && (near || story) && pathReady(Theta(from), k * STEP)) {
      page = 'glide';
      wake();
      return;
    }
    cutTo(yGoal, { live: false, k });
  }
  let cutToken = 0, cutting = false;
  // An interrupted cut never leaves the screen black.
  function cancelCut() {
    cutToken += 1;
    cutting = false;
    veil.classList.remove('is-dark');
    if (!veil.classList.contains('is-on')) return;
    const fade = veil.animate([{ opacity: Number(getComputedStyle(veil).opacity) || 1 }, { opacity: 0 }], { duration: VEIL_OUT, easing: 'cubic-bezier(0,0,.2,1)', fill: 'forwards' });
    const token = cutToken;
    fade.finished.catch(() => {}).then(() => { if (token === cutToken) veil.classList.remove('is-on'); });
  }
  function cutTo(y, { live, k = null }) {
    const token = ++cutToken;
    const previous = page;
    page = live ? previous : 'cut';
    if (!live) wake();
    // A chapter card, in the slates' own type, carries the eye across the dark.
    if (veilCard && k !== null) {
      veilCard.querySelector('b').textContent = `0${k}`;
      veilCard.querySelector('span').textContent = NAMES[k];
      veil.style.setProperty('--veil-accent', ACCENT[k]);
    }
    veil.classList.toggle('has-card', k !== null && !reduce.matches);
    // A cut that follows another darkens from wherever the veil already is,
    // never flashing back to the page first.
    const from = veil.classList.contains('is-on') ? Number(getComputedStyle(veil).opacity) || 0 : 0;
    cutting = true;
    const fadeIn = veil.animate([{ opacity: from }, { opacity: 1 }], { duration: reduce.matches ? 0 : VEIL_IN * (1 - from), easing: 'cubic-bezier(.4,0,.9,1)', fill: 'forwards' });
    veil.classList.add('is-on');
    fadeIn.finished.catch(() => {}).then(() => {
      if (token !== cutToken) return;
      veil.classList.add('is-dark');
      writeScroll(y);
      yw = y; vy = 0;
      window.SceneKit?.settle?.();
      // First draws and shader work happen under the veil: wait for two calm
      // frames, and long enough for the card to be read.
      const t0 = performance.now();
      const hold = reduce.matches ? 0 : (live ? VEIL_HOLD_LIVE : VEIL_HOLD);
      let calm = 0, last = t0;
      const gaps = [];
      const watch = (t) => {
        if (token !== cutToken) return;
        // (calm is what is normal for this screen: an old phone's steady 40 ms is as calm as it gets)
        const gap = t - last;
        gaps.push(gap); if (gaps.length > 5) gaps.shift();
        const usual = gaps.length >= 3 ? 1.3 * gaps.slice().sort((a, b) => a - b)[gaps.length >> 1] : 0;
        calm = gap < Math.max(CALM_FRAME, Math.min(usual, 90)) ? calm + 1 : 0;
        last = t;
        if ((calm >= 2 && t - t0 >= hold) || t - t0 > VEIL_CAP) {
          cutting = false;
          const card = veil.classList.contains('has-card');
          veil.classList.remove('is-dark');
          const lift = () => {
            if (token !== cutToken) return;
            const fadeOut = veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: VEIL_OUT, easing: 'cubic-bezier(0,0,.2,1)', fill: 'forwards' });
            fadeOut.finished.catch(() => {}).then(() => { if (token === cutToken) veil.classList.remove('is-on'); });
          };
          if (card) setTimeout(lift, CARD_OUT); else lift();
          if (!live && page === 'cut') arrive();
          return;
        }
        requestAnimationFrame(watch);
      };
      requestAnimationFrame(watch);
    });
  }
  function arrive() {
    page = 'arrive';
    arriveAt = performance.now();
    wake();
    if (goalSource === 'keyboard') {
      const heading = document.querySelector(HEADINGS[goalK]);
      heading?.focus({ preventScroll: true });
    } else if (live) {
      live.textContent = `Now at 0${goalK} ${NAMES[goalK]}`;
    }
    clearTimeout(arriveTimer);
    arriveTimer = setTimeout(() => { if (!gesture && !pinned) collapse(); }, ARRIVE_COLLAPSE);
  }
  function takeOver() {
    cancelCut();
    page = 'none';
    vy = 0;
    flying = false;
    showPreview(false);
    if (motion === 'coast' || motion === 'seat') { motion = 'idle'; omega = 0; }
    owner = 'page';
    syncFromPage(pageY());
  }

  /* ---- turning the wheel to a chapter ---- */
  function seatTo(k, velocity = 0) {
    target = clamp(k, 0, LAST) * STEP;
    omega = velocity;
    motion = reduce.matches ? 'idle' : (Math.abs(velocity) >= FLING_MIN ? 'coast' : 'seat');
    if (reduce.matches) theta = target;
    owner = 'dial';
    wake();
  }
  function go(k, { source = 'pointer', cut = false } = {}) {
    if (!usable() && source !== 'hash') return;
    k = clamp(k, 0, LAST);
    if (owner === 'page') theta = thetaPage;
    seatTo(k);
    commit(k, { source, cut });
    markUsed();
  }

  /* ---- opening and closing the wheel ---- */
  const parts = [wheel, scrim, readout, soundButton].filter(Boolean);
  let hideTimer = 0;
  function bloom(reason) {
    if (!usable()) return;
    clearTimeout(idleTimer);
    clearTimeout(leaveTimer);
    if (open) return;
    open = true;
    clearTimeout(hideTimer);
    measure();
    if (owner === 'page' && motion === 'idle') theta = thetaPage;
    parts.forEach((el) => { el.hidden = false; });
    detent = -1;
    setDetent(clamp(Math.round(theta / STEP), 0, LAST));
    writeWheel();
    knob.setAttribute('aria-expanded', 'true');
    labels.forEach((link) => { link.tabIndex = 0; });
    if (soundButton) soundButton.tabIndex = 0;
    tuck.hold();
    field.start();
    void dial.offsetWidth;
    dial.classList.add('is-open', 'is-blooming');
    setTimeout(() => dial.classList.remove('is-blooming'), 320);
    // A ring of light runs out from the hub as the wheel opens.
    if (!reduce.matches) pulse?.animate?.([{ opacity: 0.55, scale: 0.62 }, { opacity: 0, scale: 1.22 }], { duration: 620, easing: 'cubic-bezier(.2,.7,.3,1)' });
    document.addEventListener('pointerdown', outside, { capture: true, passive: true });
    if (reason === 'tap') touchIdle();
    hideCoach();
    // Found and opened by the visitor: it stays awake from now on. (A touch
    // counts once it proves to be a tap or a turn, not the start of a scroll.)
    if (reason !== 'api' && reason !== 'tap') markUsed();
  }
  function collapse(force = false) {
    if (!open) return;
    if (!force && (gesture || travelling() || keyboardFocusInside())) return;
    open = false;
    pinned = false;
    previewing = false;
    clearTimeout(idleTimer);
    clearTimeout(leaveTimer);
    dial.classList.remove('is-open', 'is-pinned');
    knob.setAttribute('aria-expanded', 'false');
    labels.forEach((link) => { link.tabIndex = -1; });
    if (soundButton) soundButton.tabIndex = -1;
    document.removeEventListener('pointerdown', outside, { capture: true });
    showPreview(false);
    field.stop();
    tuck.release();
    hideTimer = setTimeout(() => { if (!open) parts.forEach((el) => { el.hidden = true; }); }, 300);
    if (owner === 'dial' && page === 'none' && wheelPending === null && motion !== 'drag') {
      owner = 'page';
      motion = 'idle';
      theta = thetaPage;
      render();
    }
  }
  // Keyboard focus inside the dial keeps it open; a click's focus does not.
  function keyboardFocusInside() {
    const el = document.activeElement;
    return !!(el && el !== knob && dial.contains(el) && el.matches?.(':focus-visible'));
  }
  function outside(event) {
    if (!dial.contains(event.target)) collapse();
  }
  function touchIdle() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => { if (!pinned) collapse(); }, TOUCH_IDLE);
  }

  /* ---- preview card (desktop) ---- */
  const previewOn = () => finePointer.matches && innerWidth >= 900;
  function fillPreview(k) {
    if (!preview) return;
    const img = preview.querySelector('img');
    const src = `assets/dial/0${k}.webp`;
    if (!img.getAttribute('src')?.endsWith(src)) img.src = src;
    preview.querySelector('b').textContent = `0${k}`;
    preview.querySelector('strong').textContent = NAMES[k];
    preview.querySelector('span').textContent = ROLES[k];
  }
  function showPreview(on) {
    if (!preview) return;
    if (on && !previewOn()) return;
    if (on) {
      fillPreview(clamp(Math.round(theta / STEP), 0, LAST));
      preview.hidden = false;
      void preview.offsetWidth;
      preview.classList.add('is-on');
    } else if (preview.classList.contains('is-on')) {
      preview.classList.remove('is-on');
      setTimeout(() => { if (!preview.classList.contains('is-on')) preview.hidden = true; }, 220);
    }
  }

  /* ---- pointer input ---- */
  function tangentDelta(x0, y0, x1, y1) {
    const vx = x1 - P.x, vyv = y1 - P.y;
    const len = Math.hypot(vx, vyv) || 1;
    const r = Math.max(len, 90 * s);
    // The clockwise tangent: forward is a thumb pushing up or to the right.
    const tx = -vyv / len, ty = vx / len;
    return ((x1 - x0) * tx + (y1 - y0) * ty) / r * 180 / Math.PI;
  }
  function shape(phi) {
    if (phi < 0) return -RUBBER_MAX * Math.tanh(-phi / RUBBER_SOFT);
    if (phi > MAX) return MAX + RUBBER_MAX * Math.tanh((phi - MAX) / RUBBER_SOFT);
    // The notch: the wheel lags the finger near a detent and falls into the
    // next one between them, so each chapter is felt as a click.
    const u = phi / STEP, n = Math.round(u), f = u - n;
    return STEP * (n + f - (NOTCH_A / (2 * Math.PI)) * Math.sin(2 * Math.PI * f));
  }
  function velocity(samples, now) {
    const recent = samples.filter(([t]) => now - t <= VEL_WINDOW);
    if (recent.length < 3 || now - recent[recent.length - 1][0] > VEL_STALE) return 0;
    const n = recent.length;
    const mt = recent.reduce((a, [t]) => a + t, 0) / n;
    const mp = recent.reduce((a, [, p]) => a + p, 0) / n;
    let num = 0, den = 0;
    recent.forEach(([t, p]) => { num += (t - mt) * (p - mp); den += (t - mt) * (t - mt); });
    return den > 0 ? clamp(num / den * 1000, -VEL_CAP, VEL_CAP) : 0;
  }

  // On an iPhone the switch lies over the knob, or over the open wheel.
  function hitAt(event) {
    const target = event.target;
    if (target === tapLayer) return open ? { wheel } : { knob };
    return { knob: target.closest('.dial-knob'), label: target.closest('.dial-label'), wheel: target.closest('.dial-wheel') };
  }
  function onDown(event) {
    if (!event.isPrimary || event.button > 0 || !usable()) return;
    const hit = hitAt(event);
    const onKnob = hit.knob, onLabel = hit.label, onWheel = hit.wheel;
    if (!onKnob && !onLabel && !onWheel) return;
    if (!open && !onKnob) return;
    event.stopPropagation();
    // (an open wheel stays where it is, whoever turns it)
    if (!open) hand = event.pointerType || 'mouse';
    measure();
    endBuzzed = false;
    feel?.prime();
    tuck.hold();
    // Catch the dial mid-spin or mid-glide: it stops where it is.
    if (motion === 'coast' || motion === 'seat' || motion === 'sweep') { motion = 'idle'; omega = 0; }
    if (travelling()) { cancelCut(); page = 'none'; vy = 0; }
    if (owner === 'page') theta = thetaPage;
    clearTimeout(idleTimer);
    gesture = {
      id: event.pointerId, type: event.pointerType || 'mouse', x0: event.clientX, y0: event.clientY,
      x: event.clientX, y: event.clientY, t0: performance.now(), engaged: false, grabbed: false,
      onKnob: !!onKnob, onLabel: onLabel ? Number(onLabel.dataset.k) : -1, phi: theta,
      samples: [[performance.now(), theta]], speed: 0, hold: 0, viaSwitch: event.target === tapLayer,
    };
    if (gesture.viaSwitch) feel?.shuttleStart(tapLayer);
    if (onWheel) grip(event.clientX, event.clientY);
    if (onKnob && !open) {
      dial.classList.add('is-pressed');
      if (gesture.type !== 'mouse') {
        // A finger on the knob opens it at once. Waiting for the click lost
        // the first touch whenever it only stopped a fling or the bounce at
        // the end of the page, which swallow the click.
        gesture.bloomed = true;
        touchOpenedAt = performance.now();
        bloom('tap');
        feel?.grab(gesture.type);
        // Held a moment, it is grabbed: from then on even a vertical drag turns it.
        gesture.hold = setTimeout(() => {
          if (gesture && !gesture.engaged) gesture.grabbed = true;
        }, HOLD_MS);
      }
    }
  }
  // The thumb's pad on the grip band: it shows where the wheel is held.
  function grip(x, y) {
    if (!touchPad) return;
    const a = Math.atan2(y - P.y, x - P.x) * 180 / Math.PI;
    touchPad.style.transform = `rotate(${a.toFixed(1)}deg)`;
    dial.classList.add('is-gripping');
  }
  function letGo() {
    dial.classList.remove('is-gripping');
    feel?.shuttleEnd();
    tuck.release();
  }
  function engage() {
    const g = gesture;
    g.engaged = true;
    clearTimeout(g.hold);
    if (!open) bloom('drag');
    try { wheel.setPointerCapture(g.id); } catch (error) { /* already released */ }
    dial.classList.add('is-dragging');
    dial.classList.remove('is-pressed');
    motion = 'drag';
    owner = 'dial';
    page = 'follow';
    flying = false;
    yw = window.scrollY;
    vy = 0;
    if (!g.grabbed) feel?.grab(g.type);
    grip(g.x, g.y);
    markUsed();
    wake();
  }
  function onMove(event) {
    const g = gesture;
    if (!g || event.pointerId !== g.id) return;
    event.stopPropagation();
    const list = event.getCoalescedEvents ? event.getCoalescedEvents() : null;
    const points = list && list.length ? list : [event];
    for (const p of points) {
      if (!g.engaged) {
        const dx = p.clientX - g.x0, dy = p.clientY - g.y0;
        const fromKnob = !open || g.bloomed;
        const slop = g.type === 'mouse' ? SLOP_MOUSE : (!fromKnob || g.grabbed ? SLOP_OPEN : SLOP_TOUCH);
        if (Math.hypot(dx, dy) < slop) continue;
        // A vertical swipe that starts on the knob is a page scroll: the wheel
        // it popped open folds away again (except on the iPhone switch, which
        // keeps the touch for itself, so there the swipe turns the dial).
        if (fromKnob && !g.grabbed && !g.viaSwitch && g.type !== 'mouse' && Math.abs(dy) > Math.abs(dx)) {
          abandon();
          if (g.bloomed) collapse(true);
          return;
        }
        engage();
        g.x = g.x0; g.y = g.y0;
      }
      const d = tangentDelta(g.x, g.y, p.clientX, p.clientY);
      g.x = p.clientX; g.y = p.clientY;
      g.phi += d;
      const t = p.timeStamp || performance.now();
      g.samples.push([t, g.phi]);
      while (g.samples.length > 2 && t - g.samples[0][0] > 160) g.samples.shift();
    }
    if (!g.engaged) return;
    const now = performance.now();
    g.speed = velocity(g.samples, now);
    const beyond = g.phi < -2 || g.phi > MAX + 2;
    if (beyond && !endBuzzed) { endBuzzed = true; feel?.stop(g.type, g.x); }
    else if (!beyond && g.phi > 0 && g.phi < MAX) endBuzzed = false;
    theta = shape(g.phi);
    grip(g.x, g.y);
    wake();
  }
  function abandon() {
    if (!gesture) return;
    clearTimeout(gesture.hold);
    gesture = null;
    dial.classList.remove('is-pressed', 'is-dragging');
    letGo();
  }
  function onUp(event) {
    const g = gesture;
    if (!g || event.pointerId !== g.id) return;
    clearTimeout(g.hold);
    gesture = null;
    dial.classList.remove('is-pressed', 'is-dragging');
    letGo();
    try { wheel.releasePointerCapture?.(g.id); } catch (error) { /* fine */ }
    if (!g.engaged) {
      // On the iPhone switch no click reaches the knob or the links: the tap
      // is acted on here (the switch has already ticked under the finger).
      if (g.bloomed && event.type === 'pointerup') markUsed();
      if (g.viaSwitch) {
        // No knob click follows a touch on the switch: nothing to suppress,
        // except a stray click iOS might still aim at what lies beneath.
        suppressClick = !g.grabbed && event.type === 'pointerup';
        if (suppressClick) setTimeout(() => { suppressClick = false; }, 450);
        touchIdle();
        return;
      }
      if (g.bloomed || g.grabbed) touchIdle();
      else if (!g.onKnob && g.onLabel < 0 && g.type !== 'mouse') touchIdle();
      return; // a mouse click, or a tap on a chapter: the click that follows acts
    }
    suppressClick = true;
    setTimeout(() => { suppressClick = false; }, 400);
    if (event.type === 'pointercancel') {
      seatTo(Math.round(clamp(theta, 0, MAX) / STEP));
      page = 'none';
      flying = false;
      showPreview(false);
      if (g.type !== 'mouse') touchIdle();
      return;
    }
    release(velocity(g.samples, performance.now()), g.type);
    if (g.type !== 'mouse') touchIdle();
  }
  function release(w, type) {
    const u = clamp(theta, 0, MAX) / STEP;
    let k;
    if (Math.abs(w) < FLING_MIN) {
      k = Math.round(u);
      const n = Math.floor(u), frac = u - n;
      if (Math.abs(w) >= 15) {
        if (w > 0 && frac > 0.3) k = n + 1;
        if (w < 0 && frac < 0.7) k = n;
      }
    } else {
      k = Math.round((clamp(theta, 0, MAX) + w / FLING_LAMBDA) / STEP);
      k = w > 0 ? Math.max(k, Math.floor(u) + 1) : Math.min(k, Math.ceil(u) - 1);
    }
    k = clamp(k, 0, LAST);
    flying = false;
    showPreview(false);
    seatTo(k, Math.abs(w) >= FLING_MIN ? w : 0);
    commit(k, { source: 'pointer' });
    void type;
  }

  dial.addEventListener('pointerdown', onDown);
  dial.addEventListener('pointermove', onMove);
  dial.addEventListener('pointerup', onUp);
  dial.addEventListener('pointercancel', onUp);
  dial.addEventListener('contextmenu', (event) => event.preventDefault());
  // Scene listeners on window (smoke, stars, the hero's pointer flow) never see a turn.
  ['pointermove', 'touchstart', 'touchmove'].forEach((type) => dial.addEventListener(type, (event) => event.stopPropagation(), { passive: true }));
  // Once a thumb has grabbed the dial, the page must not pan underneath it.
  [knob, wheel].forEach((el) => el.addEventListener('touchmove', (event) => {
    if (gesture && (gesture.engaged || gesture.grabbed) && event.cancelable) event.preventDefault();
  }, { passive: false }));

  /* ---- clicks: the knob, and the chapter links ---- */
  knob.addEventListener('click', (event) => {
    if (suppressClick) { suppressClick = false; return; }
    // The touch that opened it already did its work.
    if (performance.now() - touchOpenedAt < 800) return;
    if (!usable()) return;
    if (event.detail === 0) {
      // Keyboard: open and put focus on the current chapter.
      if (!open) hand = null;
      bloom('key');
      labels[clamp(current, 0, LAST)]?.focus({ preventScroll: true });
      return;
    }
    // (older Safaris don't say what clicked: then it is the hand that opened it)
    if (finePointer.matches || (event.pointerType || hand) === 'mouse') {
      if (open && pinned) { collapse(true); return; }
      const wasOpen = open;
      bloom('click');
      if (!wasOpen) feel?.grab(event.pointerType || 'mouse');
      pinned = true;
      dial.classList.add('is-pinned');
      return;
    }
    toggleFromTap(event.pointerType || 'touch');
  });
  function toggleFromTap(type) {
    if (!usable()) return;
    if (open) { collapse(true); return; }
    bloom('tap');
    markUsed();
    feel?.grab(type);
  }
  labels.forEach((link, k) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (suppressClick) { suppressClick = false; return; }
      previewing = false;
      const source = event.detail === 0 ? 'keyboard' : 'pointer';
      if (source === 'pointer') feel?.grab(event.pointerType || 'mouse');
      go(k, { source });
      if (source === 'pointer') link.blur();
      if (!finePointer.matches && (event.pointerType || hand) !== 'mouse') touchIdle();
    });
    link.addEventListener('focus', () => {
      // Only keyboard focus previews; a click or tap goes straight there.
      if (!usable() || !link.matches(':focus-visible')) return;
      if (!open) { hand = null; bloom('focus'); }
      if (gesture) return;
      // Keyboard preview: the wheel turns to the focused chapter; the page stays.
      if (owner === 'page') theta = thetaPage;
      previewing = true;
      seatTo(k);
      if (previewOn()) { fillPreview(k); showPreview(true); }
    });
  });
  // Arrow keys walk the list; Esc closes.
  dial.addEventListener('keydown', (event) => {
    const onKnobKey = event.target === knob;
    const k = onKnobKey ? clamp(current, 0, LAST) : Number(event.target.dataset?.k ?? current);
    let next = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = k + 1;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = k - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = LAST;
    else if (event.key === 'Escape' && open) {
      event.preventDefault();
      collapse(true);
      knob.focus({ preventScroll: true });
      return;
    }
    if (next === null) return;
    event.preventDefault();
    event.stopPropagation();
    if (onKnobKey && !open) { hand = null; bloom('key'); }
    labels[clamp(next, 0, LAST)].focus({ preventScroll: true });
  });
  dial.addEventListener('focusout', (event) => {
    if (dial.contains(event.relatedTarget)) return;
    previewing = false;
    showPreview(false);
    setTimeout(() => { if (!dial.contains(document.activeElement)) collapse(); }, 0);
  });

  /* ---- hover (mouse) ---- */
  const inside = (el) => !!(el && dial.contains(el) && el.closest('.dial-knob, .dial-wheel, .dial-label, .dial-sound'));
  dial.addEventListener('pointerover', (event) => {
    if (event.pointerType !== 'mouse' || !inside(event.target)) return;
    clearTimeout(leaveTimer);
    if (!open && !hoverTimer) hoverTimer = setTimeout(() => { hoverTimer = 0; if (!open) hand = 'mouse'; bloom('hover'); }, HOVER_INTENT);
  });
  dial.addEventListener('pointerout', (event) => {
    if (event.pointerType !== 'mouse' || inside(event.relatedTarget)) return;
    clearTimeout(hoverTimer);
    hoverTimer = 0;
    if (open && !pinned) leaveTimer = setTimeout(() => collapse(), LEAVE_COLLAPSE);
  });

  /* ---- the mouse wheel, over the open dial ---- */
  function wheelStep(dir) {
    const base = wheelPending ?? (owner === 'page' ? Math.round(thetaPage / STEP) : Math.round(clamp(theta, 0, MAX) / STEP));
    wheelPending = clamp(base + dir, 0, LAST);
    if (owner === 'page') theta = thetaPage;
    seatTo(wheelPending);
    if (previewOn()) { fillPreview(wheelPending); showPreview(true); }
    clearTimeout(wheelTimer);
    wheelTimer = setTimeout(() => {
      const k = wheelPending;
      wheelPending = null;
      showPreview(false);
      if (k !== null) commit(k, { source: 'pointer' });
    }, 160);
    markUsed();
  }
  dial.addEventListener('wheel', (event) => {
    if (!open || event.ctrlKey || !usable()) return;
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    event.preventDefault();
    event.stopPropagation();
    const dy = event.deltaY * (event.deltaMode === 1 ? 33 : event.deltaMode === 2 ? innerHeight : 1);
    const now = performance.now();
    clearTimeout(leaveTimer);
    if (event.deltaMode !== 0 || Math.abs(dy) >= 50) {
      if (now - wheelLastStep < 70) return;
      wheelLastStep = now;
      wheelStep(Math.sign(dy));
      return;
    }
    if (now - wheelLastEvent > 220) wheelAcc = 0;
    wheelLastEvent = now;
    wheelAcc += dy;
    if (Math.abs(wheelAcc) >= 80 && now - wheelLastStep >= 180) {
      wheelLastStep = now;
      wheelStep(Math.sign(wheelAcc));
      wheelAcc = 0;
    }
  }, { passive: false });

  /* ---- arrival, first visit, and the coach ---- */
  /* ---- a first visit: a quiet jewel until the story has been seen ----
   * The first time through, the scenes play without a control in the
   * corner: the dial waits as a small lit jewel, still there to touch. On
   * reaching the last chapter it arrives: it grows to full size, its needle
   * sweeps the whole scale and back like a gauge at start-up, and a hint
   * says it can take you anywhere now. Using it before then simply wakes it. */
  const DONE_KEY = 'rm.dial.v2.done', USED_KEY = 'rm.dial.v2.used';
  let firstVisit = !store.get(DONE_KEY) && !store.get(USED_KEY);
  function markUsed() {
    store.set(USED_KEY, '1');
    hideCoach();
    if (firstVisit) { firstVisit = false; tuck.setQuiet(false); }
  }
  function finishStory() {
    firstVisit = false;
    store.set(DONE_KEY, '1');
    tuck.setQuiet(false);
    if (reduce.matches) return;
    setTimeout(ignition, 450);
    showCoach('Turn to revisit', 1900);
  }
  let coachTimer = 0;
  function showCoach(text, delay) {
    if (!coach) return;
    clearTimeout(coachTimer);
    const wait = () => {
      if (open || !usable() || gesture) return;
      // Not over content.
      if (tuck.on) { coachTimer = setTimeout(wait, 400); return; }
      coach.textContent = text;
      coach.hidden = false;
      void coach.offsetWidth;
      coach.classList.add('is-on');
      coachTimer = setTimeout(hideCoach, 5000);
    };
    coachTimer = setTimeout(wait, delay);
  }
  function hideCoach() {
    clearTimeout(coachTimer);
    if (!coach || coach.hidden) return;
    coach.classList.remove('is-on');
    setTimeout(() => { coach.hidden = true; }, 300);
  }
  // The ignition sweep: the needle sweeps the whole scale and returns, like
  // a gauge at start-up, so the knob reads as something that turns.
  function ignition() {
    if (reduce.matches || motion !== 'idle' || open) return;
    motion = 'sweep';
    const t0 = performance.now();
    const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    const back = MAX + 12;
    const step = (now) => {
      if (motion !== 'sweep') return;
      const t = now - t0;
      let a;
      if (t < 650) a = -12 + (back + 12) * ease(t / 650);
      else if (t < 730) a = back;
      else if (t < 1250) a = back + (thetaPage - back) * ease((t - 730) / 520);
      else { motion = 'idle'; rotorShown = NaN; render(); return; }
      rotorShown = NaN;
      knobRotor.style.transform = `rotate(${(-135 + 3 * a).toFixed(2)}deg)`;
      bezelTicks.forEach((tick, i) => tick.classList.toggle('is-lit', t < 1250 && a >= i * STEP - 2));
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    setTimeout(() => bezelTicks.forEach((tick) => tick.classList.remove('is-lit')), 1400);
  }

  /* ---- showing the dial once the opening has played ---- */
  function show() {
    if (shown) return;
    shown = true;
    landDirty = true;
    syncFromPage(pageY());
    tuck.setQuiet(firstVisit);
    dial.classList.add('is-shown');
    tuck.check();
  }
  const t0 = performance.now();
  (function waitForIntro() {
    const intro = window.HeroIntroState;
    if (reduce.matches || !intro || intro.completed || intro.fallback || window.HeroStartupExpired || performance.now() - t0 > 4000) { show(); return; }
    setTimeout(waitForIntro, 150);
  })();
  window.addEventListener('herointrotimeout', show, { once: true });

  /* ---- the works player, refreshes, resizes, and hashes ---- */
  // The works player and the court (js/court.js) cover the page; the dial
  // rests inert until neither does.
  const covers = new Set();
  const onCover = (event) => {
    if (event.detail?.open) covers.add(event.type); else covers.delete(event.type);
    const isOpen = covers.size > 0;
    if (isOpen === dial.inert) return;
    dial.inert = isOpen;
    if (isOpen) {
      abandon();
      collapse(true);
      cancelCut();
      page = 'none';
      motion = 'idle';
      owner = 'page';
    } else {
      landDirty = true;
      tuck.reset();
      syncFromPage(pageY());
    }
  };
  window.addEventListener('worksplayer', onCover);
  window.addEventListener('courtopen', onCover);
  /* ---- keeping the visitor's place ----
   * Every chapter is so many screens long, so turning a phone or tablet, a
   * split view or a dragged window edge makes the page longer or shorter, and
   * the same number of pixels down is then another chapter. So the place is
   * remembered as a chapter and a moment of it, and the page is put back
   * there in the frame the new size is first drawn, and again after every
   * refresh for a second (a turn can report its new size in steps). A visitor
   * who scrolls meanwhile is let go at once. */
  place = (() => {
    const frameEl = document.querySelector('.chapter-zoom-bg');
    const chapters = SECTIONS.map((id) => document.getElementById(id || 'hero'));
    // Chapters that flow as an ordinary page (phones, short windows) keep the
    // block that is in the middle of the screen; the numbers are the same
    // moments on the chapter's timeline where it is a scene.
    const BLOCKS = [[], [], [], [],
      [[0.1, '.slate'], [0.5, '.shelf-cards']],
      [[0.1, '.slate'], [0.4, '.degree-title'], [0.75, '.credential-strip']], [],
      [[0.45, '.finale-title'], [0.8, '.reach']]];
    let map = null, dirty = true, size = '', fresh = '', held = null;
    let raf = 0, timer = 0, check = 0, letGoAt = 0, cost = 0, ranAt = 0;
    // The small viewport (--stage-h) and the layout: a phone's toolbars and a
    // pinch zoom change neither, and so leave the page alone.
    const sizeKey = () => `${root.clientWidth} ${frameEl?.clientHeight || innerHeight} ${compact.matches}`;
    // Layout only: the chapters' own transforms are left out.
    const topOf = (el) => { let y = 0; for (let n = el; n; n = n.offsetParent) y += n.offsetTop; return y; };
    function measureMap() {
      const h = frameEl?.clientHeight || innerHeight;
      const max = Math.max(0, root.scrollHeight - innerHeight);
      const list = chapters.map((el, k) => {
        if (!el) return null;
        const stage = el.querySelector('.story-stage, .chapter-zoom-bg');
        const run = stage && getComputedStyle(stage).position === 'sticky' ? el.offsetHeight - stage.clientHeight : 0;
        return { el, k, top: topOf(el), run, scene: run > 1 };
      }).filter(Boolean);
      list.forEach((c, i) => {
        const before = list[i - 1];
        c.start = !before ? 0 : c.scene ? c.top : before.scene ? before.top + before.run : c.top - h / 2;
      });
      list.forEach((c, i) => {
        const end = c.scene ? c.top + c.run : list[i + 1]?.start ?? max;
        c.knots = [[0, c.start]];
        if (!c.scene) {
          for (const [t, selector] of BLOCKS[c.k]) {
            const el = c.el.querySelector(selector);
            if (!el?.offsetHeight) continue;
            const y = topOf(el) + el.offsetHeight / 2 - h / 2;
            // (the shelf stands still over half its scene: a small stretch of the page)
            if (selector === '.shelf-cards') c.knots.push([0.42, y - h * 0.06], [0.9, y + h * 0.06]);
            else c.knots.push([t, y]);
          }
        }
        c.knots.push([1, Math.max(end, c.start + 1)]);
        for (let j = 1; j < c.knots.length; j += 1) {
          c.knots[j][1] = Math.max(c.knots[j - 1][1] + 1, Math.min(c.knots[j][1], c.knots[c.knots.length - 1][1]));
        }
      });
      map = list;
      dirty = false;
    }
    const along = (knots, v, a, b) => {
      let j = 1;
      while (j < knots.length - 1 && v > knots[j][a]) j += 1;
      const p = knots[j - 1], q = knots[j];
      return p[b] + (q[b] - p[b]) * clamp((v - p[a]) / (q[a] - p[a]), 0, 1);
    };
    function placeOf(y) {
      let c = map[0];
      for (const next of map) if (y >= next.start - 1) c = next;
      const p = along(c.knots, y, 1, 0);
      const range = c.scene && c.el._sceneRange;
      return { k: c.k, t: range?._remap ? range._remap(p) : p };
    }
    function yOf({ k, t }) {
      const c = map.find((item) => item.k === k);
      const range = c.scene && c.el._sceneRange;
      return along(c.knots, range?._unmap ? range._unmap(t) : t, 0, 1);
    }
    function putBack() {
      measureMap();
      const y = Math.round(clamp(yOf(held), 0, Math.max(0, root.scrollHeight - innerHeight)));
      if (Math.abs(window.scrollY - y) > 1) window.scrollTo({ top: y, behavior: 'instant' });
      rawY = y;
    }
    function drop() { held = null; pendingAfterRefresh = null; clearTimeout(check); clearTimeout(letGoAt); }
    // The scenes are measured again straight away rather than a moment later,
    // so no frame shows them at another chapter's place. While a window edge
    // is being dragged, a slow machine does it every few frames.
    function remeasure() {
      raf = timer = 0;
      if (fresh === size || !window.SceneKit) return;
      const t0 = performance.now();
      ScrollTrigger.refresh();
      ranAt = performance.now();
      cost = ranAt - t0;
    }
    function askRemeasure() {
      if (!window.SceneKit || raf || timer) return;
      const wait = ranAt + cost * 3 - performance.now();
      if (wait > 0) timer = setTimeout(() => { timer = 0; raf = requestAnimationFrame(remeasure); }, wait);
      else raf = requestAnimationFrame(remeasure);
    }
    function resized() {
      const now = sizeKey();
      if (now === size) return;
      const first = !size;
      size = now;
      dirty = true;
      // (at the top there is nothing to keep)
      if (first || !map || window.OpeningActive) return;
      // A dial on its way to a chapter carries on to it after the refresh,
      // even if it arrives there, by the old measurements, before that.
      if (travelling()) {
        if (window.SceneKit) pendingAfterRefresh = goalK;
        askRemeasure();
        return;
      }
      if (rawY < 1) return;
      if (!held) held = placeOf(rawY);
      putBack();
      askRemeasure();
      // A browser may still move the page itself as a turn ends.
      clearTimeout(check);
      check = setTimeout(() => { if (held) { putBack(); window.SceneKit?.settle?.(); } }, 450);
      clearTimeout(letGoAt);
      letGoAt = setTimeout(drop, 1000);
    }
    ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach((type) => window.addEventListener(type, () => { if (held || pendingAfterRefresh !== null) drop(); }, { passive: true, capture: true }));
    // Late fonts and pictures move the flowing chapters.
    let later = 0;
    const seen = () => { if (dirty && !held) measureMap(); };
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => { dirty = true; clearTimeout(later); later = setTimeout(seen, 400); }).observe(document.body);
    size = sizeKey();
    return {
      resized, drop, seen,
      refreshed() {
        fresh = size;
        dirty = true;
        if (!held) return;
        putBack();
        window.SceneKit?.settle?.();
      },
      get held() { return held; },
      at: () => { if (dirty || !map) measureMap(); return placeOf(window.scrollY); },
    };
  })();

  let tuckWidth = innerWidth;
  function invalidate() {
    landDirty = true;
    rotorShown = NaN;
    // Phone toolbars resize the height constantly; only a new width re-flows text.
    if (innerWidth !== tuckWidth) { tuckWidth = innerWidth; tuck.reset(); }
    labels.forEach((link) => { link._w = 0; });
    if (open) collapse(true);
  }
  if (typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.addEventListener('refreshInit', () => {
      if (travelling()) { pendingAfterRefresh = goalK; cancelCut(); page = 'none'; }
      invalidate();
    });
    ScrollTrigger.addEventListener('refresh', () => {
      landDirty = true;
      if (pendingAfterRefresh !== null) {
        const k = pendingAfterRefresh;
        pendingAfterRefresh = null;
        commit(k, { source: 'pointer', cut: true });
        return;
      }
      place.refreshed();
      if (shown && owner === 'page') syncFromPage(pageY());
    });
  }
  window.addEventListener('resize', () => {
    invalidate();
    place.resized();
    if (shown && owner === 'page') syncFromPage(place.held ? rawY : pageY());
  }, { passive: true });
  window.addEventListener('load', () => { landDirty = true; }, { once: true });
  document.fonts?.ready.then(() => { landDirty = true; tuck.reset(); });

  // Every visit opens on the intro: index.html clears a chapter left in the
  // address. Should a browser refuse that, the page still starts at the top.
  window.addEventListener('load', () => {
    if (HASHES.indexOf(location.hash.slice(1)) > 0 && !userScrolled) window.scrollTo(0, 0);
  }, { once: true });
  window.addEventListener('hashchange', () => {
    const k = HASHES.indexOf(location.hash.slice(1));
    if (k >= 0) go(k, { source: 'hash', cut: true });
  });

  // Headings receive focus after a keyboard journey.
  HEADINGS.forEach((selector) => {
    const heading = document.querySelector(selector);
    if (heading && !heading.hasAttribute('tabindex')) heading.tabIndex = -1;
  });

  labels.forEach((link) => { link.tabIndex = -1; });
  dial.classList.add('is-ready');
  if (reduce.matches) dial.classList.add('is-still');

  window.SiteDial = {
    go: (k, opts) => go(k, opts),
    goToHash(hash, opts = {}) {
      const k = HASHES.indexOf(String(hash).replace(/^#/, ''));
      if (k < 0) return false;
      if (!usable()) {
        landDirty = true;
        window.scrollTo(0, landings()[k]);
        return true;
      }
      go(k, opts);
      return true;
    },
    landingY: (k) => landings()[clamp(k, 0, LAST)],
    open: () => bloom('api'),
    close: () => collapse(true),
    get index() { return current; },
    get state() { return { open, motion, owner, page, theta, thetaPage, current, flying, tucked: tuck.on, seen: seenSpan.map(Number).join('') }; },
  };
})();
