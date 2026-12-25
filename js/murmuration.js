// A murmuration of starlings over the sea, in three dimensions.
//
// Every bird steers by its seven nearest neighbours: stay near them, fly the
// way they fly, don't touch. The flock as a whole follows a slow, winding
// route, and birds sit at different distances behind the front of it, which
// is what makes the shape stretch and fold.
//
// Now and then a bird is startled and tips over on its side. Its neighbours
// copy it, then theirs, and because a bird on its side shows its wings, a
// dark wave rolls through the flock. A touch does the same to all birds around it, and they
// make way as they would for a falcon. A touch on empty sky calls the flock over.
//
// The sea is the plane y = 0, y points up and z away from the viewer. The unit is
// one CSS pixel on a page 1280 wide, for something DISTANCE away.

export const DISTANCE = 900;
export const STEP_SECONDS = 1 / 30;
export const FLOATS_PER_BIRD = 7; // position, velocity, roll

const NEIGHBOURS = 7;
const SEARCH_EVERY = 5; // steps between two searches for a bird's neighbours
const TRAIL_SECONDS = 5.6; // between the first bird on the route and the last
const ROUTE_POINTS = 64;

const SLOWEST = 52;
const FASTEST = 112;
const PERSONAL_SPACE = 20;
const CELL = 22;

const STARTLE = { copiesAfter: 0.07, copiesUntil: 0.3, lasts: 0.85, rests: 2.6 };

// A touch in the flock: how far it reaches, how fast that spreads, and how many birds make it one.
const SCARE = { reach: 165, spreads: 420, push: 750, lasts: 3, birds: 8, within: 70, haste: 70 };
// A touch on empty sky: how long the flock takes to turn towards it, stays, and takes to leave.
const CALL = { arrives: 1.4, stays: 5, leaves: 5, haste: 45 };

const TAU = Math.PI * 2;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const smooth = (value) => { const t = clamp(value, 0, 1); return t * t * (3 - 2 * t); };

