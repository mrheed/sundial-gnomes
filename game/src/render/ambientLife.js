// Garden life that never touches the rules: butterflies drifting over the beds in the day,
// fireflies blinking on as dusk comes. Positions come from time alone, so a frame is repeatable.
import { BOARD_X, BOARD_Y, BOARD_W, BOARD_H } from '../core/constants.js';
import { daylightFraction } from '../rules/daylightCost.js';

const WINGS = ['#ffd23f', '#ff8fc8', '#ffffff', '#9fd8ff'];

function butterfly(ctx, x, y, t, color) {
  const flap = Math.abs(Math.sin(t * 9)) * 0.8 + 0.2;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.strokeStyle = 'rgba(40,30,20,0.6)';
  ctx.lineWidth = 1;
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(s * 4 * flap, -2, 4 * flap, 5, s * 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = '#2a1a0a';
  ctx.fillRect(-0.8, -5, 1.6, 9);
  ctx.restore();
}

export function drawAmbientLife(ctx, b, t) {
  const f = daylightFraction(b);
  ctx.save();
  ctx.beginPath();
  ctx.rect(BOARD_X, BOARD_Y, BOARD_W, BOARD_H);
  ctx.clip();
  if (f < 0.8) {
    for (let i = 0; i < 4; i++) {
      const x = BOARD_X + ((i * 233 + t * (14 + i * 3)) % BOARD_W);
      const y = BOARD_Y + 40 + ((i * 151) % (BOARD_H - 80)) + Math.sin(t * 1.3 + i * 2) * 26;
      butterfly(ctx, x, y, t + i, WINGS[i % WINGS.length]);
    }
  }
  if (f > 0.6) {
    const n = Math.round((f - 0.6) * 40);
    for (let i = 0; i < n; i++) {
      const x = BOARD_X + ((i * 97 + Math.sin(t * 0.7 + i) * 30) % BOARD_W + BOARD_W) % BOARD_W;
      const y = BOARD_Y + ((i * 61 + Math.cos(t * 0.5 + i) * 20) % BOARD_H + BOARD_H) % BOARD_H;
      const glow = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i * 1.3));
      ctx.fillStyle = `rgba(255,240,120,${glow})`;
      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}
