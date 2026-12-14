// Celebration and mourning backdrops: tumbling confetti and bunting for a victory, a starry night
// with a rising moon for a garden lost at dusk.
import { SCREEN_W, SCREEN_H } from '../core/constants.js';

const CONFETTI = ['#ff4f6d', '#ffd23f', '#4fc3ff', '#7dff8a', '#ff9f3a'];

export function drawConfetti(ctx, t) {
  for (let i = 0; i < 90; i++) {
    const x = (i * 197 + t * 40 * (1 + (i % 3))) % SCREEN_W;
    const y = (i * 89 + t * 120 * (1 + (i % 4) * 0.3)) % SCREEN_H;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(t * 3 + i);
    ctx.fillStyle = CONFETTI[i % CONFETTI.length];
    ctx.fillRect(-6, -3, 12, 6);
    ctx.restore();
  }
  // bunting across the top
  ctx.save();
  ctx.strokeStyle = '#6a4426';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.quadraticCurveTo(SCREEN_W / 2, 40, SCREEN_W, 10);
  ctx.stroke();
  for (let i = 0; i < 24; i++) {
    const x = 20 + i * 54;
    const k = x / SCREEN_W;
    const y = 10 + 4 * 30 * k * (1 - k) * 2 * 0.5;
    ctx.fillStyle = CONFETTI[i % CONFETTI.length];
    ctx.beginPath();
    ctx.moveTo(x - 14, y);
    ctx.lineTo(x + 14, y);
    ctx.lineTo(x, y + 24);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function drawNightSky(ctx, t) {
  for (let i = 0; i < 70; i++) {
    const tw = 0.5 + 0.5 * Math.sin(t * 2 + i);
    ctx.fillStyle = `rgba(255,255,220,${0.4 + tw * 0.5})`;
    ctx.fillRect((i * 263) % SCREEN_W, (i * 71) % 340, 2, 2);
  }
  ctx.fillStyle = '#f4ecd0';
  ctx.beginPath();
  ctx.arc(1120, 90, 40, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2a1a4a';
  ctx.beginPath();
  ctx.arc(1104, 80, 36, 0, Math.PI * 2);
  ctx.fill();
}
