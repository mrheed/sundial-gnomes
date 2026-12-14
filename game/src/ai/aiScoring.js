// Scores a plan (where to stand, what to use, on whom) for any unit, gnome or pest: expected damage
// and kills, heals where they matter, minus the daylight it burns and the danger of the spot.
import { ABILITIES } from '../data/abilities.js';
import { forecast, expectedValue } from '../rules/forecast.js';
import { terrainAt, unitAt, tilesWithin } from '../rules/grid.js';
import { threatAt } from './threatMap.js';
import { FACTION } from '../core/constants.js';

export function spotValue(b, unit, node) {
  const t = terrainAt(b, node.x, node.y);
  let v = t.cover / 12;
  if (t.high) v += 1.5;
  if (t.evade) v += t.evade / 10;
  if (t.rot && unit.faction === FACTION.PEST && unit.hp < unit.maxHp) v += 3;
  const fragile = unit.hp / unit.maxHp < 0.45 ? 2 : 1;
  v -= threatAt(b, unit, node.x, node.y) * (unit.faction === FACTION.GNOME ? 1.1 : 0.4) * fragile;
  return v;
}

export function abilityValue(b, unit, abKey, tx, ty, node) {
  const ab = ABILITIES[abKey];
  if (ab.spawn) {
    const aphids = b.units.filter((u) => u.alive && u.kind === 'aphid').length;
    return aphids < 3 && (b.broods ?? 0) < 3 ? 9 : -5;
  }
  if (ab.terrain) {
    return 0.5;
  }
  if (ab.effects?.rally) {
    let n = 0;
    for (const [x, y] of tilesWithin(b, node.x, node.y, ab.aoe)) {
      const u = unitAt(b, x, y);
      if (u && u !== unit && u.faction === unit.faction && !u.status.rally) n++;
    }
    return n * 3.2;
  }
  if (ab.target === 'ally') {
    const u = unitAt(b, tx, ty) ?? (tx === node.x && ty === node.y ? unit : null);
    if (!u) return -1;
    if (ab.heal) {
      const missing = u.maxHp - u.hp;
      return missing >= 6 ? Math.min(ab.heal, missing) * 1.15 : -1;
    }
    let n = 0;
    for (const [x, y] of tilesWithin(b, tx, ty, ab.aoe ?? 0)) {
      const a = unitAt(b, x, y);
      if (a && a.faction === unit.faction && !a.status.smoke && threatAt(b, a, x, y) > 0) n++;
    }
    return n * 2.6;
  }
  return expectedValue(forecast(b, unit, abKey, tx, ty, node.x, node.y));
}

export function minutesPenalty(ab, node) {
  return ((ab?.minutes ?? 0) + node.minutes) * 0.04;
}
