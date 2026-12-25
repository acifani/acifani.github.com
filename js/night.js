// The night at the sea. The bright stars play Conway's Game of Life, and their
// light falls on the water and the mountain. Now and then a shooting star comes
// down, and new life starts where it goes out. A touch on the sky calls one, and
// stars can be drawn by hand: Life waits until they are finished. Drawn over the
// still painting, which stays as the fallback.

import { GLIDER, R_PENTOMINO, createLife } from './life.js';
import { PAINTING_GLSL, SCENE_GLSL, SKY_FRAGMENT, SURF_GLSL } from './painting.glsl.js';
import { RINGS_GLSL, createRings } from './rings.js';
import { createStrokes, surfOf } from './strokes.js';
import { createLayer, createNoise, createProgram, createTexture, describeBuffer } from './webgl.js';

const PAINTINGS = {
  wide: { ratio: 2560 / 1700, grain: 2560 / 256, columns: 92, faint: 700, starSize: 3.4, softAt: 640, imageWidth: 2560 },
  tall: { ratio: 1100 / 1870, grain: 1100 / 256, columns: 36, faint: 300, starSize: 3.2, softAt: 260, imageWidth: 1100 },
};
const SKY_TOP = 0.19;
const SKY_BOTTOM = 0.62;
const GENERATION_SECONDS = 1.15;
const MOST_STAR_PIXELS = 1.5; // per CSS pixel. The stars are soft, so more would not show.
const FLOATS_PER_STAR = 4; // was it alive before, is it alive now, for how many generations, when was it lit

const STARS_VERTEX = `#version 300 es
precision highp float;
layout(location = 0) in vec4 place;  // position on the painting, brightness, variation
layout(location = 1) in vec4 life;   // see FLOATS_PER_STAR

uniform float seconds;
uniform float phase;     // between two generations, from 0 to 1
uniform float cell;      // the width of one cell, as a part of the painting
uniform float starSize;
uniform float ratio;
uniform vec4 hand;       // where the pointer is, and how much the stars around it brighten

out vec2 at;
out vec4 light;          // premultiplied colour of the glow, and how much of it there is
out float heart;

void main() {
  at = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.;
  float vary = place.w;

  // every star has its own moment to appear or go out
  float turn = smoothstep(0., .45, phase - vary * .55);
  float sinceLit = seconds - life.w;
  float presence = mix(life.x, life.y, turn) * smoothstep(0., .5, sinceLit);
  float justLit = exp(-max(0., sinceLit) * 1.6);
  float old = min(1., life.z / 14.);
  float twinkle = .86 + .14 * sin(seconds * (1. + vary * 2.) + vary * 40.);
  vec2 fromHand = (place.xy - hand.xy) * vec2(ratio, 1.) / .13;
  float near = hand.z * exp(-dot(fromHand, fromHand));
  float strength = presence * place.z * twinkle * (1. - .36 * old) * (1. + near * .7);

  vec3 warm = vec3(1., .933, .769), amber = vec3(1., .812, .541), cool = vec3(.663, .776, 1.);
  light = vec4(mix(vary > .6 ? amber : warm, cool, smoothstep(.3, .7, old)), 1.) * min(1., strength * (1. + justLit * .5));
  heart = strength * (1. - .25 * old);

  float size = cell * starSize * (.75 + .75 * vary * vary) * (.6 + .4 * presence) * (1. - .28 * old) * (1. + justLit * .6 + near * .35);
  vec2 center = place.xy + at * size * vec2(.5, .5 * ratio);
  gl_Position = strength > .01 ? vec4(center.x * 2. - 1., 1. - center.y * 2., 0., 1.) : vec4(2., 2., 0., 1.);
}`;

const STARS_FRAGMENT = `#version 300 es
precision highp float;
in vec2 at;
in vec4 light;
in float heart;
out vec4 color;
void main() {
  float distance = length(at);
  float glow = .62 * exp(-distance * distance * 14.) + .20 * exp(-distance * distance * 3.6);
  glow *= smoothstep(1., .7, distance);
  // the heart is a dab of white, a little squarer than a circle
  float dab = smoothstep(.30, .16, pow(dot(pow(abs(at), vec2(2.6)), vec2(1.)), 1. / 2.6) * 1.35);
  color = light * glow;
  color = color * (1. - dab * heart * .92) + vec4(1., .99, .955, 1.) * dab * heart * .92;
}`;

