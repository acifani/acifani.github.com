# acifani.github.com

Personal website at https://alessandrocifani.com/

A static page, served by GitHub Pages from `master`.

- `index.template.html` has all the text and styles. Edit this one.
- `index.html` is the minified page that visitors get. Don't edit it by hand: run `pnpm install` once, then `pnpm run build` after every change to the template, and commit both files.
- `js/main.js` starts the two moving paintings when they come into view, pauses them off screen, and draws them less sharply on a device that can't keep up.
- `js/morning.js` is the lake at the top. Its flock of birds is simulated in `js/murmuration.js`.
- `js/night.js` is the lake at the bottom. Its bright stars follow Conway's Game of Life, in `js/life.js`.
- `js/webgl.js` and `js/painting.glsl.js` are what both paintings share: WebGL 2 helpers, and the clouds, water, mist and paper.

Each painting exists twice in `img/`: wide, and tall for screens up to 760px. Each of those is four images:

| File | What it is |
| --- | --- |
| `morning-wide.webp` | The whole painting. Also what people see without WebGL 2 or scripts, and until the moving one is ready. |
| `morning-wide-sky.webp` | Only the sky, so clouds can drift behind the mountains. |
| `morning-wide-water.webp` | Only the lake, so ripples never pick up bits of the shore. It starts part of the way down, see `WATER_TOP`. |
| `morning-wide-mask.webp` | Which parts are what. Red: sky, green: water, blue: paint rather than bare paper (morning), or the hill with the two people (night). |

People who ask their device for less motion get a still picture.

To see it locally, serve the folder, for example with `python3 -m http.server`. Opening the file directly doesn't load the scripts.

The fonts are [Literata](https://github.com/googlefonts/literata) and [Nanum Pen Script](https://fonts.google.com/specimen/Nanum+Pen+Script), under the licenses in `fonts/`.
