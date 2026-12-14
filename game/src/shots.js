// Screenshot scenes, reached by real play: ?shot=cover|pond|end|title|missions|help. A battle shot
// replays a seeded battle (the planner playing both sides) up to a recorded turn, selects the named
// ability and target, and freezes the frame: a true render of a moment the game really reaches.
import { createBattle } from './battle/createBattle.js';
import { startBattle } from './battle/turnFlow.js';
import { advanceUntil } from './battle/autoPlay.js';
import { validTargets } from './rules/attackRange.js';
import { forecast } from './rules/forecast.js';
import { unitAt } from './rules/grid.js';
import { resetPlayerView } from './battle/playerView.js';
import { generateGarden } from './rules/gardenGenerator.js';

// Found by tools/findScenes.mjs, which scores every gnome turn of many seeded battles.
export const SCENES = {
  cover: { mission: 3, seed: 2, turn: 55, ability: 'spark', tag: 'CONDUCT' },
  pond: { mission: 1, seed: 14, turn: 56, ability: 'shove', tag: 'DROWNS' },
};

// The best target for an ability that shows the wanted combo tag, preferring a knockout.
export function bestAim(b, abKey, tag) {
  const unit = b.active;
  if (!unit.abilities.includes(abKey)) return null;
  let best = null;
  for (const t of validTargets(b, unit, abKey)) {
    const fc = forecast(b, unit, abKey, t.x, t.y);
    const row = fc.rows.find((r) => r.foe);
    if (!row || !row.tags.some((g) => g.startsWith(tag))) continue;
    const score = (row.kill ? 10 : 0) + row.hit / 10;
    if (!best || score > best.score) best = { x: t.x, y: t.y, row, score };
  }
  return best;
}

export function replayTo(mission, seed, turn) {
  const b = createBattle(mission, seed);
  b.fast = true;
  startBattle(b);
  const ok = advanceUntil(b, (bb) => bb.turnCount >= turn, 1000);
  return ok ? b : null;
}

function freezeBattle(game, b) {
  b.fast = false;
  b.banner = null;
  // keep only the latest callouts so the frame stays readable
  b.floaters = b.floaters.slice(-2);
  for (const f of b.floaters) f.age = 0.3;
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

export function setupShot(game) {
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
  else if (shot === 'guide') {
    game.ui.guidePage = Number(params.get('page') ?? 0);
    game.screen = 'guide';
  }
  else if (shot === 'briefing') {
    game.briefing = Number(params.get('m') ?? 5);
    game.screen = 'briefing';
  } else if (shot === 'skirmish') {
    game.skirmish = generateGarden(Number(params.get('seed') ?? 20261214));
    game.screen = 'skirmish';
  } else if (shot === 'lost') {
    const b = createBattle(Number(params.get('m') ?? 2), 2);
    b.fast = true;
    b.autoGnomes = true;
    startBattle(b);
    advanceUntil(b, () => false, 600);
    game.battle = b;
    game.screen = 'end';
  }
  else if (shot === 'end') {
    const b = finishedBattle(Number(params.get('m') ?? 3), [1, 2, 3, 4, 5, 6]);
    if (b) {
      game.battle = b;
      game.screen = 'end';
    }
  } else if (SCENES[shot]) {
    const sc = SCENES[shot];
    const b = replayTo(sc.mission, sc.seed, sc.turn);
    if (!b) return;
    freezeBattle(game, b);
    const aim = bestAim(b, sc.ability, sc.tag);
    game.ui.selectedAbility = sc.ability;
    if (aim) game.ui.hoverTile = [aim.x, aim.y];
    game.ui.showLog = params.get('log') === '1';
  }
}

export { unitAt };
