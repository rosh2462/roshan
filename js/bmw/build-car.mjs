/* Makes assets/bmw-drive/car.glb, the light copy of the 3D car driven round between chapters 01 and
 * 02 (js/bmw/drive.js), from the full model:
 *   "BMW M4 f82" by Black Snow, CC BY 4.0
 *   https://sketchfab.com/3d-models/bmw-m4-f82-8e87379f40fd40dcac0a751e22c1a188
 * Parts the camera never sees are left out, the rest is merged into one mesh per kind of surface
 * (named as drive.js dresses them), thinned out and packed (meshopt).
 *
 *   node js/bmw/build-car.mjs <full.glb> <out.glb> [seen.json]
 *
 * seen.json: per surface, which triangles the camera's path ever shows; the others are dropped.
 * Without it everything is kept, unthinned (that copy is what the path is measured on).
 * Needs @gltf-transform/core, @gltf-transform/extensions, @gltf-transform/functions, meshoptimizer, sharp. */
import { readFileSync } from 'node:fs';
import { Document, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions';
import { quantize, reorder } from '@gltf-transform/functions';
import sharp from 'sharp';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';

const [, , input, output, seenFile] = process.argv;
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });

// machinery, and the second and third versions of trims the model carries on top of each other
const SKIP = /exhaust|header_i6|engine|upperarm|transfercase|tierod|swaybar|subframe|strut|steeringbox|spring|shock|lowerarm|hub_F|heatshield|halfshaft|driveshaft|_diff_|_diff$|transmission|bumper_Support|underbody|mudflaps|trim_forged|mirror_forged|interior_trim_black|upper_trim_black|interior_mirror_ARm4|console_trim_ARm4|canards|gts_pad/;
const surface = (name, mat) => {
  if (/runninglight/.test(mat)) return 'halo';
  if (/headsignal_L$/.test(mat)) return 'brow';
  if (/bmw_logo/.test(mat)) return 'logo';
  if (/etkc_screen|transparent|hedlight_o|Mpower|V_logo|reset_badge|Badge|int_decals_pad/.test(mat)) return null;
  const inside = /interior|seat|doorpanel|steer|sunvisor|stalk|pedal|needle/.test(name);
  if (/^ARm4_rgb/.test(mat)) return 'strip';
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
  // (seen from the front, the tail lights would shine through the empty engine bay)
  if (/taillight_alt|rev|chmsl/.test(mat)) return 'trim';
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
// Two solid white shapes among the symbols (a lever's grips) would shine like lamps: left out.
async function wiped(image) {
  const { data, info } = await sharp(image).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (const [x0, y0, x1, y1] of [[76, 324, 376, 404]]) for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) data[(y * info.width + x) * 4 + 3] = 0;
  return sharp(data, { raw: info }).png().toBuffer();
}
// The model's racing buckets stand between the camera and the dashboard: lower ones here.
const SEAT = [0.35, 0.7];
// the pictures the surfaces carry: [colour, relief, size]
const PICTURES = { logo: ['base', null, 512], symbols: ['base', null, 1024], stitch: ['base', null, 256], weave: [null, 'normal', 128], leather: [null, 'normal', 256] };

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
    // the far side's wheels are only ever glimpsed through the bumper: their tyres are enough
    if ((kind === 'rim' || kind === 'caliper') && m[12] < -0.3) continue;
    if (PICTURES[kind] && !pictured.has(kind)) {
      const m = prim.getMaterial(), [base, relief] = PICTURES[kind];
      if ((!base || m.getBaseColorTexture()) && (!relief || m.getNormalTexture())) pictured.set(kind, m);
    }
    const turn = needle(name);
    const P = prim.getAttribute('POSITION'), N = prim.getAttribute('NORMAL'), T = prim.getAttribute('TEXCOORD_0'), I = prim.getIndices();
    if (!parts.has(kind)) parts.set(kind, { p: [], n: [], t: [], i: [] });
    const out = parts.get(kind), base = out.p.length / 3, a = [], b = [];
    for (let k = 0; k < P.getCount(); k++) {
      P.getElement(k, a); const at = mul(m, a[0], a[1], a[2], 1); if (/buckedseat/.test(name)) at[1] = SEAT[0] + (at[1] - SEAT[0]) * SEAT[1]; out.p.push(...(turn ? turn(at, true) : at));
      N.getElement(k, b); let v = mul(m, b[0], b[1], b[2], 0); if (turn) v = turn(v, false); const l = Math.hypot(...v) || 1; out.n.push(v[0] / l, v[1] / l, v[2] / l);
      if (PICTURES[kind]) { const uv = T ? T.getElement(k, []) : [0, 0]; out.t.push(uv[0], uv[1]); }
    }
    const count = I ? I.getCount() : P.getCount();
    for (let k = 0; k < count; k++) out.i.push(base + (I ? I.getScalar(k) : k));
  }
}

