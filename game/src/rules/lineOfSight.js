// Line of sight: walks the tiles between two centres and fails on the first hedge in between.
import { terrainAt } from './grid.js';

export function lineTiles(ax, ay, bx, by) {
  const tiles = [];
  const steps = Math.max(Math.abs(bx - ax), Math.abs(by - ay)) * 4;
  let last = '';
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const x = Math.round(ax + (bx - ax) * t);
    const y = Math.round(ay + (by - ay) * t);
    const k = `${x},${y}`;
    if (k === last || (x === ax && y === ay) || (x === bx && y === by)) continue;
    last = k;
    tiles.push([x, y]);
  }
  return tiles;
}

export function hasLineOfSight(b, ax, ay, bx, by) {
  return blockerBetween(b, ax, ay, bx, by) === null;
}

export function blockerBetween(b, ax, ay, bx, by) {
  for (const [x, y] of lineTiles(ax, ay, bx, by)) {
    const t = terrainAt(b, x, y);
    if (t.blocksSight) return { x, y, terrain: t };
  }
  return null;
}
