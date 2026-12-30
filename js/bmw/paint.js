/* The bodywork's paint (js/bmw/drive.js). It is worked out for every point of the car: a base coat of
 * metal flakes, each lying a little differently, under a clear, hard, mirroring one; and at first,
 * beads of water on it. On the way round the car it is seen being built up, layer by layer
 * (passes.js). */
export const PAINT_HEAD = `
vec3 chance(vec3 cell) {
  uvec3 v = uvec3(ivec3(floor(cell)) + 65536) * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return vec3(v) / 2147483648.0 - 1.0;
}
// flakes under a millimetre across. From farther away several of them count as one, and lie more
// evenly together: the paint shimmers close by, is smooth from afar, and never flickers
vec3 flakes(vec3 p) {
  float size = max(1.0, length(fwidth(p)) * 0.85 / 0.0008), l = log2(size), f = fract(l), k = exp2(floor(l));
  return mix(chance(p / (0.0008 * k)), chance(p / (0.0016 * k)), f) * pow(size, -0.85);
}
// The same flakes under a magnifying glass: each a small flat mirror of its own, lying a little askew
// in the lacquer. (Which one is nearest, and how near its edge is.)
vec4 flake(vec3 p) {
  vec3 g = floor(p), f = p - g, id = g; float d1 = 9.0, d2 = 9.0;
  for (int k = 0; k < 27; k++) {
    vec3 c = vec3(k % 3, (k / 3) % 3, k / 9) - 1.0, o = c + 0.5 + 0.42 * chance(g + c + 0.5) - f; float d = dot(o, o);
    if (d < d1) { d2 = d1; d1 = d; id = g + c; } else if (d < d2) d2 = d;
  }
  return vec4(chance(id + 0.5), sqrt(d2) - sqrt(d1));
}
uniform float uFlake;   // (how large they are shown, in metres)
// Beads of water: in every small cube of space there may be a ball, and where the surface cuts it, a
// drop stands. So they lie on any shape, with no seams. (How the water's surface leans, and how far
// from the drop's middle this is, 0..1; more: outside.)
vec4 bead(vec3 p, vec3 n, float cell, float seed, float grown) {
  // (the cubes stand askew, so that no rows of drops show)
  const mat3 askew = mat3(0.7544, -0.5133, 0.4092, 0.6493, 0.6920, -0.3155, -0.1212, 0.5037, 0.8553);
  p = askew * p; n = askew * n;
  vec3 g = floor(p / cell + seed), h = chance(g + 0.5), k = chance(g + 7.5);
  float R = cell * mix(0.17, 0.40, k.x * k.x) * grown * step(k.y, 0.8);
  vec3 d = p - (g - seed + 0.5 + h * 0.15) * cell; float off = dot(d, n), r2 = R * R - off * off;
  if (r2 < cell * cell * 0.0016) return vec4(0.0, 0.0, 0.0, 9.0);
  d -= n * off; float r = sqrt(r2), q = length(d) / r;
  return vec4((d / r) * askew, q);
}
vec3 coatN; float gloss, flaked, tile, shown, coated; vec4 drop;
`;
// (once the surface's own direction is known, before it is lit)
export const PAINT_BASE = `
  {
    vec3 n = inverseTransformDirection(normal, viewMatrix), at = vHome; float px = length(fwidth(at));
    vec4 on = layered() ? passed(at) : vec4(step(uLayer.w, -4.0));
    coatN = n; coated = on.z; gloss = on.w; flaked = on.z; tile = 1.0; shown = 0.0; drop = vec4(0.0, 0.0, 0.0, 9.0);
    float face = clamp(dot(n, normalize(cameraPosition - vSpot)), 0.0, 1.0);
    vec3 deep = mix(vec3(0.004, 0.030, 0.115), vec3(0.006, 0.112, 0.40), pow(face, 1.6));
    diffuseColor.rgb = mix(diffuseColor.rgb, deep, coated);
    roughnessFactor = mix(roughnessFactor, 0.36, coated); metalnessFactor = mix(metalnessFactor, 0.88, coated);
    if (coated > 0.0 && layered() && along(at) - uLayer.w < 0.22) {
      vec4 f = flake(at / uFlake);
      // (as many as fall on one pixel show as one: from afar they melt into a sheen)
      // (under the clear coat they are seen a little farther, as through glass)
      shown = smoothstep(0.9, 0.3, px / uFlake) * coated * (1.0 - gloss * smoothstep(0.0, 0.22, along(at) - uLayer.w));
      n = normalize(mix(n, normalize(n + f.xyz * 0.32), shown));
      tile = mix(1.0, mix(0.62, 1.0, smoothstep(0.0, 0.10, f.w)), shown);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.07, 0.17, 0.40) * (1.0 + 0.5 * f.y) + vec3(0.14, 0.15, 0.17) * max(0.0, f.x), shown);
      roughnessFactor = mix(roughnessFactor, 0.22, shown); metalnessFactor = mix(metalnessFactor, 1.0, shown);
    }
    if (flaked > 0.0) n = normalize(n + flakes(at) * 0.11 * flaked * (1.0 - shown) * (1.0 - 0.6 * uGuest));   // (calmer beside the dummy head)
    if (uWet.z > 0.0) {
      // (they grow behind the edge the water comes with, and shrink away behind the one it dries with)
      float s = along(at), grown = smoothstep(0.0, 0.10, s - uWet.x) * smoothstep(0.0, 0.25, uWet.y - s + 0.12 * chance(floor(at / 0.03)).x);
      if (grown > 0.0) {
        vec4 a = px < 0.0055 ? bead(at, coatN, 0.034, 0.0, grown) : vec4(9.0), b = px < 0.0032 ? bead(at, coatN, 0.019, 3.3, grown) : vec4(9.0), c = px < 0.0017 ? bead(at, coatN, 0.0105, 5.7, grown) : vec4(9.0);
        drop = a.w < 1.3 ? a : b.w < 1.3 ? b : c;
      }
    }
    normal = normalize((viewMatrix * vec4(n, 0.0)).xyz);
  }
`;
// (and lit)
export const PAINT_LIT = `
  {
    vec3 n = inverseTransformDirection(normal, viewMatrix), i = normalize(vSpot - cameraPosition);
    float f = fresnel(i, coatN), bare = layered() ? passed(vHome).x * (1.0 - coated) : 0.0, black = 1.0 - max(coated, bare);
    // (and a panel's folded edge lies in the gap to the next one: dark, not a bright line)
    float open = hollow() * (1.0 - 0.85 * smoothstep(0.3, 0.9, length(fwidth(vNormal))));
    outgoingLight = (outgoingLight + diffuseColor.rgb * 0.16 * shown) * open * tile;
    // the lights overhead: in black, in the hard clear coat; in the flakes, spread; in blue, both
    vec3 hard = shine(coatN, layered() ? mix(0.2, 0.08, gloss) : 0.2) * f;
    vec3 spread = (black < 1.0) ? shine(n, mix(0.42, 0.24, max(shown, bare))) * diffuseColor.rgb * 0.62 : vec3(0.0);
    outgoingLight += (hard * max(black, gloss) + spread * (1.0 - black) * tile) * open * hollow();
    #ifdef USE_ENVMAP
      if (gloss > 0.0) {
        vec3 v = normalize(vViewPosition), c = normalize((viewMatrix * vec4(coatN, 0.0)).xyz);
        outgoingLight = outgoingLight * (1.0 - 0.6 * f * gloss) + getIBLRadiance(v, c, 0.06) * f * gloss * open;
      }
    #endif
    if (drop.w < 1.3) {
      // a drop is a small lens: dark towards the light, bright where it gathers it on the far side,
      // with a sharp picture of the lights on it and a soft shadow round its foot
      float q = drop.w, in_ = smoothstep(1.0 + fwidth(q), 1.0 - fwidth(q), q); vec3 sky = normalize(vec3(0.25, 1.0, 0.1)); sky = normalize(sky - coatN * dot(sky, coatN) + 1e-4);
      vec3 w = normalize(coatN + drop.xyz * 0.85 / sqrt(max(0.12, 1.12 - q * q)));
      float lens = mix(0.5, 2.1, smoothstep(0.75, -0.85, dot(drop.xyz, sky)));
      vec3 c = outgoingLight * lens + diffuseColor.rgb * 0.05 * smoothstep(0.2, -0.9, dot(drop.xyz, sky));
      float g = fresnel(i, w);
      c += shine(w, 0.12) * g * open;
      #ifdef USE_ENVMAP
        c += getIBLRadiance(normalize(vViewPosition), normalize((viewMatrix * vec4(w, 0.0)).xyz), 0.05) * g * open;
      #endif
      outgoingLight = mix(outgoingLight * mix(0.55, 1.0, smoothstep(0.95, 1.3, q)), c, in_);
    }
  }
`;
