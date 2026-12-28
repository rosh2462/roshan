/* Makes assets/bmw-drive/car.glb, the light copy of the 3D car driven round between chapters 01 and
 * 02 (js/bmw/drive.js), from the full model:
 *   "BMW M4 f82" by Black Snow, CC BY 4.0
 *   https://sketchfab.com/3d-models/bmw-m4-f82-8e87379f40fd40dcac0a751e22c1a188
 * What the camera never sees is left out, the rest is merged into one mesh per kind of surface
 * (named as drive.js dresses them), thinned out and packed (meshopt). Every point knows which part
 * of the car it belongs to (_PART): the car opens up into them on the way round. And how much
 * of its surroundings is hidden from it by the rest of the car: gaps, vents and hollows are dark.
 *
 *   node js/bmw/build-car.mjs <full.glb> <out.glb> [seen.json]
 *
 * seen.json: per surface, which triangles the camera's path ever shows; the others are dropped. And
 * in `near` those the Bosch chapter shows close up, which keep all their detail.
 * Without it everything is kept, unthinned (that copy is what the path is measured on).
 * Needs @gltf-transform/core, @gltf-transform/extensions, @gltf-transform/functions, meshoptimizer, sharp. */
import { readFileSync } from 'node:fs';
import { Document, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions';
import { quantize, reorder } from '@gltf-transform/functions';
import sharp from 'sharp';
import { BufferAttribute, BufferGeometry, DoubleSide, Ray } from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';

const [, , input, output, seenFile] = process.argv;
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });

