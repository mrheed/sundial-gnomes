// The walk preview: a bold arrow along the chosen route with a chip saying what the walk costs
// in minutes of daylight, the twist made visible on the board itself.
import { TILE, BOARD_X, BOARD_Y } from '../core/constants.js';
import { pill } from './draw.js';

export function drawPathArrow(ctx, path, minutes, color = '#ffffff', label = null) {
  if (!path || path.length < 2) return;
  const pts = path.map(([x, y]) => [BOARD_X + x * TILE + TILE / 2, BOARD_Y + y * TILE + TILE / 2 + 8]);
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  for (const [w, c] of [[11, 'rgba(30,20,10,0.75)'], [6, color]]) {
    ctx.strokeStyle = c;
    ctx.lineWidth = w;
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
  }
  const [ex, ey] = pts[pts.length - 1];
  const [qx, qy] = pts[pts.length - 2];
  const a = Math.atan2(ey - qy, ex - qx);
  ctx.fillStyle = color;
  ctx.strokeStyle = 'rgba(30,20,10,0.85)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(ex + Math.cos(a) * 10, ey + Math.sin(a) * 10);
  ctx.lineTo(ex + Math.cos(a + 2.4) * 14, ey + Math.sin(a + 2.4) * 14);
  ctx.lineTo(ex + Math.cos(a - 2.4) * 14, ey + Math.sin(a - 2.4) * 14);
  ctx.closePath();
  ctx.stroke();
  ctx.fill();
  ctx.restore();
  if (minutes != null) pill(ctx, `WALK +${minutes} MIN`, ex - 52, ey + 12, '#ffb84a', '#2b1d10', 15);
  if (label) pill(ctx, label, ex - 34, ey + 12, color, '#10202a', 16);
}
