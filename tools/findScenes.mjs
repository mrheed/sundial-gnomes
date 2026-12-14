// Searches real auto-played battles for the most readable screenshot moments: a gnome turn where
// the named ability shows the wanted combo, scored for a knockout, spread-out units, many units on
// the board and a late clock. Prints the scene table to paste into game/src/shots.js.
import { createBattle } from '../game/src/battle/createBattle.js';
import { startBattle } from '../game/src/battle/turnFlow.js';
import { advanceUntil } from '../game/src/battle/autoPlay.js';
import { bestAim } from '../game/src/shots.js';
import { daylightFraction } from '../game/src/rules/daylightCost.js';
import { clockText } from '../game/src/core/constants.js';

const jobs = [
  { name: 'cover', missions: [3, 4, 5], ability: 'spark', tag: 'CONDUCT', late: [0.5, 0.85] },
  { name: 'pond', missions: [1], ability: 'shove', tag: 'DROWNS', late: [0.3, 0.8], minPests: 1 },
];
const seeds = Number(process.argv[2] ?? 40);

function spread(b) {
  const alive = b.units.filter((u) => u.alive);
  let crowd = 0;
  for (let i = 0; i < alive.length; i++) for (let j = i + 1; j < alive.length; j++) {
    if (Math.abs(alive[i].x - alive[j].x) + Math.abs(alive[i].y - alive[j].y) === 1) crowd++;
  }
  const edge = alive.filter((u) => u.y === 0 || u.y === 8).length;
  return { n: alive.length, crowd, edge };
}

for (const job of jobs) {
  let best = null;
  for (const mission of job.missions) {
    for (let seed = 1; seed <= seeds; seed++) {
      const b = createBattle(mission, seed);
      b.fast = true;
      startBattle(b);
      advanceUntil(b, (bb) => {
        const aim = bestAim(bb, job.ability, job.tag);
        if (!aim) return false;
        const f = daylightFraction(bb);
        const s = spread(bb);
        const pests = bb.units.filter((u) => u.alive && u.faction === 'pest').length;
        if (pests < (job.minPests ?? 3)) return false;
        const central = aim.x >= 2 && aim.x <= 11 && aim.y >= 1 && aim.y <= 7 && bb.active.y >= 1 && bb.active.y <= 7;
        let score = (aim.row.kill ? 5 : 0) + Math.min(s.n, 12) * 0.8 + Math.min(pests, 6) * 1.5 - s.crowd * 1.0 - s.edge * 0.5 + (central ? 4 : -4);
        score += f >= job.late[0] && f <= job.late[1] ? 8 : -8 - Math.min(Math.abs(f - job.late[0]), Math.abs(f - job.late[1])) * 30;
        if (!best || score > best.score) best = { score, mission, seed, turn: bb.turnCount, clock: clockText(bb.clock), n: s.n, crowd: s.crowd, kill: aim.row.kill, f: f.toFixed(2) };
        return false;
      }, 1000);
    }
  }
  console.log(job.name, JSON.stringify(best));
}
