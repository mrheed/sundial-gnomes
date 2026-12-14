// Skirmish gardens from a seed: lays a stone path, a pond, hedge runs, tulip beds, mud, pots,
// compost and puddles, places both forces on opposite sides, and re-rolls until every pest can be
// walked to. Same seed, same garden: the daily garden uses the date as its seed.
import { makeRng } from '../core/rng.js';
import { COLS, ROWS } from '../core/constants.js';
import { GNOME_ORDER } from '../data/gnomeClasses.js';

const PEST_POOL = ['slug', 'slug', 'snail', 'beetle', 'mole', 'crow', 'aphid', 'aphid', 'wasp', 'toad'];
const NAMES_A = ['Bramble', 'Clover', 'Thistle', 'Marigold', 'Foxglove', 'Pumpkin', 'Rhubarb', 'Bluebell'];
const NAMES_B = ['Patch', 'Corner', 'Hollow', 'Beds', 'Plot', 'Lawn', 'Allotment', 'Nook'];

const blocking = (ch) => ch === 'H' || ch === '~';

function walkable(grid, from, targets) {
  const seen = new Set([`${from[0]},${from[1]}`]);
  const queue = [from];
  while (queue.length) {
    const [x, y] = queue.shift();
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx;
      const ny = y + dy;
      const k = `${nx},${ny}`;
      if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS || seen.has(k) || blocking(grid[ny][nx])) continue;
      seen.add(k);
      queue.push([nx, ny]);
    }
  }
  return targets.every(([x, y]) => seen.has(`${x},${y}`));
}

function scatter(rng, grid, ch, count, x0, x1) {
  for (let i = 0, tries = 0; i < count && tries < 200; tries++) {
    const x = rng.int(x0, x1);
    const y = rng.int(0, ROWS - 1);
    if (grid[y][x] !== '.') continue;
    grid[y][x] = ch;
    i++;
  }
}

function attempt(seed) {
  const rng = makeRng(seed);
  const grid = Array.from({ length: ROWS }, () => Array(COLS).fill('.'));
  const pathRow = rng.int(2, 6);
  for (let x = 1; x < COLS - 1; x++) grid[pathRow][x] = '=';
  const branch = rng.int(4, 9);
  const dir = pathRow < 4 ? 1 : -1;
  for (let y = pathRow; y >= 0 && y < ROWS; y += dir) grid[y][branch] = '=';
  const px = rng.int(5, 8);
  const py = rng.int(1, ROWS - 3);
  for (let i = 0; i < rng.int(4, 7); i++) {
    const x = px + rng.int(-1, 1);
    const y = py + rng.int(-1, 1);
    if (grid[y]?.[x] === '.') grid[y][x] = '~';
  }
  for (let h = 0; h < rng.int(2, 3); h++) {
    const vertical = rng.next() < 0.5;
    const hx = rng.int(3, 10);
    const hy = rng.int(0, ROWS - 3);
    for (let i = 0; i < rng.int(2, 3); i++) {
      const x = vertical ? hx : hx + i;
      const y = vertical ? hy + i : hy;
      if (grid[y]?.[x] === '.') grid[y][x] = 'H';
    }
  }
  scatter(rng, grid, 'f', rng.int(4, 6), 1, 12);
  scatter(rng, grid, 'm', rng.int(2, 4), 3, 10);
  scatter(rng, grid, 'P', rng.int(2, 3), 0, 13);
  scatter(rng, grid, 'c', rng.int(1, 2), 10, 12);
  scatter(rng, grid, 'w', rng.int(1, 2), 2, 11);

  const free = (x0, x1) => {
    const spots = [];
    for (let y = 0; y < ROWS; y++) for (let x = x0; x <= x1; x++) if (!blocking(grid[y][x]) && grid[y][x] !== 'P') spots.push([x, y]);
    return spots;
  };
  const take = (spots) => spots.splice(Math.floor(rng.next() * spots.length), 1)[0];
  const gSpots = free(0, 2);
  const pSpots = free(11, 13);
  const squad = [...GNOME_ORDER].sort(() => rng.next() - 0.5).slice(0, 4);
  const gnomes = squad.map((k) => [k, ...take(gSpots)]);
  const pests = Array.from({ length: rng.int(5, 7) }, () => [rng.pick(PEST_POOL), ...take(pSpots)]);
  if (!walkable(grid, [gnomes[0][1], gnomes[0][2]], pests.map((p) => [p[1], p[2]]))) return null;
  return {
    name: `${rng.pick(NAMES_A)} ${rng.pick(NAMES_B)}`,
    blurb: `A wild garden grown from seed ${seed}. Four gnomes, ${pests.length} pests, one afternoon.`,
    start: 9 * 60,
    dusk: 16 * 60 + 30,
    map: grid.map((r) => r.join('')),
    gnomes,
    pests,
    events: [{ at: 12 * 60 + rng.int(0, 4) * 15, kind: 'rain', name: 'Passing Shower', note: 'Everyone on open ground is WET.' }],
    seed,
  };
}

export function generateGarden(seed) {
  for (let i = 0; i < 40; i++) {
    const m = attempt(seed + i * 7919);
    if (m) return { ...m, seed };
  }
  return null;
}

export function dailySeed(date = new Date()) {
  return date.getUTCFullYear() * 10000 + (date.getUTCMonth() + 1) * 100 + date.getUTCDate();
}
