# BMW to Bosch: the drive

One camera move, on the scroll, from the BMW photograph to the Bosch display.

- `boot.js`: when it is prepared and shown; makes the two pictures the car carries (`loadPhotos`),
  and exchanges them for the chapters' own photographs at the very ends.
- `drive.js`: the car, its light and the camera's way (`KEYS`), evened out in `survey`. The BMW
  photograph is projected onto the car from where it was taken, so if it is replaced, its camera
  (`FRONT`) has to be solved again. Part of `js/lab/lab.bundle.js`: after a change run
  `node js/build-scenes.mjs` and raise the bundle's `?v=` in `index.html` and `js/scene-idle.js`.
- There is one cabin: the car's own, with the Bosch display on its dashboard, lit the same all the
  way. The Bosch chapter's picture is taken in it, from where the camera stops (`COCKPIT`).
- `shoot-cockpit.cjs`: takes that picture (`assets/m4-cockpit-*`). To be run again after any change
  to the car, the cabin or the camera's last place; it prints where the display and the red strip
  are, for `BOSCH_SCENE` in `js/chapters.js`. The picture reaches past every edge of any screen, so
  there is cabin all round. It is exactly 1:2 and placed on whole pixels (`fitScale`, `photoPoint`):
  the browser would round it, and it would not lie on the 3D car.
- `assets/bmw-drive/display.webp`: what the display shows.
- Close to the dashboard a phone draws every pixel it has, to be as sharp as that picture
  (`sharpness`). A device that can't keep up draws fewer; one that is only saving its battery (30
  pictures a second whatever is drawn) keeps its sharpness (`judge`).
- The grade (`graded` in `drive.js`): the lights and surfaces are neutral, and the bodywork's greys
  take the BMW photograph's balance, graphite with a touch of green. The cabin is exactly neutral.
- `build-car.mjs`: makes `assets/bmw-drive/car.glb` from the full model (not in the repository).
  If the camera's way changes, the car has to be made again: parts it never showed are left out.
- `css/bmw-drive.css`: the overlay.
- Its length in screens of scroll is `DRIVE` in `js/chapters.js`.

Without WebGL 2, or if the car can't load, the chapters' own photo move plays. With reduced
motion the page is static.

Model: "BMW M4 f82" by Black Snow, CC BY 4.0, modified. The credit in the footer has to stay.
https://sketchfab.com/3d-models/bmw-m4-f82-8e87379f40fd40dcac0a751e22c1a188
