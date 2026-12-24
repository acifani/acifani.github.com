# acifani.github.com

Personal website at https://alessandrocifani.com/

A static page, served by GitHub Pages from `master`.

- `index.template.html` has all the text and styles. Edit this one.
- `index.html` is the minified page that visitors get. Don't edit it by hand: run `pnpm install` once, then `pnpm run build` after every change to the template, and commit both files.
- `js/flock.js` is the flock of birds in the morning painting.
- `js/night-sky.js` is the stars in the night painting, which follow Conway's Game of Life.
- `js/main.js` starts both, pauses them when they are off screen, and simplifies them on slow devices.
- `img/` has each painting twice: wide, and tall for screens up to 760px.

To see it locally, serve the folder, for example with `python3 -m http.server`. Opening the file directly doesn't load the scripts.

The fonts are [Literata](https://github.com/googlefonts/literata) and [Nanum Pen Script](https://fonts.google.com/specimen/Nanum+Pen+Script), under the licenses in `fonts/`.
