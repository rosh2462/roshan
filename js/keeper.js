/* The keeper: which scenes may hold large things in the graphics card's memory, by the page's place alone (js/steps.js).
 *
 * A phone has little of that memory, and closes a page that asks for too much. So only those scenes are whole which the
 * visitor sees, or sees on the next swipe, whichever way it goes. Each of the others has given back its pictures, shapes and
 * buffers, and kept its programs, which take longest to make (js/lab/give-back.js). What a scene tells when it is made:
 *
 *   SceneIdle.holds(name, { full, give, bring })
 *     full()        does it hold its large things now?
 *     give()        let go of them (it may refuse: a scene that is still seen)
 *     bring(gap)    have them again, in small pieces with `await gap()` between two of them, and the first picture drawn
 *     parts: true   bring() may be left between two pieces (gap() throws), and give() then lets go of what has come
 *
 * It works while the page stands, so that a swipe meets nothing of it: first what is left behind goes, then what is next
 * comes. Somebody who swipes on and on may come to a scene that isn't whole. Then that way is a way over the stills, which
 * look the same (js/stills.js asks `SceneIdle.whole(from, to)` as the page sets off), the scene draws nothing
 * (`SceneIdle.waits()`), and it comes as soon as the page stands. Without the stills it comes at once, a piece a picture.
 */
