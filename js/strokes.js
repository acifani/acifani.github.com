// The light of the sun or the lamps on the sea, as brushstrokes that come and go.
// Each stroke is one small rectangle that finds its own place.

import { createProgram, describeBuffer } from './webgl.js';

const SHORE_POINTS = 48;

const STROKES_VERTEX = `#version 300 es
precision highp float;
layout(location = 0) in vec4 one; // how far down, which light, how far to the side, a random number
layout(location = 1) in vec3 two; // strength, two random numbers

uniform float seconds, ratio, crop, waterline;
uniform float shore[${SHORE_POINTS}]; // where the beach meets the water, from the horizon down
uniform vec2 pan;
uniform vec4 colors[2];

out vec2 at;
out vec4 color;
out vec3 character;
out vec2 screen;

float shoreAt(float y) {
  float place = clamp((y - waterline) / (1. - waterline), 0., .9999) * ${SHORE_POINTS - 1}.;
  int i = int(place);
  return mix(shore[i], shore[i + 1], fract(place));
}

void main() {
  at = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.;
  character = vec3(one.w, two.yz);
  float scale = .03 * exp(one.x * log((1.03 - waterline) / .03));
  vec2 place = vec2(one.y + one.z * (.35 + scale * 2.6) / ratio, waterline + scale - .03);
  float glint = sin(seconds * (.5 + two.y * 1.1) + one.w * 40.);
  float strength = two.x * smoothstep(.05, .75, glint) * smoothstep(.0, .05, place.x - shoreAt(place.y));
  vec2 size = (vec2(.0032, .0009) + scale * vec2(.052, .0095)) * (.6 + .8 * two.z) * (.6 + .4 * strength);
  color = mix(colors[0], colors[1], two.z);
  color.a *= min(1., strength);
  size = max(size, vec2(.0016, .0009));
  vec2 point = place * vec2(ratio, 1.) + at * size;
  screen = vec2(point.x / ratio, point.y);
  vec2 shown = screen - pan;
  gl_Position = strength > .02 ? vec4(shown.x * 2. - 1., 1. - (shown.y - crop) / (1. - crop) * 2., 0., 1.) : vec4(2., 2., 0., 1.);
}`;

const STROKES_FRAGMENT = `#version 300 es
precision mediump float;
in vec2 at;
in vec4 color;
in vec3 character;
in highp vec2 screen;
uniform sampler2D paper;
uniform sampler2D mask;
uniform highp float ratio, grain;
out vec4 result;
void main() {
  // the hairs of the brush leave lines, and run dry at the end
  float hairs = texture(paper, vec2(at.x * .012 + character.x, at.y * .055 + character.y)).r;
  float tooth = texture(paper, vec2(screen.x, screen.y / ratio) * grain).r;
  float edge = 1. - abs(at.y) - (hairs - .3) * .55;
  float ends = 1. - abs(at.x + (hairs - .5) * .5);
  float shape = smoothstep(0., .45, edge) * smoothstep(0., .5, ends);
  shape *= smoothstep(.22, .55, tooth + color.a * .35);
  result = vec4(color.rgb, shape * color.a * (1. - texture(mask, screen).r));
}`;

const hex = (color, alpha) => [(color >> 16) / 255, (color >> 8 & 255) / 255, (color & 255) / 255, alpha];

const COLORS = {
  morning: [hex(0xffecc4, 0.75), hex(0xffdca4, 0.7)],
  night: [hex(0xf0b765, 0.6), hex(0xffdb9c, 0.6)],
};

// The colours of the waves, see SURF_GLSL
const WAVES = {
  morning: { foamColor: hex(0xfffaf0, 0.94), shadeColor: hex(0x6f9fa0, 0.38), sheetColor: hex(0xc4cfc8, 0.5) },
  night: { foamColor: hex(0x8797c2, 0.55), shadeColor: hex(0x122647, 0.5), sheetColor: hex(0x35466e, 0.5) },
};

export function surfOf({ sea, time, isTall }) {
  return { shore: new Float32Array(sea.shore), waveGap: isTall ? 1 : 1.55, ...WAVES[time] };
}

export function createStrokes(gl, { sea, time }) {
  const program = createProgram(gl, STROKES_VERTEX, STROKES_FRAGMENT);
  const strokes = [];
  const add = (...values) => strokes.push(values);
  const { random } = Math;
  for (const [x, power] of sea.lights) {
    const count = time === 'morning' ? 420 : power > 1 ? 80 : 14 * power + 4;
    const reach = time === 'morning' ? 1 : power > 1 ? 0.8 : 0.28 + power * 0.3;
    for (let i = 0; i < count; i++) {
      const far = random() * reach;
      const aside = (random() + random() + random() - 1.5) * (time === 'morning' ? 0.17 : power > 1 ? 0.045 : 0.028);
      add(far, x, aside, random(), Math.min(1, power) * (1 - 0.75 * far / reach) * (0.6 + 0.4 * random()) * (1 - Math.abs(aside) * (time === 'morning' ? 2.5 : 9)), random(), random());
    }
  }

  const all = gl.createVertexArray();
  gl.bindVertexArray(all);
  describeBuffer(gl, gl.createBuffer(), 0, [4, 3], true);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(strokes.flat()), gl.STATIC_DRAW);
  gl.bindVertexArray(null);
  const fixed = { shore: new Float32Array(sea.shore), colors: new Float32Array(COLORS[time].flat()) };

  return {
    ready: program.ready,
    draw(view) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindVertexArray(all);
      program.use({ ...view, ...fixed });
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, strokes.length);
      gl.bindVertexArray(null);
      gl.disable(gl.BLEND);
    },
  };
}