// the second and third versions of trims the model carries on top of each other
const SKIP = /bumper_Support|mudflaps|trim_forged|mirror_forged|interior_trim_black|upper_trim_black|interior_mirror_ARm4|console_trim_ARm4|canards|gts_pad/;
// The parts, by number (PART in drive.js knows where each goes). 0 stays where it is.
const partOf = (name, x, z) => {
  const left = x > 0 ? 0 : 1;
  if (/needle_/.test(name)) return 24 + ['speedo', 'tacho', 'fuel', 'temp'].findIndex((n) => name.includes(n));
  if (/amdb11/.test(name)) return 16 + (z > 0 ? 0 : 2) + left;
  if (/wheel|Object_4/.test(name)) return 12 + (z > 0 ? 0 : 2) + left;
  if (/F_logo|bumper_F|splitter|grille/.test(name)) return 5;
  if (/hood/.test(name)) return 1;
  if (/door|mirror_[LR]/.test(name)) return 2 + left;
  if (/_trunk|_lip_|m4_badge|R_logo/.test(name)) return 4;
  if (/bumper_R|diffuser/.test(name)) return 6;
  if (/_roof|ariel/.test(name)) return 7;
  if (/windshield/.test(name)) return 8;
  if (/backlight/.test(name)) return 9;
  if (/fender|dender/.test(name)) return 10 + left;
  if (/headlight/.test(name) && !/interior/.test(name)) return 20 + left;
  if (/taillight/.test(name)) return 22 + left;
  if (/ARm4_engine_|header_i6/.test(name)) return 28;
  if (/buckedseat_L/.test(name)) return 29;
  return 0;
};
const surface = (name, mat) => {
  if (/runninglight/.test(mat)) return 'halo';
  if (/headsignal_L$/.test(mat)) return 'brow';
  if (/bmw_logo/.test(mat)) return 'logo';
  if (/etkc_screen|transparent|hedlight_o|V_logo|reset_badge|Badge|int_decals_pad/.test(mat)) return null;
  const inside = /interior|seat|doorpanel|steer|sunvisor|stalk|pedal|needle/.test(name);
  if (/^ARm4_rgb/.test(mat)) return 'strip';
  if (/glass_head_tinted/.test(mat)) return 'lens';
  if (/^ARm4_glass|crystal/.test(mat) || /headlightglass/.test(name)) return 'glass';
  if (inside) {
    if (/gauges/.test(mat)) return 'needle';
    if (/hazard/.test(mat)) return 'strip';
    if (/symbols/.test(mat)) return 'symbols';
    if (/seams/.test(mat)) return 'stitch';
    if (/carbon/.test(mat)) return 'weave';
    if (/color_interior/.test(mat)) return 'leather';
    if (/chrome|metal/.test(mat)) return 'steel';
    if (/^mirror/.test(mat)) return 'mirror';
    if (/INT_Decals/.test(mat)) return 'gloss';
    if (/alcnt|black\.003|INTER_tcz|Belt/.test(mat)) return 'soft';
    return 'cabin';
  }
  // (behind the bumper's mesh, where bright metal would only sparkle)
  if (/bumper_F/.test(name) && /metal|chrome|Metal|Details/.test(mat)) return 'trim';
  if (/taillight_alt|chmsl/.test(mat)) return 'tail';
  if (/common_engine/.test(mat)) return 'plastic';
  if (/etk_engine|gray3/.test(mat)) return 'alloy';
  if (/Mpower_en/.test(mat)) return 'metal';
  if (/^etkc$|mechanicals/.test(mat)) return 'under';
  if (/Scene_-_Root/.test(mat)) return 'tyre';
  if (/caliper/.test(mat)) return 'caliper';
  // (dark steel: polished, the discs sparkled through the bumper's mesh)
  if (/amdb11/.test(name)) return 'rim';
  if (/wheel/.test(name) && /vt_/.test(name)) return 'rim';
  if (/ARm4_main/.test(mat)) return 'paint';
  if (/Decals|decals/.test(mat)) return 'trim';
  if (/chrome|metal|Metal|alum|mirror|brake|misc|Light_D|beam|tailsignal/.test(mat)) return 'metal';
  if (/carbon/.test(mat)) return 'carbon';
  if (/interior|INT_|int_|alcnt/.test(mat)) return 'cabin';
  return 'trim';
};
// how much of each surface's triangles to keep, and how far (of its size) the shape may move
const THIN = { paint: [0.6, 0.0006], trim: [0.3, 0.002], rim: [0.22, 0.004], tyre: [0.6, 0.003], carbon: [0.4, 0.002], metal: [0.4, 0.002], caliper: [0.25, 0.01],
  plastic: [0.6, 0.0006], alloy: [0.5, 0.0008], under: [0.4, 0.0015], lens: [0.6, 0.0004], tail: [0.8, 0.0002],
  cabin: [0.55, 0.0006], leather: [0.5, 0.0008], soft: [0.6, 0.0006], gloss: [0.5, 0.0006], weave: [0.6, 0.0006], steel: [0.6, 0.0006] };

