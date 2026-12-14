// Moves the drawn units: walks along their path tile by tile, slides after shoves, lunges at a
// target when striking and flashes when hurt. Rules never wait on this; it only follows them.
import { updateProjectiles } from './projectiles.js';
import { updateWeather } from './weatherFx.js';

export const WALK_TILES_PER_SEC = 8;

export function updateMotion(b, dt) {
  for (const u of b.units) {
    if (u.anim) {
      u.anim.t += dt * WALK_TILES_PER_SEC;
      const seg = Math.floor(u.anim.t);
      const path = u.anim.path;
      if (seg >= path.length - 1) {
        u.anim = null;
        u.px = u.x;
        u.py = u.y;
      } else {
        const f = u.anim.t - seg;
        u.px = path[seg][0] + (path[seg + 1][0] - path[seg][0]) * f;
        u.py = path[seg][1] + (path[seg + 1][1] - path[seg][1]) * f;
      }
    } else {
      u.px += (u.x - u.px) * Math.min(1, dt * 14);
      u.py += (u.y - u.py) * Math.min(1, dt * 14);
    }
    if (u.lunge) {
      u.lunge.t += dt * 3.2;
      if (u.lunge.t >= 1) u.lunge = null;
    }
    if (u.flash > 0) u.flash = Math.max(0, u.flash - dt);
  }
  updateProjectiles(b, dt);
  updateWeather(b, dt);
  for (const f of b.floaters) f.age += dt;
  b.floaters = b.floaters.filter((f) => f.age < f.life);
  for (const p of b.particles) {
    p.age += dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 3 * dt;
  }
  b.particles = b.particles.filter((p) => p.age < p.life);
  if (b.banner) {
    b.banner.age += dt;
    if (b.banner.age > b.banner.life) b.banner = null;
  }
}

export function settleMotion(b) {
  for (const u of b.units) {
    u.anim = null;
    u.px = u.x;
    u.py = u.y;
    u.lunge = null;
    u.flash = 0;
  }
}
