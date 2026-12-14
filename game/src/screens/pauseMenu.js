// The pause menu over a battle (Esc): resume, restart the garden, back to the gardens, battle speed
// and sound. The sundial stands still while it is open.
import { SCREEN_W, SCREEN_H } from '../core/constants.js';
import { PAL } from '../render/palette.js';
import { text, panel, roundRect } from '../render/draw.js';
import { addButton } from '../hud/buttons.js';
import { settings } from '../core/settings.js';

export function drawPauseMenu(ctx, game, actions) {
  ctx.fillStyle = 'rgba(20,12,6,0.6)';
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  const w = 420;
  const x = (SCREEN_W - w) / 2;
  panel(ctx, x, 180, w, 420, 'paper');
  text(ctx, 'PAUSED', SCREEN_W / 2, 232, { size: 36, color: '#9b4a1a', align: 'center' });
  const items = [
    ['Resume [Esc]', actions.resume],
    ['Restart garden', actions.retry],
    ['Back to gardens', actions.missions],
    [`Battle speed: ${settings.speed}x`, actions.speed],
    [`Sound: ${settings.muted ? 'off' : 'on'} [M]`, actions.toggleSound],
  ];
  items.forEach(([label, fn], i) => {
    const y = 262 + i * 62;
    ctx.save();
    ctx.fillStyle = i === game.ui.pauseCursor ? '#c8372d' : '#6a4426';
    roundRect(ctx, x + 40, y, w - 80, 50, 10);
    ctx.fill();
    ctx.restore();
    text(ctx, label, SCREEN_W / 2, y + 33, { size: 21, color: '#fff', align: 'center' });
    addButton(`pause${i}`, x + 40, y, w - 80, 50, fn);
  });
  text(ctx, 'Arrows + Enter, or click', SCREEN_W / 2, 586, { size: 15, color: PAL.ink, align: 'center' });
}

export const PAUSE_ITEMS = 5;
