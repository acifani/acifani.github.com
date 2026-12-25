// Conway's Game of Life on a sky that wraps around: left meets right, top meets bottom.

export const GLIDER = [[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]];
export const R_PENTOMINO = [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]];

export function createLife(columns, rows) {
  let alive = Uint8Array.from({ length: columns * rows }, () => (Math.random() < 0.2 ? 1 : 0));
  let next = new Uint8Array(alive.length);
  let population = 0;

  const cellAt = (column, row) => (row + rows) % rows * columns + (column + columns) % columns;

  function step() {
    population = 0;
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        let neighbours = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx || dy) neighbours += alive[cellAt(column + dx, row + dy)];
          }
        }
        const cell = row * columns + column;
        next[cell] = neighbours === 3 || (neighbours === 2 && alive[cell]) ? 1 : 0;
        population += next[cell];
      }
    }
    [alive, next] = [next, alive];
  }

  for (let i = 0; i < 40; i++) step();

  return {
    step,
    isAlive: (cell) => alive[cell] === 1,
    get density() {
      return population / alive.length;
    },
    add(pattern, column, row) {
      for (const [dx, dy] of pattern) alive[cellAt(column + dx, row + dy)] = 1;
    },
  };
}
