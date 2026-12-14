// Things that fly between attacker and target before the numbers pop: acorns and pinecones on an
// arc, a water stream, a firefly spark, a rake's hook line and a little cloud of bees.
import { TILE, BOARD_X, BOARD_Y } from '../core/constants.js';

const STYLE = {
  acorn: { color: '#8a5a2a', r: 5, arc: 0.2, speed: 12 },
  lob: { color: '#6a4a22', r: 7, arc: 1.2, speed: 7 },
  soak: { color: '#6ec8ff', r: 4, arc: 0.4, speed: 10, trail: true },
  spark: { color: '#fff36a', r: 5, arc: 0, speed: 16, zig: true },
  hook: { color: '#c9ced6', r: 3, arc: 0, speed: 14, line: true },
  sting: { color: '#ffd21f', r: 3, arc: 0.3, speed: 9, swarm: true },
  stinger: { color: '#1a1a1a', r: 3, arc: 0.1, speed: 12 },
  spit: { color: '#a6d84a', r: 5, arc: 0.4, speed: 10 },
};

export function launchProjectile(b, user, abKey, tx, ty) {
  const st = STYLE[abKey];
  if (!st) return 0;
  const dist = Math.hypot(tx - user.x, ty - user.y);
  const dur = Math.max(0.15, dist / st.speed);
  b.projectiles = b.projectiles ?? [];
  b.projectiles.push({ ...st, fx: user.x, fy: user.y, tx, ty, t: 0, dur });
  return dur;
}

export function updateProjectiles(b, dt) {
  if (!b.projectiles) return;
  for (const p of b.projectiles) p.t += dt;
  b.projectiles = b.projectiles.filter((p) => p.t < p.dur);
}

function point(p, k) {
  const x = p.fx + (p.tx - p.fx) * k;
  const y = p.fy + (p.ty - p.fy) * k - Math.sin(k * Math.PI) * p.arc;
  return [BOARD_X + x * TILE + TILE / 2, BOARD_Y + y * TILE + TILE / 2 - 10];
}

export function drawProjectiles(ctx, b) {
  for (const p of b.projectiles ?? []) {
    const k = Math.min(1, p.t / p.dur);
    ctx.save();
    if (p.line) {
      const [sx, sy] = point(p, 0);
      const [ex, ey] = point(p, k);
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();
    }
    if (p.trail) {
      ctx.fillStyle = p.color;
      for (let i = 1; i <= 5; i++) {
        const [x, y] = point(p, Math.max(0, k - i * 0.05));
        ctx.globalAlpha = 0.6 - i * 0.1;
        ctx.beginPath();
        ctx.arc(x, y, p.r - i * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    const [x, y] = point(p, k);
    if (p.zig) {
      const [sx, sy] = point(p, Math.max(0, k - 0.25));
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo((sx + x) / 2 + 6, (sy + y) / 2 - 6);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    const n = p.swarm ? 4 : 1;
    for (let i = 0; i < n; i++) {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(x + (p.swarm ? Math.cos(i * 1.7 + k * 20) * 7 : 0), y + (p.swarm ? Math.sin(i * 2.3 + k * 20) * 7 : 0), p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}
