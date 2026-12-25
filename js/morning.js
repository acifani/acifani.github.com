// The morning at the sea: slow clouds, waves, sailing boats, and a flock of birds
// that is mirrored in the water. Drawn over the still painting, which stays as the fallback.
//
// To keep the work per frame small, everything soft is drawn on small layers
// first, and the slowest of those are not drawn on every frame.

import { DISTANCE, FLOATS_PER_BIRD, STEP_SECONDS, createMurmuration } from './murmuration.js';
import { PAINTING_GLSL, SCENE_GLSL, SKY_FRAGMENT, SURF_GLSL } from './painting.glsl.js';
import { RINGS_GLSL, createRings } from './rings.js';
import { createSails } from './sails.js';
import { createStrokes, surfOf } from './strokes.js';
import { createLayer, createNoise, createProgram, createTexture, describeBuffer } from './webgl.js';

const PAINTINGS = {
  wide: { ratio: 2560 / 1250, grain: 2560 / 256, birds: 3200, birdSize: 2.9, unitsPerHeight: 625, flightHeight: 0.5, imageWidth: 2560, sun: [0.755, 0.547] },
  tall: { ratio: 1100 / 1340, grain: 1100 / 256, birds: 1300, birdSize: 3.3, unitsPerHeight: 766, flightHeight: 0.52, imageWidth: 1100, sun: [0.8, 0.547] },
};
const EYE_LEVEL = 16; // height of the viewer above the sea
const WARM_UP_STEPS = 90;
const LONGEST_WORK_MS = 8; // before the page gets a turn

// One bird, seen from above: how far along its body, how far across, how far
// up, and how much the point moves with the wing beat. Lengths are in bird lengths.
const BIRD = (() => {
  const beak = [1, 0, 0, 0], tail = [-1.15, 0, 0, 0];
  const back = [0.1, 0, 0.17, 0], belly = [0.2, 0, -0.17, 0];
  const triangles = [beak, back, tail, beak, belly, tail];
  for (const side of [-1, 1]) {
    const shoulder = [0.55, side * 0.12, 0.05, 0], hip = [-0.3, side * 0.12, -0.05, 0];
    const elbow = [0.72, side * 0.9, 0.1, 0.45], crook = [0.16, side * 0.85, 0, 0.42];
    const tip = [-0.3, side * 2.05, 0.06, 1.15];
    triangles.push(shoulder, elbow, hip, elbow, crook, hip, elbow, tip, crook);
    triangles.push([-0.2, side * 0.02, 0, 0], [-1.3, side * 0.2, 0, 0], tail);
  }
  return new Float32Array(triangles.flat());
})();
const BIRD_VERTICES = BIRD.length / 4;

const FLOCK_GLSL = `
precision highp float;
layout(location = 1) in vec3 position;
layout(location = 2) in vec3 velocity;
layout(location = 3) in float roll;
layout(location = 4) in vec3 character; // size, wing phase, wing speed

uniform vec2 toScreen;    // painting widths and heights per unit
uniform float crop;       // the top part of the painting that isn't visible
uniform float behind;     // seconds until this position is reached
uniform float birdSize;
uniform vec2 pan;
uniform float waterline;

vec2 project(vec3 world, float depth) {
  return vec2(
    .5 + world.x * depth * toScreen.x,
    waterline - (world.y - ${EYE_LEVEL}.) * depth * toScreen.y) - pan * 1.5 * depth;
}

vec4 onScreen(vec2 at) {
  return vec4(at.x * 2. - 1., 1. - (at.y - crop) / (1. - crop) * 2., 0., 1.);
}

// far birds dissolve in the haze
float inkOf(vec3 world) {
  return mix(1., .42, smoothstep(780., 1250., world.z)) * mix(.82, 1., fract(character.y));
}
`;

const BIRDS_VERTEX = `#version 300 es
${FLOCK_GLSL}
layout(location = 0) in vec4 point; // see BIRD
uniform float seconds;
uniform vec2 paperScale;
out vec2 onPaper;
out float strength;

void main() {
  vec3 forward = normalize(velocity);
  vec3 right = normalize(cross(vec3(0., 1., 0.), forward));
  vec3 up = cross(forward, right);
  vec3 rolledRight = right * cos(roll) - up * sin(roll);
  vec3 rolledUp = up * cos(roll) + right * sin(roll);

  // a few beats, then a short glide
  float cycle = seconds * character.z + character.y;
  float beating = smoothstep(-.75, -.25, sin(cycle * .13 + character.y * 7.));
  float wing = mix(.25, sin(cycle), beating);
  float narrow = 1. - .22 * point.w * (1. - abs(wing)) * (1. - beating);

  vec3 world = position - velocity * behind + birdSize * character.x * (
    forward * (point.x + point.w * wing * .3) +
    rolledRight * point.y * narrow +
    rolledUp * (point.z + point.w * wing * .95 + abs(point.y) * .12));

  vec2 at = project(world, ${DISTANCE}. / world.z);
  onPaper = at * paperScale;
  strength = inkOf(world);
  gl_Position = onScreen(at);
}`;

