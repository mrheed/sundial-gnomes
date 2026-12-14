// Auto-play for gnomes: the same planner the pests use, run for a gnome's turn. Used by the
// demo, the headless balance check and to reach real mid-battle moments for screenshots.
import { planTurn } from '../ai/enemyAI.js';
import { moveUnit, useAbility, endTurn } from './turnFlow.js';
import { drain } from './scheduler.js';
import { settleMotion } from '../render/unitMotion.js';

export function playGnomeTurn(b) {
  const unit = b.turn.unit;
  const plan = planTurn(b, unit);
  b.phase = 'busy';
  if (plan.node && (plan.node.x !== unit.x || plan.node.y !== unit.y)) moveUnit(b, unit, plan.node);
  if (plan.ability) useAbility(b, unit, plan.ability, plan.tx, plan.ty);
  if (!b.result) endTurn(b);
}

// Fast-forwards a battle until `want(b)` holds at the start of a gnome turn, or the battle ends.
export function advanceUntil(b, want, maxTurns = 400) {
  b.fast = true;
  b.autoGnomes = false;
  for (let i = 0; i < maxTurns; i++) {
    drain(b);
    if (b.result) break;
    if (b.phase !== 'player') break;
    if (want(b)) {
      settleMotion(b);
      return true;
    }
    b.floaters = [];
    b.particles = [];
    playGnomeTurn(b);
  }
  settleMotion(b);
  return false;
}