// The speedometer and the rev counter stand at nought: the model's needles point straight up.
const DIAL = { speedo: [0.419, 0.961, 0.423], tacho: [0.292, 0.961, 0.423] }, TURN = 2.2, FACE = 0.275;
const needle = (name) => {
  const hub = DIAL[/needle_(speedo|tacho)/.exec(name)?.[1]];
  if (!hub) return null;
  // (about the face's own axis; the car's left, x, is the driver's left)
  const up = [0, Math.cos(FACE), Math.sin(FACE)], out = [0, Math.sin(FACE), -Math.cos(FACE)], c = Math.cos(TURN), k = Math.sin(TURN);
  return (v, isPoint) => {
    const d = isPoint ? v.map((x, i) => x - hub[i]) : v;
    const a = d[0], b = d[1] * up[1] + d[2] * up[2], n = d[1] * out[1] + d[2] * out[2], a2 = a * c + b * k, b2 = b * c - a * k;
    const w = [a2, b2 * up[1] + n * out[1], b2 * up[2] + n * out[2]];
    return isPoint ? w.map((x, i) => x + hub[i]) : w;
  };
};
// Solid white shapes among the symbols (a lever's grips, unmarked keys) would shine like lamps: left out.
async function wiped(image) {
  const { data, info } = await sharp(image).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const WIPED = [[76, 324, 376, 404], [378, 186, 441, 247], [478, 476, 513, 510]];
  const { width, height } = info, sign = Buffer.alloc(width * height), tint = Buffer.alloc(width * height * 3);
  for (let i = 0; i < sign.length; i++) {
    const x = i % width, y = (i / width) | 0, top = Math.max(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]);
    sign[i] = WIPED.some(([x0, y0, x1, y1]) => x >= x0 && x < x1 && y >= y0 && y < y1) ? 0 : top * data[i * 4 + 3] / 255;
    for (let c = 0; c < 3; c++) tint[i * 3 + c] = top > 40 ? data[i * 4 + c] * 255 / top : 255;
  }
  // The signs are drawn in hard pixels on black. Only the signs are kept, softened and twice as
  // large: drive.js draws their outline where they are half there, sharp however near they are.
  const one = { raw: { width, height, channels: 1 } }, W = width * 2, H = height * 2;
  const soft = await sharp(sign, one).blur(0.62).resize(W, H, { kernel: 'cubic' }).extractChannel(0).raw().toBuffer();
  const wide = await sharp(tint, { raw: { width, height, channels: 3 } }).resize(W, H).raw().toBuffer();
  const all = Buffer.alloc(W * H * 4);
  for (let i = 0; i < W * H; i++) { all[i * 4] = wide[i * 3]; all[i * 4 + 1] = wide[i * 3 + 1]; all[i * 4 + 2] = wide[i * 3 + 2]; all[i * 4 + 3] = soft[i]; }
  return sharp(all, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
}
// The model's racing buckets stand between the Bosch chapter's camera and the dashboard: lower ones
// here. Only the driver's keeps its height, for its headrest carries the microphone: js/bmw/parts.js
// lowers that one the same way, while it is out of sight.
const SEAT = [0.35, 0.7];
// the pictures the surfaces carry: [colour, relief, size]
const PICTURES = { logo: ['base', null, 512], symbols: ['base', null, 2048], stitch: ['base', null, 256], weave: [null, 'normal', 128], leather: [null, 'normal', 256] };

const src = await io.read(input);
const parts = new Map();
const pictured = new Map();
const mul = (m, x, y, z, w) => [m[0] * x + m[4] * y + m[8] * z + m[12] * w, m[1] * x + m[5] * y + m[9] * z + m[13] * w, m[2] * x + m[6] * y + m[10] * z + m[14] * w];
for (const node of src.getRoot().listNodes()) {
  const mesh = node.getMesh();
  const name = node.getName();
  if (!mesh || SKIP.test(name)) continue;
  const m = node.getWorldMatrix();
  for (const prim of mesh.listPrimitives()) {
    const mat = prim.getMaterial()?.getName() || '';
    const kind = surface(name, mat);
    if (!kind) continue;
    if (PICTURES[kind] && !pictured.has(kind)) {
      const m = prim.getMaterial(), [base, relief] = PICTURES[kind];
      if ((!base || m.getBaseColorTexture()) && (!relief || m.getNormalTexture())) pictured.set(kind, m);
    }
    const turn = needle(name);
    const P = prim.getAttribute('POSITION'), N = prim.getAttribute('NORMAL'), T = prim.getAttribute('TEXCOORD_0'), I = prim.getIndices();
    if (!parts.has(kind)) parts.set(kind, { p: [], n: [], t: [], i: [], w: [] });
    const out = parts.get(kind), base = out.p.length / 3, a = [], b = [];
    for (let k = 0; k < P.getCount(); k++) {
      P.getElement(k, a); const at = mul(m, a[0], a[1], a[2], 1); if (/buckedseat_R/.test(name)) at[1] = SEAT[0] + (at[1] - SEAT[0]) * SEAT[1]; out.p.push(...(turn ? turn(at, true) : at));
      out.w.push(k ? out.w[base] : partOf(name, at[0], at[2]));
      N.getElement(k, b); let v = mul(m, b[0], b[1], b[2], 0); if (turn) v = turn(v, false); const l = Math.hypot(...v) || 1; out.n.push(v[0] / l, v[1] / l, v[2] / l);
      if (PICTURES[kind]) { const uv = T ? T.getElement(k, []) : [0, 0]; out.t.push(uv[0], uv[1]); }
    }
    const count = I ? I.getCount() : P.getCount();
    // (the bonnet's struts are left out: they would dangle from it)
    const strut = (v) => /hood/.test(name) && out.p[v * 3 + 2] < 1.0 && out.p[v * 3 + 1] < 0.86;
    for (let k = 0; k < count; k += 3) {
      const v = [0, 1, 2].map((j) => base + (I ? I.getScalar(k + j) : k + j));
      if (!v.some(strut)) out.i.push(...v);
    }
  }
}

