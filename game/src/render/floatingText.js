// Floating combat text and particles: damage numbers, MISS with its odds, CONDUCT and PINCER
// callouts, heals and drownings, each rising off the tile it happened on.
import { TILE, BOARD_X, BOARD_Y } from '../core/constants.js';
import { text } from './draw.js';

export function drawFloaters(ctx, b) {
  for (const f of b.floaters) {
    const k = f.age / f.life;
    const x = BOARD_X + f.x * TILE + TILE / 2;
    const y = Math.max(BOARD_Y + 26, BOARD_Y + f.y * TILE - 6 - k * 34 - f.dy * TILE);
    ctx.save();
    ctx.globalAlpha = k > 0.75 ? (1 - k) * 4 : 1;
    const pop = f.age < 0.15 ? 1 + (0.15 - f.age) * 3 : 1;
    text(ctx, f.text, x, y, { size: Math.round(f.size * pop), color: f.color, align: 'center', outline: '#1e140a', outlineWidth: 6 });
    ctx.restore();
  }
}

export function drawParticles(ctx, b) {
  for (const p of b.particles) {
    ctx.save();
    ctx.globalAlpha = 1 - p.age / p.life;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(BOARD_X + p.x * TILE, BOARD_Y + p.y * TILE, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}
