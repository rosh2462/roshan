// Lightweight, quantized portrait relief. It is a photo-derived approximation,
// not an authentic scan; the original WebP provides its unchanged likeness.
const HEADER_SIZE = 40;
const ASSET_VERSION = 7;
const embeddedLoads = new Map();
const SOURCE_CONTOUR = [
  // Traced from the cut-out alpha of assets/roshan-portrait.webp (row extents,
  // widened 3px so the photo keeps its own soft hair edge inside the mask).
  [439,49], [446,57], [454,61], [457,65], [464,69], [477,73],
  [515,77], [527,81], [529,85], [531,89], [534,93], [563,97],
  [570,101], [573,105], [573,109], [572,113], [570,117], [569,121],
  [569,125], [569,129], [572,133], [573,137], [571,141], [573,145],
  [575,149], [576,153], [576,157], [576,161], [576,165], [575,169],
  [575,173], [575,177], [574,181], [576,185], [574,189], [583,193],
  [588,197], [588,201], [588,205], [588,209], [587,213], [583,217],
  [580,221], [578,225], [578,229], [577,233], [574,237], [572,241],
  [570,245], [567,249], [562,253], [561,257], [566,261], [570,265],
  [572,269], [572,273], [572,277], [572,281], [570,285], [566,289],
  [559,293], [559,297], [560,301], [559,305], [551,309], [548,313],
  [546,317], [543,321], [540,325], [538,329], [533,333], [528,337],
  [517,341], [517,345], [517,349], [517,353], [518,357], [520,361],
  [522,365], [527,369], [530,373], [532,377], [535,381], [541,385],
  [545,389], [550,393], [555,397], [559,401], [565,405], [571,409],
  [577,413], [584,417], [592,421], [598,425], [605,429], [611,433],
  [618,437], [624,441], [630,445], [636,449], [642,453], [647,457],
  [652,461], [658,465], [662,469], [667,473], [673,477], [678,481],
  [682,485], [686,489], [689,493], [692,497], [694,501], [697,505],
  [699,509], [701,513], [703,517], [705,521], [707,525], [709,529],
  [710,533], [710,537], [711,541], [711,545], [711,549], [711,553],
  [711,557], [711,561], [712,565], [712,569], [712,573], [713,577],
  [714,581], [714,585], [714,589], [714,593], [715,597], [715,601],
  [715,605], [714,609], [714,613], [713,617], [712,621], [711,625],
  [710,629], [709,633], [708,637], [707,641], [707,645], [706,649],
  [705,653], [704,657], [702,661], [701,665], [699,669], [697,673],
  [696,677], [694,681], [693,685], [692,689], [691,693], [689,697],
  [689,700], [150,700], [150,697], [150,693], [150,689], [150,685],
  [150,681], [150,677], [150,673], [150,669], [150,665], [150,661],
  [150,657], [150,653], [150,649], [150,645], [150,641], [151,637],
  [153,633], [156,629], [157,625], [157,621], [158,617], [157,613],
  [157,609], [157,605], [158,601], [159,597], [161,593], [163,589],
  [165,585], [167,581], [168,577], [169,573], [171,569], [173,565],
  [175,561], [176,557], [177,553], [178,549], [181,545], [183,541],
  [185,537], [188,533], [190,529], [193,525], [196,521], [198,517],
  [200,513], [204,509], [207,505], [211,501], [215,497], [216,493],
  [218,489], [220,485], [224,481], [231,477], [243,473], [253,469],
  [262,465], [271,461], [279,457], [290,453], [298,449], [305,445],
  [314,441], [321,437], [326,433], [332,429], [340,425], [351,421],
  [358,417], [363,413], [368,409], [373,405], [376,401], [377,397],
  [377,393], [377,389], [377,385], [376,381], [376,377], [376,373],
  [376,369], [375,365], [374,361], [375,357], [373,353], [368,349],
  [364,345], [361,341], [358,337], [357,333], [354,329], [351,325],
  [351,321], [349,317], [348,313], [346,309], [345,305], [340,301],
  [333,297], [339,293], [332,289], [327,285], [321,281], [319,277],
  [330,273], [327,269], [325,265], [325,261], [323,257], [326,253],
  [328,249], [327,245], [326,241], [325,237], [323,233], [321,229],
  [318,225], [314,221], [298,217], [295,213], [295,209], [296,205],
  [297,201], [301,197], [298,193], [299,189], [300,185], [309,181],
  [311,177], [318,173], [316,169], [308,165], [308,161], [307,157],
  [305,153], [302,149], [302,145], [303,141], [305,137], [307,133],
  [310,129], [312,125], [316,121], [333,117], [335,113], [336,109],
  [344,105], [350,101], [349,97], [359,93], [361,89], [362,85],
  [368,81], [377,77], [378,73], [395,69], [405,65], [418,61],
  [423,57], [430,49],
];

