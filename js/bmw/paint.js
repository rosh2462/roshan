/* The bodywork's paint (js/bmw/drive.js). It is worked out for every point of the car: a base coat of
 * metal flakes, each lying a little differently, under a clear, hard, mirroring one. And it changes
 * while you watch: new paint runs over the car from its nose to its tail, with the thick wet edge that
 * liquid has. First silver with a satin finish, then a deep metallic blue under gloss.
 *
 * uPaint: where along the car the first and the second coat have got to. */
export const PAINT_HEAD = `
uniform vec4 uPaint; varying vec3 vHome;
float running(vec3 p) {   // how far ahead or behind the wet edge is, here
  float side = abs(p.x);
  return 0.17 * sin(side * 3.3 + p.y * 2.6 + 0.4) + 0.08 * sin(p.y * 8.0 - side * 4.6 + 1.7) + 0.035 * sin(side * 15.0 + p.y * 11.0) - 0.34 * (p.y - 0.7);
}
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
vec3 coatN; float gloss, flaked, wet1, wet2;
`;
// (once the surface's own direction is known, before it is lit)
export const PAINT_BASE = `
  {
    float s = vHome.z + running(vHome), w = 0.004 + fwidth(s);
    wet1 = smoothstep(-w, w, s - uPaint.x); wet2 = smoothstep(-w, w, s - uPaint.y);
    vec3 n = inverseTransformDirection(normal, viewMatrix);
    // the wet edge stands proud of what it runs over
    float d1 = (s - uPaint.x) / 0.05, d2 = (s - uPaint.y) / 0.05;
    float slope = 0.42 * (d1 * exp(-d1 * d1) * step(-0.6, d1) + d2 * exp(-d2 * d2) * step(-0.6, d2)) * smoothstep(0.03, 0.006, w);
    vec3 along = vec3(0.0, 0.0, 1.0); along -= n * dot(along, n);
    n = normalize(n + along * slope);
    coatN = n;
    float silver = wet1 * (1.0 - wet2), blue = wet2;
    float face = clamp(dot(n, normalize(cameraPosition - vSpot)), 0.0, 1.0);
    vec3 satin = vec3(0.30, 0.315, 0.34), deep = mix(vec3(0.004, 0.030, 0.115), vec3(0.006, 0.112, 0.40), pow(face, 1.6));
    diffuseColor.rgb = mix(diffuseColor.rgb, satin, silver); diffuseColor.rgb = mix(diffuseColor.rgb, deep, blue);
    roughnessFactor = mix(mix(roughnessFactor, 0.40, silver), 0.36, blue);
    metalnessFactor = mix(mix(metalnessFactor, 0.96, silver), 0.88, blue);
    flaked = 0.45 * silver + blue; gloss = blue;
    if (flaked > 0.0) n = normalize(n + flakes(vHome) * 0.11 * flaked);
    normal = normalize((viewMatrix * vec4(n, 0.0)).xyz);
  }
`;
// (and lit)
export const PAINT_LIT = `
  {
    vec3 n = inverseTransformDirection(normal, viewMatrix), i = normalize(vSpot - cameraPosition);
    float black = 1.0 - max(wet1, wet2), f = fresnel(i, coatN);
    // (and a panel's folded edge lies in the gap to the next one: dark, not a bright line)
    float open = hollow() * (1.0 - 0.85 * smoothstep(0.3, 0.9, length(fwidth(vNormal))));
    outgoingLight *= open;
    // the lights overhead: in black, in the hard clear coat; in silver, spread by the satin; in blue, both
    vec3 hard = shine(coatN, 0.2) * f;
    vec3 spread = (black < 1.0) ? shine(n, 0.42) * diffuseColor.rgb * 0.62 : vec3(0.0);
    outgoingLight += (hard * max(black, gloss) + spread * (1.0 - black)) * open * hollow();
    #ifdef USE_ENVMAP
      if (gloss > 0.0) {
        vec3 v = normalize(vViewPosition), c = normalize((viewMatrix * vec4(coatN, 0.0)).xyz);
        outgoingLight = outgoingLight * (1.0 - 0.6 * f * gloss) + getIBLRadiance(v, c, 0.06) * f * gloss * open;
      }
    #endif
  }
`;
