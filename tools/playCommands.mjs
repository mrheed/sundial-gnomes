// Plays whole battles through the same commands the mouse and keyboard use (hover a tile, click it,
// press 1-3, click a target, W to end), with the planner choosing, to test the player-facing flow.
import { game } from '../game/src/core/state.js';
import { createBattle } from '../game/src/battle/createBattle.js';
import { startBattle } from '../game/src/battle/turnFlow.js';
import { drain } from '../game/src/battle/scheduler.js';
import { planTurn } from '../game/src/ai/enemyAI.js';
import { clickTile, selectAbility, endPlayerTurn, undoPlayerMove } from '../game/src/battle/playerCommands.js';
import { clockText } from '../game/src/core/constants.js';

let fails = 0;
for (let m = 0; m < 6; m++) {
  const b = createBattle(m, 3);
  b.fast = true;
  game.battle = b;
  startBattle(b);
  let turns = 0;
  while (!b.result && turns++ < 400) {
    drain(b);
    if (b.result || b.phase !== 'player') break;
    const u = b.turn.unit;
    const plan = planTurn(b, u);
    if (plan.node && (plan.node.x !== u.x || plan.node.y !== u.y)) {
      game.ui.hoverTile = [plan.node.x, plan.node.y];
      clickTile(plan.node.x, plan.node.y);
      drain(b);
      if (u.x !== plan.node.x || u.y !== plan.node.y) { console.log('move failed', m, u.name); fails++; }
      if (turns % 9 === 0 && !b.turn.acted) {
        undoPlayerMove();
        game.ui.hoverTile = [plan.node.x, plan.node.y];
        clickTile(plan.node.x, plan.node.y);
        drain(b);
      }
    }
    if (b.result) break;
    if (plan.ability && b.turn && b.turn.unit === u) {
      selectAbility(u.abilities.indexOf(plan.ability));
      game.ui.hoverTile = [plan.tx, plan.ty];
      clickTile(plan.tx, plan.ty);
      drain(b);
    }
    if (b.turn && b.turn.unit === u && b.phase === 'player') endPlayerTurn();
  }
  drain(b);
  console.log(`#${m + 1}`, b.result ? (b.result.won ? 'WON' : 'LOST') : 'UNFINISHED', clockText(b.clock), `turns ${b.turnCount}`);
  if (!b.result) fails++;
}
process.exit(fails ? 1 : 0);
