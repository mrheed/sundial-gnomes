// Sundial Gnomes: boot and main loop. Sets up the canvas, sound and input, routes between the
// title, garden map, briefing, battle, pause, skirmish, end and help screens, and runs the battle
// clock every frame.
import { startBattle } from './battle/turnFlow.js';
import { createBattle } from './battle/createBattle.js';
import { game } from './core/state.js';
import { on } from './core/events.js';
import { loadCampaign, recordResult } from './core/save.js';
import { settings, loadSettings, saveSettings, cycleSpeed } from './core/settings.js';
import { setupCanvas, beginFrame } from './render/canvas.js';
import { clearButtons } from './hud/buttons.js';
import { tickTimers, schedule } from './battle/scheduler.js';
import { updateMotion } from './render/unitMotion.js';
import { resetPlayerView } from './battle/playerView.js';
import { drawBattleScreen } from './screens/battleScreen.js';
import { drawTitleScreen } from './screens/titleScreen.js';
import { drawMissionSelect } from './screens/missionSelect.js';
import { drawBriefingScreen } from './screens/briefingScreen.js';
import { drawSkirmishScreen } from './screens/skirmishScreen.js';
import { drawPauseMenu } from './screens/pauseMenu.js';
import { drawEndScreen } from './screens/endScreen.js';
import { drawHelpScreen } from './screens/helpScreen.js';
import { drawFieldGuide } from './screens/fieldGuide.js';
import { installMouse } from './input/mouse.js';
import { installKeyboard } from './input/keyboard.js';
import { installSfx } from './audio/sfx.js';
import { updateMusic } from './audio/music.js';
import { setMuted } from './audio/synth.js';
import { inFrenzy } from './rules/damage.js';
import { applyDifficulty, nextDifficulty } from './data/difficulty.js';
import { generateGarden, dailySeed } from './rules/gardenGenerator.js';
import { MISSIONS } from './data/missions.js';
import { setupShot } from './shots.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
setupCanvas(canvas);
loadCampaign(game.campaign);
loadSettings();
setMuted(settings.muted);
installSfx();

function launch(b) {
  applyDifficulty(b, settings.difficulty);
  game.battle = b;
  game.ui.selectedAbility = null;
  game.ui.showLog = false;
  game.paused = false;
  resetPlayerView();
  game.screen = 'battle';
  startBattle(b);
}

const actions = {
  title: () => { game.screen = 'title'; },
  campaign: () => { game.screen = 'missions'; game.ui.missionCursor = Math.min(game.campaign.unlocked, MISSIONS.length) - 1; },
  help: () => { game.prevScreen = game.screen; game.screen = 'help'; },
  back: () => { game.screen = game.prevScreen ?? 'title'; },
  missions: () => { game.paused = false; game.screen = 'missions'; },
  brief: (i) => { game.briefing = i; game.screen = 'briefing'; },
  start: (i) => launch(createBattle(i, (Date.now() & 0xffff) + 1)),
  retry: () => {
    const b = game.battle;
    if (b.skirmish) actions.startSkirmish();
    else actions.start(b.missionIndex);
  },
  next: () => actions.brief(game.battle.missionIndex + 1),
  afterEnd: () => {
    const b = game.battle;
    if (b.skirmish) actions.skirmish();
    else if (b.result?.won && b.missionIndex + 1 < MISSIONS.length) actions.next();
    else if (b.result?.won) actions.missions();
    else actions.retry();
  },
  skirmish: (seed) => {
    game.skirmish = generateGarden(seed ?? (Date.now() % 100000));
    game.screen = 'skirmish';
  },
  reroll: () => actions.skirmish(),
  daily: () => actions.skirmish(dailySeed()),
  startSkirmish: () => launch(createBattle(-1, game.skirmish.seed, game.skirmish)),
  pause: () => { game.paused = true; game.ui.pauseCursor = 0; },
  resume: () => { game.paused = false; },
  speed: () => cycleSpeed(),
  toggleSound: () => { settings.muted = !settings.muted; setMuted(settings.muted); saveSettings(); },
  guide: () => { game.ui.guidePage = 0; game.screen = 'guide'; },
  guidePage: () => { game.ui.guidePage = 1 - (game.ui.guidePage ?? 0); },
  difficulty: () => { settings.difficulty = nextDifficulty(settings.difficulty); saveSettings(); },
};

on('battleOver', (b) => {
  if (b.result.won && !game.frozen && !b.skirmish) recordResult(game.campaign, b.missionIndex, b.stars);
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
  briefing: (ctx, t) => drawBriefingScreen(ctx, game, t, actions),
  skirmish: (ctx, t) => drawSkirmishScreen(ctx, game, t, actions),
  battle: (ctx, t) => {
    drawBattleScreen(ctx, game, t);
    if (game.paused) drawPauseMenu(ctx, game, actions);
  },
  end: (ctx, t) => drawEndScreen(ctx, game, t, actions),
  help: (ctx) => drawHelpScreen(ctx),
  guide: (ctx, t) => drawFieldGuide(ctx, game, t, actions),
};

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!game.frozen && !game.paused) {
    game.time += dt;
    const b = game.battle;
    if (b && (game.screen === 'battle' || game.screen === 'end')) {
      const fast = b.phase === 'enemy' || b.phase === 'busy' ? settings.speed : 1;
      tickTimers(b, dt * fast);
      updateMotion(b, dt * fast);
    }
    updateMusic(dt, !!(b && game.screen === 'battle' && inFrenzy(b)));
  }
  const ctx = beginFrame();
  clearButtons();
  DRAW[game.screen](ctx, game.time);
  requestAnimationFrame(frame);
}

setupShot(game);
requestAnimationFrame(frame);
