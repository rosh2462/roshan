# BMW to Bosch: the drive

One camera move, on the scroll, from the BMW photograph to the Bosch display.

- `boot.js`: when it is prepared and shown; makes the two pictures the car carries (`loadPhotos`),
  and exchanges them for the chapters' own photographs at the very ends.
- `drive.js`: the car, its light and the camera's way (`KEYS`), evened out in `survey`. The
  photographs are projected onto the car from where they were taken, so if one is replaced, its
  camera (`FRONT`, `COCKPIT`) has to be solved again. Part of `js/lab/lab.bundle.js`:
  after a change run `node js/build-scenes.mjs` and raise the bundle's `?v=` in `index.html`
  and `js/scene-idle.js`.
- The cockpit photograph is of a different cabin from the model's, so the two are never lit at once:
  coming in, only the dashboard round the display is lit (`uNight`), and the photograph then spreads
  from the display outwards, the console and the seats last (`theWave`).
- A device that can't keep up draws fewer pixels; one that is only saving its battery (30 pictures a
  second whatever is drawn) keeps its sharpness (`judge`).
- The grade (`graded` in `drive.js`): the lights and surfaces are neutral, and the greys take the
  photographs' balance: the BMW's graphite has a touch of green, the cockpit is exactly neutral.
  The reds and the badge's blue are the photographs' own.
- `build-car.mjs`: makes `assets/bmw-drive/car.glb` from the full model (not in the repository).
  If the camera's way changes, the car has to be made again: parts it never showed are left out.
  It also raises the steering wheel's rim to where the cockpit photograph has it.
- `css/bmw-drive.css`: the overlay.
- Its length in screens of scroll is `DRIVE` in `js/chapters.js`.

Without WebGL 2, or if the car can't load, the chapters' own photo move plays. With reduced
motion the page is static.

Model: "BMW M4 f82" by Black Snow, CC BY 4.0, modified. The credit in the footer has to stay.
https://sketchfab.com/3d-models/bmw-m4-f82-8e87379f40fd40dcac0a751e22c1a188
