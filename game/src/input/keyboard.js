// Keyboard input for every screen: 1-3 pick abilities, arrows move the tile cursor, Enter acts,
// Tab cycles targets, W or Space ends the turn, Z undoes a walk, Esc cancels or pauses, L shows
// the log, H opens help, M mutes; arrows and Enter drive the menus.
import { selectAbility, cancelSelection, endPlayerTurn, undoPlayerMove, cycleTarget } from '../battle/playerCommands.js';
import { unlockAudio } from '../audio/synth.js';
import { MISSIONS } from '../data/missions.js';
import { moveCursor, confirmCursor, CURSOR_KEYS } from './tileCursor.js';
import { PAUSE_ITEMS } from '../screens/pauseMenu.js';

const TITLE_ITEMS = 4;

function battleKeys(game, actions, k) {
  if (game.paused) {
    if (k === 'arrowdown') game.ui.pauseCursor = (game.ui.pauseCursor + 1) % PAUSE_ITEMS;
    else if (k === 'arrowup') game.ui.pauseCursor = (game.ui.pauseCursor + PAUSE_ITEMS - 1) % PAUSE_ITEMS;
    else if (k === 'escape') actions.resume();
    else if (k === 'enter' || k === ' ') [actions.resume, actions.retry, actions.missions, actions.speed, actions.toggleSound][game.ui.pauseCursor]();
    return;
  }
  if (k >= '1' && k <= '3') selectAbility(Number(k) - 1);
  else if (CURSOR_KEYS[k]) moveCursor(game, ...CURSOR_KEYS[k]);
  else if (k === 'enter') confirmCursor(game);
  else if (k === 'tab') cycleTarget();
  else if (k === 'w' || k === ' ') endPlayerTurn();
  else if (k === 'z' || k === 'backspace') undoPlayerMove();
  else if (k === 'escape') {
    if (game.ui.selectedAbility) cancelSelection();
    else actions.pause();
  } else if (k === 'l') game.ui.showLog = !game.ui.showLog;
  else if (k === 'h') actions.help();
}

export function installKeyboard(game, actions) {
  window.addEventListener('keydown', (e) => {
    unlockAudio();
    const k = e.key.toLowerCase();
    if (k === 'm') {
      actions.toggleSound();
      return;
    }
    const s = game.screen;
    if (s === 'title') {
      if (k === 'arrowleft') game.ui.titleCursor = (game.ui.titleCursor + TITLE_ITEMS - 1) % TITLE_ITEMS;
      if (k === 'arrowright') game.ui.titleCursor = (game.ui.titleCursor + 1) % TITLE_ITEMS;
      if (k === 'enter' || k === ' ') [actions.campaign, () => actions.skirmish(), actions.guide, actions.help][game.ui.titleCursor]();
      if (k === 'g') actions.guide();
      if (k === 'h') actions.help();
    } else if (s === 'help') {
      actions.back();
    } else if (s === 'guide') {
      if (k === 'escape') actions.title();
      else actions.guidePage();
    } else if (s === 'missions') {
      const n = MISSIONS.length;
      const c = game.ui.missionCursor;
      if (k === 'arrowright') game.ui.missionCursor = (c + 1) % n;
      if (k === 'arrowleft') game.ui.missionCursor = (c + n - 1) % n;
      if (k === 'arrowdown') game.ui.missionCursor = Math.min(n - 1, c + 3);
      if (k === 'arrowup') game.ui.missionCursor = Math.max(0, c - 3);
      if ((k === 'enter' || k === ' ') && c + 1 <= game.campaign.unlocked) actions.brief(c);
      if (k === 'd') actions.difficulty();
      if (k === 'escape') actions.title();
    } else if (s === 'briefing') {
      if (k === 'enter' || k === ' ') actions.start(game.briefing);
      if (k === 'd') actions.difficulty();
      if (k === 'escape') actions.missions();
    } else if (s === 'skirmish') {
      if (k === 'enter' || k === ' ') actions.startSkirmish();
      if (k === 'r') actions.reroll();
      if (k === 'd') actions.daily();
      if (k === 'escape') actions.title();
    } else if (s === 'battle') {
      battleKeys(game, actions, k);
    } else if (s === 'end') {
      actions.afterEnd();
    }
    e.preventDefault();
  });
}
