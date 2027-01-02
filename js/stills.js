/* The still pictures of the chapters' steps, taken of the scenes themselves (js/bmw/shoot-steps.mjs and its like). A step shows
 * its still from the first moment; the live scene takes its place once it has drawn that same moment, and if it never comes, the
 * still stays. So a slow line costs the motion, never the picture.
 *
 *   const stills = Stills.make(holder, [{ tall, tablet, wide }, ..])     one entry for each step
 *   stills.draw(x)      x as in the page's contract: 0 = the first step at rest, 1 = the second ..; any x from any x
 *
 * The passage between two stills is the camera rising: the picture leaves upwards as the next comes from below, each with its
 * own dark round it, so they never lie on one another.
 */
(() => {
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  /* Where a still lies on this screen: as large as the scene's lens is here against its lens there, its middle of view on the
     scene's. `k`, `cx`, `cy`: the step's framing (the lens, in the scene's own measure; where the middle of view stands, in
     screens), as js/bmw/drive.js has them (KEYS, plan). */
  function lay(s, W, H) {
    const tall = H > W;
    const lens = (tall ? W * 1.02 : Math.min(H * 1.3, W * 0.8)) * s.k;
    const low = W < 600 && tall ? 0.11 * clamp((2 - H / W) / 0.3, 0, 1.5) : H < 500 ? 0.07 : 0;   // (lower on a short screen)
    const size = lens / s.f;
    return { size, x: W * s.cx - s.x * size, y: H * (s.cy + low) - s.y * size };
  }
  function make(holder, steps, at = 1) {   // (at: the chapter)
    const box = document.createElement('div'); box.className = 'stills'; box.setAttribute('aria-hidden', 'true'); holder.append(box);
    const shown = steps.map(() => null);
    let W = 1, H = 1, x = -1, off = new Set();
    const tall = () => H > W;
    function load() {
      steps.forEach((step, i) => {
        const s = !tall() ? step.wide : W > 600 && step.tablet ? step.tablet : step.tall, key = s.src;
        if (shown[i]?.key === key) return;
        const mine = (shown[i] = { key, s, img: null });
        window.Line.picture(s.src, { at, ahead: 0.9 - i / 10, size: s.size || 60e3 }).then((img) => {
          if (shown[i] !== mine) return;
          mine.img = img; img.alt = ''; img.className = 'still'; img.style.width = `${s.w}px`; img.style.height = `${s.h}px`;
          box.append(img); draw(x);
        }, () => {});
      });
    }
    function size() {
      W = holder.clientWidth; H = holder.clientHeight; load();
      for (const el of [...box.children]) if (!shown.some((s) => s?.img === el)) el.remove();
      draw(x);
    }
    function draw(to) {
      x = to;
      shown.forEach((one, i) => {
        if (!one?.img) return;
        const away = clamp(x - i, -1, 1), style = one.img.style;   // (> 0: it has been, < 0: it is to come)
        const seen = Math.abs(away) < 1 && !off.has(i);
        style.visibility = seen ? 'inherit' : 'hidden';
        if (!seen) return;
        const p = lay(one.s, W, H), e = away * away * (3 - 2 * Math.abs(away)) * Math.sign(away);
        style.transform = `translate3d(${p.x}px, ${p.y - e * 0.72 * H}px, 0) scale(${p.size})`;
      });
    }
    size();
    return { box, size, draw, lay: (i) => lay(shown[i].s, W, H), ready: (i) => Boolean(shown[i]?.img),
      /* the live scene has drawn this step's moment: the still steps aside (and is back at once when the scene is lost) */
      live(i, on) { if (on) off.add(i); else off.delete(i); draw(x); } };
  }
  window.Stills = { make, lay };
})();
