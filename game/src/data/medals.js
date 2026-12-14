// Medals for the end screen: each one a small challenge with its own check on the finished battle.
import { FACTION } from '../core/constants.js';

const gnomes = (b) => b.units.filter((u) => u.faction === FACTION.GNOME);

export const MEDALS = [
  { id: 'drown', name: 'Pond Keeper', note: 'Drown a pest', check: (b) => b.combos.drown > 0 },
  { id: 'conduct', name: 'Live Wire', note: 'Land 2 CONDUCT sparks', check: (b) => b.combos.conduct >= 2 },
  { id: 'pincer', name: 'Pincer Pair', note: 'Land 3 PINCER hits', check: (b) => b.combos.pincer >= 3 },
  { id: 'early', name: 'Early Bird', note: 'Win with 2+ hours of daylight left', check: (b) => b.result?.won && b.dusk - b.clock >= 120 },
  { id: 'clean', name: 'Steady Hands', note: 'Gnomes miss at most once', check: (b) => b.result?.won && gnomes(b).reduce((s, u) => s + u.stats.misses, 0) <= 1 },
  { id: 'unbroken', name: 'Unbroken Line', note: 'No gnome knocked over', check: (b) => b.result?.won && gnomes(b).every((u) => u.alive) },
];

export function earnedMedals(b) {
  return MEDALS.map((m) => ({ ...m, ok: !!m.check(b) }));
}