// Blended by multiplying, like ink on top of dry paint.
const BIRDS_FRAGMENT = `#version 300 es
precision mediump float;
uniform sampler2D paper;
in vec2 onPaper;
in float strength;
out vec4 color;
void main() {
  float ink = min(1., strength * (.48 + texture(paper, onPaper).r * .6));
  color = vec4(mix(vec3(1.), vec3(.52, .47, .60), ink), 1.);
}`;

// Every bird also leaves two soft dabs: a wash around itself (red), and its
// reflection (green), which is drawn out more the closer it is to the viewer.
const DABS_VERTEX = `#version 300 es
${FLOCK_GLSL}
uniform highp float mirrored;
uniform float top; // how high the birds fly
out vec2 dab;
out float strength;

void main() {
  dab = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.;
  vec3 world = position - velocity * behind;
  float depth = ${DISTANCE}. / world.z;
  vec2 size = vec2(20.);
  strength = inkOf(world) * 24.; // the same amount of ink, over a larger area
  if (mirrored > .5) {
    float height = max(0., world.y);
    size = vec2(9. + height * depth * .03, 8. + height * depth * .08);
    strength *= .21 * smoothstep(top * 1.15, top * .2, height);
    world.y *= -.62;
  }
  strength /= size.x * size.y;
  gl_Position = onScreen(project(world, depth) + dab * size * toScreen);
}`;

const DABS_FRAGMENT = `#version 300 es
precision mediump float;
uniform highp float mirrored;
in vec2 dab;
in float strength;
out vec4 color;
void main() {
  float amount = max(0., 1. - dot(dab, dab));
  color = vec4(1. - mirrored, mirrored, 0., 0.) * amount * amount * strength;
}`;

// Sunlight in red, the shade of clouds in green, mist in blue
const LIGHT_FRAGMENT = `#version 300 es
${PAINTING_GLSL}
uniform vec4 sun;
void main() {
  vec2 at = onPainting();
  vec2 square = vec2(at.x * ratio, at.y);
  vec2 fromSun = square - vec2(sun.x * ratio, sun.y);
  float across = atan(fromSun.x, abs(fromSun.y) + .25); // the light fans out from the sun
  float beams = texture(clouds, vec2(across * .42 - seconds * .0022, seconds * .0011)).r * .65
    + texture(clouds, vec2(across * 1.1 + seconds * .0031, .4)).g * .35;
  float shine = smoothstep(.47, .72, beams) * smoothstep(1.3, .1, length(fromSun));
  float shade = smoothstep(.5, .75, texture(clouds, square * vec2(.36, .5) + vec2(-seconds * .0038, 0.)).b);
  result = vec4(shine, shade, mistOver(at), 1.);
}`;

