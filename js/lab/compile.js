/* Making a scene's graphics programs in a browser that can't do it in the background (Firefox).
 *
 * There, asking for one finished program makes the page wait for every program handed over before
 * it. A whole scene handed over at once therefore held the page for more than a second, usually
 * under the visitor's scroll. So here each program is handed over, waited for, and followed by a
 * pause before the next: the same work, in pieces the length of one program.
 *
 *   objects   what is to be drawn        lights   whose lights it is drawn with (default: its own)
 *   target    what it is drawn into      gap      resolves when the next piece may go
 */
import * as THREE from 'three';
import { dropDepth } from './give-back.js';

export async function compileInTurn(renderer, { objects, camera, lights = null, target = null, gap }) {
  const seen = new Set(), known = new Set(renderer.info.programs), list = [];
  objects.traverse((o) => {
    if (!(o.isMesh || o.isPoints || o.isLine || o.isSprite) || !o.material) return;
    const materials = Array.isArray(o.material) ? o.material : [o.material];
    const key = [...materials.map((m) => m.uuid), !!o.isInstancedMesh, !!o.instanceColor].join();
    if (!seen.has(key)) { seen.add(key); list.push(o); }
  });
  let since = performance.now();
  for (const o of list) {
    const before = renderer.getRenderTarget();
    renderer.setRenderTarget(target);
    // (compile() walks a scene; this one holds a single object, and brings no lights of its own)
    try { renderer.compile({ traverse: (visit) => visit(o), traverseVisible() {} }, camera, lights || objects); }
    finally { renderer.setRenderTarget(before); }
    let made = false;
    for (const program of renderer.info.programs.slice()) {
      if (known.has(program)) continue;
      known.add(program); made = true;
      program.getUniforms();   // waits for this one only
    }
    if (made || performance.now() - since > 10) { await gap(); since = performance.now(); }
  }
}

/* The reflection map of a small scene (three's PMREMGenerator.fromScene), without the wait.
 * Its programs used to be made in the middle of drawing it, which held a slow phone for a fifth of
 * a second. Where the browser can, they are made in the background first, for the same kind of
 * target, and the drawing then finds them ready. The map is the same either way. Before the drawing
 * asks about them, the graphics card is given time to finish what it has: any question put to it
 * while it is busy holds the page until it is done.
 * (_setSize, _allocateTargets and _blurMaterial are three's own, r170: without them it is simply
 * drawn as before.)
 * The map goes when the visitor does, and is drawn again before they are back (js/keeper.js). */
export function reflections(renderer, scene, sigma) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  let baked = null;
  /* (three fills the background with a material that it throws away again, and its program with it. One of the same kind
     stays here, so that drawing the map a second time compiles nothing.) */
  const back = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshBasicMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false })), eye = new THREE.PerspectiveCamera(90, 1, 0.1, 100);
  const small = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
  function into(target, work) {   // (as the map is drawn: a program is made for what it draws into)
    const before = renderer.getRenderTarget(), tone = renderer.toneMapping;
    renderer.toneMapping = THREE.NoToneMapping; renderer.setRenderTarget(target);
    try { return work(); } finally { renderer.setRenderTarget(before); renderer.toneMapping = tone; }
  }
  const it = {
    texture: null,
    // the map, drawn at once
    now() {
      it.drop();
      into(small, () => renderer.compile(back, eye));
      baked = pmrem.fromScene(scene, sigma);
      dropDepth(renderer, baked);
      pmrem._pingPongRenderTarget?.dispose();   // (as large as the map: only used while it is drawn)
      return (it.texture = baked.texture);
    },
    // .. and the first time, when its programs have to be made
    async first() {
      if (renderer.extensions.has('KHR_parallel_shader_compile') && pmrem._allocateTargets && pmrem._setSize) {
        try {
          pmrem._setSize(256);
          pmrem._allocateTargets().dispose();
          const ready = into(small, () => Promise.all([renderer.compileAsync(scene, eye), renderer.compileAsync(back, eye), renderer.compileAsync(new THREE.Mesh(pmrem._lodPlanes[0], pmrem._blurMaterial), new THREE.OrthographicCamera())]));
          // (never held up by it: a context lost meanwhile might not answer)
          await Promise.race([ready, new Promise((resolve) => setTimeout(resolve, 1500))]);
          await cardDone(renderer, 1500);
        } catch (error) { /* then it is drawn as before */ }
      }
      return it.now();
    },
    // (6 MB on the graphics card)
    drop() { baked?.dispose(); baked = it.texture = null; },
    dispose() { it.drop(); pmrem.dispose(); small.dispose(); back.geometry.dispose(); back.material.dispose(); scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); }); },
  };
  return it;
}

/* Resolves once the graphics card has done everything it was given, without the page standing
 * still for it (resizing a canvas does: up to 0.4 s, right after a scene's first drawing). */
export function cardDone(renderer, limit = 2500) {
  const gl = renderer.getContext();
  const fence = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  if (!fence) return Promise.resolve();
  gl.flush();
  const until = performance.now() + limit;
  return new Promise((resolve) => {
    const look = () => {
      const lost = gl.isContextLost();
      if (!lost && performance.now() < until && gl.getSyncParameter(fence, gl.SYNC_STATUS) !== gl.SIGNALED) { setTimeout(look, 12); return; }
      if (!lost) gl.deleteSync(fence);
      resolve();
    };
    setTimeout(look, 12);
  });
}
