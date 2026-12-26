# BMW to Bosch: the drive

One camera move, on the scroll, from the BMW photograph to the Bosch display.

- `boot.js`: when it is prepared and shown; fades the two photographs out and in over the 3D car.
- `drive.js`: the car, its light and the camera's way (`KEYS`). Part of `js/lab/lab.bundle.js`:
  after a change run `node js/build-scenes.mjs` and raise the bundle's `?v=` in `index.html`
  and `js/scene-idle.js`.
- `build-car.mjs`: makes `assets/bmw-drive/car.glb` from the full model (not in the repository).
  If the camera's way changes, the car has to be made again: parts it never showed are left out.
- `css/bmw-drive.css`: the overlay.
- Its length in screens of scroll is `DRIVE` in `js/chapters.js`.

Without WebGL 2, or if the car can't load, the chapters' own photo move plays. With reduced
motion the page is static.

Model: "BMW M4 f82" by Black Snow, CC BY 4.0, modified. The credit in the footer has to stay.
https://sketchfab.com/3d-models/bmw-m4-f82-8e87379f40fd40dcac0a751e22c1a188
