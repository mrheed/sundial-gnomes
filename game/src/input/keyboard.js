// Keyboard input for every screen: 1-3 pick abilities, W or Space ends the turn, Z undoes a walk,
// Esc cancels, L shows the log, H opens help, M mutes; arrows and Enter drive the menus.
import { selectAbility, cancelSelection, endPlayerTurn, undoPlayerMove, cycleTarget } from '../battle/playerCommands.js';
import { unlockAudio, setMuted, audioState } from '../audio/synth.js';
import { MISSIONS } from '../data/missions.js';
import { moveCursor, confirmCursor, CURSOR_KEYS } from './tileCursor.js';

export function installKeyboard(game, actions) {
  window.addEventListener('keydown', (e) => {
    unlockAudio();
    const k = e.key.toLowerCase();
    if (k === 'm') {
      setMuted(!audioState.muted);
      return;
    }
    if (game.screen === 'title') {
      if (k === 'arrowleft' || k === 'arrowright') game.ui.titleCursor = 1 - game.ui.titleCursor;
      if (k === 'enter' || k === ' ') (game.ui.titleCursor === 0 ? actions.campaign : actions.help)();
      if (k === 'h') actions.help();
    } else if (game.screen === 'help') {
      actions.back();
    } else if (game.screen === 'missions') {
      const n = MISSIONS.length;
      const c = game.ui.missionCursor;
      if (k === 'arrowright') game.ui.missionCursor = (c + 1) % n;
      if (k === 'arrowleft') game.ui.missionCursor = (c + n - 1) % n;
      if (k === 'arrowdown') game.ui.missionCursor = Math.min(n - 1, c + 3);
      if (k === 'arrowup') game.ui.missionCursor = Math.max(0, c - 3);
      if (k === 'enter' || k === ' ') {
        if (game.ui.missionCursor + 1 <= game.campaign.unlocked) actions.start(game.ui.missionCursor);
      }
      if (k === 'escape') actions.title();
    } else if (game.screen === 'battle') {
      if (k >= '1' && k <= '3') selectAbility(Number(k) - 1);
      else if (CURSOR_KEYS[k]) moveCursor(game, ...CURSOR_KEYS[k]);
      else if (k === 'enter') confirmCursor(game);
      else if (k === 'tab') cycleTarget();
      else if (k === 'w' || k === ' ') endPlayerTurn();
      else if (k === 'z' || k === 'backspace') undoPlayerMove();
      else if (k === 'escape') cancelSelection();
      else if (k === 'l') game.ui.showLog = !game.ui.showLog;
      else if (k === 'h') actions.help();
      e.preventDefault();
    } else if (game.screen === 'end') {
      actions.afterEnd();
    }
  });
}
