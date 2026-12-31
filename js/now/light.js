/* The light on the opened chip: three soft boxes, as in the rest of the chapter. Where each hangs, what is up for it, how wide
 * and high, its colour and power; in metres from the chip: x to the right, y up the picture (into the block), z out of its face. */
export const RIG = [
  { at: [-0.66, -0.84, 0.66], up: [0, 0, 1], w: 0.60, h: 1.15, c: [1, 0.95, 0.88], p: 3.3 },    // the main one, at the left, a little above the camera
  { at: [-0.50, -0.22, 1.05], up: [0, 1, 0], w: 1.7, h: 0.30, c: [1, 0.97, 0.93], p: 3.2 },     // a long one over it: draws the upper edges
  { at: [-0.42, -0.95, -0.50], up: [0.42, 0, 1], w: 1.05, h: 1.0, c: [0.95, 0.98, 1], p: 0.85 },   // a white card low in front: what upright faces mirror
];
// down among the transistors the second one hangs behind them: their tops and edges mirror it (as if nothing stood above them)
export const BACK = { at: [-0.62, 0.86, 0.72], up: [0, 0, 1], w: 1.3, h: 0.40, c: [1, 0.97, 0.93], p: 2.0 };
// and the main one down there comes from the right, so that the sides of the fins one sees are lit, and the left (the words) is not
export const KEY = { at: [0.84, -0.66, 0.50], up: [0, 0, 1], w: 0.42, h: 0.62, c: [1, 0.985, 0.96], p: 4.2 };
// its middle, half its width and half its height as directions, for the bake (as studio.js works them out)
export function corners({ at, up, w, h }) {
  const n = Math.hypot(...at), d = at.map((q) => -q / n), cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const s = cr(up, d), l = Math.hypot(...s), side = s.map((q) => q / l), v = cr(d, side);
  return [at, side.map((q) => q * w / 2), v.map((q) => q * h / 2)];
}