/* How dark each point is, 0..255: how much of what it faces is taken up by the car itself, near by. */
const SHEER = /^(glass|lens|symbols|stitch|logo|halo|needle|strip|tail)$/;
const around = (() => {
  const p = [];
  for (const [kind, part] of parts) if (!SHEER.test(kind)) for (const v of part.i) p.push(part.p[v * 3], part.p[v * 3 + 1], part.p[v * 3 + 2]);
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3));
  return new MeshBVH(g, { targetLeafSize: 6 });
})();
const RAYS = Array.from({ length: 48 }, (_, i) => { const r = Math.sqrt((i + 0.5) / 48), a = i * 2.39996323; return [r * Math.cos(a), r * Math.sin(a), Math.sqrt(1 - r * r)]; });
function hidden(p, n) {
  const ray = new Ray(), dark = new Uint8Array(p.length / 3), FAR = 0.45;
  for (let v = 0; v < dark.length; v++) {
    const [x, y, z] = [n[v * 3], n[v * 3 + 1], n[v * 3 + 2]], s = z < 0 ? -1 : 1, a = -1 / (s + z), b = x * y * a;
    let sum = 0;
    for (const [i, j, k] of RAYS) {
      ray.direction.set(i * (1 + s * x * x * a) + j * b + k * x, i * s * b + j * (s + y * y * a) + k * y, -i * s * x - j * y + k * z).normalize();
      ray.origin.set(p[v * 3] + x * 0.0012, p[v * 3 + 1] + y * 0.0012, p[v * 3 + 2] + z * 0.0012);
      const hit = around.raycastFirst(ray, DoubleSide, 0, FAR);
      if (hit) sum += 1 - (hit.distance / FAR) ** 0.7;
    }
    dark[v] = Math.round(255 * sum / RAYS.length);
  }
  return dark;
}

