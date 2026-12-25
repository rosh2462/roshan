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
