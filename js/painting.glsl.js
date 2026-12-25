// What both paintings share: slow clouds, moving water, mist and paper.
//
// Positions on the painting run from the top left (0, 0) to the bottom right (1, 1).

export const PAINTING_GLSL = `
precision highp float;
in vec2 uv;
out vec4 result;

uniform sampler2D clouds; // four soft noises that repeat
uniform sampler2D paper;  // the grain of the paper
uniform float seconds;
uniform float ratio;      // of the painting, width / height
uniform float grain;      // how often the paper tile repeats across the painting
uniform float crop;       // the top part of the painting that isn't visible
uniform float waterline;  // from the top of the painting, for something infinitely far away
uniform vec2 pan;         // moves the view a little. Near things move more than far ones.

const float SKY_PAN = .35;

vec2 onPainting() {
  return vec2(uv.x, crop + uv.y * (1. - crop));
}

// Where a point of the painting is on a layer that was drawn earlier.
vec2 onLayer(vec2 at) {
  return vec2(at.x, 1. - (at.y - crop) / (1. - crop));
}

float mistOver(vec2 at) {
  vec2 square = vec2(at.x * ratio, at.y);
  float wisps = texture(clouds, square * vec2(.5, 2.2) + vec2(-seconds * .0042, seconds * .0009)).r * .6
    + texture(clouds, square * vec2(1.1, 4.) + vec2(-seconds * .0071, 0.)).g * .4;
  float height = (at.y - waterline + .012) / (at.y < waterline ? .065 : .03);
  return exp(-height * height) * smoothstep(.40, .72, wisps);
}
`;

// The sky flows along with the wind. After a while it would be stretched beyond
// recognition, so two copies take turns: one starts over while the other is seen.
export const SKY_FRAGMENT = `#version 300 es
${PAINTING_GLSL}
uniform sampler2D sky; // the sky without the mountains in front of it
uniform vec2 calmTop;  // from here down to here, the wind picks up

void main() {
  vec2 at = onPainting();
  vec2 square = vec2(at.x * ratio, at.y);
  vec4 swirl = texture(clouds, square * .45 + vec2(seconds * .0007, 0.));
  vec2 billow = texture(clouds, square * 1.3 - vec2(0., seconds * .0012)).ba - .5;
  vec2 wind = vec2(.085, -.006) + (swirl.xy - .5) * vec2(.09, .10) + billow * .028;
  wind *= vec2(1. / ratio, 1.) * smoothstep(calmTop.x, calmTop.y, at.y);

  float turn = seconds / 40. + swirl.b * .6;
  vec2 phase = fract(vec2(turn, turn + .5));
  vec3 first = texture(sky, at - wind * (phase.x - .5)).rgb;
  vec3 second = texture(sky, at - wind * (phase.y - .5)).rgb;
  result = vec4(mix(first, second, smoothstep(.12, .88, abs(phase.x * 2. - 1.))), 1.);
}`;

// Most of the lookups below happen only on the lake or only in the sky. There the
// graphics card can't tell how blurred a texture should be, and gets it wrong along
// the shore and the crests. So these name the level themselves.
export const SCENE_GLSL = `${PAINTING_GLSL}
uniform sampler2D painting; // the land
uniform sampler2D water;    // the lake without the land around it, from \`waterTop\` down
uniform sampler2D mask;     // how much of each pixel is sky (red) and water (green). For blue, see the scenes.
uniform sampler2D skyNow;   // the sky as it is at this moment
uniform sampler2D light;    // where light falls at this moment, see the scenes
uniform float waterTop;
uniform float detail;       // the level of the images that matches the pixels on screen
uniform float pixels;       // the height of the whole painting on screen

vec2 paperBumps(vec2 at) {
  return texture(paper, vec2(at.x, at.y / ratio) * grain).rg;
}

// Pigment settles in the dips of the paper. The paper itself never moves.
vec3 addGrain(vec3 color, vec2 bumps) {
  float brightness = dot(color, vec3(.3, .59, .11));
  float pigment = (bumps.r - .5) * .68 * (1.05 - brightness) + (bumps.g - .5) * (.95 - brightness) * .9;
  return color - (color - color * color) * pigment * .55;
}

struct Lake {
  vec2 at;      // x to the side, y away from the viewer
  float below;  // how far below the horizon
  float level;  // of the noise. Far away it is so small that it has to be blurred.
};

Lake lakeAt(vec2 at) {
  float below = max(0., at.y - waterline + .012);
  float away = .09 / (below + .012);
  return Lake(vec2((at.x - .5) * ratio * away, away), below, log2(256. * away * away / .09 / pixels));
}

vec4 noiseOn(Lake lake, vec2 scale, vec2 drift) {
  return textureLod(clouds, lake.at * scale + drift * seconds, lake.level + log2(scale.y));
}

// How far the water moves what it reflects.
vec2 waterRipple(Lake lake) {
  float swell = noiseOn(lake, vec2(.16, .30), vec2(.008, .022)).r - .5;
  float waves = noiseOn(lake, vec2(.42, .95), vec2(-.015, .044)).g - .5;
  vec2 chop = noiseOn(lake, vec2(.9, 2.3), vec2(.024, .062)).ba - .5;
  return vec2(chop.y * .9 + waves * .3, swell * .7 + waves * .6 + chop.x * .35) * (.0045 + lake.below * .115) * vec2(1.3 / ratio, 1.);
}

vec3 waterAt(vec2 at) {
  return textureLod(water, vec2(at.x, (at.y - waterTop) / (1. - waterTop)), detail).rgb;
}

float waterGlints(Lake lake, vec2 bumps) {
  float a = noiseOn(lake, vec2(1.9, 3.1), vec2(.017, .043)).r;
  float b = noiseOn(lake, vec2(2.7, 3.7), vec2(-.023, -.029)).g;
  return smoothstep(.62, .78, a * .5 + b * .5 + (bumps.r - .5) * .30);
}
`;
