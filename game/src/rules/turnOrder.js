// The sundial turn order: whoever's next-turn minute is earliest acts. Ties go to gnomes, then
// to the lower id, so the order is always the same for the same moves.
import { FACTION } from '../core/constants.js';

export function compareTurn(a, b) {
  if (a.nextAt !== b.nextAt) return a.nextAt - b.nextAt;
  if (a.faction !== b.faction) return a.faction === FACTION.GNOME ? -1 : 1;
  return a.id - b.id;
}

export function turnQueue(b) {
  return b.units.filter((u) => u.alive).sort(compareTurn);
}

export function nextActor(b) {
  return turnQueue(b)[0] ?? null;
}

// Where a unit would land in the queue if its next turn were at `minute`: the ghost token.
export function previewQueue(b, unit, minute) {
  const others = b.units.filter((u) => u.alive && u !== unit).map((u) => ({ unit: u, at: u.nextAt }));
  others.push({ unit, at: minute, ghost: true });
  others.sort((p, q) => compareTurn({ ...p.unit, nextAt: p.at }, { ...q.unit, nextAt: q.at }));
  return others;
}

export function seedInitiative(b) {
  let g = 0;
  let p = 0;
  for (const u of b.units) {
    if (u.faction === FACTION.GNOME) u.nextAt = b.start + 5 * g++;
    else u.nextAt = b.start + 12 + 7 * p++;
  }
}