function cropContour(contour, bottom) {
  const cropped = [];
  for (let i = 0; i < contour.length; i++) {
    const start = contour[(i + contour.length - 1) % contour.length];
    const end = contour[i];
    const startInside = start[1] <= bottom;
    const endInside = end[1] <= bottom;
    if (startInside !== endInside) {
      const t = (bottom - start[1]) / (end[1] - start[1]);
      cropped.push([start[0] + (end[0] - start[0]) * t, bottom]);
    }
    if (endInside) cropped.push(end.slice());
  }
  return cropped;
}

function roundedOutline(points, radius = 1.25) {
  const corners = points.map((point, i) => {
    const previous = points[(i + points.length - 1) % points.length];
    const next = points[(i + 1) % points.length];
    const before = Math.hypot(point[0] - previous[0], point[1] - previous[1]);
    const after = Math.hypot(next[0] - point[0], next[1] - point[1]);
    const distance = Math.min(radius, before * 0.35, after * 0.35);
    return {
      point,
      enter: point.map((v, axis) => v + (previous[axis] - v) * distance / before),
      leave: point.map((v, axis) => v + (next[axis] - v) * distance / after),
    };
  });
  const samples = [];
  const pair = (point) => point.map(v => Number(v.toFixed(3))).join(',');
  const commands = [`M${pair(corners[0].enter)}`];
  for (const { point, enter, leave } of corners) {
    commands.push(`L${pair(enter)}Q${pair(point)} ${pair(leave)}`);
    samples.push(enter);
    // The same short curves are sampled for particles. Their deviation from
    // the SVG curve is below a tenth of a source pixel, with no photo blur.
    for (const t of [0.25, 0.5, 0.75, 1]) {
      samples.push(point.map((v, axis) =>
        (1 - t) ** 2 * enter[axis] + 2 * (1 - t) * t * v + t ** 2 * leave[axis]));
    }
  }
  return { samples, path: commands.join('') + 'Z' };
}

const outline = roundedOutline(SOURCE_CONTOUR);
const sourceContour = cropContour(outline.samples, 700);
// Retain the established camera frame even where the precise edge is inset.
// Particle bounds and DOM crop must share this declared frame, not a new box
// measured from the tightened hair/ear/neck outline.
const sourceRect = { left: 150, top: 37, width: 662.9574468085107, height: 663 };
const { left, top } = sourceRect;
const normalizedContour = sourceContour.map(([x, y]) => [
  (x - left) / sourceRect.width,
  (y - top) / sourceRect.height,
]);

const maskSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1672" height="941" viewBox="0 0 1672 941"><path fill="white" d="${outline.path}"/></svg>`;
const maskImage = `url("data:image/svg+xml,${encodeURIComponent(maskSvg)}")`;

// The sharp DOM photo uses the exact same crop/outline as the particle targets.
// Scale the original image by bustHeight/sourceRect.height, then offset it by
// -sourceRect.left and -sourceRect.top at that scale inside the clipped bust.
export const portraitPresentation = Object.freeze({
  sourceWidth: 1672,
  sourceHeight: 941,
  sourceRect,
  sourceContour,
  normalizedContour,
  maskImage,
  aspect: sourceRect.width / sourceRect.height,
  clipPath: `polygon(${normalizedContour.map(([x, y]) => `${(x * 100).toFixed(6)}% ${(y * 100).toFixed(6)}%`).join(',')})`,
  imageCss: {
    width: `${(1672 / sourceRect.width * 100).toFixed(6)}%`,
    height: `${(941 / sourceRect.height * 100).toFixed(6)}%`,
    left: `${(-left / sourceRect.width * 100).toFixed(6)}%`,
    top: `${(-top / sourceRect.height * 100).toFixed(6)}%`,
  },
});

function abortReason(signal) {
  return signal.reason || new DOMException('Portrait loading was cancelled.', 'AbortError');
}

function awaitWithSignal(promise, signal) {
  if (!signal) return promise;
  if (signal.aborted) return Promise.reject(abortReason(signal));
  return new Promise((resolve, reject) => {
    const abort = () => reject(abortReason(signal));
    signal.addEventListener('abort', abort, { once: true });
    promise.then(resolve, reject).finally(() => signal.removeEventListener('abort', abort));
  });
}

