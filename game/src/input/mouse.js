// Mouse input: hover tracks the tile under the pointer, left click presses a HUD button or orders
// the active gnome, right click cancels an aimed ability or undoes a walk.
import { toStage } from '../render/canvas.js';
import { buttonAt } from '../hud/buttons.js';
import { boardTileAt } from '../render/boardRenderer.js';
import { clickTile, cancelSelection, undoPlayerMove } from '../battle/playerCommands.js';
import { unlockAudio } from '../audio/synth.js';

export function installMouse(canvas, game) {
  canvas.addEventListener('mousemove', (e) => {
    const p = toStage(e.clientX, e.clientY);
    game.ui.mouse = p;
    game.ui.hoverTile = game.battle && game.screen === 'battle' ? boardTileAt(p.x, p.y, game.battle) : null;
    game.ui.keyCursor = false;
    canvas.style.cursor = buttonAt(p.x, p.y) ? 'pointer' : 'default';
  });
  canvas.addEventListener('mousedown', (e) => {
    unlockAudio();
    const p = toStage(e.clientX, e.clientY);
    if (e.button === 2) {
      if (game.ui.selectedAbility) cancelSelection();
      else undoPlayerMove();
      return;
    }
    const btn = buttonAt(p.x, p.y);
    if (btn) {
      btn.onClick(btn.data);
      return;
    }
    if (game.screen === 'battle' && game.battle) {
      const tile = boardTileAt(p.x, p.y, game.battle);
      if (tile) clickTile(tile[0], tile[1]);
    }
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
}