// In the mask, blue is where there is paint. Below the painted edge there is only paper.
const MORNING_FRAGMENT = `#version 300 es
${SCENE_GLSL}
${SURF_GLSL}
${RINGS_GLSL}
uniform sampler2D dabs; // see DABS_VERTEX

void main() {
  vec2 at = onPainting();
  vec2 near = at + pan;
  vec2 bumps = paperBumps(at);
  vec3 masks = texture(mask, near).rgb;
  vec3 lit = texture(light, onLayer(at)).rgb * masks.b;

  vec3 color = texture(painting, near).rgb;

  if (masks.r > 0.) {
    color = mix(color, addGrain(texture(skyNow, onLayer(at + pan * SKY_PAN)).rgb, bumps), masks.r);
  }

  if (masks.g > 0.) {
    Sea sea = seaAt(at);
    vec2 ripple = waterRipple(sea);
    vec3 rings = ringsAt(sea, bumps);
    ripple = (ripple + rings.xy) * smoothstep(.6, 1., textureLod(mask, near, 3.).g);
    vec3 surface = waterAt(near + ripple);

    // reflections of the birds, broken up by the water
    float bands = noiseOn(sea, vec2(.55, 2.1), vec2(-.008, .030)).g;
    float shift = noiseOn(sea, vec2(.10, 1.1), vec2(.005, -.019)).r - .5;
    float mirrored = texture(dabs, onLayer(at + vec2(shift * (.004 + sea.below * .16) / ratio, ripple.y * 1.5))).g;
    mirrored = 1. - exp(-mirrored * 5.);
    mirrored *= mix(1., smoothstep(.68, .38, bands), .3 + sea.below * 2.2);
    surface *= mix(vec3(1.), vec3(.60, .55, .66), mirrored);

    // the odd glint where a ripple catches the sun
    float bright = smoothstep(.70, .90, dot(surface, vec3(.3, .59, .11)));
    surface = mix(surface, vec3(1., .985, .95), waterGlints(sea, bumps) * bright * (.8 - sea.below * 2.));
    surface = rings.z > 0. ? mix(surface, vec3(1., .985, .94), min(.8, rings.z * 1.1)) : surface * (1. + rings.z * vec3(.42, .34, .28));
    color = mix(color, surface, masks.g);
  }
  if (at.y > waterline) color = mix(color, paintSurf(color, near, bumps), (1. - masks.r) * mix(.45, 1., masks.b));

  color = 1. - (1. - color) * (1. - vec3(1., .86, .6) * lit.r * .17);
  color *= 1. - vec3(.075, .07, .04) * lit.g * (1. - masks.r * .8);
  color = mix(color, vec3(.985, .945, .885), lit.b * .22);

  // a soft wash around the flock, as if it were painted wet
  float wash = texture(dabs, onLayer(at)).r;
  color *= mix(vec3(1.), vec3(.74, .71, .80), smoothstep(0., 1.5, wash) * .55);

  result = vec4(color, 1.);
}`;

const TAU = Math.PI * 2;
const pause = () => new Promise((resolve) => setTimeout(resolve));

