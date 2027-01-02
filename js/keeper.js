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
 *
 * It works while the page stands, so that a swipe meets nothing of it: first what is left behind goes, then what is next
 * comes. Somebody who swipes on and on is met on the way: then the scene they are coming to comes at once, a piece a picture.
 */
(() => {
  const { Steps, SceneIdle } = window;
  if (!Steps || !SceneIdle) return;
  /* Where each can be seen, as places in the row of steps (12.4: almost half of the way from step 12 to step 13). */
  const bosch = Steps.first('chapter-bosch'), beyond = Steps.first('chapter-beyond'), work = Steps.first('chapter-work'), sun = Steps.first('chapter-education'), now = Steps.first('chapter-now');
  const lab = Steps.list.find((step) => step.chapter === 'chapter-beyond' && /^Lab/.test(step.name))?.k ?? beyond + 1;
  const car = Steps.first('bmw-chapter');
  /* .. and how many steps before that it is made whole. (One, for who swipes once. The name's page is where a quick visitor
     sets off from, and the room has most to fetch: there a little more.) */
  const SEEN = {
    hero: [0, car - 0.3, 1],
    bmw: [car + 0.1, bosch - 0.25, 1.2],
    portrait: [beyond - 0.65, lab - 0.5, 1],
    lab: [lab - 0.6, work - 0.25, 1.5, 1],
    dust: [work - 0.75, now - 0.01, 1],
    degree: [sun - 0.9, sun + 0.55, 1],
    // (chapter 06 in three parts: its chip, its table, and the buffers as large as the screen)
    chip: [sun + 0.45, now + 3.6, 1],
    table: [now + 3.05, Infinity, 1],
    now: [sun + 0.45, Infinity, 1],
  };
  const QUIET = 160;
  const gap = SceneIdle.nextGap, { holders } = SceneIdle;
  const off = ([a, b], r) => Math.max(0, a - r, r - b);   // (how many steps from a place to where it is seen)
  // where the visitor is, and the step they are on the way to
  const here = () => Steps.at, goal = () => Steps.goal;
  const wanted = (name) => {
    const at = SEEN[name], k = goal(), [from, to, before, after = before] = at;
    return (k > from - before - 1e-3 && k < to + after + 1e-3) || off(at, here()) <= 0;
  };
  const soon = (name) => off(SEEN[name], goal()) < 0.5 || off(SEEN[name], here()) < 0.5;

  let busy = false, again = false, was = '';
  async function see() {
    if (busy) { again = true; return; }
    busy = true;
    try {
      do {
        again = false;
        const ours = [...holders].filter(([name]) => SEEN[name]);
        const next = ours.filter(([name, h]) => h.bring && wanted(name) && !h.full()).sort(([a], [b]) => off(SEEN[a], goal()) - off(SEEN[b], goal()));
        if (!next.some(([name]) => soon(name)) && (next.length || ours.some(([name, h]) => !wanted(name) && h.full()))) await SceneIdle.quiet(QUIET, 4000);
        for (const [name, h] of ours) if (!wanted(name) && h.full()) { h.give(); await gap(); }
        for (const [name, h] of next) {
          if (again) break;       // (they have gone on meanwhile: what is next may be something else)
          if (!wanted(name) || h.full()) continue;
          // (a piece a picture; and while the page moves only what is about to be seen)
          await h.bring(async () => { await gap(); if (!soon(name)) await SceneIdle.quiet(QUIET, 4000); }).catch((error) => console.warn(`${name}: not ready,`, error));
        }
      } while (again);
    } finally { busy = false; }
  }
  // (looked at when they set off for another step, and again as they stand on it)
  const look = () => { const k = goal(), is = `${k} ${Math.abs(here() - k) < 0.01}`; if (is !== was) { was = is; see(); } };
  Steps.follow(look);
  SceneIdle.changed = see;                // (a scene has been made, or lost and made again)
  look();
})();
