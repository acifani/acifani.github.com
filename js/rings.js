// Rings that spread on the sea where someone touches it. They bend what the water reflects,
// and catch a little light. They lie flat on the sea, so far away they look thinner.

const MOST_RINGS = 6;
const LAST_SECONDS = 4.2;
const TRAIL_EVERY = 0.11; // painting heights that a pointer moves before it leaves another ring
const FARTHEST = 0.035; // below the horizon. Any closer to it, a ring would be thinner than a pixel.

export const RINGS_GLSL = `
uniform vec4 rings[${MOST_RINGS}]; // place on the sea in metres, seconds since the touch, strength
uniform float ringCount;
const vec2 METRES = vec2(30., 22.); // per unit of Sea.at

// how far the water moves what it reflects, and how much light it catches
vec3 ringsAt(Sea sea, vec2 bumps) {
  vec3 sum = vec3(0.);
  vec2 here = sea.at * METRES;
  for (int i = 0; i < ${MOST_RINGS}; i++) {
    if (float(i) >= ringCount) break;
    vec4 ring = rings[i];
    float size = pow(ring.y / 10., .7);
    vec2 aside = (here - ring.xy) / size;
    float distance = length(aside);
    float inside = .15 + ring.z * 1.2 - distance;
    if (inside < -.3 || inside > 5.) continue;
    float wave = sin(inside * 5.6) * smoothstep(-.3, .1, inside) * exp(-max(0., inside) * .8);
    wave *= ring.w * exp(-ring.z * .42) * smoothstep(${LAST_SECONDS.toFixed(1)}, ${(LAST_SECONDS - 1.2).toFixed(1)}, ring.z);
    sum += vec3(aside / (distance + .1), 1.) * wave;
  }
  sum.xy *= vec2(.35 / ratio, 1.) * (.003 + sea.below * .035);
  sum.z *= .75 + (bumps.r - .5) * 1.6; // the tooth of the paper
  return sum;
}
`;

export function createRings({ sea, ratio }) {
  const { horizon, shore } = sea;
  const all = new Float32Array(MOST_RINGS * 4);
  let rings = [];
  let last = null; // where the pointer left a ring

  function isOnSea(x, y) {
    const place = (y - horizon) / (1 - horizon) * (shore.length - 1);
    return place > 0 && x > (shore[Math.floor(place)] ?? 1);
  }

  // A place on the painting. A weak ring never pushes out one that is still spreading.
  function add(x, y, strength = 1) {
    if (!isOnSea(x, y)) return;
    if (rings.length === MOST_RINGS) {
      if (strength < 1) return;
      rings.shift();
    }
    const away = 0.09 / (Math.max(FARTHEST, y - horizon) + 0.024); // the same as in seaAt
    rings.push([(x - 0.5) * ratio * away * 30, away * 22, 0, strength]);
  }

  return {
    add,
    // A pointer that moves over the water leaves faint rings behind.
    follow(place) {
      if (place && last && Math.hypot((place[0] - last[0]) * ratio, place[1] - last[1]) < TRAIL_EVERY) return;
      if (place && last) add(...place, 0.3);
      last = place;
    },
    step(ms) {
      for (const ring of rings) ring[2] += ms / 1000;
      rings = rings.filter(([, , age]) => age < LAST_SECONDS);
    },
    get view() {
      rings.forEach((ring, i) => all.set(ring, i * 4));
      return { rings: all, ringCount: rings.length };
    },
  };
}