(() => {
  const { Steps, SceneIdle } = window;
  if (!Steps || !SceneIdle) return;
  /* Where each can be seen, as places in the row of steps (12.4: almost half of the way from step 12 to step 13). */
  const bosch = Steps.first('chapter-bosch'), beyond = Steps.first('chapter-beyond'), work = Steps.first('chapter-work'), sun = Steps.first('chapter-education'), now = Steps.first('chapter-now');
  const lab = Steps.list.find((step) => step.chapter === 'chapter-beyond' && /^Lab/.test(step.name))?.k ?? beyond + 1;
  const car = Steps.first('bmw-chapter');
  /* .. and how many steps before that, and after it, it is made whole. (One, for who swipes once. The name's page is where
     a quick visitor sets off from; and between the car and the lab there is nothing else to hold, so they have longer.)
     A tablet has four times a phone's pixels: its screen-size buffers together would be more than it can hold. There they
     are made as they are needed (`tight`), a matter of moments: what has to be sent or drawn first is there before, as on a phone. */
  const tight = matchMedia('(pointer: coarse)').matches && innerWidth * innerHeight * Math.min(devicePixelRatio || 1, 2) ** 2 > 2.6e6;
  const row = (at, before = 1, after = before) => ({ at, before, after });
  const SEEN = {
    smoke: row([[car - 0.85, car + 1.3]]),
    hero: row([[0, car - 0.3]]),
    bmw: row([[car + 0.1, bosch - 0.25]], 1.2, 2),
    portrait: row([[beyond - 0.65, lab - 0.5]]),
    lab: row([[lab - 0.6, work - 0.25]], 2.5, 1),
    // (the star dust: the games' pictures; and its canvas)
    dust: row([[work - 0.75, now - 0.01]]),
    veil: tight ? row([[work - 0.75, now - 0.01]], 0.2, 0) : row([[work - 0.75, now - 0.01]]),
    // (chapter 05: its concrete; and its canvas)
    wall: row([[sun - 0.9, sun + 0.49]]),
    degree: tight ? row([[sun - 0.9, sun + 0.49]], 0) : row([[sun - 0.9, sun + 0.49]], 1, 0.4),
    // (chapter 06: the headset, which comes back at the end; the board in it; the chip; the table; and the buffers as large as the screen)
    headset: row([[sun + 0.45, now + 0.7], [now + 3.05, Infinity]]),
    board: row([[now + 0.15, now + 1.75]]),
    chip: row([[now + 0.15, now + 3.6]]),
    table: row([[now + 3.05, Infinity]]),
    now: tight ? row([[sun + 0.5, Infinity]], 0) : row([[sun + 0.45, Infinity]]),
  };
  const QUIET = 120, AWAY = new Error('the visitor has gone elsewhere');
  const gap = SceneIdle.nextGap, { holders } = SceneIdle;
  const off = (name, r) => Math.min(...SEEN[name].at.map(([a, b]) => Math.max(0, a - r, r - b)));   // (how many steps from a place to where it is seen)
  // where the visitor is, and the step they are on the way to
  const here = () => Steps.at, goal = () => Steps.goal;
  const wanted = (name) => {
    const { at, before, after } = SEEN[name], k = tight && !before ? here() : goal();
    return at.some(([a, b]) => k > a - before - 1e-3 && k < b + after + 1e-3) || off(name, here()) <= 0;
  };
  const soon = (name) => off(name, goal()) < 0.5 || off(name, here()) < 0.5;
  const any = (h) => (h.any || h.full)();
  // are the scenes that are seen anywhere between these two places whole? (those of a tablet that are made as they are needed are left out)
  const stills = () => Boolean(window.Stills?.scene);
  const seen = (name, from, to) => SEEN[name].at.some(([a, b]) => to >= a && from <= b);
  SceneIdle.whole = (from, to = from) => [...holders].every(([name, h]) => !SEEN[name] || !SEEN[name].before || SEEN[name].before < 0.5 || !seen(name, from, to) || (h.has ? h.has(from, to) : h.full()));
  SceneIdle.justInTime = (name) => SEEN[name]?.before < 0.5;
  // has this one to wait until it is whole, with its still to be seen meanwhile?
  SceneIdle.waits = (name) => stills() && holders.has(name) && !holders.get(name).full();

  let busy = false, again = false, was = '';
  /* A rest: nothing has moved for a moment (or it is no longer worth waiting for: `over`). Not SceneIdle's
     quiet(), which asks for an idle moment as well: beside a scene that draws all the time that came half a second later. */
  const calm = (over) => new Promise((done) => {
    const late = performance.now() + (stills() ? 12000 : 4000);
    const look = () => { const left = QUIET - SceneIdle.idleFor(); if (over() || performance.now() > late || (left <= 0 && !document.hidden)) done(); else setTimeout(look, Math.max(16, Math.min(left, 100))); };
    look();
  });
  async function see() {
    if (busy) { again = true; return; }
    busy = true;
    try {
      do {
        again = false;
        const ours = [...holders].filter(([name]) => SEEN[name]);
        // (a tablet's screen-size buffers make room at once for the next ones)
        for (const [name, h] of ours) if (SceneIdle.justInTime(name) && !wanted(name) && any(h)) h.give();
        const next = ours.filter(([name, h]) => h.bring && wanted(name) && !h.full()).sort(([a], [b]) => off(a, goal()) - off(b, goal()));
        const rush = (name) => !stills() && soon(name);
        if (!next.some(([name]) => rush(name)) && (next.length || ours.some(([name, h]) => !wanted(name) && any(h)))) { await calm(() => again); if (again) continue; }
        for (const [name, h] of ours) if (!wanted(name) && any(h)) { h.give(); await gap(); }
        for (const [name, h] of next) {
          if (again) break;       // (they have gone on meanwhile: what is next may be something else)
          if (!wanted(name) || h.full()) continue;
          // (a piece a picture; and while the page moves only what is about to be seen)
          const turn = async () => { await gap(); if (!rush(name)) await calm(() => h.parts && !wanted(name)); if (h.parts && !wanted(name)) throw AWAY; };
          try { await turn(); await h.bring(turn); } catch (error) { if (error === AWAY) h.give(); else console.warn(`${name}: not ready,`, error); }
        }
      } while (again);
    } finally { busy = false; }
  }
  // (looked at when they set off for another step, and again as they stand on it; on a tablet as soon as anything comes or goes)
  const look = () => { const k = goal(), r = here(), is = `${k} ${Math.abs(r - k) < 0.01} ${Math.abs(r - k) < 1e-4} ${tight ? Object.keys(SEEN).filter((name) => off(name, r) <= 0) : ''}`; if (is !== was) { was = is; see(); } };
  Steps.follow(look);
  // (a scene has been made, or is whole again)
  SceneIdle.changed = see;
  addEventListener('resize', () => setTimeout(see, 250), { passive: true });
  // (or its graphics were taken away: its still has to be there at once. The event doesn't bubble, but it comes down)
  addEventListener('webglcontextlost', () => setTimeout(() => { window.Stills?.look?.(); see(); }), true);
  look();
})();
