// The planner every computer-run unit uses: try each reachable tile, each ability and each target,
// score them, and if nothing is in reach walk toward the nearest foe along the cheapest route.
import { ABILITIES } from '../data/abilities.js';
import { reachableTiles, distanceField } from '../rules/moveRange.js';
import { validTargets } from '../rules/attackRange.js';
import { key } from '../rules/grid.js';
import { spotValue, abilityValue, minutesPenalty } from './aiScoring.js';
import { maxReach } from './threatMap.js';

export function planTurn(b, unit) {
  const reach = reachableTiles(b, unit);
  const foes = b.units.filter((u) => u.alive && u.faction !== unit.faction);
  let best = { node: reach.get(key(unit.x, unit.y)), ability: null, score: -Infinity };

  for (const node of reach.values()) {
    const place = spotValue(b, unit, node);
    for (const abKey of unit.abilities) {
      const ab = ABILITIES[abKey];
      for (const t of validTargets(b, unit, abKey, node.x, node.y)) {
        const v = abilityValue(b, unit, abKey, t.x, t.y, node);
        if (v <= 0.6) continue;
        const score = v + place * 0.6 - minutesPenalty(ab, node);
        if (score > best.score) best = { node, ability: abKey, tx: t.x, ty: t.y, score };
      }
    }
  }
  if (best.ability) return best;

  // Nothing to hit: close in. Ranged units stop at their reach, melee units at the foe's side.
  const field = distanceField(b, unit, foes.map((f) => [f.x, f.y]));
  const want = Math.max(1, maxReach(unit) - 1);
  let walk = null;
  for (const node of reach.values()) {
    const d = field.get(key(node.x, node.y)) ?? 99;
    const score = -Math.abs(d - want) * 2 - (d < want ? 3 : 0) + spotValue(b, unit, node) * 0.5 - node.minutes * 0.02;
    if (!walk || score > walk.score) walk = { node, ability: null, score };
  }
  return walk ?? best;
}