const seen = seenFile ? JSON.parse(readFileSync(seenFile, 'utf8')) : null;
const doc = new Document();
const buffer = doc.createBuffer(), scene = doc.createScene();
let before = 0, after = 0;
for (const [kind, part] of parts) {
  let index = new Uint32Array(part.i);
  before += index.length / 3;
  const close = new Set();   // (the triangles that the Bosch chapter shows close up: never thinned)
  if (seen) {
    const bits = Buffer.from(seen[kind] || '', 'base64'), near = Buffer.from(seen.near?.[kind] || '', 'base64'), kept = [];
    for (let t = 0; t < index.length / 3; t++) if (bits[t >> 3] & (1 << (t & 7))) {
      if (kind === 'symbols' && part.p[index[t * 3] * 3 + 1] > 1.05) continue;   // (the roof's: they stood behind the chapter's title)
      if (near[t >> 3] & (1 << (t & 7)) || part.w[index[t * 3]] === 29) close.add(kept.length / 3);   // (and the seat, which one looks past)
      kept.push(index[t * 3], index[t * 3 + 1], index[t * 3 + 2]);
    }
    index = new Uint32Array(kept);
  }
  if (!index.length) continue;
  // the same corner written once
  let p = new Float32Array(part.p), n = new Float32Array(part.n), t = new Float32Array(part.t), w = new Uint8Array(part.w);
  if (seen) {
    const ids = new Map(), P = [], N = [], T = [], G = [];
    index = index.map((v) => {
      const key = [p[v * 3], p[v * 3 + 1], p[v * 3 + 2]].map((x) => Math.round(x * 2e4)).join() + ',' + [n[v * 3], n[v * 3 + 1], n[v * 3 + 2]].map((x) => Math.round(x * 50)).join() + `,${w[v]}` + (t.length ? `,${t[v * 2]},${t[v * 2 + 1]}` : '');
      let id = ids.get(key);
      if (id === undefined) { id = ids.size; ids.set(key, id); P.push(p[v * 3], p[v * 3 + 1], p[v * 3 + 2]); N.push(n[v * 3], n[v * 3 + 1], n[v * 3 + 2]); if (t.length) T.push(t[v * 2], t[v * 2 + 1]); G.push(w[v]); }
      return id;
    });
    p = new Float32Array(P); n = new Float32Array(N); t = new Float32Array(T); w = new Uint8Array(G);
    if (THIN[kind]) {
      // (each part by itself: they come apart. How far the shape may move is of the whole car's length)
      const [ratio, error] = THIN[kind], split = new Map(), thin = [];
      for (let k = 0; k < index.length; k += 3) { const g = close.has(k / 3) ? -1 : w[index[k]]; if (!split.has(g)) split.set(g, []); split.get(g).push(index[k], index[k + 1], index[k + 2]); }
      for (const [g, list] of split) {
        if (g < 0) { for (const v of list) thin.push(v); continue; }
        const [less] = MeshoptSimplifier.simplifyWithAttributes(new Uint32Array(list), p, 3, n, 3, [0.4, 0.4, 0.4], null, Math.floor(list.length * ratio / 3) * 3, error * 4.7, close.size ? ['ErrorAbsolute', 'LockBorder'] : ['ErrorAbsolute']);
        for (const v of less) thin.push(v);
      }
      index = new Uint32Array(thin);
    }
  }
  after += index.length / 3;
  console.log(kind.padEnd(8), part.i.length / 3, '->', index.length / 3);
  const dark = seen && !SHEER.test(kind) ? hidden(p, n) : null, told = new Uint8Array(w.length * 2);
  w.forEach((g, v) => { told[v * 2] = g; if (dark) told[v * 2 + 1] = dark[v]; });
  const acc = (type, array) => doc.createAccessor().setType(type).setArray(array).setBuffer(buffer);
  const prim = doc.createPrimitive().setIndices(acc('SCALAR', index)).setAttribute('POSITION', acc('VEC3', p)).setAttribute('NORMAL', acc('VEC3', n)).setAttribute('_PART', acc('VEC2', told));
  if (t.length) {
    prim.setAttribute('TEXCOORD_0', acc('VEC2', t));
    const m = pictured.get(kind), [base, relief, size] = PICTURES[kind], made = doc.createMaterial(kind);
    const small = async (tex) => doc.createTexture(kind).setMimeType('image/webp')
      .setImage(new Uint8Array(await sharp(kind === 'symbols' ? await wiped(tex.getImage()) : tex.getImage()).resize({ width: size, withoutEnlargement: true }).webp({ quality: 86, alphaQuality: kind === 'symbols' ? 100 : 90 }).toBuffer()));
    if (base) made.setBaseColorTexture(await small(m.getBaseColorTexture()));
    if (relief) made.setNormalTexture(await small(m.getNormalTexture()));
    prim.setMaterial(made);
  }
  scene.addChild(doc.createNode(kind).setMesh(doc.createMesh(kind).addPrimitive(prim)));
}
console.log('triangles', before, '->', after);
if (seen) {
  await doc.transform(reorder({ encoder: MeshoptEncoder }), quantize({ quantizePosition: 14, quantizeNormal: 8, quantizeTexcoord: 12 }));
  doc.createExtension(KHRMeshQuantization).setRequired(true);
  doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER });
}
doc.createExtension(EXTTextureWebP).setRequired(true);
await io.write(output, doc);
