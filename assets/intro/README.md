# The beginning's pictures

- `headset-s.webp`, `headset-l.webp`: the headset at rest, for phones and for larger screens. Preloaded in index.html.
- `flight-s-0..2.bin`, `flight-l-0..2.bin`: the headset turning round and coming near, as 73 small webp pictures one after
  the other: every fourth one (0), those between (1), the rest (2). `s` is as wide as an upright phone shows, `l` is wide.
  At the end of each `-0` stand the places of the strap's dust (4 x int16: x, y, z in 1/100 mm, and when it lets go).
- `js/intro-flight.js` says which picture is where and how each goes over into the next. `js/intro.js` draws them.

All of it is rendered out of the page's own model of the headset (assets/now/quest3-packed.glb) and made by one script;
change nothing by hand.
