/* Chapter 01 -> 02 · from the BMW to the Bosch display in one camera move.
 *
 * The car of the photograph, in 3D. The camera starts exactly where the BMW photograph was
 * taken from, goes round the car's left side in the dark, enters through the rear side window
 * and comes forward between the seats to where the cockpit photograph was taken from. Both
 * photographs' cameras were solved from their own features (headlamp rings and emblem; wheel,
 * instruments and display), so each photo and the 3D car lie on top of each other when one
 * gives way to the other (js/bmw/boot.js does the fades).
 *
 * Everything is a function of one number, 0..1, so scrolling back runs the move in reverse.
 * The car: "BMW M4 f82" by Black Snow, CC BY 4.0 (js/bmw/build-car.mjs).
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// The photographs' cameras. f, cx and cy are in widths of the photograph.
const facing = (x, y, z, yaw, pitch, far) => ({
  at: V(x, y, z),
  to: V(x + Math.sin(yaw) * Math.cos(pitch) * far, y + Math.sin(pitch) * far, z + Math.cos(yaw) * Math.cos(pitch) * far),
});
const FRONT = { ...facing(0.16483, 0.72141, 5.80415, 3.17323, -0.03225, 4), f: 2.08608, cx: 0.49992, cy: 0.96024 };
const COCKPIT = { ...facing(-0.04259, 1.03681, -0.82821, 0.05873, -0.02733, 1.27), f: 1.09936, cx: 0.50459, cy: 0.83917 };
const SEAT = 0.66;   // how tall the front seats are left
// The display's glass on the cockpit photograph (as in js/chapters.js), 941 wide.
const GLASS = [[371, 722], [668, 722], [683, 889], [359, 889]];

// The way round: [time, camera, what it looks at]. x is the car's left, z its front.
const KEYS = [
  [0.0, FRONT.at, FRONT.to],
  [0.085, V(0.19, 0.722, 5.785), V(0.035, 0.6, 1.8)],
  [0.32, V(2.75, 0.92, 4.3), V(0.1, 0.62, 0.85)],
  [0.5, V(3.75, 1.08, 1.0), V(0.0, 0.7, -0.05)],
  [0.64, V(2.7, 1.2, -1.45), V(0.0, 0.92, 0.0)],
  [0.755, V(0.95, 1.2, -1.2), V(-0.04, 1.02, 0.42)],
  [0.835, V(0.1, 1.09, -0.98), V(-0.03, 1.0, 0.44)],
  [0.905, COCKPIT.at, COCKPIT.to],
  [1.0, COCKPIT.at, COCKPIT.to],
];

// A cubic through the keys, even in time: no stop at any of them but the ends.
function track(column) {
  const n = KEYS.length, t = KEYS.map((k) => k[0]), p = KEYS.map((k) => k[column]);
  const m = p.map((_, i) => {
    if (i === 0 || i >= n - 2) return V(0, 0, 0);
    const a = t[i] - t[i - 1], b = t[i + 1] - t[i];
    const l = p[i].clone().sub(p[i - 1]).divideScalar(a), r = p[i + 1].clone().sub(p[i]).divideScalar(b);
    return l.multiplyScalar(b / (a + b)).add(r.multiplyScalar(a / (a + b)));
  });
  return (time, out) => {
    let i = 0;
    while (i < n - 2 && time > t[i + 1]) i++;
    const h = t[i + 1] - t[i], s = clamp((time - t[i]) / h), s2 = s * s, s3 = s2 * s;
    return out.set(0, 0, 0).addScaledVector(p[i], 2 * s3 - 3 * s2 + 1).addScaledVector(m[i], (s3 - 2 * s2 + s) * h)
      .addScaledVector(p[i + 1], 3 * s2 - 2 * s3).addScaledVector(m[i + 1], (s3 - s2) * h);
  };
}
const cameraAt = track(1), lookAt = track(2);

/* the studio: darkness with a few long lights, which slide along the bodywork as the camera goes */
function studio(renderer) {
  const room = new THREE.Scene();
  const light = (w, h, x, y, z, power, color = 0xdfe9ff) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m);
  };
  light(0.7, 11, 2.6, 5, 0, 9);
  light(0.35, 9, -3.4, 4.6, 0, 5);
  light(9, 0.3, 7, 1.5, 0, 4.5, 0xa9cfff);
  light(5, 0.35, 0, 2.6, -7, 5);
  light(2.4, 0.22, 2.2, 2.2, 7, 3, 0xa9cfff);
  const pm = new THREE.PMREMGenerator(renderer), map = pm.fromScene(room, 0.012).texture;
  pm.dispose();
  room.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  return map;
}

