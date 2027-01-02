/* The star dust which carries the visitor from the lab to the three games, on to my degree and to the headset.
 *
 * One clock, state.at (js/story.js): 0 the ring's mouth, 1 2 3 the games' pictures, 4 the sunbeam, 5 the headset; whole
 * numbers are rests. It is always the same dust. A picture is a real, sharp picture while it stands; it comes apart
 * into its grains, they glide along a ribbon and gather into the next (shaders.js has the ways).
 * Two draw calls on a transparent canvas; nothing is written for a picture but a few numbers. */
import { POINTS, GRAIN, QUADS, PICTURE } from './shaders.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const dice = (seed) => () => { seed = (seed + 0x6D2B79F5) | 0; let v = Math.imul(seed ^ (seed >>> 15), 1 | seed); v = (v + Math.imul(v ^ (v >>> 7), 61 | v)) ^ v; return ((v ^ (v >>> 14)) >>> 0) / 4294967296; };

const STARS = 700, MOTES = 2000;        // the loose stars; the grains which are seen in the sunbeam
const MOST = 5.4e6;                     // the largest canvas, in pixels
const TOP = [0, 0, 24];                 // how far down each picture is cut, of its 1000 rows
const PICTURES = 0, MOUTH = 1, BEAM = 2, HEAD = 3;
/* The five passages. `when`: the first and last grain leave, the first and last arrive. The ribbon, in halves of a picture's
 * width: the way it leads, its length and width, how far it swings and is deep, its twist and how fast that travels. */
export const WAYS = [
  { a: MOUTH, b: PICTURES, when: [-0.10, 0.26, 0.70, 0.988], order: 0, ribbon: [0.66, -0.75, 1.75, 0.60], bend: [0.30, 0.60, 2.5, 3.0] },
  { a: PICTURES, b: PICTURES, when: [0.05, 0.34, 0.69, 0.985], order: 0, ribbon: [0.66, -0.75, 1.75, 0.60], bend: [0.30, 0.60, 2.5, 3.0] },
  { a: PICTURES, b: PICTURES, when: [0.05, 0.34, 0.69, 0.985], order: 1, ribbon: [-0.66, -0.75, 1.75, 0.60], bend: [-0.30, 0.60, -2.5, -3.0] },
  { a: PICTURES, b: BEAM, when: [0.05, 0.31, 0.53, 0.86], flow: 0.08, order: 0, ribbon: [0.66, -0.75, 1.75, 0.60], bend: [0.30, 0.60, 2.5, 3.0], gold: [0, 1] },
  { a: BEAM, b: HEAD, when: [0, 0.24, 0.60, 0.92], flow: 0.08, order: 1, ribbon: [-0.30, -0.95, 1.5, 0.45], bend: [-0.30, 0.50, -2.3, -2.6], gold: [1, 0] },
  // (and the last one on an upright screen, where the headset is below the sun, not beside it)
  { a: BEAM, b: HEAD, when: [0, 0.24, 0.60, 0.92], flow: 0.08, order: 0, ribbon: [0.66, -0.75, 1.6, 0.50], bend: [0.30, 0.50, 2.5, 3.0], gold: [1, 0] },
];

