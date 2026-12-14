// The coach: asks the same planner the pests use what it would do with the active gnome and says it
// in plain words, with the odds, so a new player sees a good move and why it is good.
import { planTurn } from './enemyAI.js';
import { forecast } from '../rules/forecast.js';
import { ABILITIES } from '../data/abilities.js';

let memo = { version: -1, text: '' };

export function coachLine(b) {
  if (!b.turn || b.phase !== 'player') return '';
  if (memo.version === b.version && memo.battle === b) return memo.text;
  const u = b.turn.unit;
  let line = '';
  if (!b.turn.acted) {
    const plan = planTurn(b, u);
    if (plan.ability) {
      const ab = ABILITIES[plan.ability];
      const fc = forecast(b, u, plan.ability, plan.tx, plan.ty, plan.node.x, plan.node.y);
      const row = fc.rows.find((r) => r.foe) ?? fc.rows[0];
      const walk = plan.node.x !== u.x || plan.node.y !== u.y ? 'walk, then ' : '';
      if (row?.foe) {
        const extra = row.tags.length ? ` (${row.tags.join(', ')})` : '';
        line = `${walk}${ab.name} ${row.unit.name}: ${row.hit}% for ${row.dmg}${row.kill ? ', KO' : ''}${extra}`;
      } else if (row) line = `${walk}${ab.name} on ${row.unit.name}${row.heal ? ` (+${row.heal} HP)` : ''}`;
      else line = `${walk}${ab.name}`;
    } else line = 'nothing in reach: close in along the path, or Wait (+20 min) to act sooner';
  } else line = b.turn.moved ? 'done: end the turn (W)' : 'walk to cover, or end the turn now to act sooner';
  memo = { version: b.version, battle: b, text: line };
  return line;
}
