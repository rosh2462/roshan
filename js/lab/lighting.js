import * as THREE from 'three';
import { lerp } from './timeline.js';

/* Two lightings for one room — that is the Blender → Unity moment.
 *
 * While the lab is being modelled it is lit the way a modelling viewport lights
 * a scene: even, neutral, cool, with soft shadows and nothing switched on. When
 * the scene is brought into Unity (`unity` 0 → 1) it is lit like a place: a warm
 * key from the window side with real contrast and full shadows, the cool rim
 * from behind, and the practicals — desk lamps and the glow of the monitors —
 * coming on. Same room, same objects; only the light changes. */
export function createLighting(scene, quality) {
  const group = new THREE.Group();

  const hemi = new THREE.HemisphereLight(0xa9bcdc, 0x34302a, 1.5);
  group.add(hemi);

  const key = new THREE.DirectionalLight(0xf3f6ff, 1.5);
  key.position.set(-7, 15, 10);
  key.castShadow = true;
  const s = quality.shadowSize;
  key.shadow.mapSize.set(s, s);
  const cam = key.shadow.camera;
  cam.left = -9;
  cam.right = 9;
  cam.top = 9;
  cam.bottom = -9;
  cam.near = 2;
  cam.far = 42;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.035;
  group.add(key, key.target);

  const rim = new THREE.DirectionalLight(0x8fb0ea, 0.35);
  rim.position.set(11, 7, -5);
  group.add(rim);

  // Practicals — no shadows, they only warm the space around them.
  const lampA = new THREE.PointLight(0xffc98a, 0, 4, 2);
  const lampB = new THREE.PointLight(0xffc98a, 0, 3.5, 2);
  group.add(lampA, lampB);

  scene.add(group);

  const lampA0 = new THREE.Vector3(), lampB0 = new THREE.Vector3();
  const lampWarm = lampB.color.clone();
  const cool = new THREE.Color(0xf3f6ff);
  const warm = new THREE.Color(0xffd3a0);
  const red = new THREE.Color(0xff2f62);
  const sky = hemi.color.clone(), ground = hemi.groundColor.clone();
  const skyRed = new THREE.Color(0xa8303c), groundRed = new THREE.Color(0x4a0c14);
  const hasShadowIntensity = 'intensity' in key.shadow;

  return {
    group,
    setPractical(a, b) {
      lampA0.copy(a);
      lampB0.copy(b);
    },
    // `unity` is how far the scene has gone from viewport to engine (0..1). Then, as the camera
    // leaves for the monitor: `out`, how far the daylight has gone down, `lamps`, the desk lamps
    // after it, and `glow`, how much the game on the monitor lights the room instead, in its own
    // red. (That is the lamps' own two lights, moved once they are out: one more light would cost
    // every pixel of the room, all the way through. `glowAt`: one on the desk before the screen, one
    // at the wall behind it, so the room keeps its depth.)
    update({ unity = 0, out = 0, lamps = 0, glow = 0, glowAt = null } = {}) {
      hemi.color.copy(sky).lerp(skyRed, glow);
      hemi.groundColor.copy(ground).lerp(groundRed, glow);
      hemi.intensity = lerp(1.5, 0.62, unity) * (1 - 0.35 * out) + 2.2 * lamps * (1 - lamps) + 0.95 * glow;   // (nor dark between the two)
      key.color.copy(cool).lerp(warm, unity);
      key.intensity = lerp(2.3, 3.4, unity) * (1 - out);
      if (hasShadowIntensity) key.shadow.intensity = lerp(0.5, 1, unity);
      rim.intensity = lerp(0.35, 0.7, unity) * (1 - 0.3 * out);
      const moved = lamps > 0.5 && glowAt, up = lamps * 2 - 1;
      lampA.position.copy(moved ? glowAt[1] : lampA0);
      lampA.color.copy(moved ? red : lampWarm);
      lampA.distance = moved ? 9 : 4;
      lampA.intensity = moved ? 7.5 * up * glow : 6 * unity * (1 - lamps * 2);
      lampB.position.copy(moved ? glowAt[0] : lampB0);
      lampB.color.copy(moved ? red : lampWarm);
      lampB.distance = moved ? 6 : 3.5;
      lampB.intensity = moved ? 1.7 * up * glow : 5 * unity * (1 - lamps * 2);
    },
  };
}
