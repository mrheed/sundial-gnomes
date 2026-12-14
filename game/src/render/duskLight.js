// Daylight on the board: a warm afternoon glow that deepens to amber, then violet, as the sundial
// runs toward dusk. The long shadow of the gnomon sweeps across the lawn with the hour.
import { BOARD_X, BOARD_Y, BOARD_W, BOARD_H } from '../core/constants.js';
import { daylightFraction } from '../rules/daylightCost.js';
import { inFrenzy } from '../rules/damage.js';

export function drawDuskLight(ctx, b) {
  const f = daylightFraction(b);
  ctx.save();
  if (f > 0.45) {
    const k = (f - 0.45) / 0.55;
    ctx.fillStyle = `rgba(255,${Math.round(140 - k * 60)},40,${0.06 + k * 0.16})`;
    ctx.fillRect(BOARD_X, BOARD_Y, BOARD_W, BOARD_H);
  }
  if (inFrenzy(b)) {
    const g = ctx.createRadialGradient(BOARD_X + BOARD_W / 2, BOARD_Y + BOARD_H / 2, BOARD_H * 0.3, BOARD_X + BOARD_W / 2, BOARD_Y + BOARD_H / 2, BOARD_W * 0.75);
    g.addColorStop(0, 'rgba(60,20,90,0)');
    g.addColorStop(1, 'rgba(60,20,90,0.45)');
    ctx.fillStyle = g;
    ctx.fillRect(BOARD_X, BOARD_Y, BOARD_W, BOARD_H);
  }
  ctx.restore();
}