const FAINT_STARS_VERTEX = `#version 300 es
precision highp float;
layout(location = 0) in vec4 place; // position on the painting, brightness, variation
uniform float seconds;
uniform float pixels;               // per CSS pixel
out vec4 light;
void main() {
  gl_Position = vec4(place.x * 2. - 1., 1. - place.y * 2., 0., 1.);
  gl_PointSize = max(1.5, (.9 + pow(place.w, 5.) * 2.6) * pixels);
  float twinkle = .75 + .25 * sin(seconds * (.6 + place.w * 1.7) + place.w * 90.);
  light = vec4(fract(place.w * 7.) < .3 ? vec3(1., .914, .769) : vec3(.902, .933, 1.), 1.) * place.z * twinkle;
}`;

const FAINT_STARS_FRAGMENT = `#version 300 es
precision mediump float;
in vec4 light;
out vec4 color;
void main() {
  color = light * smoothstep(.5, .3, length(gl_PointCoord - .5));
}`;

const SHOOTING_STAR_VERTEX = `#version 300 es
precision highp float;
uniform vec4 path;     // from and to, on the painting
uniform float progress;
uniform float thickness;
uniform float ratio;
out vec2 at;           // along the tail (0 is the head) and across it
void main() {
  at = vec2(gl_VertexID >> 1, (gl_VertexID & 1) * 2 - 1);
  vec2 from = path.xy * vec2(ratio, 1.), to = path.zw * vec2(ratio, 1.);
  float eased = 1. - (1. - progress) * (1. - progress);
  float tail = max(0., eased - .55 * sin(progress * 3.1416) - .02);
  vec2 along = normalize(to - from);
  vec2 position = mix(from, to, mix(eased, tail, at.x)) - along * (at.x * 2. - 1.) * thickness;
  position += vec2(-along.y, along.x) * at.y * thickness;
  gl_Position = vec4(position.x / ratio * 2. - 1., 1. - position.y * 2., 0., 1.);
}`;

const SHOOTING_STAR_FRAGMENT = `#version 300 es
precision highp float;
in vec2 at;
uniform float strength;
out vec4 color;
void main() {
  float tail = pow(1. - at.x, 1.8);
  float width = mix(.05, .28, tail);
  float line = exp(-at.y * at.y / (width * width) * 2.) * tail;
  float glow = exp(-at.y * at.y * 7.) * tail * tail * .35;
  color = vec4(1., .95, .84, 1.) * (line + glow) * strength * smoothstep(1., .85, abs(at.y));
}`;

const STARS_AT_GLSL = `
uniform sampler2D stars; // premultiplied, with blurred versions
uniform float softness;  // how much to blur them for the same look at any sharpness

vec4 starsAt(vec2 at, float blur) {
  return textureLod(stars, onLayer(at), max(0., softness + blur));
}
`;

// Starlight on the mountain and the shore
const LIGHT_FRAGMENT = `#version 300 es
${PAINTING_GLSL}
${STARS_AT_GLSL}
void main() {
  vec3 around = starsAt(vec2(uv.x, uv.y - .10), 5.2).rgb * .6 + starsAt(vec2(uv.x, uv.y - .2), 6.2).rgb * .4;
  result = vec4(around, 1.);
}`;

// The stars in the water, drawn out towards the viewer. Their glow is in alpha.
const MIRROR_FRAGMENT = `#version 300 es
${PAINTING_GLSL}
${STARS_AT_GLSL}
uniform sampler2D mask;
const float SQUASH = .55; // the sea shows more sky than a mirror would

void main() {
  float below = max(0., uv.y - waterline + .012);
  vec2 source = vec2(uv.x, waterline - (uv.y - waterline) / SQUASH);
  vec3 shine = vec3(0.);
  for (int i = -4; i <= 4; i++) {
    float along = float(i) / 4.;
    vec2 from = source + vec2(0., along * (.012 + below * .42));
    shine += starsAt(from, .4 + below * 5.).rgb * textureLod(mask, from + pan, 1.).r * (1.15 - abs(along));
  }
  float glow = dot(starsAt(vec2(source.x, source.y - .05), 5.).rgb, vec3(.33));
  result = vec4(shine * .30, glow * .28);
}`;

