/* A scene the visitor has left keeps its programs, which take longest to make, and gives back everything
 * else it holds on the graphics card: pictures, shapes, shadows, targets. three.js uploads all of it
 * again by itself with the next drawing. (What the card has drawn itself, the reflection maps, stays:
 * nothing could bring it back without drawing it again.) */
const REFLECTION = 306;   // (three's CubeUVReflectionMapping)

export function picturesOf(...scenes) {
  const pictures = new Set();
  const look = (v) => {
    if (Array.isArray(v)) v.forEach(look);
    else if (v?.isTexture && !v.isRenderTargetTexture && v.mapping !== REFLECTION) pictures.add(v);
  };
  for (const scene of scenes) scene.traverse((o) => {
    for (const m of [].concat(o.material || [])) { Object.values(m).forEach(look); for (const u of Object.values(m.uniforms || {})) look(u?.value); }
  });
  return pictures;
}
export function giveBack(...scenes) {
  const pictures = picturesOf(...scenes), shapes = new Set();
  for (const scene of scenes) scene.traverse((o) => {
    if (o.geometry) shapes.add(o.geometry);
    if (o.isInstancedMesh) o.dispose();
    if (o.isLight && o.shadow?.map) { o.shadow.map.dispose(); o.shadow.map = null; o.shadow.needsUpdate = true; }
  });
  for (const t of pictures) { t.dispose(); t.userData.wipe?.(); }
  for (const g of shapes) g.dispose();
  return { pictures: pictures.size, shapes: shapes.size };
}

/* ... and on the way back its pictures go up one at a time, a frame each, while the visitor is still a screen away.
 * (Without it the first drawing brings them all: right as well, but a longer stop.) */
export async function bringBack(renderer, pictures, gap, still = () => true) {
  for (const t of pictures) {
    if (!still()) return false;
    t.userData.paint?.(); renderer.initTexture(t); await gap();
  }
  return still();
}

/* A reflection map is drawn once, with a depth buffer as large as itself that is never used again (3 MB each). */
export function dropDepth(renderer, target) {
  const made = renderer.properties.get(target), gl = renderer.getContext();
  if (!made.__webglDepthbuffer || !made.__webglFramebuffer || Array.isArray(made.__webglFramebuffer)) return;
  renderer.state.bindFramebuffer(gl.FRAMEBUFFER, made.__webglFramebuffer);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, null);
  gl.deleteRenderbuffer(made.__webglDepthbuffer); delete made.__webglDepthbuffer;
  renderer.setRenderTarget(null); renderer.state.bindFramebuffer(gl.FRAMEBUFFER, null);
}

/* Each time a canvas's width or height is set, even to what it is, its buffers are made anew: three.js sets both,
 * and so makes them twice. Here only a real change counts; and a canvas that is parked keeps its width and gives
 * up its height, so that it comes back with a single change. */
export function steady(canvas) {
  for (const side of ['width', 'height']) {
    const own = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, side);
    Object.defineProperty(canvas, side, { configurable: true, get() { return own.get.call(this); }, set(v) { if (own.get.call(this) !== v) own.set.call(this, v); } });
  }
  return canvas;
}
