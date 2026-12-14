// Orders the player can give the active gnome: walk, choose an ability, fire it at a target,
// undo the walk, or end the turn. Mouse and keyboard both call these.
import { game } from '../core/state.js';
import { ABILITIES } from '../data/abilities.js';
import { isValidTarget, validTargets } from '../rules/attackRange.js';
import { moveUnit, useAbility, endTurn, undoMove } from './turnFlow.js';
import { schedule } from './scheduler.js';
import { playerView } from './playerView.js';
import { emit } from '../core/events.js';

function ready(b) {
  return b && b.phase === 'player' && b.turn && !b.result;
}

export function selectAbility(index) {
  const b = game.battle;
  if (!ready(b) || b.turn.acted) return;
  const abKey = b.turn.unit.abilities[index];
  if (!abKey) return;
  game.ui.selectedAbility = game.ui.selectedAbility === abKey ? null : abKey;
  if (game.ui.selectedAbility && (game.ui.keyCursor || !game.ui.hoverTile)) {
    const first = validTargets(b, b.turn.unit, abKey)[0];
    if (first) {
      game.ui.hoverTile = [first.x, first.y];
      game.ui.keyCursor = true;
    }
  }
  emit('sfx', 'click');
}

// Tab: jump the cursor to the next legal target of the chosen ability.
export function cycleTarget() {
  const b = game.battle;
  if (!ready(b) || !game.ui.selectedAbility) return;
  const list = validTargets(b, b.turn.unit, game.ui.selectedAbility);
  if (!list.length) return;
  const cur = game.ui.hoverTile;
  const i = cur ? list.findIndex((t) => t.x === cur[0] && t.y === cur[1]) : -1;
  const next = list[(i + 1) % list.length];
  game.ui.hoverTile = [next.x, next.y];
  game.ui.keyCursor = true;
}

export function cancelSelection() {
  game.ui.selectedAbility = null;
}

export function clickTile(x, y) {
  const b = game.battle;
  if (!ready(b)) return;
  const unit = b.turn.unit;
  const abKey = game.ui.selectedAbility;
  if (abKey) {
    const ab = ABILITIES[abKey];
    const tx = ab.target === 'self' ? unit.x : x;
    const ty = ab.target === 'self' ? unit.y : y;
    if (!isValidTarget(b, unit, abKey, tx, ty)) {
      emit('sfx', 'deny');
      return;
    }
    game.ui.selectedAbility = null;
    b.phase = 'busy';
    useAbility(b, unit, abKey, tx, ty);
    if (b.result) return;
    if (b.turn.moved) schedule(b, 0.8, () => endTurn(b));
    else schedule(b, 0.6, () => { if (!b.result) b.phase = 'player'; b.version++; });
    return;
  }
  const view = playerView(b, game.ui);
  if (view?.node && view.node.x === x && view.node.y === y) {
    const steps = moveUnit(b, unit, view.node);
    b.phase = 'busy';
    schedule(b, 0.12 * steps + 0.05, () => {
      if (b.result) return;
      if (b.turn.acted) endTurn(b);
      else b.phase = 'player';
      b.version++;
    });
  }
}

export function endPlayerTurn() {
  const b = game.battle;
  if (!ready(b)) return;
  game.ui.selectedAbility = null;
  endTurn(b);
  emit('sfx', 'click');
}

export function undoPlayerMove() {
  const b = game.battle;
  if (!ready(b)) return;
  if (undoMove(b)) emit('sfx', 'click');
}