// In the mask, blue is 0 where the boat, the two people and the cat are.
const NIGHT_FRAGMENT = `#version 300 es
${SCENE_GLSL}
${SURF_GLSL}
${RINGS_GLSL}
uniform vec4 couple;   // where they sit, their size, and how much a shooting star lights them up
uniform vec2 landing;  // where it went out
uniform vec4 tail;     // of the cat: where it starts, its size, and how much the cat is enjoying itself
uniform sampler2D stars;
uniform sampler2D mirror; // see MIRROR_FRAGMENT

void main() {
  vec2 at = uv;
  vec2 near = at + pan;
  vec2 bumps = paperBumps(at);

  // a cat that is petted leans over
  if (tail.w > 0.) {
    vec2 onCat = (near - tail.xy) * vec2(ratio, 1.) / tail.z;
    float up = clamp(-onCat.y / 1.8, 0., 1.);
    near.x += tail.w * (.30 + .10 * sin(seconds * 3.4)) * up * up * smoothstep(1.45, .8, abs(onCat.x - .15)) * smoothstep(-3.2, -2.2, onCat.y) * tail.z / ratio;
  }

  // now and then it moves the end of its tail
  vec2 onTail = (near - tail.xy) * vec2(ratio, 1.) / tail.z;
  float far = clamp(-onTail.x / .75, 0., 1.2);
  float swing = sin(seconds * 2.6) * smoothstep(.1, .8, sin(seconds * .43) + sin(seconds * .29) + tail.w * 2.);
  near.y += swing * far * far * .22 * tail.z * smoothstep(-1.15, -.85, onTail.x) * smoothstep(.75, .45, abs(onTail.y));

  vec3 masks = texture(mask, near).rgb;
  vec3 lit = texture(light, onLayer(at)).rgb;
  vec3 color = texture(painting, near).rgb * (1. - vec3(.048, .051, .060) * (1. - masks.r)); // a little darker than painted, for the stars

  if (masks.r > 0.) {
    // the dusk, still wet and slowly running
    vec3 sky = addGrain(texture(skyNow, onLayer(at + pan * SKY_PAN)).rgb, bumps);
    color = mix(color, sky, masks.r * smoothstep(.10, .17, at.y));
  }

  if (masks.g > 0.) {
    Sea sea = seaAt(at);
    vec2 ripple = waterRipple(sea);
    vec3 rings = ringsAt(sea, bumps);
    ripple = (ripple + rings.xy) * smoothstep(.6, 1., textureLod(mask, near, 3.).g);
    vec3 surface = waterAt(near + ripple);

    // the light of the stars on the water, broken up by the ripples
    float bands = noiseOn(sea, vec2(.8, 2.6), vec2(-.010, .040)).g;
    float shift = noiseOn(sea, vec2(.10, 1.3), vec2(.005, -.023)).r - .5;
    vec4 shine = texture(mirror, onLayer(at + vec2((shift * (.004 + sea.below * .34) + ripple.x) / ratio, ripple.y * 1.3)));
    float broken = mix(1., smoothstep(.36, .66, bands) * 1.6, .35 + sea.below * 2.);
    surface = 1. - (1. - surface) * (1. - min((shine.rgb * broken + shine.a) * vec3(1., .87, .68), .8));
    float dusk = smoothstep(.40, .62, dot(surface, vec3(.3, .59, .11)));
    surface = mix(surface, vec3(1., .90, .80), waterGlints(sea, bumps) * dusk * .55);
    surface += rings.z > 0. ? rings.z * vec3(.30, .34, .40) : rings.z * surface * .45;
    color = mix(color, surface, masks.g);
  }
  if (at.y > waterline) color = mix(color, paintSurf(color, near, bumps), (1. - masks.r) * smoothstep(1., .93, at.y) * masks.b);

  color += color * lit * (1. - masks.r) * (1. - masks.g) * 1.5;
  // for a moment the two of them catch the light of a shooting star, most of all on the side that faces it
  if (couple.w > 0.) {
    vec2 aside = (near - couple.xy) * vec2(ratio, 1.) / (couple.z * 4.2);
    vec2 toStar = normalize((landing - couple.xy) * vec2(ratio, 1.)) * vec2(1. / ratio, 1.);
    float figure = (1. - masks.b) * (1. - masks.r);
    float side = clamp(texture(mask, near + toStar * couple.z * .16).b - masks.b, 0., 1.);
    float gleam = couple.w * exp(-dot(aside, aside));
    color += gleam * (figure * color * .32 + side * vec3(.36, .32, .25) + (1. - figure) * (1. - masks.g) * (1. - masks.r) * color * .20);
  }

  if (masks.r > 0.) {
    vec4 star = textureLod(stars, onLayer(at + pan * SKY_PAN), 0.) * masks.r;
    color = color * (1. - star.a) + star.rgb;
  }
  result = vec4(color, 1.);
}`;