export function startBMWDrive({ canvas, state, model, display, low = false, onFrame, onError, settle = () => Promise.resolve() }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.debug.checkShaderErrors = false;
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, 1, 0.03, 30);
  let disposed = false, active = false, raf = 0, q = state.progress, last = 0, built = false, dirty = true;
  let W = 1, H = 1, dpr = 1, slow = 0;

  const std = (color, roughness, metalness = 0, more = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...more });
  const glow = (color, power) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), toneMapped: false });
  const M = {
    paint: std(0x0a0c10, 0.2, 0.55, { side: THREE.DoubleSide }),
    carbon: std(0x07080a, 0.28, 0.3, { side: THREE.DoubleSide }),
    trim: std(0x060709, 0.5, 0.1, { side: THREE.DoubleSide }),
    metal: std(0x8d949e, 0.26, 1, { side: THREE.DoubleSide }),
    rim: std(0x16181d, 0.3, 0.8, { side: THREE.DoubleSide }),
    tyre: std(0x050506, 0.85, 0, { side: THREE.DoubleSide }),
    caliper: std(0x6e0b0a, 0.4, 0.2),
    cabin: std(0x0e0f12, 0.62, 0, { side: THREE.DoubleSide }),
    seat: std(0x0b0c0f, 0.55, 0, { side: THREE.DoubleSide }),
    marks: std(0x2a2d33, 0.5, 0, { side: THREE.DoubleSide }),
    glass: std(0x05070a, 0.04, 0.2, { transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide }),
    halo: glow(0xb4dcff, 1.5), brow: glow(0xb4dcff, 1.5),
    screen: std(0x020203, 0.3),
  };
  const lamp = new THREE.PointLight(0xa9d4ff, 0, 3, 2); lamp.position.set(0, 0.55, 2.7);
  // the cabin's own light: the display, and the red strips low at the sides
  const glowing = new THREE.PointLight(0xff4a3c, 0, 1.2, 1.8); glowing.position.set(-0.03, 1.0, 0.2);
  const strip = new THREE.PointLight(0xff2a1e, 0, 1.1, 2); strip.position.set(-0.05, 0.55, 0.1);
  const above = new THREE.HemisphereLight(0xc4d2ea, 0x14161c, 0);
  scene.add(lamp, glowing, strip, above);

  const at = V(0, 0, 0), to = V(0, 0, 0);
  function project(f, x, y) {
    const n = camera.near, k = n / f;
    camera.projectionMatrix.makePerspective(-x * k, (W - x) * k, y * k, -(H - y) * k, n, camera.far);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  }
  function pose(t) {
    const a = state.source, b = state.target, tall = H > W;
    cameraAt(t, at); lookAt(t, to);
    // farther out on the way round where the view is narrow, so the car still reads as a whole
    const out = smooth(tall ? 0.24 : 0.08, tall ? 0.5 : 0.34, t) * (1 - smooth(0.53, 0.74, t));
    const away = 1 + (tall ? 0.42 : 0.12) * out;
    at.x *= away; at.z *= away; at.y *= 1 + 0.12 * (tall ? out : 0);
    camera.position.copy(at); camera.lookAt(to); camera.updateMatrixWorld(true);
    // the lens: the first photograph's, one for the way round, the second photograph's
    const between = tall ? W * 1.02 : Math.min(H * 1.3, W * 0.8);
    const leave = smooth(0.07, tall ? 0.46 : 0.36, t), arrive = smooth(0.66, 0.9, t);
    const lens = (p, q1, q2) => mix(mix(p, q1, leave), q2, arrive);
    project(Math.exp(lens(Math.log(FRONT.f * a.width), Math.log(between), Math.log(COCKPIT.f * b.width))),
      lens(a.x + FRONT.cx * a.width, W / 2, b.x + COCKPIT.cx * b.width),
      lens(a.y + FRONT.cy * a.width, H * 0.5, b.y + COCKPIT.cy * b.width));
  }
  function light(t) {
    const outside = smooth(0.06, 0.3, t), inside = smooth(0.6, 0.84, t);
    scene.environmentIntensity = mix(mix(0.2, 3.4, outside), 0.9, inside);
    scene.environmentRotation.y = mix(-0.5, 0.45, smooth(0.05, 0.7, t));
    M.glass.opacity = mix(0.34, 0, smooth(0.64, 0.73, t));
    M.glass.visible = M.glass.opacity > 0.01;
    lamp.intensity = 0.7 * (1 - inside);
    glowing.intensity = 0.1 * inside; strip.intensity = 0.13 * inside; above.intensity = 1.5 * inside;
  }

  /* the display, exactly where the cockpit photograph has it: its corners, seen from the
     photograph's camera, just clear of the model's air vents */
  function screenPanel() {
    const forward = COCKPIT.to.clone().sub(COCKPIT.at).normalize();
    const right = forward.clone().cross(V(0, 1, 0)).normalize(), up = right.clone().cross(forward);
    const corner = ([x, y]) => forward.clone().addScaledVector(right, (x / 941 - COCKPIT.cx) / COCKPIT.f)
      .addScaledVector(up, (COCKPIT.cy - y / 941) / COCKPIT.f).multiplyScalar(1.09).add(COCKPIT.at);
    const [a, b, c, d] = GLASS.map(corner), g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([a, b, c, d].flatMap((v) => v.toArray()), 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(GLASS.flatMap(([x, y]) => [(x - 359) / 324, 1 - (y - 722) / 167]), 2));
    g.setIndex([0, 3, 1, 1, 3, 2]);
    // (display: that part of the photograph, 359..683 x 722..889)
    const map = new THREE.CanvasTexture(display); map.colorSpace = THREE.SRGBColorSpace; map.needsUpdate = true;
    scene.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map, toneMapped: false })));
    // its housing, a little larger, behind it
    const mid = a.clone().add(b).add(c).add(d).multiplyScalar(0.25), back = g.clone();
    const e = back.attributes.position;
    [a, b, c, d].forEach((v, i) => { const s = v.clone().sub(mid).multiplyScalar(1.045).add(mid).addScaledVector(forward, 0.006); e.setXYZ(i, s.x, s.y, s.z); });
    scene.add(new THREE.Mesh(back, new THREE.MeshBasicMaterial({ color: 0x050506, side: THREE.DoubleSide })));
  }

  let released = false;
  function resize() {
    released = false;
    W = Math.max(1, state.viewport.width); H = Math.max(1, state.viewport.height);
    dpr = Math.min(devicePixelRatio || 1, low ? 1.75 : 2) * (slow ? 0.7 : 1);
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
    dirty = true; wake();
  }
  function draw(t) {
    if (!state.source || !state.target) return;
    pose(t); light(t);
    renderer.render(scene, camera);
  }

  // The camera follows the scroll with a little weight, so a mouse wheel's steps don't show.
  // A jump (a link, the dial) is not followed: it is simply there.
  let late = 0, frames = 0;
  function frame(now) {
    raf = 0;
    if (!active || !built || disposed) return;
    const dt = Math.min(64, now - last || 16); last = now;
    // a device that can't keep up draws fewer pixels, once and for good
    if (!slow && dt > 0) { frames++; if (dt > 30) late++; if (frames > 40) { if (late > 20) { slow = 1; raf = -1; resize(); raf = 0; } frames = late = 0; } }
    const gap = state.progress - q;
    const next = Math.abs(gap) > 0.5 || Math.abs(gap) < 0.0004 ? state.progress : q + gap * (1 - Math.exp(-dt / 75));
    const moved = next !== q; q = next;
    if (moved || dirty) { dirty = false; draw(q); onFrame?.(q); }
    if (q !== state.progress) raf = requestAnimationFrame(frame); else { last = 0; frames = late = 0; }
  }
  function wake() { if (active && built && !raf && !disposed) raf = requestAnimationFrame(frame); }

  const ready = (async () => {
    scene.environment = studio(renderer);
    await settle();
    const gltf = await new Promise((res, rej) => new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parse(model, '', res, rej));
    if (disposed) return;
    let seat = null;
    gltf.scene.traverse((o) => {
      if (!o.isMesh) return;
      const kind = [o.name, o.parent?.name].find((n) => n === 'logo' || M[n]);
      if (kind === 'logo') o.material = std(0xffffff, 0.35, 0, { map: o.material.map });
      else o.material = M[kind] || M.trim;
      if (kind === 'glass') o.renderOrder = 2;
      // the model's racing buckets stand between the camera and the dashboard: lower ones here,
      // as in the photograph
      if (kind === 'seat') seat = o;
    });
    scene.add(gltf.scene);
    if (seat) { const s = new THREE.Group(); s.position.y = 0.35 * (1 - SEAT); s.scale.y = SEAT; scene.add(s); gltf.scene.updateMatrixWorld(true); const m = seat.matrixWorld.clone(); seat.removeFromParent(); m.decompose(seat.position, seat.quaternion, seat.scale); s.add(seat); }
    screenPanel();
    await settle();
    resize();
    await renderer.compileAsync(scene, camera);
    if (disposed) return;
    await settle(true);
    // drawn once unseen, so the buffers are up before it is needed
    draw(0.5); draw(0);
    built = true; wake();
  })();
  ready.catch((error) => { if (!disposed) onError?.(error); });

  return {
    ready, resize, wake,
    get shown() { return q; },
    snap(t) { q = t; dirty = true; wake(); },
    setActive(on) { if (on === active) { if (on) wake(); return; } active = on; if (on) { if (released) resize(); dirty = true; last = 0; wake(); } else if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    // its screen-size buffers given back while another scene needs the room (js/scene-idle.js)
    release() { if (active || released) return; released = true; renderer.setSize(1, 1, false); },
    draw, scene, camera, stats: () => ({ q, dpr, slow, triangles: renderer.info.render.triangles, calls: renderer.info.render.calls }),
    dispose() {
      if (disposed) return; disposed = true;
      if (raf) cancelAnimationFrame(raf);
      scene.traverse((o) => { o.geometry?.dispose(); for (const m of [].concat(o.material || [])) { m.map?.dispose(); m.dispose(); } });
      scene.environment?.dispose(); renderer.dispose(); renderer.forceContextLoss();
    },
  };
}
