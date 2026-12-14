// Headless balance check: lets the planner play both sides of every garden and prints the outcome.
import { createBattle } from '../game/src/battle/createBattle.js';
import { startBattle } from '../game/src/battle/turnFlow.js';
import { drain } from '../game/src/battle/scheduler.js';
import { MISSIONS } from '../game/src/data/missions.js';
import { clockText } from '../game/src/core/constants.js';

const seeds = Number(process.argv[2] ?? 5);
for (let m = 0; m < MISSIONS.length; m++) {
  for (const row of MISSIONS[m].map) if (row.length !== 14) console.log('BAD ROW', m, row);
  let wins = 0;
  const lines = [];
  for (let s = 1; s <= seeds; s++) {
    const b = createBattle(m, s);
    b.fast = true;
    b.autoGnomes = true;
    startBattle(b);
    drain(b);
    if (b.result?.won) wins++;
    const gl = b.units.filter((u) => u.faction === 'gnome' && u.alive).length;
    lines.push(`${b.result ? (b.result.won ? 'W' : 'L') : '?'} ${clockText(b.clock)} t${b.turnCount} g${gl} c${JSON.stringify(b.combos)} ${b.result?.reason ?? ''}`);
  }
  console.log(`#${m + 1} ${MISSIONS[m].name}: ${wins}/${seeds}`);
  for (const l of lines) console.log('   ', l);
}