export async function createMorning(gl, { isTall, images, birdCount, sea }) {
  const { canvas } = gl;
  const layout = isTall ? PAINTINGS.tall : PAINTINGS.wide;
  const { ratio, grain } = layout;
  const waterline = sea.horizon;
  const sun = [...layout.sun, 0.03, 0.14];
  const total = birdCount ?? layout.birds;
  const half = layout.unitsPerHeight * ratio / 2;
  const hidden = 1 - canvas.offsetHeight / (canvas.offsetWidth / ratio); // at the top, like crop below
  const top = layout.unitsPerHeight * Math.min(layout.flightHeight, waterline - hidden - 0.03);

  const programs = {
    birds: createProgram(gl, BIRDS_VERTEX, BIRDS_FRAGMENT),
    dabs: createProgram(gl, DABS_VERTEX, DABS_FRAGMENT),
    sky: createProgram(gl, null, SKY_FRAGMENT),
    light: createProgram(gl, null, LIGHT_FRAGMENT),
    scene: createProgram(gl, null, MORNING_FRAGMENT),
  };
  const strokes = createStrokes(gl, { sea, time: 'morning' });
  const surf = surfOf({ sea, time: 'morning', isTall });
  const rings = createRings({ sea, ratio });
  const sails = createSails(gl, { isTall, cape: sea.cape });
  const noise = createNoise(gl);

  // Gives the flock time to find its shape, a little at a time so the page stays responsive
  const flock = createMurmuration({ birds: total, half, top, isTall });
  let resumedAt = performance.now();
  for (let i = 0; i < WARM_UP_STEPS; i++) {
    flock.step();
    if (performance.now() - resumedAt < LONGEST_WORK_MS) continue;
    await pause();
    resumedAt = performance.now();
  }

  const { clouds, paper } = await noise;
  await Promise.all([...Object.values(programs), strokes, sails].map((program) => program.ready()));
  const [painting, mask, boats] = (await images).map((image) => createTexture(gl, image));
  const dabs = createLayer(gl);
  const skyNow = createLayer(gl);
  const light = createLayer(gl);

  const birdShape = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, birdShape);
  gl.bufferData(gl.ARRAY_BUFFER, BIRD, gl.STATIC_DRAW);
  const characters = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, characters);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(Array.from({ length: total }, () => [
    0.72 + Math.random() ** 2 * 0.6,
    Math.random() * TAU,
    11 + Math.random() * 4,
  ]).flat()), gl.STATIC_DRAW);

  // The graphics card may still be reading the last positions, so three buffers take turns
  const turns = Array.from({ length: 3 }, () => {
    const birds = gl.createVertexArray();
    const positions = gl.createBuffer();
    gl.bindVertexArray(birds);
    describeBuffer(gl, birdShape, 0, [4]);
    describeBuffer(gl, positions, 1, [3, 3, 1], true);
    gl.bufferData(gl.ARRAY_BUFFER, flock.state, gl.DYNAMIC_DRAW);
    describeBuffer(gl, characters, 4, [3], true);
    gl.bindVertexArray(null);
    return { birds, positions };
  });
  let turn = 0;

  let width, height, crop;
  let seconds = 0;
  let unspent = 0; // seconds that have passed, but not in the simulation yet
  let frames = 0;
  let pan = [0, 0];

  // From CSS pixels on the canvas to the painting, and to the units of the flock.
  const toPainting = (point) => [point.x / width, crop + point.y / height * (1 - crop)];
  const toFlock = (point) => ({
    x: (point.x / width - 0.5) * half * 2,
    y: (waterline - crop - point.y / height * (1 - crop)) * layout.unitsPerHeight + EYE_LEVEL,
  });

  return {
    resize(sharpness) {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      crop = 1 - height / (width / ratio);
      this.setSharpness(sharpness);
    },
    setSharpness(sharpness) {
      canvas.width = Math.round(width * sharpness);
      canvas.height = Math.round(height * sharpness);
      skyNow.resize(canvas.width / 2, canvas.height / 2);
      const small = Math.min(1, (isTall ? 260 : 640) / canvas.width);
      dabs.resize(canvas.width * small, canvas.height * small);
      light.resize(canvas.width * small / 2, canvas.height * small / 2);
      frames = 0;
    },
    step(ms) {
      seconds += ms / 1000;
      rings.step(ms);
      unspent = Math.min(unspent + ms / 1000, STEP_SECONDS * 3);
      let moved = false;
      while (unspent >= STEP_SECONDS) {
        flock.step();
        unspent -= STEP_SECONDS;
        moved = true;
      }
      if (moved) {
        turn = (turn + 1) % turns.length;
        gl.bindBuffer(gl.ARRAY_BUFFER, turns[turn].positions);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, flock.state, 0, flock.count * FLOATS_PER_BIRD);
      }
    },
    draw() {
      const view = { clouds, paper, crop, pan, seconds, ratio, grain, waterline, sun, painting, mask };
      const birds = {
        ...view, top,
        toScreen: [1 / (half * 2), 1 / layout.unitsPerHeight],
        behind: STEP_SECONDS - unspent,
        birdSize: layout.birdSize,
        paperScale: [grain, grain / ratio],
      };

      // Clouds and light are so slow that nobody can tell they skip frames
      if (frames === 0 || frames % 4 === 1) {
        skyNow.draw(() => {
          programs.sky.use({ ...view, calmTop: [-1, 0] });
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        });
      }
      if (frames === 0 || frames % 4 === 3) {
        light.draw(() => {
          programs.light.use(view);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        });
      }
      frames++;

      gl.bindVertexArray(turns[turn].birds);
      gl.enable(gl.BLEND);
      dabs.draw(() => {
        gl.blendFunc(gl.ONE, gl.ONE);
        for (const mirrored of [0, 1]) {
          programs.dabs.use({ ...birds, mirrored });
          gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, flock.count);
        }
      });

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.disable(gl.BLEND);
      programs.scene.use({
        ...view, ...surf, ...rings.view,
        detail: Math.max(0, Math.log2(layout.imageWidth / canvas.width)),
        pixels: canvas.width / ratio,
        skyNow: skyNow.texture, light: light.texture, dabs: dabs.texture,
      });
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      strokes.draw(view);
      sails.draw({ ...view, sails: boats });

      gl.bindVertexArray(turns[turn].birds);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.DST_COLOR, gl.ZERO);
      programs.birds.use(birds);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, BIRD_VERTICES, flock.count);
      gl.disable(gl.BLEND);
      gl.bindVertexArray(null);
    },
    setPan(x, y) {
      pan = [x, y];
    },
    setPointer(point) {
      flock.setPointer(point && toFlock(point));
    },
    // In the flock the birds make way, and on the water rings spread.
    touch(point) {
      const [x, y] = toPainting(point);
      const place = toFlock(point);
      if (!flock.scareAt(place)) rings.add(x, y);
    },
    thin: flock.thin,
  };
}
