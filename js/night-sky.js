// The stars over the night lake. The bright ones play Conway's Game of Life.
//
// Positions are fractions of the painting, because the stars have to stay
// behind its mountains and shine in its water.

const GENERATION_MS = 850;
const PAINTINGS = {
  wide: {
    ratio: 2560 / 1700,
    waterline: 0.68,
    people: { x: 0.39, y: 0.858 },
    shoreCurve: 1.5,
    // where the sky ends, from the left edge to the right
    skyline: [
      0.441, 0.458, 0.468, 0.485, 0.505, 0.5, 0.467, 0.479, 0.501, 0.474, 0.474, 0.549, 0.605, 0.605, 0.605, 0.592, 0.579,
      0.577, 0.57, 0.57, 0.599, 0.584, 0.546, 0.54, 0.545, 0.521, 0.475, 0.447, 0.456, 0.432, 0.42, 0.429, 0.412,
    ],
  },
  tall: {
    ratio: 1100 / 1870,
    waterline: 0.665,
    people: { x: 0.42, y: 0.842 },
    shoreCurve: 0.95,
    skyline: [
      0.529, 0.54, 0.556, 0.565, 0.562, 0.562, 0.588, 0.586, 0.598, 0.613, 0.617, 0.609, 0.605, 0.591, 0.594, 0.588, 0.558,
      0.548, 0.541, 0.568, 0.592, 0.593, 0.598, 0.598, 0.589, 0.565, 0.542, 0.527, 0.517, 0.507, 0.484, 0.457, 0.45,
    ],
  },
};
const SKY_TOP = 0.2;
const SKY_BOTTOM = 0.62;

const GLOW = { warm: '#ffeec4', amber: '#ffcf8a', old: '#a9c6ff' };
const GLIDER = [[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]];
const R_PENTOMINO = [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]];

const TAU = Math.PI * 2;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

