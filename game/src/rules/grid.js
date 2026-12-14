// Grid geometry: tiles, neighbours, distances and the board's terrain lookups.
import { terrainOf } from '../data/terrainTypes.js';

export const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

export const key = (x, y) => `${x},${y}`;

export function inBounds(b, x, y) {
  return x >= 0 && y >= 0 && x < b.w && y < b.h;
}

export function tileAt(b, x, y) {
  return inBounds(b, x, y) ? b.map[y][x] : 'H';
}

export function terrainAt(b, x, y) {
  return terrainOf(tileAt(b, x, y));
}

export function setTile(b, x, y, ch) {
  if (inBounds(b, x, y)) {
    b.map[y][x] = ch;
    b.version++;
  }
}

export function manhattan(ax, ay, bx, by) {
  return Math.abs(ax - bx) + Math.abs(ay - by);
}

export function neighbours(b, x, y) {
  const out = [];
  for (const [dx, dy] of DIRS) if (inBounds(b, x + dx, y + dy)) out.push([x + dx, y + dy]);
  return out;
}

export function tilesWithin(b, x, y, r) {
  const out = [];
  for (let dy = -r; dy <= r; dy++) {
    for (let dx = -r; dx <= r; dx++) {
      if (Math.abs(dx) + Math.abs(dy) > r) continue;
      if (inBounds(b, x + dx, y + dy)) out.push([x + dx, y + dy]);
    }
  }
  return out;
}

export function unitAt(b, x, y) {
  return b.units.find((u) => u.alive && u.x === x && u.y === y) ?? null;
}

// The axis-aligned step from (ax,ay) toward (bx,by), used by pushes and pulls.
export function stepToward(ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  if (Math.abs(dx) >= Math.abs(dy)) return [Math.sign(dx), 0];
  return [0, Math.sign(dy)];
}
