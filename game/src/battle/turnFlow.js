// The turn loop. The earliest unit on the sundial acts: a gnome waits for your orders, a pest
// runs its plan. Ending a turn prices it in minutes and moves the unit down the dial.
import { turnMinutes } from '../rules/daylightCost.js';
import { nextActor } from '../rules/turnOrder.js';
import { pathTo } from '../rules/moveRange.js';
import { performAbility } from '../rules/resolveAction.js';
import { startOfTurn, endOfTurn } from '../rules/statusTick.js';
import { checkOutcome, starsFor } from '../rules/victory.js';
import { leaveTrail } from '../rules/terrainChange.js';
import { fireDueEvents, scheduleEvents } from '../rules/gardenEvents.js';
import { planTurn } from '../ai/enemyAI.js';
import { FACTION, clockText } from '../core/constants.js';
import { ABILITIES } from '../data/abilities.js';
import { schedule } from './scheduler.js';
import { logLine, describeEvents } from './battleLog.js';
import { showEvents } from './feedback.js';
import { emit } from '../core/events.js';
import { launchProjectile } from '../render/projectiles.js';
import { startRain } from '../render/weatherFx.js';

export function startBattle(b) {
  scheduleEvents(b);
  logLine(b, `Dawn over ${b.mission.name}. Dusk at ${clockText(b.dusk)}.`);
  b.banner = { text: b.mission.name, sub: `Clear the garden before ${clockText(b.dusk)}`, age: 0, life: 2.2 };
  schedule(b, 0.6, () => beginTurn(b));
}

function finish(b, result) {
  if (b.result) return;
  b.result = result;
  b.phase = 'over';
  b.stars = starsFor(b);
  logLine(b, result.won ? 'Victory! The garden is safe.' : `Defeat: ${result.reason}`, result.won ? 'heal' : 'kill');
  emit('sfx', result.won ? 'win' : 'lose');
  emit('battleOver', b);
}

export function beginTurn(b) {
  if (b.result) return;
  const unit = nextActor(b);
  if (!unit) return;
  const fired = fireDueEvents(b, unit.nextAt);
  if (fired.length) {
    for (const f of fired) {
      b.clock = Math.max(b.clock, f.event.at);
      showEvents(b, null, f.effects);
      logLine(b, `${f.label}: ${f.event.note}`, 'time');
      b.banner = { text: f.label, sub: f.event.note, age: 0, life: 2.4 };
      if (f.event.kind === 'rain' && !b.fast) startRain(b, 3);
      emit('sfx', f.event.kind === 'rain' ? 'soak' : f.event.kind === 'reinforce' ? 'spawn' : 'dig');
    }
    schedule(b, 1.6, () => beginTurn(b));
    return;
  }
  b.clock = Math.max(b.clock, unit.nextAt);
  const outcome = checkOutcome(b);
  if (outcome) return finish(b, outcome);
  b.turnCount++;
  b.active = unit;
  b.turn = { unit, moved: false, acted: false, moveMinutes: 0, abilityKey: null, origin: [unit.x, unit.y] };
  const events = startOfTurn(b, unit);
  showEvents(b, unit, events);
  if (unit.hp <= 0) {
    unit.alive = false;
    logLine(b, `${unit.name} succumbed`, 'kill');
    schedule(b, 0.5, () => beginTurn(b));
    return;
  }
  b.version++;
  emit('turnStart', unit);
  if (unit.faction === FACTION.GNOME && !b.autoGnomes) {
    b.phase = 'player';
  } else {
    b.phase = 'enemy';
    schedule(b, 0.45, () => runPlannedTurn(b, unit));
  }
}

export function moveUnit(b, unit, node) {
  const path = pathTo(node);
  if (path.length < 2) return 0;
  for (let i = 0; i < path.length - 1; i++) leaveTrail(b, unit, path[i][0], path[i][1]);
  unit.anim = { path, t: 0 };
  unit.x = node.x;
  unit.y = node.y;
  b.turn.moved = true;
  b.turn.moveMinutes = node.minutes;
  b.version++;
  emit('sfx', 'step');
  return path.length;
}

export function undoMove(b) {
  const t = b.turn;
  if (!t || !t.moved || t.acted) return false;
  t.unit.x = t.origin[0];
  t.unit.y = t.origin[1];
  t.unit.anim = null;
  t.unit.px = t.unit.x;
  t.unit.py = t.unit.y;
  t.moved = false;
  t.moveMinutes = 0;
  b.version++;
  return true;
}

export function useAbility(b, unit, abKey, tx, ty) {
  const ab = ABILITIES[abKey];
  unit.lunge = { tx, ty, t: 0 };
  const events = performAbility(b, unit, abKey, tx, ty);
  b.turn.acted = true;
  b.turn.abilityKey = abKey;
  b.lastEvent = { user: unit, ability: ab, events, at: b.clock };
  const flight = b.fast ? 0 : launchProjectile(b, unit, abKey, tx, ty);
  if (flight > 0) schedule(b, flight, () => showEvents(b, unit, events));
  else showEvents(b, unit, events);
  describeEvents(b, unit, ab.name, events);
  emit('sfx', abKey);
  const outcome = checkOutcome(b);
  if (outcome) finish(b, outcome);
  return events;
}

export function endTurn(b) {
  const t = b.turn;
  if (!t || b.result) return;
  const unit = t.unit;
  const cost = turnMinutes(unit, t.moveMinutes, t.abilityKey);
  unit.nextAt = b.clock + cost.total;
  (b.history = b.history ?? []).push({ unit, from: b.clock, to: unit.nextAt, ability: t.abilityKey });
  unit.stats.minutes += cost.total;
  unit.stats.walked += t.moveMinutes;
  if (!t.abilityKey) {
    unit.stats.waits++;
    unit.stats.waitMinutes += cost.total;
  }
  if (unit.alive) endOfTurn(unit);
  logLine(b, `${unit.name} spent ${cost.total} min; next turn ${clockText(unit.nextAt)}`, 'time');
  b.turn = null;
  b.active = null;
  b.phase = 'busy';
  b.version++;
  const outcome = checkOutcome(b);
  if (outcome) return finish(b, outcome);
  schedule(b, 0.35, () => beginTurn(b));
}

function runPlannedTurn(b, unit) {
  if (b.result || b.turn?.unit !== unit) return;
  const plan = planTurn(b, unit);
  let delay = 0.15;
  if (plan.node && (plan.node.x !== unit.x || plan.node.y !== unit.y)) {
    const steps = moveUnit(b, unit, plan.node);
    delay = 0.12 * steps + 0.2;
  }
  if (plan.ability) {
    schedule(b, delay, () => {
      if (b.result) return;
      useAbility(b, unit, plan.ability, plan.tx, plan.ty);
      schedule(b, 0.7, () => endTurn(b));
    });
  } else {
    schedule(b, delay, () => endTurn(b));
  }
}
