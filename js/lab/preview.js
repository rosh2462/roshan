import * as THREE from 'three';
import { drawTexture } from './materials.js';
import { seg, smooth } from './timeline.js';

/* NeuroMaze, on the selected monitor: what the screen writes over the game. The game itself, behind
 * the glass, is a real place (hall.js). REC, its name and a play button are one painted layer, over
 * which the shader adds what moves: a CRT power-on, a slow ping round the button, a hover lift and
 * a flash when it is pressed. */

const FONT = '"Space Grotesk", "Inter", "Segoe UI", system-ui, sans-serif';
const W = 1024;
const H = 614;
// The play button's centre (uv, y up) and radius (in screen heights): low on the right, as on the
// games' own cards, so the way through the ring is clear.
const BUTTON = { x: 0.895, y: 0.16, r: 0.085 };

function spaced(g, text, x, y, spacing, align = 'left') {
  const widths = [...text].map((c) => g.measureText(c).width);
  const total = widths.reduce((a, b) => a + b, 0) + spacing * (text.length - 1);
  let at = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
  [...text].forEach((c, i) => { g.fillText(c, at, y); at += widths[i] + spacing; });
}

function paintChrome(g, w, h) {
  g.textBaseline = 'alphabetic';
  // REC, as on the poster's capture.
  g.fillStyle = '#ff3355';
  g.beginPath();
  g.arc(50, 56, 10, 0, Math.PI * 2);
  g.fill();
  g.font = `700 28px ${FONT}`;
  g.fillStyle = 'rgba(255,240,240,0.92)';
  spaced(g, 'REC', 70, 66, 4);

  // Title and genre, low and left.
  g.save();
  g.font = `700 92px ${FONT}`;
  g.shadowColor = 'rgba(255,51,85,0.75)';
  g.shadowBlur = 28;
  g.fillStyle = '#fff3f3';
  g.fillText('NeuroMaze', 40, h - 48);
  g.restore();
  // Just the title: the genre (too small to read at a monitor's size on a phone) is on the game's
  // card, and where the game lives is the label's job ("Up next").
}

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uChrome;
  uniform float uOn;
  uniform float uTime;
  uniform float uHover;
  uniform float uTap;
  uniform float uFade;
  uniform vec3 uButton;
  varying vec2 vUv;
  void main() {
    // Power on like a CRT: a bright line opens into the picture.
    float open = smoothstep(0.08, 0.7, uOn);
    float halfOpen = max(open * 0.5, 0.003);
    if (uOn < 0.001 || abs(vUv.y - 0.5) > halfOpen) discard;
    vec2 uv = vec2(vUv.x, 0.5 + (vUv.y - 0.5) / max(open, 0.006));
    float show = uFade * smoothstep(0.6, 1.0, uOn);

    // The shade under the words, then the words. (vec4: a colour laid over what is there.)
    vec2 q = (vUv - 0.5) * vec2(1.0, 1.12);
    float shade = 0.72 * smoothstep(0.42, 0.0, vUv.y) + 0.30 * smoothstep(0.80, 1.0, vUv.y) + 0.30 * smoothstep(0.35, 0.72, length(q));
    vec4 c = vec4(vec3(0.0), min(shade, 0.85) * show);
    // Faint scanlines that roll slowly.
    c.a += (0.05 + 0.05 * sin(vUv.y * 980.0 - uTime * 4.0)) * uFade;
    vec4 chrome = texture2D(uChrome, uv);
    float ink = chrome.a * show;
    c = vec4(c.rgb * (1.0 - ink) + chrome.rgb * ink, c.a * (1.0 - ink) + ink);

    // The play button: a dark glass disc, a bright rim and a triangle,
    // lifting on hover; a ping leaves it every couple of seconds.
    vec2 p = (vUv - uButton.xy) * vec2(1.6667, 1.0);
    float r = length(p);
    float radius = uButton.z * (1.0 + 0.06 * uHover);
    float disc = 0.62 * (1.0 - smoothstep(radius - 0.004, radius, r)) * show;
    c = vec4(c.rgb * (1.0 - disc) + vec3(0.03, 0.01, 0.015) * disc, c.a * (1.0 - disc) + disc);
    float rim = smoothstep(radius - 0.010, radius - 0.005, r) * (1.0 - smoothstep(radius, radius + 0.004, r));
    vec2 t = p / radius;
    float tri = smoothstep(-0.36, -0.32, t.x) * (1.0 - smoothstep(-0.02, 0.02, abs(t.y) - (0.5 - t.x) * 0.58));
    c.rgb += vec3(1.0, 0.96, 0.94) * min(rim * 0.85 + tri * 0.95, 1.0) * (0.92 + 0.5 * uHover) * show;
    float period = mix(2.2, 1.3, uHover);
    float ping = fract(uTime / period);
    float ring = (1.0 - smoothstep(0.0, 0.006, abs(r - radius - ping * 0.09))) * (1.0 - ping) * (1.0 - ping);
    c.rgb += vec3(1.0, 0.55, 0.6) * ring * 0.9 * show;

    // Pressed: a soft white burst from the button, then the flight begins.
    float burst = 0.85 * (1.0 - smoothstep(uTap * 0.9, uTap * 0.9 + 0.12, r)) * (1.0 - uTap) * step(0.001, uTap) * uFade;
    c = vec4(c.rgb * (1.0 - burst) + vec3(1.0, 0.97, 0.95) * burst, c.a * (1.0 - burst) + burst);

    // The opening line glows as the picture comes up.
    float edge = 1.0 - smoothstep(0.0, 0.02, halfOpen - abs(vUv.y - 0.5));
    c.rgb += vec3(1.0, 0.92, 0.88) * edge * (1.0 - smoothstep(0.75, 1.0, open));
    gl_FragColor = c;
    #include <colorspace_fragment>
  }
