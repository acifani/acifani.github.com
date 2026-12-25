// The fishing boats of the morning. They sail slowly across the sea, rocking a little, with a
// faint wake. At the cape they fade into the haze, or come out of it. One rectangle per boat.

import { createProgram, describeBuffer } from './webgl.js';

// Where each boat starts, how far below the horizon it floats, its height, its speed
// (picture widths per second, to the left when negative), and which of the three pictures it has.
const BOATS = {
  wide: [
    [0.52, 0.007, 0.024, 0.00135, 2],
    [0.875, 0.009, 0.035, -0.00225, 2],
    [0.632, 0.017, 0.048, 0.00315, 1],
    [0.555, 0.031, 0.07, 0.0049, 0],
  ],
  tall: [
    [0.965, 0.007, 0.024, -0.0024, 2],
    [0.89, 0.013, 0.036, 0.0042, 1],
    [0.69, 0.024, 0.052, 0.00675, 0],
  ],
};

const SAILS_VERTEX = `#version 300 es
precision highp float;
layout(location = 0) in vec4 boat; // see BOATS
layout(location = 1) in float picture;
uniform float seconds, ratio, crop, waterline, cape;
uniform vec2 pan;
out vec2 at;     // on the boat: x to its bow, y up from the water, in boat heights
flat out float which;
flat out float clear; // how far it has come out of the haze
flat out float sailed; // in boat heights
flat out vec2 rock;    // the bow going up and down, the whole boat going up and down

void main() {
  at = vec2(mix(-1.9, .7, float(gl_VertexID & 1)), mix(-.95, 1.26, float(gl_VertexID >> 1)));
  float from = cape - .02, span = 1.02 + 2. * boat.z / ratio - from; // until the wake is out of sight too
  float x = from + mod(boat.x - from + boat.w * seconds, span);
  sailed = abs(boat.w) * seconds * ratio / boat.z;
  rock = vec2(sin(seconds * .80 + boat.x * 50.) * .034 + sin(seconds * 1.27 + boat.x * 20.) * .014, sin(seconds * 1.05 + boat.x * 30.) * .018);
  vec2 screen = vec2(x + at.x * sign(boat.w) * boat.z / ratio, waterline + boat.y - at.y * boat.z);
  which = picture;
  clear = smoothstep(cape - .02, cape + .07, x);
  vec2 shown = screen - pan;
  gl_Position = vec4(shown.x * 2. - 1., 1. - (shown.y - crop) / (1. - crop) * 2., 0., 1.);
}`;

const SAILS_FRAGMENT = `#version 300 es
precision highp float;
in vec2 at;
flat in float which;
flat in float clear;
flat in float sailed;
flat in vec2 rock;
uniform sampler2D sails; // the colors in the upper half, how solid they are in the lower half
uniform sampler2D clouds;
uniform float seconds;
out vec4 color;

const float WATER = -.02;

// The size of a pixel is passed in, because the picture jumps where the reflection starts
vec4 boatAt(vec2 at, vec2 dx, vec2 dy) {
  at.y -= rock.y;
  at += vec2(at.y, -at.x) * -rock.x;
  vec2 place = vec2(.5 + at.x * .72, .93 - at.y * .72);
  vec2 inside = step(vec2(.012), place) * step(place, vec2(.988));
  place = clamp(place, .012, .988);
  vec2 scale = vec2(.72 / 3., -.36);
  vec2 spot = vec2((which + place.x) / 3., place.y * .5);
  float solid = textureGrad(sails, spot + vec2(0., .5), dx * scale, dy * scale).r * inside.x * inside.y;
  return vec4(textureGrad(sails, spot, dx * scale, dy * scale).rgb, 1.) * solid;
}

void main() {
  vec2 dx = dFdx(at), dy = dFdy(at);
  float depth = WATER - at.y;

  // the reflection, out of focus and pulled apart by the ripples
  float ripple = texture(clouds, vec2(at.x * .08 + which * .3, at.y * .85 - seconds * .035)).r - .5;
  float gaps = texture(clouds, vec2(at.x * .16 + which * .2, at.y * 1.7 + seconds * .05)).g;
  color = boatAt(vec2(at.x + ripple * .42 * min(1., depth * 3.), WATER + depth * 1.25), dx * 3., dy * 3.);
  color *= .58 * smoothstep(.90, .06, depth) * smoothstep(.28, .60, gaps + .18 - depth * .12);

  // the wake stays where the boat has passed, spreads and fades
  float behind = .45 - at.x;
  float spread = .025 + max(0., behind) * .035;
  float foam = texture(clouds, vec2((at.x + sailed) * .21 + which * .4, depth * 1.1 + seconds * .01)).b;
  float line = smoothstep(spread, spread * .3, abs(depth - spread * .9));
  float wake = line * smoothstep(.36, .54, foam) * smoothstep(0., .25, behind) * smoothstep(2.3, .7, behind) * .75;
  color = mix(color, vec4(.98, .95, .89, 1.), wake);
  color *= smoothstep(0., .02, depth);

  vec4 boat = boatAt(at, dx, dy) * smoothstep(-.035, -.02, at.y - WATER);
  color = (boat + color * (1. - boat.a)) * clear;
}`;

export function createSails(gl, { isTall, picture, cape }) {
  const program = createProgram(gl, SAILS_VERTEX, SAILS_FRAGMENT);
  const boats = isTall ? BOATS.tall : BOATS.wide;
  const all = gl.createVertexArray();
  gl.bindVertexArray(all);
  describeBuffer(gl, gl.createBuffer(), 0, [4, 1], true);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(boats.flat()), gl.STATIC_DRAW);
  gl.bindVertexArray(null);

  return {
    ready: program.ready,
    draw(view) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindVertexArray(all);
      program.use({ ...view, sails: picture, cape });
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, boats.length);
      gl.bindVertexArray(null);
      gl.disable(gl.BLEND);
    },
  };
}
