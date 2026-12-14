// How dangerous each tile is for a side: counts the foes that could walk up and hit it next turn.
import { ABILITIES } from '../data/abilities.js';
import { manhattan } from '../rules/grid.js';

export function maxReach(u) {
  let r = 1;
  for (const k of u.abilities) {
    const ab = ABILITIES[k];
    if (ab.power) r = Math.max(r, ab.range[1]);
  }
  return r;
}

export function threatAt(b, unit, x, y) {
  let n = 0;
  for (const foe of b.units) {
    if (!foe.alive || foe.faction === unit.faction) continue;
    if (manhattan(foe.x, foe.y, x, y) <= foe.move + maxReach(foe)) n++;
  }
  return n;
}

export function threatGrid(b, unit) {
  const grid = [];
  for (let y = 0; y < b.h; y++) {
    const row = [];
    for (let x = 0; x < b.w; x++) row.push(threatAt(b, unit, x, y));
    grid.push(row);
  }
  return grid;
}