`;

export function neuroMazePreview(geometry, { w, h }) {
  const chrome = drawTexture((g, cw, ch) => paintChrome(g, cw, ch), W, H, { redraw: true });
  const uniforms = {
    uChrome: { value: chrome },
    uOn: { value: 0 },
    uTime: { value: 0 },
    uHover: { value: 0 },
    uTap: { value: 0 },
    uFade: { value: 1 },
    uButton: { value: new THREE.Vector3(BUTTON.x, BUTTON.y, BUTTON.r) },
  };
  // (laid over the picture; the picture's alpha stays as it is: hall.js)
  const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, toneMapped: false, transparent: true, depthWrite: false,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor });
  // It is drawn with the place behind the glass; in the room only its spot is kept.
  const mesh = new THREE.Mesh(geometry);
  mesh.visible = false;
  const glass = { mesh: new THREE.Mesh(new THREE.PlaneGeometry(w, h), material), textures: [chrome], fade(v) { uniforms.uFade.value = v; } };
  glass.mesh.frustumCulled = false;

  let hoverGoal = 0;
  let tapStart = -1;
  let last = 0;
  return {
    mesh, glass,
    // how far the picture has opened, 0 to 1
    get open() { return uniforms.uOn.value < 0.001 ? 0 : Math.max(smooth(seg(uniforms.uOn.value, 0.08, 0.7)), 0.006); },
    setOn(value) { uniforms.uOn.value = value; },
    setHover(value) { hoverGoal = value ? 1 : 0; },
    press() { tapStart = performance.now(); },
    // Per frame: time, eased hover and the press flash.
    animate(t) {
      const dt = Math.min(0.05, Math.max(0, t - last));
      last = t;
      uniforms.uTime.value = t;
      uniforms.uHover.value += (hoverGoal - uniforms.uHover.value) * (1 - Math.exp(-dt * 10));
      uniforms.uTap.value = tapStart < 0 ? 0 : Math.min(1, (performance.now() - tapStart) / 520);
      if (uniforms.uTap.value >= 1) tapStart = -1;
    },
  };
}
