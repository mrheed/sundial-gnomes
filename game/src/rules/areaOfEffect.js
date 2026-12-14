// Which units an ability touches: one target, a plus-shaped splash, a ring around the user or a
// rally horn's circle of allies.
import { ABILITIES } from '../data/abilities.js';
import { tilesWithin, unitAt } from './grid.js';
import { isFoe } from './units.js';

export function affectedUnits(b, user, abKey, tx, ty) {
  const ab = ABILITIES[abKey];
  if (!ab.aoe) {
    const u = unitAt(b, tx, ty);
    return u ? [u] : [];
  }
  const cx = ab.target === 'self' ? user.x : tx;
  const cy = ab.target === 'self' ? user.y : ty;
  const out = [];
  for (const [x, y] of tilesWithin(b, cx, cy, ab.aoe)) {
    const u = unitAt(b, x, y);
    if (!u) continue;
    if (ab.target === 'self' && !ab.allies && u === user) continue;
    if (ab.allies || ab.target === 'ally') {
      if (!isFoe(user, u)) out.push(u);
    } else if (ab.aoeFoesOnly || ab.target === 'self') {
      if (isFoe(user, u)) out.push(u);
    } else if (u !== user) out.push(u);
  }
  return out;
}

export function aoeTiles(b, user, abKey, tx, ty) {
  const ab = ABILITIES[abKey];
  if (!ab.aoe) return [[tx, ty]];
  const cx = ab.target === 'self' ? user.x : tx;
  const cy = ab.target === 'self' ? user.y : ty;
  return tilesWithin(b, cx, cy, ab.aoe);
}