const seen = seenFile ? JSON.parse(readFileSync(seenFile, 'utf8')) : null;
const doc = new Document();
const buffer = doc.createBuffer(), scene = doc.createScene();
let before = 0, after = 0;
for (const [kind, part] of parts) {
  let index = new Uint32Array(part.i);
  before += index.length / 3;
  if (seen) {
    const bits = Buffer.from(seen[kind] || '', 'base64'), kept = [];
    for (let t = 0; t < index.length / 3; t++) if (bits[t >> 3] & (1 << (t & 7))) kept.push(index[t * 3], index[t * 3 + 1], index[t * 3 + 2]);
    index = new Uint32Array(kept);
  }
  if (!index.length) continue;
  // the same corner written once
  let p = new Float32Array(part.p), n = new Float32Array(part.n), t = new Float32Array(part.t);
  if (seen) {
    const ids = new Map(), P = [], N = [], T = [];
    index = index.map((v) => {
      const key = [p[v * 3], p[v * 3 + 1], p[v * 3 + 2]].map((x) => Math.round(x * 2e4)).join() + ',' + [n[v * 3], n[v * 3 + 1], n[v * 3 + 2]].map((x) => Math.round(x * 50)).join() + (t.length ? `,${t[v * 2]},${t[v * 2 + 1]}` : '');
      let id = ids.get(key);
      if (id === undefined) { id = ids.size; ids.set(key, id); P.push(p[v * 3], p[v * 3 + 1], p[v * 3 + 2]); N.push(n[v * 3], n[v * 3 + 1], n[v * 3 + 2]); if (t.length) T.push(t[v * 2], t[v * 2 + 1]); }
      return id;
    });
    p = new Float32Array(P); n = new Float32Array(N); t = new Float32Array(T);
    if (THIN[kind]) {
      const [ratio, error] = THIN[kind];
      [index] = MeshoptSimplifier.simplifyWithAttributes(index, p, 3, n, 3, [0.4, 0.4, 0.4], null, Math.floor(index.length * ratio / 3) * 3, error, []);
    }
  }
  after += index.length / 3;
  console.log(kind.padEnd(8), part.i.length / 3, '->', index.length / 3);
  const acc = (type, array) => doc.createAccessor().setType(type).setArray(array).setBuffer(buffer);
  const prim = doc.createPrimitive().setIndices(acc('SCALAR', index)).setAttribute('POSITION', acc('VEC3', p)).setAttribute('NORMAL', acc('VEC3', n));
  if (t.length) {
    prim.setAttribute('TEXCOORD_0', acc('VEC2', t));
    const m = pictured.get(kind), [base, relief, size] = PICTURES[kind], made = doc.createMaterial(kind);
    const small = async (tex) => doc.createTexture(kind).setMimeType('image/webp')
      .setImage(new Uint8Array(await sharp(kind === 'symbols' ? await wiped(tex.getImage()) : tex.getImage()).resize({ width: size, withoutEnlargement: true }).webp({ quality: 86, alphaQuality: 90 }).toBuffer()));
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
