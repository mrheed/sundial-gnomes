// Attack ranges: which tiles an ability reaches from a spot, with the flowerpot's +1 range,
// straight-line hooks and clear-sight shots. Blocked tiles are kept so the overlay can explain them.
import { ABILITIES } from '../data/abilities.js';
import { inBounds, terrainAt, unitAt, manhattan } from './grid.js';
import { blockerBetween } from './lineOfSight.js';
import { isFoe } from './units.js';

export function rangeOf(b, unit, ab, fromX = unit.x, fromY = unit.y) {
  const [lo, hi] = ab.range;
  const high = terrainAt(b, fromX, fromY).high && hi > 1 && !ab.melee;
  return { lo, hi: hi + (high ? 1 : 0), highBonus: high };
}

function lineClear(b, ax, ay, bx, by) {
  if (ax !== bx && ay !== by) return false;
  const dx = Math.sign(bx - ax);
  const dy = Math.sign(by - ay);
  for (let x = ax + dx, y = ay + dy; x !== bx || y !== by; x += dx, y += dy) {
    if (terrainAt(b, x, y).blocksSight || unitAt(b, x, y)) return false;
  }
  return true;
}

// Every tile in reach with why it is or is not a legal target.
export function rangeTiles(b, unit, abKey, fromX = unit.x, fromY = unit.y) {
  const ab = ABILITIES[abKey];
  const { lo, hi } = rangeOf(b, unit, ab, fromX, fromY);
  const out = [];
  for (let y = 0; y < b.h; y++) {
    for (let x = 0; x < b.w; x++) {
      const d = manhattan(fromX, fromY, x, y);
      if (d < lo || d > hi) continue;
      let blocked = null;
      if (ab.line && !lineClear(b, fromX, fromY, x, y)) blocked = 'needs a straight clear line';
      else if (ab.los) {
        const wall = blockerBetween(b, fromX, fromY, x, y);
        if (wall) blocked = `${wall.terrain.name} blocks sight`;
      }
      out.push({ x, y, d, blocked });
    }
  }
  return out;
}

export function isValidTarget(b, unit, abKey, x, y, fromX = unit.x, fromY = unit.y) {
  const ab = ABILITIES[abKey];
  if (!inBounds(b, x, y)) return false;
  const tile = rangeTiles(b, unit, abKey, fromX, fromY).find((t) => t.x === x && t.y === y);
  if (!tile || tile.blocked) return false;
  const other = unitAt(b, x, y);
  if (ab.target === 'enemy') return !!other && other !== unit && isFoe(unit, other);
  if (ab.target === 'ally') return !!other && !isFoe(unit, other);
  if (ab.target === 'self') return x === fromX && y === fromY;
  if (ab.target === 'tile') {
    if (ab.terrain) return !other && ['grass', 'path', 'flowers', 'slime'].includes(terrainAt(b, x, y).id);
    return !terrainAt(b, x, y).blocksMove || !!other;
  }
  return false;
}

export function validTargets(b, unit, abKey, fromX = unit.x, fromY = unit.y) {
  const ab = ABILITIES[abKey];
  if (ab.target === 'self') return [{ x: fromX, y: fromY }];
  return rangeTiles(b, unit, abKey, fromX, fromY).filter((t) => !t.blocked && isValidTarget(b, unit, abKey, t.x, t.y, fromX, fromY));
}
