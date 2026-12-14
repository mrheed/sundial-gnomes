// The danger map on the walk region: each tile a pest could reach and hit next turn gets a small
// red badge with how many could, so you can see which steps walk into a beating.
import { TILE, BOARD_X, BOARD_Y } from '../core/constants.js';
import { threatAt } from '../ai/threatMap.js';

export function drawDangerMarks(ctx, b, unit, reach) {
  ctx.save();
  for (const n of reach.values()) {
    const k = threatAt(b, unit, n.x, n.y);
    if (!k) continue;
    const x = BOARD_X + n.x * TILE + TILE - 12;
    const y = BOARD_Y + n.y * TILE + 12;
    ctx.fillStyle = k >= 3 ? 'rgba(200,30,20,0.9)' : 'rgba(230,90,40,0.85)';
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(k), x, y + 0.5);
  }
  ctx.restore();
}
