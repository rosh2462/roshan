# BMW to Bosch: the drive

One camera move, on the scroll, from the front of the BMW to the Bosch display. On the way it rests
six times (`MOMENTS`), each time showing on the car itself what the words beside it say:

1. the car in the light bar: real-time VR visuals;
2. custom shaders: close to the nose, one surface built up in five bands that stand on the car side
   by side, under one light that passes over them: its triangles, its normals, metal flakes, clear
   coat, beads of water (`passes.js`, `paint.js`; `layers` in `drive.js`: when each arrives, and with
   it its name beside the car, `laid`). The flakes are shown much larger than they are (`uFlake`);
3. optimized assets: the car opens into its parts and shows what is inside (`parts.js`);
4. acoustics: the car in the wind tunnel, from 50 to 120 km/h (`wind`). Threads of smoke show the
   air (`wind.js`); its sound spreads as waves in the water the car stands in, higher and closer
   together the faster the wind is, over the steel of the turntable (`waves`, `below` in `drive.js`);
5. the virtual microphone, seen from behind the driver's seat: a measuring microphone on an arm from
   the headrest, where the driver's ear is (`EAR`), the needle going from 50 to 120 once more, and on
   the display how loud it is: a wide pale track as recorded, a fine blue line as measured in VR
   (`sound.js`). The lines are drawn, not measured: they carry no figures but the two speeds. The seat
   has its real height only there, and changes it where nobody sees it (`uSeat`, `LOW` in `parts.js`):
   in the Bosch chapter's picture it would stand before the dashboard;
6. embedded rendering: a land with one road, drawn live on the car's own display (`road.js`): large
   flat triangles far off, and the detail running ahead along the road as one scrolls. The line of
   the sound becomes its farthest ridge, and at the end the red line of the Bosch picture (`LINE`).

- `boot.js`: when it is prepared and shown, and exchanged for the chapters' own pictures at the
  very ends. Both pictures are taken of this same 3D car, so nothing is seen to change.
- The words are in `index.html` (`.moments`); `boot.js` shows them (`speak`), css in `css/bmw-drive.css`.
  Without the 3D they pass over the chapter's picture instead (`js/chapters.js`).
- `drive.js`: the car, its light and the camera's way (`KEYS`), evened out in `survey`. Part of
  `js/lab/lab.bundle.js`: after a change run `node js/build-scenes.mjs` and raise the bundle's
  `?v=` in `index.html` and `js/scene-idle.js`.
- What the words say in figures is live (`data-live` in `index.html`, `speak`): the wind's speed at
  that place of the scroll; how many triangles are drawn, and how often a second this very device
  does it, as timed (`rate`; only said where that is one of a screen's usual speeds, 60 or more).
- Its start: the car stands in the dark, and is not faded in. Seen from the front, both sides of it
  mirror the same side of the studio (`uEven`), so the two lamps' surroundings match. A bar of light overhead travels from
  its nose to its tail (`uBeam`), long lights come on behind it and, as the camera passes, one along
  its side (`uFlank`). Their reflections are worked out for every point of the bodywork
  (`OVERHEAD`, `overhead`). The floor is wet: it mirrors the car, drawn once more from below at half
  the size (`reflect`), and the lamps' streaks. The lamps' rings are drawn smooth over the model's
  (`RINGS`).
- `shoot-front.mjs`: takes the BMW chapter's picture from where the camera starts (`FRONT`,
  `assets/m4-front*`). To be run again after any change to the
  car's front, the floor, their light or that place. It prints where the lamps are, for `BMW_SCENE`
  in `js/chapters.js`, and their lines, for `headlightPaths` in `js/hero-flow.js` (the name's dust
  goes there). `FRONT` was solved from the photograph that was there before (`assets/bmw.jpg`), so
  the framing is that photograph's.
- There is one cabin: the car's own, with the Bosch display on its dashboard, lit the same all the
  way. The Bosch chapter's picture is taken in it, from where the camera stops (`COCKPIT`).
- `shoot-cockpit.cjs`: takes that picture (`assets/m4-cockpit-*`). To be run again after any change
  to the car, the cabin or the camera's last place; it prints where the display and the red strip
  are, for `BOSCH_SCENE` in `js/chapters.js`. The picture reaches past every edge of any screen, so
  there is cabin all round. It is exactly 1:2 and placed on whole pixels (`fitScale`, `photoPoint`):
  the browser would round it, and it would not lie on the 3D car. It also takes the close-up
  (`m4-cockpit-near*`) that lies over it, soft at its edges, while the chapter leans in to the display: phones get four
  pixels to a unit, large or dense screens six.
- The carbon fibre in the cabin and the signs on its buttons are worked out per pixel (`WEAVE`,
  `sign`), so they stay sharp however near the camera is.
- `assets/bmw-drive/display.webp`: what the display shows.
- At either end a phone draws every pixel it has, to be as sharp as the chapters' pictures
  (`sharpness`). A device that can't keep up draws fewer; one that is only saving its battery (30
  pictures a second whatever is drawn) keeps its sharpness (`judge`).
- The grade (`graded` in `drive.js`): the lights and surfaces are neutral, and the bodywork's greys
  graphite with a touch of green. The cabin is exactly neutral.
- `build-car.mjs`: makes `assets/bmw-drive/car.glb` from the full model (not in the repository).
  If the camera's way changes, the car has to be made again: parts it never showed are left out. It
  also works out how deep in shadow every point lies, and which part it belongs to (`_PART`).
- `css/bmw-drive.css`: the overlay.
- Its length in screens of scroll is `DRIVE` in `js/chapters.js`.

Without WebGL 2, or if the car can't load, the chapters' own photo move plays. With reduced
motion the page is static.

Model: "BMW M4 f82" by Black Snow, CC BY 4.0, modified. The credit in the footer has to stay.
https://sketchfab.com/3d-models/bmw-m4-f82-8e87379f40fd40dcac0a751e22c1a188
