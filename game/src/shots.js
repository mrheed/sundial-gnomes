// Screenshot scenes, reached by real play: ?shot=cover|pond|end|title|missions|help. Each battle
// shot fast-forwards a seeded battle with the planner on both sides until the named moment
// arrives, then freezes the frame so the capture is a true render of that game state.
import { createBattle } from './battle/createBattle.js';
import { startBattle } from './battle/turnFlow.js';
import { advanceUntil } from './battle/autoPlay.js';
import { validTargets } from './rules/attackRange.js';
import { pushPlan } from './rules/pushPull.js';
import { unitAt } from './rules/grid.js';
import { resetPlayerView } from './battle/playerView.js';

const central = (p) => p.x >= 2 && p.x <= 11 && p.y >= 1 && p.y <= 7;
const alive = (b, side) => b.units.filter((u) => u.alive && u.faction === side).length;

export const SCENES = {
  // Late in the boss garden: Fizz can Spark a soaked pest for CONDUCT x2.
  cover: {
    mission: 5, seeds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
    want: (b) => b.active.kind === 'sage' && b.clock >= 11 * 60 && alive(b, 'pest') >= 4 && alive(b, 'gnome') >= 5 &&
      validTargets(b, b.active, 'spark').some((t) => unitAt(b, t.x, t.y)?.status.wet && central(t)),
    aim: (b) => ['spark', validTargets(b, b.active, 'spark').find((t) => unitAt(b, t.x, t.y)?.status.wet)],
  },
  // Lily Pond Lane: Bramble lines up a Shield Shove that drowns a pest.
  pond: {
    mission: 1, seeds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    want: (b) => b.active.kind === 'warden' && validTargets(b, b.active, 'shove').some((t) => pushPlan(b, b.active, unitAt(b, t.x, t.y), 2).drown),
    aim: (b) => ['shove', validTargets(b, b.active, 'shove').find((t) => pushPlan(b, b.active, unitAt(b, t.x, t.y), 2).drown)],
  },
};

export function reachScene(name) {
  const scene = SCENES[name];
  for (const seed of scene.seeds) {
    const b = createBattle(scene.mission, seed);
    b.fast = true;
    startBattle(b);
    if (advanceUntil(b, scene.want)) return { b, seed };
  }
  return null;
}

function freezeBattle(game, b) {
  b.fast = false;
  b.banner = null;
  for (const f of b.floaters) f.age = 0.35;
  game.battle = b;
  game.screen = 'battle';
  resetPlayerView();
}

function finishedBattle(mission, seeds) {
  for (const seed of seeds) {
    const b = createBattle(mission, seed);
    b.fast = true;
    b.autoGnomes = true;
    startBattle(b);
    advanceUntil(b, () => false, 600);
    if (b.result?.won) return b;
  }
  return null;
}

export function setupShot(game, actions) {
  const params = new URLSearchParams(location.search);
  const shot = params.get('shot');
  if (!shot) return;
  game.frozen = true;
  game.time = Number(params.get('t') ?? 1.3);
  if (shot === 'title') game.screen = 'title';
  else if (shot === 'missions') {
    game.campaign = { unlocked: 6, stars: { 0: 3, 1: 3, 2: 2, 3: 3, 4: 1 } };
    game.ui.missionCursor = 5;
    game.screen = 'missions';
  } else if (shot === 'help') game.screen = 'help';
  else if (shot === 'end') {
    const b = finishedBattle(Number(params.get('m') ?? 3), [1, 2, 3, 4, 5, 6]);
    if (b) {
      game.battle = b;
      game.screen = 'end';
    }
  } else if (SCENES[shot]) {
    const found = reachScene(shot);
    if (!found) return;
    const { b } = found;
    freezeBattle(game, b);
    const [abKey, target] = SCENES[shot].aim(b);
    game.ui.selectedAbility = abKey;
    game.ui.hoverTile = [target.x, target.y];
    game.ui.showLog = params.get('log') === '1';
  }
  void actions;
}
