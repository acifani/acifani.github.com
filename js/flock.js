// The flock over the morning lake.
//
// Every bird steers by its seven nearest neighbours: stay near them, fly the
// way they fly, don't touch. The flock as a whole follows a slow, winding
// route. Birds sit at different distances behind the front of it, which is
// what makes the shape stretch and fold.
//
// Distances are in CSS pixels for a page 1280 wide, multiplied by `scale`.
// Speeds are per step, and one step is STEP_MS long.

const BIRDS = { wide: 2400, tall: 1000 };
const STEP_MS = 42;
const NEIGHBOURS = 7;
const TRAIL = 95; // steps between the first bird on the route and the last

const HEADINGS = 40;
const WING_BEATS = 8;
const NEAR_INK = 'rgba(66, 64, 98, .82)';
const FAR_INK = 'rgba(116, 108, 140, .58)';
const STAMP_SIZE = 5.2; // width of one stamp, in bird lengths

// Height of the whole painting for a width of 1. The page crops the top.
const PAINTING_RATIO = { wide: 1440 / 2560, tall: 1870 / 1100 };

const TAU = Math.PI * 2;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function createFlock(canvas) {
  const ctx = canvas.getContext('2d');
  const nearestId = new Int32Array(NEIGHBOURS);
  const nearestDistance = new Float64Array(NEIGHBOURS);
  const routeX = new Float32Array(TRAIL + 2);
  const routeY = new Float32Array(TRAIL + 2);

  let tall, width, height, scale, birdSize;
  let paintingHeight, cropped;
  let count = 0;
  let x, y, vx, vy, size, beat, lag;
  let cellSize, columns, rows, cellStart, cellOf, sorted;
  let time = 300;
  let pointer = null;
  let stamps, stampPixels;

  // `sharpness` is the number of canvas pixels per CSS pixel.
  function resize({ isTall, sharpness }) {
    const before = { tall, width, height };
    tall = isTall;
    width = canvas.offsetWidth;
    height = canvas.offsetHeight;
    scale = tall ? 0.62 : clamp(width / 1280, 0.7, 1.7);
    birdSize = tall ? 2.15 : 3 * scale;

    const frame = canvas.parentElement.offsetHeight;
    paintingHeight = width * (tall ? PAINTING_RATIO.tall : PAINTING_RATIO.wide);
    cropped = paintingHeight - frame;

    cellSize = 26 * scale;
    columns = Math.ceil(width / cellSize) + 4;
    rows = Math.ceil(frame / cellSize) + 4;
    cellStart = new Int32Array(columns * rows + 1);

    setSharpness(sharpness);
    drawStamps(sharpness);

    if (!count || before.tall !== tall) {
      populate(tall ? BIRDS.tall : BIRDS.wide);
    } else {
      for (let i = 0; i < x.length; i++) {
        x[i] *= width / before.width;
        y[i] *= height / before.height;
      }
    }
  }

  function setSharpness(sharpness) {
    canvas.width = width * sharpness;
    canvas.height = height * sharpness;
    ctx.setTransform(sharpness, 0, 0, sharpness, 0, 0);
  }

  function populate(birds) {
    count = birds;
    [x, y, vx, vy, size, beat, lag] = Array.from({ length: 7 }, () => new Float32Array(birds));
    cellOf = new Int32Array(birds);
    sorted = new Int32Array(birds);
    updateRoute();
    for (let i = 0; i < birds; i++) {
      lag[i] = Math.random() ** 1.3 * TRAIL;
      const at = Math.floor(lag[i]);
      const angle = Math.random() * TAU;
      const distance = Math.sqrt(Math.random()) * 60 * scale;
      x[i] = routeX[at] + Math.cos(angle) * distance;
      y[i] = routeY[at] + Math.sin(angle) * distance;
      vx[i] = (routeX[at] - routeX[at + 1]) * 2;
      vy[i] = (routeY[at] - routeY[at + 1]) * 2;
      size[i] = 0.6 + Math.random() ** 2 * 0.8;
      beat[i] = Math.random() * TAU;
    }
    for (let i = 0; i < 24; i++) step(STEP_MS);
  }

  // Where the flock is heading now, and where it was heading 1, 2, 3… steps ago.
  function updateRoute() {
    for (let i = 0; i < routeX.length; i++) {
      const t = time - i;
      if (tall) {
        routeX[i] = width * (0.49 + 0.2 * Math.sin(t / 71));
        routeY[i] = paintingHeight * (0.33 + 0.08 * Math.sin(t / 47 + 1) + 0.02 * Math.sin(t / 19)) - cropped;
      } else {
        routeX[i] = width * (0.45 + 0.23 * Math.sin(t / 97) + 0.05 * Math.sin(t / 41));
        routeY[i] = paintingHeight * (0.31 + 0.09 * Math.sin(t / 61 + 1) + 0.025 * Math.sin(t / 23)) - cropped;
      }
    }
  }

  // Sorts the birds into grid cells, so each one only looks at the cells around it.
  function sortIntoCells() {
    cellStart.fill(0);
    for (let i = 0; i < count; i++) {
      const column = clamp(Math.floor(x[i] / cellSize) + 2, 1, columns - 2);
      const row = clamp(Math.floor(y[i] / cellSize) + 2, 1, rows - 2);
      cellOf[i] = row * columns + column;
      cellStart[cellOf[i]]++;
    }
    for (let cell = 1; cell < cellStart.length; cell++) cellStart[cell] += cellStart[cell - 1];
    for (let i = 0; i < count; i++) sorted[--cellStart[cellOf[i]]] = i;
  }

  // Fills nearestId and nearestDistance (squared), closest first. Returns how many it found.
  function findNearest(bird) {
    const birdX = x[bird];
    const birdY = y[bird];
    let found = 0;
    for (let row = -1; row <= 1; row++) {
      const first = cellOf[bird] + row * columns - 1;
      const end = cellStart[first + 3];
      for (let k = cellStart[first]; k < end; k++) {
        const other = sorted[k];
        if (other === bird) continue;
        const dx = x[other] - birdX;
        const dy = y[other] - birdY;
        const distance = dx * dx + dy * dy;
        if (found === NEIGHBOURS && distance >= nearestDistance[NEIGHBOURS - 1]) continue;
        let slot = found < NEIGHBOURS ? found++ : NEIGHBOURS - 1;
        while (slot > 0 && nearestDistance[slot - 1] > distance) {
          nearestDistance[slot] = nearestDistance[slot - 1];
          nearestId[slot] = nearestId[slot - 1];
          slot--;
        }
        nearestDistance[slot] = distance;
        nearestId[slot] = other;
      }
    }
    return found;
  }

  function step(ms) {
    const dt = ms / STEP_MS;
    const personalSpace = 13 * scale;
    const scare = 120 * scale;
    const edge = 30 * scale;
    const lowest = paintingHeight * 0.5 - cropped;
    const slowest = 2 * scale;
    const fastest = 4.2 * scale;

    time += dt;
    updateRoute();
    sortIntoCells();

    for (let i = 0; i < count; i++) {
      const birdX = x[i];
      const birdY = y[i];
      let ax = 0;
      let ay = 0;

      const found = findNearest(i);
      if (found) {
        let sumX = 0, sumY = 0, sumVx = 0, sumVy = 0, pushX = 0, pushY = 0;
        for (let k = 0; k < found; k++) {
          const other = nearestId[k];
          sumX += x[other];
          sumY += y[other];
          sumVx += vx[other];
          sumVy += vy[other];
          const distance = Math.sqrt(nearestDistance[k]) + 0.1;
          if (distance < personalSpace) {
            const push = (1 - distance / personalSpace) / distance;
            pushX += (birdX - x[other]) * push;
            pushY += (birdY - y[other]) * push;
          }
        }
        ax += (sumX / found - birdX) * 0.004 + (sumVx / found - vx[i]) * 0.085 + pushX * 0.15 * scale;
        ay += (sumY / found - birdY) * 0.004 + (sumVy / found - vy[i]) * 0.085 + pushY * 0.15 * scale;
      }

      const behind = Math.floor(lag[i]);
      const between = lag[i] - behind;
      const toRouteX = routeX[behind] + (routeX[behind + 1] - routeX[behind]) * between - birdX;
      const toRouteY = routeY[behind] + (routeY[behind + 1] - routeY[behind]) * between - birdY;
      const away = Math.sqrt(toRouteX * toRouteX + toRouteY * toRouteY) + 1;
      const pull = (0.035 + Math.min(0.2, away / (900 * scale))) * scale;
      ax += toRouteX / away * pull;
      ay += toRouteY / away * pull * 1.2;

      // a light breeze
      ax += Math.sin(birdY / (60 * scale) + time / 40) * 0.03 * scale;
      ay += Math.cos(birdX / (85 * scale) + time / 50) * 0.035 * scale;

      if (pointer) {
        const dx = birdX - pointer.x;
        const dy = birdY - pointer.y;
        const distance = Math.sqrt(dx * dx + dy * dy) + 1;
        if (distance < scare) {
          const push = (1 - distance / scare) * 1.3 * scale / distance;
          ax += dx * push;
          ay += dy * push;
        }
      }

      if (birdX < edge) ax += 0.22 * scale;
      if (birdX > width - edge) ax -= 0.22 * scale;
      if (birdY < edge) ay += 0.2 * scale;
      if (birdY > lowest) ay -= 0.2 * scale;

      const nextVx = vx[i] + ax * dt;
      const nextVy = vy[i] + ay * dt;
      const speed = Math.sqrt(nextVx * nextVx + nextVy * nextVy) || 1;
      const keep = clamp(speed, slowest, fastest) / speed;
      vx[i] = nextVx * keep;
      vy[i] = nextVy * keep;
    }

    for (let i = 0; i < count; i++) {
      x[i] += vx[i] * dt;
      y[i] += vy[i] * dt;
      beat[i] = (beat[i] + 0.36 * dt) % TAU;
    }
  }

  // Draws every heading and wing beat once, on a sheet that birds are then
  // stamped from: near birds in the top half, far ones below.
  function drawStamps(sharpness) {
    const length = birdSize * 1.4 * sharpness;
    stampPixels = Math.ceil(length * STAMP_SIZE);
    stamps = document.createElement('canvas');
    stamps.width = stampPixels * HEADINGS;
    stamps.height = stampPixels * WING_BEATS * 2;
    const sheet = stamps.getContext('2d');
    for (let row = 0; row < WING_BEATS * 2; row++) {
      sheet.fillStyle = row < WING_BEATS ? NEAR_INK : FAR_INK;
      for (let column = 0; column < HEADINGS; column++) {
        const heading = column / HEADINGS * TAU;
        const wing = Math.sin(row % WING_BEATS / WING_BEATS * TAU);
        drawBird(sheet, (column + 0.5) * stampPixels, (row + 0.5) * stampPixels, heading, wing, length);
      }
    }
  }

  // `wing` goes from -1 (down) to 1 (up).
  function drawBird(sheet, centerX, centerY, heading, wing, length) {
    const cos = Math.cos(heading);
    const sin = Math.sin(heading);
    const span = 1.6 + 0.6 * wing;
    const lift = -0.95 * wing * Math.abs(cos);
    // `along` runs from tail to beak, `across` from one wing tip to the other
    const point = (along, across, up = 0) => [
      centerX + (cos * along - sin * across) * length,
      centerY + (sin * along + cos * across + lift * up) * length,
    ];
    const tip = (side) => point(-0.3 + 0.5 * wing, side * span, 1);
    const frontOfWing = (side) => point(0.75, side * span * 0.55, 0.35);
    const backOfWing = (side) => point(0.2, side * span * 0.5, 0.35);
    const shoulder = (side) => point(0.45, side * 0.18);
    const hip = (side) => point(-0.25, side * 0.16);
    const tail = (side) => point(-1.2, side * 0.2);

    sheet.beginPath();
    sheet.moveTo(...point(1, 0));
    sheet.lineTo(...shoulder(1));
    sheet.quadraticCurveTo(...frontOfWing(1), ...tip(1));
    sheet.quadraticCurveTo(...backOfWing(1), ...hip(1));
    sheet.lineTo(...tail(1));
    sheet.lineTo(...tail(-1));
    sheet.lineTo(...hip(-1));
    sheet.quadraticCurveTo(...backOfWing(-1), ...tip(-1));
    sheet.quadraticCurveTo(...frontOfWing(-1), ...shoulder(-1));
    sheet.fill();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    // small birds are further away, so they are paler and go behind
    drawLayer(true);
    drawLayer(false);
  }

  function drawLayer(far) {
    for (let i = 0; i < count; i++) {
      if (size[i] < 0.8 !== far) continue;
      const column = (Math.round(Math.atan2(vy[i], vx[i]) / TAU * HEADINGS) + HEADINGS) % HEADINGS;
      const row = Math.floor(beat[i] / TAU * WING_BEATS) % WING_BEATS + (far ? WING_BEATS : 0);
      const side = size[i] * birdSize * STAMP_SIZE;
      ctx.drawImage(
        stamps,
        column * stampPixels, row * stampPixels, stampPixels, stampPixels,
        x[i] - side / 2, y[i] - side / 2, side, side,
      );
    }
  }

  return {
    canvas,
    resize,
    setSharpness,
    step,
    draw,
    // Birds move away from here. Pass null when there is nothing to avoid.
    setPointer(position) {
      pointer = position;
    },
    // Lets some birds go. Returns false once the flock is as small as it should get.
    thin() {
      if (count <= x.length * 0.4) return false;
      count = Math.round(count * 0.8);
      return true;
    },
  };
}
