/* Where the star dust lands that becomes chapter 06's headset (js/dust): points on it as it stands in that
 * chapter's first picture, in the page's pixels, where the light will fall on it. Closer together along its
 * edges and features, and where it is white. Worked out from its own shape, once for each size of the picture:
 * it is drawn very small into a list of numbers, and that is turned into points.
 *
 * `along`: the way the light comes over it. The points are in that order, the first ones lit first.
 */
import { Vector3 } from 'three';

const SIDE = 170;                          // how many cells it is wide or high

export function outline({ mesh, tint, camera, W, H, along, count }) {
  const g = mesh.geometry, P = g.attributes.position, N = g.attributes.normal, I = g.index.array, n = P.count, m = mesh.matrixWorld, v = new Vector3();
  const x = new Float32Array(n), y = new Float32Array(n), near = new Float32Array(n), way = new Float32Array(n), lean = new Float32Array(n * 3);
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  const eye = camera.matrixWorldInverse.elements, E = camera.projectionMatrix.elements;
  for (let i = 0; i < n; i++) {
    v.fromBufferAttribute(P, i).applyMatrix4(m); way[i] = v.dot(along);
    const deep = -(eye[2] * v.x + eye[6] * v.y + eye[10] * v.z + eye[14]), a = eye[0] * v.x + eye[4] * v.y + eye[8] * v.z + eye[12], b = eye[1] * v.x + eye[5] * v.y + eye[9] * v.z + eye[13];
    near[i] = 1 / deep;
    x[i] = ((E[0] * a - E[8] * deep) / deep + 1) / 2 * W; y[i] = (1 - (E[5] * b - E[9] * deep) / deep) / 2 * H;
    if (x[i] < x0) x0 = x[i]; if (x[i] > x1) x1 = x[i]; if (y[i] < y0) y0 = y[i]; if (y[i] > y1) y1 = y[i];
    v.fromBufferAttribute(N, i).transformDirection(m); lean[i * 3] = v.x; lean[i * 3 + 1] = v.y; lean[i * 3 + 2] = v.z;
  }
  const cell = Math.max(x1 - x0, y1 - y0) / SIDE, w = Math.ceil((x1 - x0) / cell) + 2, h = Math.ceil((y1 - y0) / cell) + 2;
  const deep = new Float32Array(w * h), tone = new Float32Array(w * h), to = new Float32Array(w * h), face = new Float32Array(w * h * 3);
  const X = (i) => (x[i] - x0) / cell + 0.5, Y = (i) => (y[i] - y0) / cell + 0.5;
  for (let k = 0; k < I.length; k += 3) {
    const a = I[k], b = I[k + 1], c = I[k + 2], ax = X(a), ay = Y(a), bx = X(b) - ax, by = Y(b) - ay, cx = X(c) - ax, cy = Y(c) - ay, area = bx * cy - by * cx;
    if (area >= 0) continue;               // (turned away)
    const u0 = Math.max(0, Math.ceil(ax + Math.min(0, bx, cx) - 0.5)), u1 = Math.min(w - 1, Math.floor(ax + Math.max(0, bx, cx) - 0.5)), v0 = Math.max(0, Math.ceil(ay + Math.min(0, by, cy) - 0.5)), v1 = Math.min(h - 1, Math.floor(ay + Math.max(0, by, cy) - 0.5));
    for (let q = v0; q <= v1; q++) for (let p = u0; p <= u1; p++) {
      const px = p + 0.5 - ax, py = q + 0.5 - ay, s = (px * cy - py * cx) / area, t = (bx * py - by * px) / area, r = 1 - s - t;
      if (s < 0 || t < 0 || r < 0) continue;
      const d = r * near[a] + s * near[b] + t * near[c], i = q * w + p;
      if (d <= deep[i]) continue;
      deep[i] = d; tone[i] = tint ? r * tint[a] + s * tint[b] + t * tint[c] : 1; to[i] = r * way[a] + s * way[b] + t * way[c];
      for (let j = 0; j < 3; j++) face[i * 3 + j] = r * lean[a * 3 + j] + s * lean[b * 3 + j] + t * lean[c * 3 + j];
    }
  }
  // how many points each cell should get: more at its outline, where one part stands before another, at creases and where black meets white
  const many = new Float32Array(w * h); let all = 0;
  for (let q = 1; q < h - 1; q++) for (let p = 1; p < w - 1; p++) {
    const i = q * w + p; if (!deep[i]) continue;
    let edge = 0;
    for (const j of [i - 1, i + 1, i - w, i + w]) {
      if (deep[j] < deep[i] * 0.965) edge = Math.max(edge, 1);
      else if (deep[j] < deep[i] * 1.035) edge = Math.max(edge, 0.9 * Math.min(1, Math.abs(tone[i] - tone[j]) * 2), 1 - 1.15 * (face[i * 3] * face[j * 3] + face[i * 3 + 1] * face[j * 3 + 1] + face[i * 3 + 2] * face[j * 3 + 2]));
    }
    all += many[i] = (0.10 + 0.90 * tone[i]) * (1 + 5 * edge);
  }
  // spread evenly: what a cell can't give goes on to its neighbours
  const found = []; let die = 7;
  const dice = () => (die = (die * 16807) % 2147483647) / 2147483647;
  for (let q = 1; q < h - 1; q++) for (let k = 1; k < w - 1; k++) {
    const d = q & 1 ? 1 : -1, p = d > 0 ? k : w - 1 - k, i = q * w + p, want = many[i] * count / all;
    if (!deep[i]) continue;
    const yes = want > 0.5 + 0.35 * (dice() - 0.5), rest = (want - (yes ? 1 : 0)) * all / count;
    if (yes) found.push([x0 + (p - 0.5 + dice()) * cell, y0 + (q - 0.5 + dice()) * cell, to[i]]);
    for (const [j, share] of [[i + d, 7], [i + w - d, 3], [i + w, 5], [i + w + d, 1]]) if (deep[j]) many[j] += rest * share / 16;
  }
  found.sort((a, b) => a[2] - b[2]);
  const at = new Float32Array(found.length * 2), when = new Float32Array(found.length);
  found.forEach((f, i) => { at[i * 2] = f[0]; at[i * 2 + 1] = f[1]; when[i] = f[2]; });
  return { at, when };
}