// `top` is the highest a bird should fly and `half` how far it may go to either side,
// both as if it were DISTANCE away.
export function createMurmuration({ birds, half, top, isTall }) {
  const state = new Float32Array(birds * FLOATS_PER_BIRD);
  const [x, y, z, vx, vy, vz, homeX, homeY, homeZ, roll, lag, startledFor] = Array.from({ length: 12 }, () => new Float32Array(birds));
  const neighbours = new Int32Array(birds * NEIGHBOURS);
  const found = new Uint8Array(birds);
  const nearest = new Float32Array(NEIGHBOURS);
  const route = Array.from({ length: 3 }, () => new Float32Array(ROUTE_POINTS + 1));

  const left = -half - 120;
  const near = DISTANCE - 420;
  const columns = Math.ceil((half * 2 + 240) / CELL) + 2;
  const rows = Math.ceil((top + 90) / CELL) + 2;
  const layers = Math.ceil(840 / CELL) + 2;
  const cellStart = new Int32Array(columns * rows * layers + 1);
  const cellOf = new Int32Array(birds);
  const sorted = new Int32Array(birds);

  let count = birds;
  let seconds = 40;
  let steps = 0;
  let nextStartle = 5;
  let pointer = null;
  let scare = null;
  let calls = [];

  // Where the front of the flock is at a given moment.
  function routeAt(t) {
    const wide = half * (isTall ? 0.24 : 0.46);
    const dip = Math.sin(t / 15 - 0.6) ** 3; // mostly high, now and then low over the water
    const place = [
      wide * Math.sin(t / 5.9) + half * 0.1 * Math.sin(t / 2.5) - half * 0.06,
      top * (0.54 + 0.19 * dip + 0.07 * Math.sin(t / 3.6 + 1)),
      DISTANCE + 170 * Math.sin(t / 5 + 2) + 40 * Math.sin(t / 1.9),
    ];
    for (const call of calls) {
      const since = t - call.at;
      const heed = smooth(since / CALL.arrives) * smooth((CALL.arrives + CALL.stays + CALL.leaves - since) / CALL.leaves);
      // around the place, not onto it
      place[0] += (call.x + 45 * Math.sin(t * 1.3) - place[0]) * heed;
      place[1] += (call.y + 18 * Math.sin(t * 0.9) - place[1]) * heed;
      place[2] += (DISTANCE + 60 * Math.cos(t * 1.3) - place[2]) * heed;
    }
    return place;
  }

  // The route behind the front. The flock draws together and stretches out again.
  function updateRoute() {
    const trail = TRAIL_SECONDS * (0.68 + 0.32 * Math.sin(seconds / 6.3));
    for (let i = 0; i <= ROUTE_POINTS; i++) {
      const point = routeAt(seconds - i / ROUTE_POINTS * trail);
      for (let axis = 0; axis < 3; axis++) route[axis][i] = point[axis];
    }
  }

  function populate() {
    updateRoute();
    for (let i = 0; i < birds; i++) {
      lag[i] = Math.random() ** 1.25 * (ROUTE_POINTS - 1);
      const at = Math.floor(lag[i]);
      // Most birds keep to the middle of the flock, and a few stray far from it
      const spread = 20 + (isTall ? 125 : 150) * Math.random() ** 1.6;
      const angle = Math.random() * TAU;
      const height = Math.random() * 2 - 1;
      const flat = Math.sqrt(1 - height * height) * spread;
      homeX[i] = Math.cos(angle) * flat;
      homeY[i] = height * spread * 0.5;
      homeZ[i] = Math.sin(angle) * flat;
      x[i] = route[0][at] + homeX[i];
      y[i] = route[1][at] + homeY[i];
      z[i] = route[2][at] + homeZ[i];
      vx[i] = route[0][at] - route[0][at + 1] + Math.random() - 0.5;
      vy[i] = Math.random() - 0.5;
      vz[i] = route[2][at] - route[2][at + 1] + Math.random() - 0.5;
      const speed = 75 / Math.hypot(vx[i], vy[i], vz[i]);
      vx[i] *= speed;
      vy[i] *= speed;
      vz[i] *= speed;
      startledFor[i] = STARTLE.rests;
    }
  }

  // Sorts the birds into boxes, so each one only looks at the boxes around it.
  function sortIntoCells() {
    cellStart.fill(0);
    for (let i = 0; i < count; i++) {
      const column = clamp((x[i] - left) / CELL | 0, 1, columns - 2);
      const row = clamp((y[i] / CELL | 0) + 1, 1, rows - 2);
      const layer = clamp((z[i] - near) / CELL | 0, 1, layers - 2);
      cellOf[i] = (layer * rows + row) * columns + column;
      cellStart[cellOf[i]]++;
    }
    for (let cell = 1; cell < cellStart.length; cell++) cellStart[cell] += cellStart[cell - 1];
    for (let i = 0; i < count; i++) sorted[--cellStart[cellOf[i]]] = i;
  }

  function findNeighbours(bird) {
    const first = bird * NEIGHBOURS;
    let total = 0;
    for (let layer = -1; layer <= 1; layer++) {
      for (let row = -1; row <= 1; row++) {
        const cell = cellOf[bird] + (layer * rows + row) * columns - 1;
        const end = cellStart[cell + 3];
        for (let k = cellStart[cell]; k < end; k++) {
          const other = sorted[k];
          const dx = x[other] - x[bird];
          const dy = y[other] - y[bird];
          const dz = z[other] - z[bird];
          const distance = dx * dx + dy * dy + dz * dz;
          if (total === NEIGHBOURS && distance >= nearest[NEIGHBOURS - 1]) continue;
          if (other === bird) continue;
          let slot = total < NEIGHBOURS ? total++ : NEIGHBOURS - 1;
          while (slot > 0 && nearest[slot - 1] > distance) {
            nearest[slot] = nearest[slot - 1];
            neighbours[first + slot] = neighbours[first + slot - 1];
            slot--;
          }
          nearest[slot] = distance;
          neighbours[first + slot] = other;
        }
      }
    }
    found[bird] = total;
  }

  // Startles a few birds that are close together. The others take it from there.
  function startle(bird) {
    for (let k = 0; k < found[bird]; k++) startledFor[neighbours[bird * NEIGHBOURS + k]] = 0;
    startledFor[bird] = 0;
  }

  function isNear(bird, point, distance) {
    const scale = DISTANCE / z[bird];
    return Math.hypot(x[bird] * scale - point.x, y[bird] * scale - point.y) < distance;
  }

  // Moves everything on by STEP_SECONDS.
  function step() {
    const dt = STEP_SECONDS;
    seconds += dt;
    updateRoute();
    sortIntoCells();
    for (let i = steps % SEARCH_EVERY; i < count; i += SEARCH_EVERY) findNeighbours(i);
    steps++;

    nextStartle -= dt;
    if (nextStartle < 0) {
      nextStartle = 5 + Math.random() * 7;
      startle(Math.floor(Math.random() * count));
    }
    if (scare && (scare.age += dt) > SCARE.lasts) scare = null;
    const scareFront = scare ? scare.age * SCARE.spreads : 0;
    const scarePush = scare ? SCARE.push * Math.exp(-scare.age * 3) : 0;
    const sinceCall = seconds - (calls.at(-1)?.at ?? -Infinity);
    const fastest = FASTEST
      + (scare ? SCARE.haste * smooth(1 - scare.age / SCARE.lasts) : 0)
      + CALL.haste * smooth(sinceCall / 0.6) * smooth((CALL.arrives + CALL.stays - sinceCall) / 3);

    for (let i = 0; i < count; i++) {
      const birdX = x[i], birdY = y[i], birdZ = z[i];
      const birdVx = vx[i], birdVy = vy[i], birdVz = vz[i];
      let ax = 0, ay = 0, az = 0;
      let copying = 0;

      const total = found[i];
      if (total) {
        let sumX = 0, sumY = 0, sumZ = 0, sumVx = 0, sumVy = 0, sumVz = 0, pushX = 0, pushY = 0, pushZ = 0;
        for (let k = i * NEIGHBOURS, end = k + total; k < end; k++) {
          const other = neighbours[k];
          const dx = birdX - x[other], dy = birdY - y[other], dz = birdZ - z[other];
          sumX += dx;
          sumY += dy;
          sumZ += dz;
          sumVx += vx[other];
          sumVy += vy[other];
          sumVz += vz[other];
          const distance = Math.sqrt(dx * dx + dy * dy + dz * dz) + 0.1;
          if (distance < PERSONAL_SPACE) {
            const push = (1 - distance / PERSONAL_SPACE) / distance;
            pushX += dx * push;
            pushY += dy * push;
            pushZ += dz * push;
          }
          if (startledFor[other] > STARTLE.copiesAfter && startledFor[other] < STARTLE.copiesUntil) copying++;
        }
        ax = -sumX / total * 1.2 + (sumVx / total - birdVx) * 2.3 + pushX * 95;
        ay = -sumY / total * 1.2 + (sumVy / total - birdVy) * 2.3 + pushY * 95;
        az = -sumZ / total * 1.2 + (sumVz / total - birdVz) * 2.3 + pushZ * 95;
      }

      // towards this bird's place on the route
      const behind = lag[i] | 0;
      const between = lag[i] - behind;
      const toX = route[0][behind] + (route[0][behind + 1] - route[0][behind]) * between + homeX[i] - birdX;
      const toY = route[1][behind] + (route[1][behind + 1] - route[1][behind]) * between + homeY[i] - birdY;
      const toZ = route[2][behind] + (route[2][behind + 1] - route[2][behind]) * between + homeZ[i] - birdZ;
      const away = Math.sqrt(toX * toX + toY * toY + toZ * toZ) + 1;
      const pull = Math.min(110, away * 0.55) / away;
      ax += toX * pull;
      ay += toY * pull * 1.7; // flocks are wider than they are tall
      az += toZ * pull;

      // a light breeze
      ax += Math.sin(birdY / 55 + birdZ / 90 + seconds * 0.6) * 15;
      ay += Math.cos(birdX / 80 + seconds * 0.5) * 17;

      // stay above the water and inside the picture
      const scale = DISTANCE / birdZ;
      if (birdY < 40) ay += (40 - birdY) * 4;
      if (birdY * scale > top) ay -= (birdY * scale - top) * 4;
      if (birdX * scale < -half) ax += 90;
      if (birdX * scale > half) ax -= 90;

      if (pointer) {
        const dx = birdX * scale - pointer.x;
        const dy = birdY * scale - pointer.y;
        const distance = Math.sqrt(dx * dx + dy * dy) + 1;
        if (distance < 115) {
          const push = (1 - distance / 115) * 520 / distance;
          ax += dx * push;
          ay += dy * push;
          if (distance < 60 && startledFor[i] > STARTLE.rests) startledFor[i] = 0;
        }
      }

      if (scare) {
        const dx = birdX * scale - scare.x;
        const dy = birdY * scale - scare.y;
        const distance = Math.sqrt(dx * dx + dy * dy) + 1;
        if (distance < scareFront) {
          // some birds are bolder than others, and the gap is never a perfect circle
          const reach = scare.reach * (0.8 + 0.3 * (homeZ[i] / 170) + (dx * dy * scare.slant + dx * dx * scare.width) / (distance * distance));
          if (distance < reach) {
            const push = (1 - distance / reach) * scarePush / distance;
            ax += dx * push;
            ay += dy * push;
          }
          // the front has just passed this bird
          if (distance > scareFront - SCARE.spreads * dt * 1.01 && startledFor[i] > STARTLE.lasts) startledFor[i] = 0;
        }
      }

      startledFor[i] += dt;
      if (copying > 1 && startledFor[i] > STARTLE.rests) startledFor[i] = 0;

      const newVx = birdVx + ax * dt;
      const newVy = birdVy + ay * dt;
      const newVz = birdVz + az * dt;
      const speed = Math.sqrt(newVx * newVx + newVy * newVy + newVz * newVz) || 1;
      const keep = clamp(speed, SLOWEST, fastest) / speed;
      vx[i] = newVx * keep;
      vy[i] = newVy * keep;
      vz[i] = newVz * keep;

      // Birds lean into a turn, and a startled one tips all the way over and back.
      const level = Math.sqrt(newVx * newVx + newVz * newVz) + 1;
      const sideways = (az * newVx - ax * newVz) / level;
      let lean = clamp(sideways / 85, -1, 1);
      if (startledFor[i] < STARTLE.lasts) lean += Math.sin(startledFor[i] / STARTLE.lasts * Math.PI) * 1.25;
      roll[i] += (lean - roll[i]) * 0.22;
    }

    for (let i = 0, at = 0; i < count; i++) {
      state[at++] = x[i] += vx[i] * dt;
      state[at++] = y[i] += vy[i] * dt;
      state[at++] = z[i] += vz[i] * dt;
      state[at++] = vx[i];
      state[at++] = vy[i];
      state[at++] = vz[i];
      state[at++] = roll[i];
    }
  }

  populate();

  return {
    state,
    step,
    get count() {
      return count;
    },
    // Birds move away from this point, given as if it were DISTANCE away. Null when there is nothing to avoid.
    setPointer(point) {
      pointer = point;
    },
    // Scares the birds around a point. When there are none, calls the flock there.
    touch(point) {
      let close = 0;
      for (let i = 0; i < count && close < SCARE.birds; i++) if (isNear(i, point, SCARE.within)) close++;
      if (close === SCARE.birds) {
        scare = { x: point.x, y: point.y, age: 0, reach: SCARE.reach * (isTall ? 0.75 : 1), slant: Math.random() - 0.5, width: Math.random() * 0.4 };
        return;
      }
      calls = calls.filter(({ at }) => seconds - at < CALL.arrives + CALL.stays + CALL.leaves + TRAIL_SECONDS);
      calls.push({ x: clamp(point.x, -half * 0.85, half * 0.85), y: clamp(point.y, top * 0.25, top * 0.85), at: seconds });
    },
    hasBirdsAt(point) {
      for (let i = 0; i < count; i++) if (isNear(i, point, SCARE.within / 2)) return true;
      return false;
    },
    // Lets some birds go. Returns false once the flock is as small as it should get.
    thin() {
      if (count <= birds * 0.4) return false;
      count = Math.round(count * 0.8);
      found.fill(0);
      return true;
    },
  };
}