// `backdrop` holds faint stars that never change, so they are drawn only once.
export function createNightSky(canvas, backdrop) {
  const ctx = canvas.getContext('2d');
  const stamps = Object.fromEntries(Object.entries(GLOW).map(([name, color]) => [name, drawStamp(color)]));

  let tall, painting, width, height, scale;
  let cellSize, columns, rows, firstRow;
  let starX, starY, visibility, reflectionY, variation;
  let alive, wasAlive, age;
  let phase = 1; // how far the sky is between two generations, from 0 to 1
  let seconds = 0;

  function resize({ isTall, sharpness }) {
    const before = { tall, columns, rows };
    tall = isTall;
    painting = tall ? PAINTINGS.tall : PAINTINGS.wide;
    width = canvas.offsetWidth;
    height = canvas.offsetHeight;
    scale = tall ? 0.62 : clamp(width / 1280, 0.7, 1.7);
    cellSize = tall ? 11 : 14 * Math.max(0.75, scale);
    columns = Math.ceil(width / cellSize);
    firstRow = Math.floor(height * SKY_TOP / cellSize);
    rows = Math.floor(height * SKY_BOTTOM / cellSize) - firstRow;

    setSharpness(sharpness);
    placeStars();
    drawBackdrop(sharpness);
    if (before.tall !== tall || before.columns !== columns || before.rows !== rows) populate();
  }

  function setSharpness(sharpness) {
    canvas.width = width * sharpness;
    canvas.height = height * sharpness;
    ctx.setTransform(sharpness, 0, 0, sharpness, 0, 0);
  }

  function skylineAt(u) {
    const { skyline } = painting;
    const segment = Math.floor(clamp(u, 0, 0.9999) * (skyline.length - 1));
    return Math.min(skyline[segment], skyline[segment + 1]) - 0.013;
  }

  function placeStars() {
    const cells = columns * rows;
    [starX, starY, visibility, reflectionY, variation] = Array.from({ length: 5 }, () => new Float32Array(cells));
    for (let i = 0; i < cells; i++) {
      const jitter = () => 0.5 + (Math.random() - 0.5) * 0.34;
      starX[i] = (i % columns + jitter()) * cellSize;
      starY[i] = (Math.floor(i / columns) + firstRow + jitter()) * cellSize;
      variation[i] = Math.random();

      const u = starX[i] / width;
      const v = starY[i] / height;
      if (v > skylineAt(u)) continue;
      visibility[i] = clamp((v - SKY_TOP) / 0.15, 0, 1);
      reflectionY[i] = reflect(u, v) * height;
    }
  }

  // Where a star shines in the water, or 0 if a mountain, the shore or the people are in the way.
  function reflect(u, v) {
    const { waterline, people, ratio, shoreCurve } = painting;
    const mirror = (position) => waterline + (waterline - position) * 0.8;
    const y = mirror(v);
    const shore = people.y + 0.165 * (Math.abs(u - people.x) * ratio / shoreCurve) ** 1.7 - 0.014;
    const behindMountain = y <= mirror(skylineAt(u));
    const behindPeople = Math.abs(u - people.x - 0.02) < 0.06 && y > shore - 0.06;
    return behindMountain || behindPeople || y >= shore ? 0 : y;
  }

  function populate() {
    const cells = columns * rows;
    alive = Uint8Array.from({ length: cells }, () => (Math.random() < 0.2 ? 1 : 0));
    wasAlive = alive.slice();
    age = new Uint16Array(cells);
    for (let i = 0; i < 40; i++) nextGeneration();
    phase = 1;
  }

  // The sky wraps around: left meets right, top meets bottom.
  const cellAt = (column, row) => (row + rows) % rows * columns + (column + columns) % columns;

  function add(pattern, column, row) {
    for (const [dx, dy] of pattern) alive[cellAt(column + dx, row + dy)] = 1;
  }

  function nextGeneration() {
    const next = new Uint8Array(alive.length);
    let population = 0;
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        let neighbours = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx || dy) neighbours += alive[cellAt(column + dx, row + dy)];
          }
        }
        const i = row * columns + column;
        next[i] = neighbours === 3 || (neighbours === 2 && alive[i]) ? 1 : 0;
        age[i] = next[i] && alive[i] ? age[i] + 1 : 0;
        population += next[i];
      }
    }
    wasAlive = alive;
    alive = next;

    // Life tends to settle, so something new flies in now and then
    const density = population / alive.length;
    if (density < 0.06 || Math.random() < 0.08) {
      const column = Math.floor(Math.random() * columns);
      const row = Math.floor(Math.random() * rows);
      add(GLIDER, column, row);
      if (density < 0.055) add(R_PENTOMINO, column + 30, row + 9);
    }
  }

  function step(ms) {
    seconds += ms / 1000;
    phase += ms / GENERATION_MS;
    if (phase >= 1) {
      phase = 0;
      nextGeneration();
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const fade = Math.min(1, phase * 2.2);
    for (let i = 0; i < alive.length; i++) {
      if (!visibility[i] || !(alive[i] || wasAlive[i])) continue;
      const presence = alive[i] && wasAlive[i] ? 1 : alive[i] ? fade : 1 - fade;
      if (presence < 0.02) continue;

      const old = Math.min(1, age[i] / 14);
      const vary = variation[i];
      const twinkle = 0.86 + 0.14 * Math.sin(seconds * (1 + vary * 2) + vary * 40);
      const side = cellSize * (3.1 + 1.9 * vary * vary) * (0.6 + 0.4 * presence) * (1 - 0.3 * old);
      const light = presence * visibility[i] * twinkle;

      ctx.globalAlpha = light * (1 - 0.38 * old);
      ctx.drawImage(old > 0.5 ? stamps.old : vary > 0.6 ? stamps.amber : stamps.warm, starX[i] - side / 2, starY[i] - side / 2, side, side);

      if (reflectionY[i]) {
        const sway = Math.sin(seconds * 1.3 + vary * 30) * cellSize * 0.25;
        ctx.globalAlpha = light * 0.42;
        ctx.drawImage(old > 0.5 ? stamps.old : stamps.amber, starX[i] - cellSize * 1.1 + sway, reflectionY[i] - cellSize * 0.3, cellSize * 2.2, cellSize * 0.6);
      }
    }
    ctx.globalAlpha = 1;
  }

  // Half of the faint stars gather in a band that leans across the sky.
  function drawBackdrop(sharpness) {
    backdrop.width = width * sharpness;
    backdrop.height = height * sharpness;
    const faint = backdrop.getContext('2d');
    faint.setTransform(sharpness, 0, 0, sharpness, 0, 0);
    const top = 0.17;
    for (let i = 0; i < (tall ? 260 : 620); i++) {
      const u = Math.random();
      const v = Math.random() < 0.5
        ? 0.47 - (u - 0.3) * 0.45 + (Math.random() + Math.random() - 1) * 0.12
        : top + Math.random() * 0.45;
      if (v < top || v > skylineAt(u)) continue;
      const radius = (0.35 + Math.random() ** 5 * 1.3) * Math.max(0.8, scale);
      faint.globalAlpha = Math.min(1, (v - top) / 0.15) * (0.25 + Math.random() * 0.6);
      faint.fillStyle = Math.random() < 0.3 ? '#ffe9c4' : '#e6eeff';
      faint.beginPath();
      faint.arc(u * width, v * height, radius, 0, TAU);
      faint.fill();
    }
  }

  return {
    canvas,
    resize,
    setSharpness,
    step,
    draw,
    // Adds a few stars at a point on the canvas, in CSS pixels.
    light({ x, y }) {
      const column = Math.floor(x / cellSize) - 1;
      const row = Math.floor(y / cellSize) - firstRow - 1;
      if (row < 0 || row + 2 >= rows) return;
      add(R_PENTOMINO, column, row);
      for (const [dx, dy] of R_PENTOMINO) {
        const i = cellAt(column + dx, row + dy);
        wasAlive[i] = 1;
        age[i] = 0;
      }
    },
  };
}

// A dab of white paint with coloured light around it.
function drawStamp(color) {
  const stamp = document.createElement('canvas');
  stamp.width = stamp.height = 96;
  const ctx = stamp.getContext('2d');
  const glow = ctx.createRadialGradient(48, 48, 3, 48, 48, 48);
  glow.addColorStop(0, `${color}b0`);
  glow.addColorStop(0.22, `${color}55`);
  glow.addColorStop(0.55, `${color}18`);
  glow.addColorStop(1, `${color}00`);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 96, 96);

  ctx.fillStyle = '#fffdf6';
  ctx.globalAlpha = 0.6;
  ctx.translate(48, 48);
  for (let i = 0; i < 4; i++) {
    ctx.rotate(0.35 + Math.random() * 0.5);
    const side = 13 + Math.random() * 3;
    ctx.beginPath();
    ctx.roundRect(-side / 2, -side / 2, side, side, 5);
    ctx.fill();
  }
  return stamp;
}
