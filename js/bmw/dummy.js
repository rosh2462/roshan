/* The dummy head in the driver's seat (js/bmw/drive.js; made by js/bmw/build-dummy.mjs): it has a
 * microphone in either ear, and puts on the VR headset and the headphones. */
import * as THREE from 'three';

// where it sits: the middle between its ears
export const SEATED = new THREE.Vector3(0.38, 1.12, -0.445);
const BROW = [0.055, 0.088];   // (where the headset touches it: how high, how far ahead)
const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => { const s = clamp(t); return s * s * s * (s * (6 * s - 15) + 10); };

export function seatDummy(model, dress, room) {
  const std = (color, roughness, metalness = 0, more = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, side: THREE.DoubleSide, ...more });
  const looks = {
    head: std(0x8f9297, 0.6), body: std(0x3a3d42, 0.8), steel: std(0xc4c7cb, 0.24, 1), pad: std(0x0d0d0f, 0.58), shell: std(0x131416, 0.36), alu: std(0xb9bcc0, 0.27, 1), cloth: std(0xa9a9a6, 0.85), quest: std(0xffffff, 0.62),
  };
  const all = new THREE.Group(), headset = new THREE.Group(), band = new THREE.Group(), left = new THREE.Group(), right = new THREE.Group();
  const parts = [];
  model.traverse((o) => { if (o.isMesh) parts.push(o); });
  for (const o of parts) {
    const look = o.material.name, name = [o.name, o.parent?.name].find((n) => /^(head|body|steel|cup|band|strap|quest)/.test(n)) || look;
    if (look === 'quest') { looks.quest.map = o.material.map; looks.quest.map.anisotropy = 8; looks.quest.roughnessMap = o.material.roughnessMap; }
    o.material = looks[look];
    const scale = o.parent.scale.x !== 1 ? o.parent : o;   // (packed small: its node says how large, and where)
    const place = new THREE.Matrix4(); scale.updateMatrixWorld(true); place.copy(o.matrixWorld);
    o.removeFromParent(); o.matrixAutoUpdate = false; o.matrix.copy(place);
    if (/^cup/.test(name)) { left.add(o); const m = o.clone(); right.add(m); }
    else if (name === 'band') band.add(o); else if (/quest|strap/.test(name)) headset.add(o); else all.add(o);
  }
  right.scale.x = -1;
  for (const m of Object.values(looks)) { dress(m); m.envMap = room; m.envMapIntensity = 1.5; }
  all.add(headset, band, left, right);
  all.position.copy(SEATED);
  return {
    all, looks,
    // on: how far it has put them on, 0..1: the headset first, then the headphones, wide open over the
    // head and then closed; both come up from its lap, where the door hides them
    pose(on) {
      const rise = ease(on / 0.3), near = ease((on - 0.1) / 0.34), down = ease((on - 0.2) / 0.42), b = ease((on - 0.5) / 0.34), close = ease((on - 0.78) / 0.22), rise2 = ease((on - 0.28) / 0.34);
      // (as anyone does: the visor to the face first, its straps up in the air, then those down over
      // the back of the head. It turns about where it touches the forehead)
      const a = 0.9 * (1 - down), far = 0.24 * (1 - near) + 0.075 * Math.sin(a);
      headset.rotation.x = a; headset.position.set(0, BROW[0] - BROW[0] * Math.cos(a) + BROW[1] * Math.sin(a), BROW[1] - BROW[0] * Math.sin(a) - BROW[1] * Math.cos(a) + far);
      headset.position.y -= 0.46 * (1 - rise); headset.scale.x = 1 + 0.1 * ease(4 * (1 - down));   // (its straps give way round the head)
      headset.visible = on > 0.001;
      const up = 0.028 * Math.sin(Math.PI * clamp(b * 1.1)) + 0.012 * (1 - b) - 0.5 * (1 - rise2), back = 0.27 * (1 - b), wide = 0.03 * (1 - close);
      band.position.set(0, up, back); band.scale.x = 1 + 0.12 * (1 - close);
      left.position.set(wide, up, back); right.position.set(-wide, up, back); left.rotation.z = 0.1 * (1 - close); right.rotation.z = -0.1 * (1 - close);
      band.visible = left.visible = right.visible = on > 0.28;
    },
  };
}
