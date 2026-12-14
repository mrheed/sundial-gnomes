// Pest intent: what the next pests on the sundial plan to do, shown on the board as arrows with
// the damage they expect, so the player can step out of the way or strike first.
import { FACTION } from '../core/constants.js';
import { turnQueue } from '../rules/turnOrder.js';
import { planTurn } from './enemyAI.js';
import { forecast } from '../rules/forecast.js';
import { ABILITIES } from '../data/abilities.js';

let cache = { version: -1, list: [] };

export function pestIntents(b, count = 2) {
  if (cache.version === b.version && cache.battle === b) return cache.list;
  const list = [];
  for (const u of turnQueue(b)) {
    if (list.length >= count) break;
    if (u.faction !== FACTION.PEST || u === b.active) continue;
    const plan = planTurn(b, u);
    const intent = { unit: u, at: u.nextAt, to: plan.node ? [plan.node.x, plan.node.y] : [u.x, u.y], ability: plan.ability ? ABILITIES[plan.ability] : null };
    if (plan.ability) {
      const fc = forecast(b, u, plan.ability, plan.tx, plan.ty, plan.node.x, plan.node.y);
      const row = fc.rows.find((r) => r.foe);
      intent.target = row?.unit ?? null;
      intent.dmg = row?.dmg ?? 0;
      intent.hit = row?.hit ?? 0;
      intent.tx = plan.tx;
      intent.ty = plan.ty;
    }
    list.push(intent);
  }
  cache = { version: b.version, battle: b, list };
  return list;
}
