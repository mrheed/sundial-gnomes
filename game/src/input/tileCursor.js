// Keyboard play on the board: arrow keys move a tile cursor (starting on the active gnome),
// Enter acts on that tile exactly as a click would, so a battle can be played without the mouse.
import { clickTile } from '../battle/playerCommands.js';

export function moveCursor(game, dx, dy) {
  const b = game.battle;
  if (!b) return;
  const start = game.ui.hoverTile ?? (b.active ? [b.active.x, b.active.y] : [0, 0]);
  const x = Math.max(0, Math.min(b.w - 1, start[0] + dx));
  const y = Math.max(0, Math.min(b.h - 1, start[1] + dy));
  game.ui.hoverTile = [x, y];
  game.ui.keyCursor = true;
}

export function confirmCursor(game) {
  const t = game.ui.hoverTile;
  if (t) clickTile(t[0], t[1]);
}

export const CURSOR_KEYS = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1] };
