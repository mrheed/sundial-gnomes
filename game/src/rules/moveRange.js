// Movement: a Dijkstra walk over move points that also totals the daylight each path costs,
// so the board can show both how far a unit can go and what the walk does to its next turn.
import { key, inBounds, terrainAt, unitAt, DIRS } from './grid.js';
import { MINUTES_PER_STEP } from '../core/constants.js';
import { FACTION } from '../core/constants.js';

export function stepCost(b, unit, x, y) {
  const t = terrainAt(b, x, y);
  if (unit.flies) return { move: 1, minutes: MINUTES_PER_STEP, pass: true, stand: !t.blocksMove };
  if (unit.burrows) {
    if (t.id === 'pond') return null;
    return { move: 1, minutes: MINUTES_PER_STEP, pass: true, stand: !t.blocksMove };
  }
  if (unit.swims && t.id === 'pond') return { move: 1, minutes: MINUTES_PER_STEP, pass: true, stand: true };
  if (t.blocksMove) return null;
  let minutes = t.minutes;
  if (t.slimy && unit.faction === FACTION.GNOME) minutes += 10;
  return { move: t.move, minutes, pass: true, stand: true };
}

// Returns a Map of tile key -> { x, y, cost, minutes, prev } for every tile the unit may END on.
export function reachableTiles(b, unit, budget = unit.move) {
  const best = new Map();
  const start = { x: unit.x, y: unit.y, cost: 0, minutes: 0, prev: null };
  best.set(key(unit.x, unit.y), start);
  const open = [start];
  while (open.length) {
    open.sort((p, q) => p.cost - q.cost || p.minutes - q.minutes);
    const cur = open.shift();
    for (const [dx, dy] of DIRS) {
      const nx = cur.x + dx;
      const ny = cur.y + dy;
      if (!inBounds(b, nx, ny)) continue;
      const step = stepCost(b, unit, nx, ny);
      if (!step) continue;
      const cost = cur.cost + step.move;
      if (cost > budget) continue;
      const other = unitAt(b, nx, ny);
      if (other && other.faction !== unit.faction) continue; // foes block
      const k = key(nx, ny);
      const minutes = cur.minutes + step.minutes;
      const old = best.get(k);
      if (old && (old.cost < cost || (old.cost === cost && old.minutes <= minutes))) continue;
      const node = { x: nx, y: ny, cost, minutes, prev: cur, standable: step.stand };
      best.set(k, node);
      open.push(node);
    }
  }
  const result = new Map();
  for (const [k, n] of best) {
    if (n.prev && n.standable === false) continue;
    const occupant = unitAt(b, n.x, n.y);
    if (occupant && occupant !== unit) continue;
    result.set(k, n);
  }
  return result;
}

export function pathTo(node) {
  const path = [];
  for (let n = node; n; n = n.prev) path.unshift([n.x, n.y]);
  return path;
}

// Walking distance to the nearest of several goal tiles, ignoring move limits (AI planning).
export function distanceField(b, unit, goals) {
  const dist = new Map();
  const queue = [];
  for (const [gx, gy] of goals) {
    dist.set(key(gx, gy), 0);
    queue.push([gx, gy, 0]);
  }
  while (queue.length) {
    queue.sort((p, q) => p[2] - q[2]);
    const [x, y, d] = queue.shift();
    if (d > (dist.get(key(x, y)) ?? Infinity)) continue;
    for (const [dx, dy] of DIRS) {
      const nx = x + dx;
      const ny = y + dy;
      if (!inBounds(b, nx, ny)) continue;
      const step = stepCost(b, unit, nx, ny);
      if (!step) continue;
      const nd = d + step.move;
      if (nd < (dist.get(key(nx, ny)) ?? Infinity)) {
        dist.set(key(nx, ny), nd);
        queue.push([nx, ny, nd]);
      }
    }
  }
  return dist;
}
