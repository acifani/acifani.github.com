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
uniform sampler2D painting;
uniform sampler2D mask;
uniform vec4 sun;     // its place, and how far around it the sky stays still
uniform vec2 calmTop;  // from here down to here, the wind picks up

void main() {
  vec2 at = onPainting();
  vec2 square = vec2(at.x * ratio, at.y);
  vec4 swirl = texture(clouds, square * .45 + vec2(seconds * .0007, 0.));
  vec2 billow = texture(clouds, square * 1.3 - vec2(0., seconds * .0012)).ba - .5;
  vec2 wind = vec2(.085, -.006) + (swirl.xy - .5) * vec2(.09, .10) + billow * .028;
  wind *= vec2(1. / ratio, 1.) * smoothstep(calmTop.x, calmTop.y, at.y);

  // Nothing moves close to the land, so the mountain is never dragged along
  wind *= smoothstep(.90, 1., min(textureLod(mask, at, 5.).r, textureLod(mask, at, 6.).r));
  wind *= smoothstep(sun.z, sun.w, distance(square, vec2(sun.x * ratio, sun.y)));

  float turn = seconds / 40. + swirl.b * .6;
  vec2 phase = fract(vec2(turn, turn + .5));
  vec3 first = texture(painting, at - wind * (phase.x - .5)).rgb;
  vec3 second = texture(painting, at - wind * (phase.y - .5)).rgb;
  result = vec4(mix(first, second, smoothstep(.12, .88, abs(phase.x * 2. - 1.))), 1.);
}`;

// Most of the lookups below happen only on the sea or only in the sky. There the
// graphics card can't tell how blurred a texture should be, and gets it wrong along
// the shore and the mountain. So these name the level themselves.
export const SCENE_GLSL = `${PAINTING_GLSL}
uniform sampler2D painting;
uniform sampler2D mask;     // how much of each pixel is sky (red) and water (green). For blue, see the scenes.
uniform sampler2D skyNow;   // the sky as it is at this moment
uniform sampler2D light;    // where light falls at this moment, see the scenes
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

struct Sea {
  vec2 at;      // x to the side, y away from the viewer
  float below;  // how far below the horizon
  float level;  // of the noise. Far away it is so small that it has to be blurred.
};

Sea seaAt(vec2 at) {
  float below = max(0., at.y - waterline + .012);
  float away = .09 / (below + .012);
  return Sea(vec2((at.x - .5) * ratio * away, away), below, log2(256. * away * away / .09 / pixels));
}

vec4 noiseOn(Sea sea, vec2 scale, vec2 drift) {
  return textureLod(clouds, sea.at * scale + drift * seconds, sea.level + log2(scale.y));
}

// How far the water moves what it reflects.
vec2 waterRipple(Sea sea) {
  float swell = noiseOn(sea, vec2(.16, .30), vec2(.008, .022)).r - .5;
  float waves = noiseOn(sea, vec2(.42, .95), vec2(-.015, .044)).g - .5;
  vec2 chop = noiseOn(sea, vec2(.9, 2.3), vec2(.024, .062)).ba - .5;
  return vec2(chop.y * .9 + waves * .3, swell * .7 + waves * .6 + chop.x * .35) * (.0035 + sea.below * .055) * vec2(1.3 / ratio, 1.);
}

vec3 waterAt(vec2 at) {
  return textureLod(painting, at, detail).rgb;
}

float waterGlints(Sea sea, vec2 bumps) {
  float a = noiseOn(sea, vec2(1.9, 3.1), vec2(.017, .043)).r;
  float b = noiseOn(sea, vec2(2.7, 3.7), vec2(-.023, -.029)).g;
  return smoothstep(.62, .78, a * .5 + b * .5 + (bumps.r - .5) * .30);
}
`;

// Waves that roll towards the beach. Everything is measured as distance from the shore
// as seen from above, so a wave follows the coast and grows as it comes closer.
export const SURF_GLSL = `
uniform float shore[48]; // where the beach meets the water, from the horizon down
uniform float waveGap;
uniform vec4 foamColor;
uniform vec4 shadeColor; // the hollow in front of a wave
uniform vec4 sheetColor; // the thin water that runs up the sand

