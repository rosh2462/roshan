/* The car comes apart, and together again: where each of its parts goes (js/bmw/drive.js).
 * Which point of the car belongs to which part is in the car file (_PART, js/bmw/build-car.mjs). */
import * as THREE from 'three';

const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0);
const clamp = (v) => Math.min(1, Math.max(0, v));
// (quick to leave, long to settle; and the other way round on the way back, as time runs back)
const ease = (t) => { const s = clamp(t); return s * s * s * (s * (6 * s - 15) + 10); };

// part: [when it goes, from..to; how far (x left, y up, z ahead); turns: [axis, angle, about]]
const both = (left, right, plan) => [[left, plan], [right, [plan[0], [-plan[1][0], plan[1][1], plan[1][2]], (plan[2] || []).map(([axis, angle, at]) => [axis, axis === X ? angle : -angle, [-at[0], at[1], at[2]]])]]];
const PLAN = [
  [1, [[0.0, 0.5], [0, 0.6, 0.1], [[X, -0.13, [0, 0.95, 0.65]]]]],                       // bonnet
  [5, [[0.06, 0.55], [0, -0.03, 0.62]]],                                                 // front bumper
  ...both(20, 21, [[0.16, 0.62], [0.1, 0.02, 0.36]]),                                    // headlamps
  ...both(12, 13, [[0.1, 0.62], [0.66, 0, 0.04], [[X, 0.9, [0.75, 0.375, 1.3]], [Y, 0.22, [0.75, 0.375, 1.3]]]]),   // front wheels
  ...both(14, 15, [[0.2, 0.72], [0.62, 0, -0.04], [[X, 0.9, [0.75, 0.375, -1.51]]]]),    // rear wheels
  ...both(16, 17, [[0.2, 0.7], [0.27, 0, 0.02]]),                                        // brakes
  ...both(18, 19, [[0.28, 0.78], [0.25, 0, -0.02]]),
  ...both(10, 11, [[0.2, 0.68], [0.27, 0.05, 0.1]]),                                     // front wings
  ...both(2, 3, [[0.16, 0.7], [0.5, 0.02, 0.0], [[Y, -0.1, [0.8, 0.7, 0.66]]]]),         // doors
  [28, [[0.36, 0.95], [0, 0.3, 0.02]]],                                                  // the engine
  [7, [[0.3, 0.85], [0, 0.34, -0.02]]],                                                  // roof
  [8, [[0.24, 0.76], [0, 0.26, 0.14]]],                                                  // windscreen
  [9, [[0.28, 0.8], [0, 0.24, -0.16]]],                                                  // rear window
  [4, [[0.2, 0.7], [0, 0.3, -0.36], [[X, 0.12, [0, 1.05, -1.95]]]]],                     // boot
  [6, [[0.16, 0.66], [0, -0.03, -0.5]]],                                                 // rear bumper
  ...both(22, 23, [[0.26, 0.72], [0.07, 0.02, -0.24]]),                                  // tail lights
];
// The needles of the speedometer and the rev counter: their hubs, and the face's own axis.
const FACE = new THREE.Vector3(0, Math.sin(0.275), -Math.cos(0.275));
// (the speedometer's needle: where it turns, and by how much for a speed, as the figures on it stand)
const NEEDLE = [24, [0.419, 0.961, 0.423]], shows = (speed) => -(4.6 * Math.min(1, speed / 6) + 0.741 * speed) * Math.PI / 180;

export const PARTS = 30;
// The driver's seat (part 29) has its real height only behind the wheel, where the microphone hangs on
// it; for the chapter's picture it is as low as the other one (js/bmw/build-car.mjs).
export const LOW = 0.7;
export function makeParts() {
  const turns = Array.from({ length: PARTS }, () => new THREE.Vector4(0, 0, 0, 1));
  const moves = Array.from({ length: PARTS }, () => new THREE.Vector3());
  const q = new THREE.Quaternion(), r = new THREE.Quaternion(), c = new THREE.Vector3(), d = new THREE.Vector3();
  // turned about a place, one turn after the other
  const about = (axis, angle, at) => {
    r.setFromAxisAngle(axis, angle); c.set(...at);
    d.sub(c).applyQuaternion(r).add(c); q.premultiply(r);
  };
  const set = (i) => { turns[i].set(q.x, q.y, q.z, q.w); moves[i].copy(d); };
  return {
    turns, moves,
    // open: 0 closed .. 1 apart; speed: what the needle shows, in km/h
    pose(open, speed) {
      for (const [i, [[from, to], way, spin = []]] of PLAN) {
        const k = open <= 0 ? 0 : ease((open - from) / (to - from));
        q.identity(); d.set(0, 0, 0);
        if (k) { for (const [axis, angle, at] of spin) about(axis, angle * k, at); d.x += way[0] * k; d.y += way[1] * k; d.z += way[2] * k; }
        set(i);
      }
      q.identity(); d.set(0, 0, 0); if (speed) about(FACE, shows(speed), NEEDLE[1]); set(NEEDLE[0]);
    },
  };
}

/* For the shaders: the point (and its direction) moved with its part. (_part.y: how much of its
 * surroundings the car itself hides from it, 0..255.) */
export const MOVED = `
attribute vec2 _part; uniform vec4 uTurn[${PARTS}]; uniform vec3 uMove[${PARTS}]; uniform float uSeat;
vec3 seated(vec3 p) { if (_part.x > 28.5) p.y = 0.35 + (p.y - 0.35) * uSeat; return p; }
vec3 turned(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 moved(vec3 p) { int i = int(_part.x + 0.5); return turned(uTurn[i], p) + uMove[i]; }
`;
