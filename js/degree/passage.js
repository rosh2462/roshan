/* From chapter 04 into 05: one walk along one wall.
 *
 * The games' hall ends at a wall of concrete, chapter 05's. The camera turns the way it goes, past the
 * games and the hall's ribs, to that wall's corner, goes by close to it, and then back from the wall
 * until all the letters stand before it. Two scenes show this, each on its own canvas: the hall
 * (js/lab/hall.js), and over it the wall (degree.js), cut off where it ends (`edge`). This is the one
 * camera of both, so they are one picture. js/story.js has the clock.
 *
 * Everything in the units of the page, as chapter 05's picture has them at rest, from the wall's middle.
 */
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const soft = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * t * (t * (t * 6 - 15) + 10); };

/* How chapter 05 looks at its wall: from how far (with a lens as long as that), and turned how far. */
export const stand = (W, H) => 1.32 * Math.max(W, H * 0.72);
export const TURN = -0.09;

/* The wall's end there: where its corner is, how broad the side behind it is, and how that is turned away. */
export function wallStart(W, H) {
  const tall = W < H * 0.9, broad = W * (tall ? 0.12 : 0.10), turned = 0.72;
  return { x: -0.585 * W, broad, turned, farX: -0.585 * W - broad * Math.cos(turned), farZ: -broad * Math.sin(turned) };
}

/* `f`: the hall's lens; `eye`: how high its camera stands over the floor. `at(q)`: the camera on its way, 0 before the games, 1 before the letters. */
export function passage(W, H, f, eye = 1e6) {
  const tall = W < H * 0.9, D = stand(W, H), start = wallStart(W, H);
  const long = W * 1.8, near = f * (tall ? 0.50 : 0.53), turn = tall ? 0.30 : 0.34, low = H * 0.11;
  let rise = H * (tall ? 0.13 : 0.10);
  const x1 = -Math.sin(TURN) * D, z1 = Math.cos(TURN) * D;
  // (goneX.. : how far it has come from where it stood before the games; back: how far on its way back from the wall)
  const cam = { q: 0, x: 0, y: 0, z: 0, turn: 0, lens: f, back: 0, goneX: 0, goneY: 0, goneZ: 0, edge: 9 };
  function at(q) {
    const go = mix(q, smooth(0, 1, q), 0.85), back = soft(0.42, 1, q), round = smooth(0.45, 1, q);
    cam.q = q; cam.back = back;
    cam.goneX = long * go; cam.x = x1 - long + cam.goneX;
    cam.y = low * (1 - back); cam.goneY = rise * smooth(0, 0.4, q) + cam.y - low;
    cam.z = mix(near, z1, back); cam.goneZ = cam.z - near;
    cam.turn = turn * smooth(0, 0.42, q) * (1 - round) + TURN * round;
    cam.lens = mix(f, D, back);
    // where the wall begins on the screen (a share of its width)
    const c = Math.cos(cam.turn), s = Math.sin(cam.turn);
    const seen = (x, z) => { const a = x - cam.x, b = cam.z - z, deep = s * a + c * b; return deep <= 1 ? (a < 0 ? -9 : 9) : 0.5 + cam.lens * (c * a - s * b) / deep / W; };
    cam.edge = Math.min(seen(start.x, 0), seen(start.farX, start.farZ));
    return cam;
  }
  // from where on the wall is seen, and from where on nothing else is
  let comes = 0, covers = 1;
  for (let q = 0; q <= 1; q += 0.004) {
    at(q); if (cam.edge >= 1) comes = q; if (cam.edge > 0) covers = q + 0.004;
    if (cam.edge <= 0 || cam.edge >= 1) continue;
    // (the camera stands high enough for the wall's foot to stay below the picture)
    const deep = Math.sin(cam.turn) * (start.farX - cam.x) + Math.cos(cam.turn) * (cam.z - start.farZ);
    rise = Math.max(rise, ((H / 2 + 4) * deep / cam.lens - eye - cam.y + low) / smooth(0, 0.4, q));
  }
  return { f, at, comes, covers };
}
