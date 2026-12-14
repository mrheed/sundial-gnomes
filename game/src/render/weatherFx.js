// Weather on the board: a rain shower falls for a few seconds when a rain event fires, and the
// sky darkens with drifting cloud shadow while it lasts.
import { BOARD_X, BOARD_Y, BOARD_W, BOARD_H } from '../core/constants.js';

export function startRain(b, seconds = 3) {
  b.rain = { left: seconds, total: seconds };
}

export function updateWeather(b, dt) {
  if (b.rain) {
    b.rain.left -= dt;
    if (b.rain.left <= 0) b.rain = null;
  }
}

export function drawWeather(ctx, b, t) {
  if (!b.rain) return;
  const k = Math.min(1, b.rain.left / 0.6, (b.rain.total - b.rain.left) / 0.4 + 0.2);
  ctx.save();
  ctx.beginPath();
  ctx.rect(BOARD_X, BOARD_Y, BOARD_W, BOARD_H);
  ctx.clip();
  ctx.fillStyle = `rgba(40,60,90,${0.25 * k})`;
  ctx.fillRect(BOARD_X, BOARD_Y, BOARD_W, BOARD_H);
  ctx.strokeStyle = `rgba(200,230,255,${0.7 * k})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 140; i++) {
    const x = BOARD_X + ((i * 53 + t * 120) % (BOARD_W + 40)) - 20;
    const y = BOARD_Y + ((i * 97 + t * 700) % BOARD_H);
    ctx.moveTo(x, y);
    ctx.lineTo(x - 5, y + 14);
  }
  ctx.stroke();
  ctx.restore();
}
