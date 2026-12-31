/* The wafer's measures and its outline: what js/now/wafer.js and js/now/layers.js share. */
export const R = 0.15;            // its radius, in metres
export const THICK = 0.0011;      // (a real one: 0.8 mm. A hair more, so its edge still shows on a phone)
export const TILE = 0.012;        // one chip and its share of the street between them
export const NOTCH = -Math.PI / 2;
export const NOTCH_R = 0.0042;
const TAU = Math.PI * 2;

export const chance = (seed) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

// points round its rim, with the notch
export function outline(n) {
  const pts = [], half = Math.asin(NOTCH_R / R) * 1.12;
  for (let i = 0; i <= n; i++) { const a = NOTCH + half + (TAU - 2 * half) * (i / n); pts.push([Math.cos(a) * R, Math.sin(a) * R]); }
  // (a small round bite)
  const cx = Math.cos(NOTCH) * R, cy = Math.sin(NOTCH) * R, from = NOTCH - Math.PI / 2, m = 9;
  for (let i = 1; i < m; i++) { const a = from - Math.PI * (i / m); pts.push([cx + Math.cos(a) * NOTCH_R, cy + Math.sin(a) * NOTCH_R]); }
  return pts;
}
