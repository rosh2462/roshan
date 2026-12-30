/* The wind tunnel (js/bmw/drive.js): thin threads of smoke that lie along the car, as they are used
 * to see the air. They come from ahead, follow the bonnet, the screen and the roof, tear at the
 * mirrors and behind the boot, and run the faster the faster the wind is. */
import * as THREE from 'three';

// The way the air takes over the middle of the car: [z, height].
const OVER = [[8.6, 0.70], [6.6, 0.70], [5.4, 0.70], [4.2, 0.70], [3.1, 0.715], [2.45, 0.78], [2.0, 0.875], [1.6, 0.975], [1.1, 1.05], [0.72, 1.11], [0.42, 1.245], [0.15, 1.385], [-0.15, 1.455], [-0.6, 1.475], [-1.0, 1.455], [-1.4, 1.385], [-1.8, 1.275], [-2.2, 1.19], [-2.7, 1.13], [-3.4, 1.06], [-4.3, 0.98]];
// (beside it: past the mirror and along the windows, and lower down along the doors)
const PAST = [[8.6, 0.80, 0.70], [6.6, 0.80, 0.70], [5.4, 0.80, 0.70], [4.0, 0.80, 0.71], [2.9, 0.81, 0.77], [2.2, 0.85, 0.90], [1.5, 0.93, 0.99], [0.95, 0.98, 1.035], [0.45, 1.03, 1.075], [0.1, 1.0, 1.085], [-0.4, 0.94, 1.08], [-1.0, 0.92, 1.05], [-1.7, 0.93, 1.0], [-2.4, 0.86, 0.95], [-3.2, 0.76, 0.9], [-4.3, 0.7, 0.84]];

export function threads(air, clouds) {
  const lines = [];
  for (const x of [-0.6, -0.3, 0, 0.3, 0.6]) {
    // (the roof and the bonnet are lower towards their sides; round the cabin the air spreads a little)
    lines.push({ tear: -2.0, wide: 1, at: OVER.map(([z, y]) => { const on = Math.max(0, 1 - Math.abs(z) / 2.6), k = x * x; return new THREE.Vector3(x * (0.92 + 0.14 * on), y - k * (0.32 * on), z); }) });
  }
  for (const side of [-1, 1]) lines.push({ tear: 0.28, wide: 0.9, at: PAST.map(([z, x, y]) => new THREE.Vector3(x * side, y, z)) });
  const N = 210, position = [], along = [], shape = [], index = [];
  lines.forEach((line, id) => {
    const curve = new THREE.CatmullRomCurve3(line.at, false, 'centripetal'), p = new THREE.Vector3(), t = new THREE.Vector3(), first = position.length / 3;
    let far = 0; const was = new THREE.Vector3();
    for (let i = 0; i <= N; i++) {
      curve.getPoint(i / N, p); curve.getTangent(i / N, t);
      if (i) far += p.distanceTo(was); was.copy(p);
      for (const side of [-1, 1]) { position.push(p.x, p.y, p.z); along.push(t.x, t.y, t.z, side); shape.push(far, id, Math.max(0, line.tear - p.z), line.wide); }
      if (i) { const a = first + i * 2; index.push(a - 2, a - 1, a, a - 1, a + 1, a); }
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3)); g.setAttribute('along', new THREE.Float32BufferAttribute(along, 4)); g.setAttribute('shape', new THREE.Float32BufferAttribute(shape, 4)); g.setIndex(index);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    // (uAir: how far they have come, where they have ended, in metres along the car; how far the air has gone; how fast it is, 0..1)
    uniforms: { uAir: air, uFrom: { value: 8.2 }, uClouds: { value: clouds } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `attribute vec4 along, shape; uniform vec4 uAir; uniform sampler2D uClouds; varying vec4 v; varying float at;
      void main() {
        vec3 p = position; float torn = shape.z, id = shape.y, s = shape.x - uAir.z;
        // behind where it tears, the thread wavers and curls, the more the farther it has come
        float wild = 0.11 * smoothstep(0.0, 2.2, torn);
        p.x += wild * (sin(s * 4.1 + id * 2.1) + 0.5 * sin(s * 8.7 + id)) * 0.6 + 0.004 * sin(s * 1.3 + id * 1.7);
        p.y += wild * (sin(s * 3.3 + id * 4.7) + 0.5 * sin(s * 7.1 + id * 3.0)) * 0.7;
        float w = (0.024 + 0.13 * smoothstep(0.0, 2.0, torn)) * shape.w;
        vec3 side = normalize(cross(along.xyz, p - cameraPosition));
        v = vec4(along.w, shape.x, id, torn); at = position.z;
        gl_Position = projectionMatrix * viewMatrix * vec4(p + side * w * along.w, 1.0);
      }`,
    fragmentShader: `varying vec4 v; varying float at; uniform vec4 uAir; uniform float uFrom; uniform sampler2D uClouds;
      void main() {
        float s = v.y - uAir.z, torn = smoothstep(0.0, 1.8, v.w);
        // (fine strands, drawn out along the way; broken up where it is torn)
        // (how far along the pattern this is: it lies three times as close where the thread is torn)
        float q = min(v.w / 1.8, 1.0), way = 0.05 * v.y + 0.11 * (1.8 * q * q * q * (1.0 - 0.5 * q) + max(0.0, v.w - 1.8)) - 0.08 * uAir.z;
        float strands = texture2D(uClouds, vec2(v.x * mix(0.05, 0.12, torn) + v.z * 0.37, way)).g, puff = texture2D(uClouds, vec2(v.x * 0.03 + v.z * 0.19, s * 0.09 + 0.4)).r;
        float body = exp(-v.x * v.x * mix(5.5, 3.2, torn)) * smoothstep(1.0, 0.75, abs(v.x));
        float d = body * mix(0.65 + 0.5 * strands, 1.7 * strands * (0.35 + 0.9 * puff), torn) * mix(1.0, 0.42, torn);
        d *= smoothstep(uAir.x, uAir.x + 0.7, at) * smoothstep(uAir.y, uAir.y - 0.7, at) * smoothstep(uFrom, uFrom * 0.55 + 0.4, at) * smoothstep(-4.1, -2.9, at);
        gl_FragColor = vec4(vec3(0.62, 0.70, 0.80) * d * 0.44, 1.0);
      }`,
  }));
  m.frustumCulled = false; m.renderOrder = 4; return m;
}