export function startDust({ canvas, state, pictures, pause = () => Promise.resolve(), onLost, onFound }) {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  if (!gl) throw new Error('WebGL 2 unavailable');
  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  const side = Math.max(innerWidth, innerHeight) > 900 && Math.min(innerWidth, innerHeight) > 500 ? 240 : 200, GRAINS = side * side;
  let disposed = false, made = null;    // (all that is lost with the graphics)

  async function build(vertex, fragment) {
    const program = gl.createProgram();
    for (const [type, text] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(program, s); gl.deleteShader(s);
    }
    gl.linkProgram(program);
    if (parallel) while (!gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR) && !gl.isContextLost()) await new Promise((r) => setTimeout(r, 12));
    else await pause();
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getAttachedShaders(program)?.map((s) => gl.getShaderInfoLog(s)).join('') || gl.getProgramInfoLog(program) || 'program');
    const known = {};
    return { program, at: (name) => (known[name] ??= gl.getUniformLocation(program, name)) };
  }

  /* ---- the grains: each has a cell of the pictures, moved a little so that no grid is seen, and its place in the
     two orders in which the front comes over a picture: from the upper right, or from the upper left ---- */
  let plan = null;
  async function grains() {
    const random = dice(41), lattice = Float32Array.from({ length: 4096 }, random), cells = new Uint8Array(GRAINS * 4), list = new Uint32Array(GRAINS);
    const noise = (x, y) => {
      const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), at = (a, b) => lattice[(b & 63) * 64 + (a & 63)];
      return mix(mix(at(i, j), at(i + 1, j), u), mix(at(i, j + 1), at(i + 1, j + 1), u), v) - 0.5;
    };
    for (let y = 0, i = 0; y < side; y++) {
      for (let x = 0; x < side; x++, i++) {
        const u = (x + 0.5) / side, v = (y + 0.5) / side, soft = (random() + random() - 1) * 0.10;
        const order = (x, n) => 255 * clamp(mix(0.13, 0.87, 0.5 - (x * 0.60 - (v * 2 - 1) * 0.80) / 2.8) + noise(u * 3.2 + n, v * 3.2 + 9) * 0.42 + noise(u * 9 + 30, v * 9 + n) * 0.16 + soft);
        cells[i * 4] = order(u * 2 - 1, 3); cells[i * 4 + 1] = order(1 - u * 2, 43); cells[i * 4 + 2] = random() * 255; cells[i * 4 + 3] = random() * 255;
        list[i] = i;
      }
      if (y % 64 === 63) await pause();
    }
    for (let i = GRAINS - 1; i > 0; i--) { const j = (random() * (i + 1)) | 0, was = list[i]; list[i] = list[j]; list[j] = was; }
    const points = new ArrayBuffer((STARS + GRAINS) * 12), wide = new Uint16Array(points), small = new Uint8Array(points);
    for (let k = 0; k < STARS + GRAINS; k++) {
      const i = k < STARS ? -1 : list[k - STARS], at = (n, d) => (n + 0.5 + (cells[i * 4 + d] / 255 - 0.5) * 0.9) / side;
      wide[k * 6] = (i < 0 ? random() : at(i % side, 2)) * 65535; wide[k * 6 + 1] = (i < 0 ? random() : at((i / side) | 0, 3)) * 65535;
      wide[k * 6 + 2] = random() * 65535; wide[k * 6 + 3] = random() * 65535;
      if (i >= 0) { small[k * 12 + 8] = cells[i * 4]; small[k * 12 + 9] = cells[i * 4 + 1]; }
      small[k * 12 + 10] = random() * 255; small[k * 12 + 11] = random() * 255;
    }
    return { cells, points, wide, heads: new Float32Array((STARS + GRAINS) * 3) };
  }
  const fetched = pictures.map((url) => window.Line.picture(url, { at: 4, ahead: 2.2 }));

  async function make() {
    plan ||= await grains();
    const images = await Promise.all(fetched); await pause();
    const points = await build(POINTS, GRAIN), quads = await build(QUADS, PICTURE);
    if (disposed || gl.isContextLost()) return;
    const texture = (levels, w, h) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, levels, gl.RGBA8, w, h); for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, wrap, gl.CLAMP_TO_EDGE); return t; };
    gl.activeTexture(gl.TEXTURE0);
    const cells = texture(1, side, side); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, side, side, gl.RGBA, gl.UNSIGNED_BYTE, plan.cells);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    // (the games' pictures: they go up when they are wanted, and again each time: js/keeper.js)
    const pics = images.map((image) => ({
      image, w: image.naturalWidth, h: image.naturalHeight, t: null,
      up() {
        if (this.t) return;
        gl.activeTexture(gl.TEXTURE0);
        this.t = texture(Math.floor(Math.log2(Math.max(this.w, this.h))) + 1, this.w, this.h);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, image); gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      },
      down() { gl.deleteTexture(this.t); this.t = null; },
    }));
    const vertices = gl.createVertexArray(), heads = gl.createBuffer(); gl.bindVertexArray(vertices);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, plan.points, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.UNSIGNED_SHORT, true, 12, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.UNSIGNED_BYTE, true, 12, 8);
    gl.bindBuffer(gl.ARRAY_BUFFER, heads); gl.bufferData(gl.ARRAY_BUFFER, plan.heads.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 0, 0);
    for (const u of [points, quads]) { gl.useProgram(u.program); gl.uniform1i(u.at('uPicA'), 0); gl.uniform1i(u.at('uPicB'), 1); gl.uniform1i(u.at('uCells'), 2); gl.uniform1f(u.at('uSide'), side); }
    made = { points, quads, both: [quads, points], cells, pics, vertices, heads, none: gl.createVertexArray() };
    headsOf = null; told.fill(NaN);
    await pause(); warm();
  }

  /* ---- where the grains land on the headset: neighbours stay neighbours. Its points are put into columns, each of them
     sorted by height; a grain takes the point as far across and as far down as its own cell is ---- */
  let headsOf = null, headsFor = 0; const headBox = [0, 0, 0, 0];
  let moves = null;
  function settle(head, when, softly) {
    const was = softly ? { heads: plan.heads.slice(), box: headBox.slice(), t: 0 } : null;
    headsOf = head; headsFor = W * 1e4 + H;
    const n = head.length >> 1, order = Array.from({ length: n }, (_, i) => i).sort((a, b) => head[a * 2] - head[b * 2]), rows = Math.max(1, Math.round(Math.sqrt(n * 0.6))), columns = Math.ceil(n / rows);
    for (let c = 0; c < columns; c++) order.splice(c * rows, rows, ...order.slice(c * rows, (c + 1) * rows).sort((a, b) => head[a * 2 + 1] - head[b * 2 + 1]));
    // (how far apart they are, mostly: a grain may land anywhere between two neighbours, but not across an opening; and the
    // closer together they are, as along the edges, the closer it keeps to them)
    const gap = Float32Array.from({ length: n - 1 }, (_, i) => Math.hypot(head[order[i + 1] * 2] - head[order[i] * 2], head[order[i + 1] * 2 + 1] - head[order[i] * 2 + 1])).sort()[n >> 1];
    const { wide, heads } = plan, timed = when?.length === n && when[n - 1] > when[0];
    headBox.fill(0); headBox[0] = headBox[1] = 1e9;
    for (let i = 0; i < n; i++) { const x = head[i * 2], y = head[i * 2 + 1]; if (x < headBox[0]) headBox[0] = x; if (y < headBox[1]) headBox[1] = y; if (x > headBox[2]) headBox[2] = x; if (y > headBox[3]) headBox[3] = y; }
    for (let k = STARS; k < STARS + GRAINS; k++) {
      const c = Math.min(columns - 1, Math.floor((wide[k * 6] / 65536) * columns)), high = Math.min(rows, n - c * rows), down = (wide[k * 6 + 1] / 65536) * high, r = Math.min(high - 1, Math.floor(down));
      const i = order[c * rows + r], j = order[c * rows + Math.min(high - 1, r + 1)], x = head[i * 2], y = head[i * 2 + 1], dx = head[j * 2] - x, dy = head[j * 2 + 1] - y, apart = Math.hypot(dx, dy);
      const on = apart < gap * 2.2 ? down - r : 0, turn = (wide[k * 6 + 2] / 65535) * 6.2832, off = Math.sqrt(wide[k * 6 + 3] / 65535) * 0.85 * Math.min(apart || gap, gap);
      heads[k * 3] = x + dx * on - W / 2 + Math.cos(turn) * off; heads[k * 3 + 1] = y + dy * on - H / 2 + Math.sin(turn) * off;
      heads[k * 3 + 2] = timed ? (when[i] - when[0]) / (when[n - 1] - when[0]) : i / n;
    }
    moves = was && { ...was, heads2: heads.slice(), box2: headBox.slice() };
    if (!moves) tell();
  }
  function tell() { gl.bindBuffer(gl.ARRAY_BUFFER, made.heads); gl.bufferSubData(gl.ARRAY_BUFFER, 0, plan.heads); }
  // (the headset was made while the dust was waiting for it: a second in which the cloud becomes it)
  function move(dt) {
    const m = moves, { heads } = plan; m.t = Math.min(1, m.t + dt / 0.9); const e = smooth(0, 1, m.t);
    for (let i = STARS * 3; i < heads.length; i++) heads[i] = m.heads[i] + (m.heads2[i] - m.heads[i]) * e;
    for (let i = 0; i < 4; i++) headBox[i] = mix(m.box[i], m.box2[i], e);
    if (m.t === 1) moves = null;
    tell();
  }

  // where the headset will be, as long as it isn't made yet (or can't be): a cloud of its size
  let guess = null, guessFor = 0;
  function somewhere() {
    if (guess && guessFor === W * 1e4 + H) return guess;
    const n = 600, tall = W < H, x = W * (tall ? 0.47 : 0.685), y = H * (tall ? 0.76 : 0.51), wide = tall ? W * 0.42 : Math.min(W * 0.2, H * 0.34), high = wide * (tall ? 0.72 : 0.62);
    guessFor = W * 1e4 + H; guess = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) { const r = Math.sqrt((i + 0.5) / n); guess[i * 2] = x + Math.cos(i * 2.39996) * r * wide; guess[i * 2 + 1] = y + Math.sin(i * 2.39996) * r * high; }
    return guess;
  }

  /* ---- a picture of a moment ---- */
  const A = new Float32Array(4), B = new Float32Array(4), cropA = new Float32Array(4), cropB = new Float32Array(4), there = new Float32Array(4), look = new Float32Array(4), mouthAt = { x: 0, y: 0, known: false };
  const put = (to, a, b, c, d) => { to[0] = a; to[1] = b; to[2] = c; to[3] = d; };
  let now = state;
  function place(to, kind, i, scale) {
    if (kind === PICTURES) { const b = now.boxes[i]; put(to, b.x + b.w / 2 - W / 2, b.y + b.h / 2 - H / 2, b.w / 2 * scale, b.h / 2 * scale); }
    else if (kind === MOUTH) put(to, mouthAt.known ? mouthAt.x - W / 2 : 0, mouthAt.known ? mouthAt.y - H / 2 : 0, Math.min(W, 0.66 * H) / 2, Math.min(W, 0.66 * H) / 2);
    else if (kind === BEAM) { const b = now.beam; if (b) put(to, b.x + b.w / 2 - W / 2, b.y + b.h / 2 - H / 2, b.w / 2 * 1.1, b.h / 2 * 1.1); else put(to, 0, -0.16 * H, W * 0.5, H * 0.34); }
    else if (headsOf) put(to, (headBox[0] + headBox[2] - W) / 2, (headBox[1] + headBox[3] - H) / 2, (headBox[2] - headBox[0]) / 2, (headBox[3] - headBox[1]) / 2);
    else put(to, 0, 0.22 * H, W * 0.4, H * 0.2);
  }
  function crop(to, kind, i) {
    if (kind !== PICTURES) { put(to, 0, 0, 1, 1); return; }
    const p = made.pics[i], b = now.boxes[i], high = Math.min(1, (b.h / b.w) * p.w / p.h); put(to, 0, Math.min(TOP[i] / 1000, 1 - high), 1, high);
  }
  const level = (i, dpr) => Math.max(0, Math.log2(made.pics[i].w / (now.boxes[i].w * dpr)) - 0.35), hover = (i) => 1 + 0.10 * (now.hover?.[i] || 0);
  // how long the ribbon is: about as long as its picture's place is from corner to corner, and never over the words, which stand
  // above and below it (upright), or beside it
  const reach = (way, h, long, nx, ny) => way.b === HEAD ? Math.min(long * h, 0.43 * H / Math.abs(ny)) : W < H ? Math.min(long * h, (h + 14) / Math.abs(ny)) : Math.min(long * h, 0.94 * h / Math.abs(nx), 0.40 * H / Math.abs(ny));
  function paint(dpr) {
    const at = clamp(now.at, 0, 5), k = Math.min(4, Math.floor(at)), t = at - k, way = WAYS[k === 4 && W < H ? 5 : k], { when } = way, { both, quads, pics } = made, rest = t === 0 || at === 5;
    if (now.mouth) { mouthAt.x = now.mouth.x; mouthAt.y = now.mouth.y; mouthAt.known = true; }
    const ia = k - 1, ib = k, half = (now.boxes[clamp(k === 0 ? 0 : ia, 0, 2)].w) / 2;
    // (a picture which lets go comes a little nearer, and the next comes from a little farther off)
    place(A, way.a, ia, 1 + 0.02 * smooth(0, 0.5, t)); place(B, way.b, ib, mix(0.965, 1, smooth(0.55, 1, t)));
    crop(cropA, way.a, ia); crop(cropB, way.b, ib);
    const isA = way.a === PICTURES && t < when[1] && now.lifted !== ia, isB = way.b === PICTURES && t > when[2] && now.lifted !== ib;
    put(there, isA ? 1 : 0, t <= when[0] ? 1 : 0, isB || way.b === HEAD ? 1 : 0, t >= when[3] || way.b === HEAD ? 1 : 0);   // (no star shines through the headset)
    put(look, isA ? level(ia, dpr) : 0, isA ? hover(ia) : 1, isB ? level(ib, dpr) : 0, isB ? hover(ib) : 1);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, made.cells);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, pics[clamp(ib, 0, 2)].t || made.cells);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, pics[clamp(ia, 0, 2)].t || made.cells);
    for (const u of both) {
      if (u === quads && !isA && !isB) continue;
      gl.useProgram(u.program);
      gl.uniform4f(u.at('uStage'), W, H, dpr, 1.15 * Math.max(W, H)); gl.uniform4fv(u.at('uA'), A); gl.uniform4fv(u.at('uB'), B);
      gl.uniform4fv(u.at('uCropA'), cropA); gl.uniform4fv(u.at('uCropB'), cropB); gl.uniform4fv(u.at('uThere'), there); gl.uniform4fv(u.at('uWhen'), when);
      gl.uniform3f(u.at('uTell'), t, at * 0.08 + drift * 0.0012, drift); gl.uniform2f(u.at('uOrder'), 1 - way.order, way.order);
      if (u === quads) { gl.uniform4fv(u.at('uLook'), look); gl.bindVertexArray(made.none); gl.drawArrays(gl.TRIANGLES, 0, 12); continue; }
      const r = way.ribbon, d = way.bend, nx = r[0], ny = r[1], wide = r[3], h = half;
      gl.uniform3f(u.at('uGrain'), half * 2 / side, Math.log2(800 / side), clamp((half / 165) ** 0.4, 0.9, 1.3)); gl.uniform2f(u.at('uCount'), STARS, STARS + MOTES); gl.uniform2f(u.at('uKind'), way.a, way.b);
      if (now.mouth && at < 1) gl.uniform3f(u.at('uMouth'), now.mouth.x - W / 2, now.mouth.y - H / 2, now.mouth.r); else gl.uniform3f(u.at('uMouth'), 0, 0, 0);
      gl.uniform4f(u.at('uRibbon'), nx, ny, reach(way, h, r[2], nx, ny), wide * h); const free = way.b >= BEAM ? 1e5 : 1; gl.uniform3f(u.at('uRoom'), W < H ? 1e5 : (h + 0.045 * W) * free, W < H ? (h + 22) * free : 1e5, way.flow ?? 0.36);
      gl.uniform4f(u.at('uBend'), d[0] * h, d[1] * h, d[2], d[3]);
      const b = now.beam, e = b?.slope || 0; if (b) gl.uniform4f(u.at('uBeam'), e, b.y - H / 2 - e * (b.x - W / 2), b.y + b.h - H / 2 - e * W / 2, b.x - W / 2); else gl.uniform4f(u.at('uBeam'), 0, -1e5, 1e5, -1e5);
      // (no stars over the sunny wall, and none left at the headset)
      gl.uniform3f(u.at('uSky'), smooth(0, 0.08, at) * (at < 4 ? smooth(3.45, 3.2, at) : smooth(4.5, 4.65, at) * smooth(5, 4.85, at)), way.gold?.[0] || 0, way.gold?.[1] || 0);
      gl.bindVertexArray(made.vertices);
      // (at a rest all grains are in the picture, or only the motes are seen)
      gl.drawArrays(gl.POINTS, 0, at === 5 ? 0 : !rest ? STARS + GRAINS : k === 4 ? STARS + MOTES : STARS);
    }
  }

  // a graphics card gets ready at the first drawing: not while someone looks (this moment needs both programs)
  function warm() {
    if (!made || gl.isContextLost() || state.shown) return;
    const box = { x: 0, y: 0, w: 10, h: 10 }, size = [W, H];
    now = { at: 1.2, boxes: [box, box, box], lifted: -1 }; W = H = 10; paint(0.1);
    now = state; [W, H] = size; gl.clear(gl.COLOR_BUFFER_BIT);
  }

  /* ---- when to draw: whenever anything has changed; and at a rest, where only the loose stars and the motes still float,
     for some seconds, until they have come to a stop: after that a call costs nothing ---- */
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), told = new Float64Array(40);
  let W = 0, H = 0, drift = 0, last = 0, moved = 0, shown = false, weak = false, toldHead = null;
  let n = 0, other = false;
  const note = (v) => { if (told[n] !== v) { told[n] = v; other = true; } n++; };
  function changed(dpr) {
    n = 0; other = toldHead !== state.head; toldHead = state.head;
    note(state.at); note(W); note(H); note(dpr); note(state.lifted); note(state.mouth ? 1 : 0); note(state.beam ? 1 : 0);
    for (const b of state.boxes) { note(b.x); note(b.y); note(b.w); note(b.h); }
    for (const v of state.hover) note(v);
    if (state.mouth) { note(state.mouth.x); note(state.mouth.y); note(state.mouth.r); }
    if (state.beam) { note(state.beam.x); note(state.beam.y); note(state.beam.w); note(state.beam.h); }
    return other;
  }
  function resize() { W = canvas.clientWidth; H = canvas.clientHeight; }
  const sharp = () => Math.min(devicePixelRatio || 1, weak ? 1.5 : 2, Math.sqrt(MOST / (W * H)));
  function draw(time = performance.now()) {
    if (!made || gl.isContextLost()) return false;
    if (!state.shown) {
      if (shown) { shown = false; told.fill(NaN); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); }
      return false;
    }
    if (!W || !H) resize();
    if (!W || !H || state.boxes.length < 3) return false;
    const two = state.at >= 4 ? [] : [-1, 0].map((i) => made.pics[clamp(Math.floor(state.at) + i, 0, 2)]);   // (from the sun to the headset there is none)
    if (window.Stills?.scene && two.some((pic) => !pic.t)) return false;   // (they are on their way, and the still is seen)
    for (const pic of two) pic.up();   // (they are there: only somebody who jumps here meets this)
    if (!shown || Math.round(state.at) === state.at) weak = Boolean(window.SceneWeak);   // (a slow device: fewer pixels, but never from one picture to the next on the way)
    const dpr = sharp(), [w, h] = size(), fresh = canvas.width !== w || canvas.height !== h;
    const passed = Math.min(50, Math.max(0, time - last));
    if (changed(dpr) || fresh || !shown || moves) moved = time;
    else {
      const still = time - moved, sun = state.at === 4 ? 14000 : 7000, pace = calm.matches ? 0 : 1 - smooth(sun, sun + 7000, still);
      if (!pace || passed < 30) return false;
      drift += passed / 1000 * pace;
    }
    if (moved === time && !calm.matches) drift += passed / 1000;
    if (fresh) { canvas.width = w; canvas.height = h; }
    // (at the rest before that way: it takes a moment. On the way no grain changes its goal at once)
    if (state.at >= 4) {
      const head = state.head?.length ? state.head : somewhere(), anew = headsFor !== W * 1e4 + H || state.at === 4 || !shown;
      if (headsOf !== head || headsFor !== W * 1e4 + H) settle(head, head === state.head ? state.headWhen : null, !anew);
      if (moves) move(passed / 1000);
    }
    last = time; shown = true;
    paint(dpr);
    return true;
  }
  /* ---- what it holds on the graphics card, the games' pictures and a canvas as large as the screen ---- */
  const size = () => { const dpr = sharp(); return [Math.round(W * dpr), Math.round(H * dpr)]; };
  // (of the pictures those which the visitor sees here, or on the next swipe)
  const first = window.Steps ? window.Steps.first('chapter-work') - 1 : 0;
  const needs = (pic, i) => !window.Steps || Math.abs(i + 1 - (window.Steps.goal - first)) < 1.01;
  const cards = {
    full: () => !made || made.pics.every((pic, i) => Boolean(pic.t) === needs(pic, i)),
    any: () => Boolean(made?.pics.some((pic) => pic.t)),
    // (the pictures of this place, or of the way between two: stills.js)
    has: (from, to) => !made || made.pics.every((pic, i) => pic.t || i + 1 < from - first || i + 1 > to - first),
    give() { if (made && !gl.isContextLost()) made.pics.forEach((pic) => pic.down()); },
    async bring(gap) {
      for (const i of [0, 1, 2]) {
        const pic = made?.pics[i]; if (!pic || Boolean(pic.t) === needs(pic, i)) continue;
        if (pic.t) { pic.down(); continue; }
        await pic.image.decode().catch(() => {}); await gap();
        if (!made || gl.isContextLost()) return;
        pic.up(); await gap();
      }
      state.changed?.();
    },
  };
  const veil = {
    full: () => !made || (canvas.width > 1 && (!W || canvas.width === size()[0])),   // (the phone may have been turned over meanwhile)
    any: () => Boolean(made) && canvas.width > 1,
    give() { if (canvas.width > 1) { canvas.width = canvas.height = 1; shown = false; } },
    async bring() {
      resize(); if (!made || state.shown || !W || !H) return;
      [canvas.width, canvas.height] = size(); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    },
  };

  const sized = new ResizeObserver(() => { resize(); });
  sized.observe(canvas);
  canvas.addEventListener('webglcontextlost', (event) => { event.preventDefault(); made = null; if (!disposed) onLost?.(); });
  canvas.addEventListener('webglcontextrestored', () => { if (!disposed) make().then(() => { if (made) onFound?.(); }, () => {}); });
  return {
    ready: make(), draw, resize, cards, veil,
    dispose() { disposed = true; made = null; sized.disconnect(); canvas.width = canvas.height = 1; gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}