const random = (from, to) => from + Math.random() * (to - from);
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export async function createNight(gl, { isTall, images, sea }) {
  const { canvas } = gl;
  const layout = isTall ? PAINTINGS.tall : PAINTINGS.wide;
  const { columns, ratio } = layout;
  const waterline = sea.horizon;
  const cell = 1 / columns;
  const cellHeight = cell * ratio;
  const rows = Math.floor((SKY_BOTTOM - SKY_TOP) / cellHeight);

  const programs = {
    stars: createProgram(gl, STARS_VERTEX, STARS_FRAGMENT),
    faintStars: createProgram(gl, FAINT_STARS_VERTEX, FAINT_STARS_FRAGMENT),
    shootingStar: createProgram(gl, SHOOTING_STAR_VERTEX, SHOOTING_STAR_FRAGMENT),
    sky: createProgram(gl, null, SKY_FRAGMENT),
    light: createProgram(gl, null, LIGHT_FRAGMENT),
    mirror: createProgram(gl, null, MIRROR_FRAGMENT),
    scene: createProgram(gl, null, NIGHT_FRAGMENT),
  };
  const strokes = createStrokes(gl, { sea, time: 'night' });
  const surf = surfOf({ sea, time: 'night', isTall });
  const rings = createRings({ sea, ratio });
  const { clouds, paper } = await createNoise(gl);
  await Promise.all([...Object.values(programs), strokes].map((program) => program.ready()));
  const [painting, mask] = images.map((image) => createTexture(gl, image));
  const skyNow = createLayer(gl);
  const starsNow = createLayer(gl, { blurs: true });
  const light = createLayer(gl);
  const mirror = createLayer(gl);

  const life = createLife(columns, rows);
  const cells = columns * rows;
  const starLife = new Float32Array(cells * FLOATS_PER_STAR).fill(-100);
  const starPlaces = new Float32Array(Array.from({ length: cells }, (_, i) => {
    const u = (i % columns + 0.5 + random(-0.17, 0.17)) * cell;
    const v = SKY_TOP + (Math.floor(i / columns) + 0.5 + random(-0.17, 0.17)) * cellHeight;
    return [u, v, clamp((v - SKY_TOP + 0.01) / 0.15, 0, 1), Math.random()];
  }).flat());

  // Half of the faint stars gather in a band that leans across the sky.
  const faintPlaces = new Float32Array(Array.from({ length: layout.faint }, () => {
    const u = Math.random();
    const v = Math.random() < 0.5 ? 0.47 - (u - 0.3) * 0.45 + random(-0.06, 0.06) + random(-0.06, 0.06) : random(0.17, 0.62);
    return [u, v, clamp((v - 0.17) / 0.15, 0, 1) * random(0.25, 0.85), Math.random()];
  }).flat());

  const stars = gl.createVertexArray();
  gl.bindVertexArray(stars);
  describeBuffer(gl, gl.createBuffer(), 0, [4], true);
  gl.bufferData(gl.ARRAY_BUFFER, starPlaces, gl.STATIC_DRAW);
  const lives = gl.createBuffer();
  describeBuffer(gl, lives, 1, [4], true);
  gl.bufferData(gl.ARRAY_BUFFER, starLife, gl.DYNAMIC_DRAW);
  const faintStars = gl.createVertexArray();
  gl.bindVertexArray(faintStars);
  describeBuffer(gl, gl.createBuffer(), 0, [4]);
  gl.bufferData(gl.ARRAY_BUFFER, faintPlaces, gl.STATIC_DRAW);
  gl.bindVertexArray(null);

  let width, height, starPixels;
  let frames = 0;
  let seconds = 0;
  let phase = 1;
  let pan = [0, 0];
  let shootingStars = [];
  let nextShooting = 5;
  let landing = [0.7, 0.4];
  let lamp = 0;            // the light of a landing, and what of it reaches the couple by now
  let gleam = 0;
  let hand = [0, 0, 0, 0]; // see STARS_VERTEX
  let isHandHere = false;
  let drawnTo = null;      // the last star drawn by hand, while drawing
  let waitUntil = 0;       // Life doesn't go on before this
  let pettedAt = -100;

  function updateStars({ isNewGeneration }) {
    for (let i = 0, at = 0; i < cells; i++, at += FLOATS_PER_STAR) {
      const isAlive = life.isAlive(i) ? 1 : 0;
      if (isNewGeneration) {
        const wasAlive = Math.max(0, starLife[at + 1]);
        starLife[at + 2] = wasAlive && isAlive ? Math.max(0, starLife[at + 2]) + 1 : 0;
        starLife[at] = wasAlive;
      }
      starLife[at + 1] = isAlive;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, lives);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, starLife);
  }

  function nextGeneration() {
    life.step();
    // Life tends to settle, so a glider comes by when the sky gets too quiet
    if (life.density < 0.05) life.add(GLIDER, Math.floor(random(0, columns)), Math.floor(random(0, rows)));
    updateStars({ isNewGeneration: true });
  }

  function lightStar(column, row, since) {
    life.add([[0, 0]], column, row);
    const at = (row * columns + (column + columns) % columns) * FLOATS_PER_STAR;
    starLife[at] = 1;
    starLife[at + 2] = 0;
    starLife[at + 3] = since;
  }

  const cellOf = (u, v) => [clamp(Math.floor(u / cell), 0, columns - 1), clamp(Math.floor((v - SKY_TOP) / cellHeight), 0, rows - 1)];

  // Lights a small group of stars that grows for a long time.
  function addStars(u, v, since = seconds) {
    const [column, row] = cellOf(u, v);
    for (const [dx, dy] of R_PENTOMINO) lightStar(column - 1 + dx, clamp(row - 1, 0, rows - 3) + dy, since);
    updateStars({ isNewGeneration: false });
  }

  function sendShootingStar(toX, toY, lasts = random(1.1, 1.5)) {
    const fromLeft = toX < 0.3 ? false : toX > 0.7 ? true : Math.random() < 0.5;
    const length = Math.min(random(0.28, 0.42) * (isTall ? 0.8 : 1), (toY - SKY_TOP + 0.05) / 0.6);
    const fromX = toX + (fromLeft ? -1 : 1) * length / Math.max(1, ratio) * 1.1;
    shootingStars.push({ path: [fromX, toY - length * 0.6, toX, toY], startedAt: seconds, lasts });
    nextShooting = seconds + random(14, 26);
  }

  const sendAnyShootingStar = () => sendShootingStar(random(0.36, 0.68), random(0.42, 0.53));

  function drawStars() {
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.bindVertexArray(faintStars);
    programs.faintStars.use({ seconds, pixels: starPixels * (isTall ? 0.9 : Math.max(0.8, width / 1280)) });
    gl.drawArrays(gl.POINTS, 0, layout.faint);
    gl.bindVertexArray(stars);
    programs.stars.use({ seconds, phase, cell, ratio, starSize: layout.starSize, hand });
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, cells);
    gl.bindVertexArray(null);
    for (const { path, startedAt, lasts } of shootingStars) {
      const progress = clamp((seconds - startedAt) / lasts, 0, 1);
      programs.shootingStar.use({
        path, progress, ratio, thickness: isTall ? 0.006 : 0.008,
        strength: Math.min(1, progress * 6) * Math.min(1, (1 - progress) * 5),
      });
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    gl.disable(gl.BLEND);
  }

  updateStars({ isNewGeneration: true });
  nextGeneration();

  const toPainting = (point) => [point.x / width, point.y / height];

  // Whether a touch is on the couple or the cat. They are small, so it may be a finger's width off.
  function isOn(point, [u, v], radius) {
    return Math.hypot(point.x - u * width, point.y - v * height) < Math.max(22, radius * height);
  }

  return {
    resize(sharpness) {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      this.setSharpness(sharpness);
    },
    setSharpness(sharpness) {
      canvas.width = Math.round(width * sharpness);
      canvas.height = Math.round(height * sharpness);
      skyNow.resize(canvas.width / 2, canvas.height / 2);
      starPixels = Math.min(sharpness, MOST_STAR_PIXELS);
      starsNow.resize(width * starPixels, height * starPixels);
      const small = Math.min(1, (isTall ? 220 : 480) / canvas.width);
      mirror.resize(canvas.width * small, canvas.height * small);
      light.resize(canvas.width * small / 2, canvas.height * small / 2);
      frames = 0;
    },
    step(ms) {
      seconds += ms / 1000;
      phase += ms / 1000 / GENERATION_SECONDS;
      if (drawnTo || seconds < waitUntil) phase = Math.min(phase, 1);
      else if (phase >= 1) {
        phase %= 1;
        nextGeneration();
      }
      for (const star of shootingStars) {
        if (star.hasLanded || seconds < star.startedAt + star.lasts * 0.8) continue;
        star.hasLanded = true;
        landing = star.path.slice(2);
        lamp = 1;
        addStars(...landing);
      }
      shootingStars = shootingStars.filter(({ startedAt, lasts }) => seconds < startedAt + lasts);
      if (!shootingStars.length && seconds > nextShooting) sendAnyShootingStar();
      lamp *= Math.exp(-ms / 1100);
      gleam += (lamp - gleam) * (1 - Math.exp(-ms / 130));
      hand[2] += ((isHandHere ? 1 : 0) - hand[2]) * (1 - Math.exp(-ms / 260));
      rings.step(ms);
    },
    draw() {
      const view = {
        clouds, paper, mask, seconds, pan, ratio, grain: layout.grain, waterline, crop: 0, painting,
        sun: [0, 2, 0, 0.01],
        stars: starsNow.texture, softness: Math.log2(width * starPixels / layout.softAt),
      };
      const isFirst = frames++ === 0;

      starsNow.draw(drawStars);

      // The dusk and the glow are so slow that nobody can tell they skip frames
      if (isFirst || frames % 4 === 1) {
        skyNow.draw(() => {
          programs.sky.use({ ...view, calmTop: [0.14, 0.34] });
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        });
      }
      if (isFirst || frames % 4 === 3) {
        light.draw(() => {
          programs.light.use(view);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        });
      }
      if (isFirst || frames % 2 === 0) {
        mirror.draw(() => {
          programs.mirror.use(view);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        });
      }

      const sincePetted = seconds - pettedAt;
      const joy = clamp(sincePetted / 0.5, 0, 1) * clamp((3.4 - sincePetted) / 1.2, 0, 1);
      gl.viewport(0, 0, canvas.width, canvas.height);
      programs.scene.use({
        ...view, ...surf, ...rings.view, tail: [...sea.tail, joy * joy * (3 - 2 * joy)], landing,
        couple: [...sea.couple, gleam > 0.004 ? gleam : 0],
        detail: Math.max(0, Math.log2(layout.imageWidth / canvas.width)),
        pixels: canvas.width / ratio,
        skyNow: skyNow.texture, light: light.texture, mirror: mirror.texture,
      });
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      strokes.draw(view);
    },
    setPan(x, y) {
      pan = [x, y];
    },
    setPointer(point) {
      isHandHere = Boolean(point);
      rings.follow(point && toPainting(point));
      if (point) hand = [...toPainting(point), hand[2], 0];
    },
    // Lights the stars that the pointer passes. `isStill` is for people who prefer less motion.
    drag(point, { isStill = false } = {}) {
      const [u, v] = toPainting(point);
      if (!drawnTo && (v < SKY_TOP || v > SKY_BOTTOM)) return;
      const [column, row] = cellOf(u, v);
      const [fromColumn, fromRow] = drawnTo ?? [column, row];
      const steps = Math.max(1, Math.abs(column - fromColumn), Math.abs(row - fromRow));
      if (drawnTo && column === fromColumn && row === fromRow) return;
      for (let i = 1; i <= steps; i++) {
        lightStar(Math.round(fromColumn + (column - fromColumn) * i / steps), Math.round(fromRow + (row - fromRow) * i / steps), isStill ? seconds - 1 : seconds);
      }
      drawnTo = [column, row];
      updateStars({ isNewGeneration: false });
    },
    release() {
      if (drawnTo) waitUntil = seconds + 0.9;
      drawnTo = null;
    },
    // The sky answers with a shooting star, the sea with rings, and the cat likes it.
    touch(point, { isStill = false } = {}) {
      const [x, y] = toPainting(point);
      const [catX, catY, catSize] = sea.tail;
      if (isStill) {
        if (y > SKY_TOP && y < waterline) addStars(x, y, seconds - 1);
      } else if (isOn(point, [catX + 0.2 * catSize / ratio, catY - 0.9 * catSize], catSize * 1.4)) {
        const since = seconds - pettedAt;
        if (since > 0.5) pettedAt = seconds - 0.5 * clamp((3.4 - since) / 1.2, 0, 1); // goes on from how far it leans now
      } else if (isOn(point, sea.couple, sea.couple[2] * 2)) sendAnyShootingStar();
      else if (y < waterline) sendShootingStar(x, clamp(y, SKY_TOP + 0.05, SKY_BOTTOM), 0.95);
      else rings.add(x, y);
    },
  };
}