float shoreAt(float y) {
  float place = clamp((y - waterline) / (1. - waterline), 0., .999) * 47.;
  int i = int(place);
  return mix(shore[i], shore[i + 1], fract(place));
}

// foam, hollow, and thin water on the sand
vec3 surfAt(vec2 at, float brush) {
  float near = at.y - waterline + .03;
  float fromShore = (at.x - shoreAt(at.y)) * ratio / near;
  float softer = max(.02, fwidth(fromShore) * 1.3); // no steps along the edges
  if (fromShore > 4.4 * waveGap || fromShore < -.3 - softer) return vec3(0.); // too far out, or dry sand
  float along = log(near);
  float level = max(0., log2(.0032 / near) + 3.);
  float beat = seconds / 8. + (textureLod(clouds, vec2(along * .16, .37), 1.).r - .5) * 1.6;
  float bend = (textureLod(clouds, vec2(along * .23 + .2, fromShore * .035 + seconds * .003), 1.).g - .5) * 1.25
    + (textureLod(clouds, vec2(along * .9, fromShore * .10), level).b - .5) * .75;
  float wave = fromShore / waveGap + bend * smoothstep(0., .8, fromShore) + beat;
  float behind = fract(wave), which = floor(wave);
  float soft = max(.035, fwidth(wave) * 1.6);

  float lace = textureLod(clouds, vec2(wave * .42, along * 1.15) + brush * .05, level).r * .6
    + textureLod(clouds, vec2(wave * 1.05, along * 2.9) + brush * .09, level + .8).g * .4;
  float whole = textureLod(clouds, vec2(along * .42 + which * .37, which * .23), 1.).b;
  float reach = smoothstep(4.4, 1.6, fromShore / waveGap) * smoothstep(.02, .07, near - .03);
  float width = mix(.20, .62, smoothstep(2.4, .2, fromShore / waveGap));
  float foam = smoothstep(0., soft, behind) * smoothstep(width, .02, behind);
  float breaks = smoothstep(.36, .52, whole + .16 * smoothstep(1.6, .4, fromShore / waveGap));
  foam *= smoothstep(.68 - .40 * foam, .80 - .40 * foam, lace + brush * .12) * breaks * reach;
  // behind its front the foam tears into threads, and the water shows through
  float threads = textureLod(clouds, vec2(wave * 2.6, along * 9.) + brush * .06, max(0., level + .5)).b;
  foam *= mix(1., smoothstep(.34, .62, threads + brush * .12), smoothstep(.02, .16, behind)) * mix(1., .55, smoothstep(.04, .45, behind));
  float hollow = smoothstep(.70, .97, behind) * reach * (.4 + .6 * breaks);

  float arrived = fract(beat);
  float edge = -.14 * smoothstep(0., .24, arrived) * (1. - smoothstep(.30, .98, arrived)) + (lace - .5) * .16;
  float inside = smoothstep(edge - softer, edge + softer, fromShore);
  float rim = inside * smoothstep(edge + .13 + softer, edge + .01, fromShore) * smoothstep(.30, .46, lace + .1);
  float sheet = inside * smoothstep(.03, -.03, fromShore);
  float water = smoothstep(-softer, softer, fromShore);
  return vec3(max(foam * water, rim * smoothstep(.01, .04, near - .03)), hollow * water, sheet);
}

vec3 paintSurf(vec3 color, vec2 at, vec2 bumps) {
  float brush = (bumps.r - .5) * .6; // the tooth of the paper
  vec3 surf = surfAt(at, brush);
  color = mix(color, sheetColor.rgb, surf.z * sheetColor.a);
  color = mix(color, shadeColor.rgb, surf.y * shadeColor.a);
  float thick = smoothstep(.06, .72, surf.x);
  vec3 foam = mix(mix(foamColor.rgb, shadeColor.rgb, .30), foamColor.rgb, smoothstep(.1, .85, surf.x + brush * .3));
  return mix(color, foam, thick * foamColor.a);
}
`;
