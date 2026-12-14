// Pest intent on the board: a curved red arrow from the pest that acts next to the gnome it plans
// to hit, with the time it strikes and the damage it expects.
import { TILE, BOARD_X, BOARD_Y, clockText } from '../core/constants.js';
import { pill } from './draw.js';

export function drawIntents(ctx, intents, t = 0) {
  for (const it of intents) {
    if (!it.target) continue;
    const sx = BOARD_X + it.to[0] * TILE + TILE / 2;
    const sy = BOARD_Y + it.to[1] * TILE + TILE / 2 - 10;
    const ex = BOARD_X + it.target.x * TILE + TILE / 2;
    const ey = BOARD_Y + it.target.y * TILE + TILE / 2 - 14;
    const mx = (sx + ex) / 2;
    const my = Math.min(sy, ey) - 36;
    ctx.save();
    ctx.lineCap = 'round';
    for (const [w, c] of [[8, 'rgba(40,0,0,0.6)'], [4, '#ff5a46']]) {
      ctx.strokeStyle = c;
      ctx.lineWidth = w;
      ctx.setLineDash([12, 8]);
      ctx.lineDashOffset = -t * 30;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(mx, my, ex, ey);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    const a = Math.atan2(ey - my, ex - mx);
    ctx.fillStyle = '#ff5a46';
    ctx.strokeStyle = 'rgba(40,0,0,0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ex + Math.cos(a) * 4, ey + Math.sin(a) * 4);
    ctx.lineTo(ex + Math.cos(a + 2.5) * 14, ey + Math.sin(a + 2.5) * 14);
    ctx.lineTo(ex + Math.cos(a - 2.5) * 14, ey + Math.sin(a - 2.5) * 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    pill(ctx, `${clockText(it.at)} ${it.ability.name} -${it.dmg}`, mx - 70, my - 12, '#a8261a', '#fff', 14);
  }
}
