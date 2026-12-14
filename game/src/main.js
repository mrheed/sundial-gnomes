// Sundial Gnomes: boot and main loop. Sets up the canvas, sound and input, routes between the
// title, garden map, battle, end and help screens, and runs the battle clock every frame.
import { game } from './core/state.js';
import { on } from './core/events.js';
import { loadCampaign, recordResult } from './core/save.js';
import { setupCanvas, beginFrame } from './render/canvas.js';
import { clearButtons } from './hud/buttons.js';
import { createBattle } from './battle/createBattle.js';
import { startBattle } from './battle/turnFlow.js';
import { tickTimers, schedule } from './battle/scheduler.js';
import { updateMotion } from './render/unitMotion.js';
import { resetPlayerView } from './battle/playerView.js';
import { drawBattleScreen } from './screens/battleScreen.js';
import { drawTitleScreen } from './screens/titleScreen.js';
import { drawMissionSelect } from './screens/missionSelect.js';
import { drawEndScreen } from './screens/endScreen.js';
import { drawHelpScreen } from './screens/helpScreen.js';
import { installMouse } from './input/mouse.js';
import { installKeyboard } from './input/keyboard.js';
import { installSfx } from './audio/sfx.js';
import { updateMusic } from './audio/music.js';
import { inFrenzy } from './rules/damage.js';
import { MISSIONS } from './data/missions.js';
import { setupShot } from './shots.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
setupCanvas(canvas);
loadCampaign(game.campaign);
installSfx();

const actions = {
  title: () => { game.screen = 'title'; },
  campaign: () => { game.screen = 'missions'; game.ui.missionCursor = Math.min(game.campaign.unlocked, MISSIONS.length) - 1; },
  help: () => { game.prevScreen = game.screen; game.screen = 'help'; },
  back: () => { game.screen = game.prevScreen ?? 'title'; },
  missions: () => { game.screen = 'missions'; },
  start: (i) => {
    game.battle = createBattle(i, (Date.now() & 0xffff) + 1);
    game.ui.selectedAbility = null;
    game.ui.showLog = false;
    resetPlayerView();
    game.screen = 'battle';
    startBattle(game.battle);
  },
  retry: () => actions.start(game.battle.missionIndex),
  next: () => actions.start(game.battle.missionIndex + 1),
  afterEnd: () => {
    const b = game.battle;
    if (b.result?.won && b.missionIndex + 1 < MISSIONS.length) actions.next();
    else if (b.result?.won) actions.missions();
    else actions.retry();
  },
};

on('battleOver', (b) => {
  if (b.result.won && !game.frozen) recordResult(game.campaign, b.missionIndex, b.stars);
  schedule(b, 1.8, () => { if (game.battle === b && !game.frozen) game.screen = 'end'; });
});
on('turnStart', (u) => {
  if (status) status.textContent = `${u.name}'s turn`;
});

installMouse(canvas, game);
installKeyboard(game, actions);

const DRAW = {
  title: (ctx, t) => drawTitleScreen(ctx, game, t, actions),
  missions: (ctx, t) => drawMissionSelect(ctx, game, t, actions),
  battle: (ctx, t) => drawBattleScreen(ctx, game, t),
  end: (ctx, t) => drawEndScreen(ctx, game, t, actions),
  help: (ctx) => drawHelpScreen(ctx),
};

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!game.frozen) {
    game.time += dt;
    const b = game.battle;
    if (b && (game.screen === 'battle' || game.screen === 'end')) {
      tickTimers(b, dt);
      updateMotion(b, dt);
    }
    updateMusic(dt, !!(b && game.screen === 'battle' && inFrenzy(b)));
  }
  const ctx = beginFrame();
  clearButtons();
  DRAW[game.screen](ctx, game.time);
  requestAnimationFrame(frame);
}

setupShot(game, actions);
requestAnimationFrame(frame);
