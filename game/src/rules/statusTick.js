// Start- and end-of-turn upkeep: burns and stings tick, compost feeds pests, puddles soak,
// and every status counts down on its owner's own turn.
import { STATUS } from '../data/statusEffects.js';
import { terrainAt } from './grid.js';
import { FACTION } from '../core/constants.js';

export function applyStatus(unit, id) {
  if (id === 'burn' && unit.status.wet) return false; // wet things do not catch fire
  if (id === 'wet' && unit.status.burn) delete unit.status.burn;
  unit.status[id] = STATUS[id].turns;
  return true;
}

// Returns a list of events {kind, unit, amount, text} for the HUD and log.
export function startOfTurn(b, unit) {
  const events = [];
  const t = terrainAt(b, unit.x, unit.y);
  if (t.wets && !unit.status.wet) {
    applyStatus(unit, 'wet');
    events.push({ kind: 'status', unit, text: 'WET (puddle)' });
  }
  for (const id of ['burn', 'poison']) {
    if (!unit.status[id]) continue;
    const amount = Math.min(unit.hp, STATUS[id].tick);
    unit.hp -= amount;
    unit.stats.taken += amount;
    events.push({ kind: 'dot', unit, amount, text: `-${amount} ${STATUS[id].tag}` });
  }
  if (t.rot && unit.faction === FACTION.PEST && unit.hp > 0 && unit.hp < unit.maxHp) {
    const amount = Math.min(t.rot, unit.maxHp - unit.hp);
    unit.hp += amount;
    events.push({ kind: 'heal', unit, amount, text: `+${amount} COMPOST` });
  }
  return events;
}

export function endOfTurn(unit) {
  for (const id of Object.keys(unit.status)) {
    unit.status[id] -= 1;
    if (unit.status[id] <= 0) delete unit.status[id];
  }
}