function loadEmbeddedAsset(url) {
  if (embeddedLoads.has(url.href)) return embeddedLoads.get(url.href);
  const promise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.async = true;
    script.src = url.href;
    script.onload = () => {
      script.remove();
      const embedded = globalThis.PortraitEmbeddedData;
      if (embedded?.version !== ASSET_VERSION || embedded.encoding !== 'base64' || typeof embedded.data !== 'string') {
        reject(new Error('Invalid embedded portrait asset.'));
        return;
      }
      try {
        const decoded = atob(embedded.data);
        const bytes = new Uint8Array(decoded.length);
        for (let i = 0; i < decoded.length; i++) bytes[i] = decoded.charCodeAt(i);
        // The shared promise retains the reusable binary; release its larger
        // base64 source so direct-file previews do not keep both payloads.
        if (globalThis.PortraitEmbeddedData === embedded) delete globalThis.PortraitEmbeddedData;
        resolve(bytes.buffer);
      } catch (error) { reject(error); }
    };
    script.onerror = () => {
      script.remove();
      reject(new Error('Embedded portrait asset unavailable.'));
    };
    document.head.append(script);
  });
  embeddedLoads.set(url.href, promise);
  promise.catch(() => embeddedLoads.delete(url.href));
  return promise;
}

export function parsePortraitAsset(buffer, { textureUrl = '' } = {}) {
  const view = new DataView(buffer);
  if (buffer.byteLength < HEADER_SIZE || view.getUint32(0, false) !== 0x52445031) {
    throw new Error('Invalid portrait asset.');
  }
  const count = view.getUint32(4, true);
  const indexCount = view.getUint32(8, true);
  const version = view.getUint32(36, true);
  if (version !== 1 || !count || count >= 65536 || indexCount % 3 ||
      buffer.byteLength !== HEADER_SIZE + count * 13 + indexCount * 2) {
    throw new Error('Unsupported portrait asset layout.');
  }
  const min = [0, 1, 2].map(i => view.getFloat32(12 + i * 4, true));
  const max = [0, 1, 2].map(i => view.getFloat32(24 + i * 4, true));
  if (min.some((n, i) => !Number.isFinite(n) || !Number.isFinite(max[i]) || max[i] <= n)) {
    throw new Error('Invalid portrait bounds.');
  }
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const uvs = new Float32Array(count * 2);
  const indices = new Uint16Array(indexCount);
  let offset = HEADER_SIZE;
  for (let i = 0; i < positions.length; i++) {
    const axis = i % 3;
    positions[i] = min[axis] + view.getUint16(offset, true) / 65535 * (max[axis] - min[axis]);
    offset += 2;
  }
  for (let i = 0; i < uvs.length; i++) { uvs[i] = view.getUint16(offset, true) / 65535; offset += 2; }
  for (let i = 0; i < colors.length; i++) colors[i] = view.getUint8(offset++) / 255;
  for (let i = 0; i < indexCount; i++) {
    indices[i] = view.getUint16(offset, true); offset += 2;
    if (indices[i] >= count) throw new Error('Invalid portrait triangle.');
  }
  return { positions, colors, uvs, indices, textureUrl, bounds: { min, max }, presentation: portraitPresentation, kind: 'photo-depth-approximation' };
}

export async function loadPortraitAsset({ signal, baseUrl } = {}) {
  const base = new URL(baseUrl || 'assets/face/', document.baseURI);
  const compressedUrl = new URL(`portrait-depth.bin.gz?v=${ASSET_VERSION}`, base);
  const rawUrl = new URL(`portrait-depth.bin?v=${ASSET_VERSION}`, base);
  const textureUrl = new URL('../roshan-portrait.webp', base).href;
  if (signal?.aborted) throw abortReason(signal);
  // Classic scripts can read a sibling file in direct file:// previews, where
  // fetch() and ES module requests are blocked by the browser's origin rules.
  if (base.protocol === 'file:') {
    const scriptUrl = new URL(`portrait-data.js?v=${ASSET_VERSION}`, base);
    const buffer = await awaitWithSignal(loadEmbeddedAsset(scriptUrl), signal);
    if (signal?.aborted) throw abortReason(signal);
    return parsePortraitAsset(buffer, { textureUrl });
  }
  const supportsGzip = typeof DecompressionStream === 'function';
  const response = await fetch(supportsGzip ? compressedUrl : rawUrl, { signal, cache: 'force-cache' });
  if (!response.ok) throw new Error(`Portrait asset unavailable (${response.status}).`);
  let buffer = await response.arrayBuffer();
  // Some hosts transparently decode gzip through Content-Encoding; detect the
  // bytes so such hosts do not cause accidental double decompression.
  const signature = new Uint8Array(buffer, 0, Math.min(buffer.byteLength, 2));
  if (signature[0] === 0x1f && signature[1] === 0x8b) {
    buffer = await new Response(new Blob([buffer]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  }
  if (signal?.aborted) throw abortReason(signal);
  return parsePortraitAsset(buffer, { textureUrl });
}
