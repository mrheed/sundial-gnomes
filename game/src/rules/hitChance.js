// Hit chance with every factor named: aim, evade, cover, high ground, mud, slime and smoke.
// The forecast prints these parts, and a miss quotes the biggest one against you.
import { terrainAt } from './grid.js';
import { STATUS } from '../data/statusEffects.js';

export function hitChance(b, user, ab, target, fromX = user.x, fromY = user.y) {
  if (ab.target === 'ally' || ab.target === 'self' || ab.target === 'tile' && !ab.power) {
    return { chance: 100, parts: [{ label: 'Always lands', v: 100 }] };
  }
  const parts = [{ label: 'Aim', v: user.acc + (ab.acc ?? 0) }];
  if (target.evade) parts.push({ label: `${target.name} dodge`, v: -target.evade });
  const tt = terrainAt(b, target.x, target.y);
  if (tt.evade) parts.push({ label: `${tt.name} (stuck)`, v: -tt.evade });
  if (target.status.smoke) parts.push({ label: 'Smoke cloud', v: -STATUS.smoke.evade });
  if (!ab.melee && !ab.ignoresCover && tt.cover) parts.push({ label: `${tt.name} cover`, v: -tt.cover });
  const from = terrainAt(b, fromX, fromY);
  if (from.high && !tt.high) parts.push({ label: 'High ground', v: 15 });
  const sum = parts.reduce((s, p) => s + p.v, 0);
  return { chance: Math.max(5, Math.min(99, sum)), parts };
}

// The single most damaging factor in a miss, spoken as a reason the player can act on.
export function missReason(parts) {
  const against = parts.filter((p) => p.v < 0).sort((p, q) => p.v - q.v);
  if (!against.length) return 'Bad luck: nothing stood in the way.';
  const worst = against[0];
  if (worst.label.includes('cover')) return `${worst.label} ${worst.v}%: flank it or hook it out.`;
  if (worst.label.includes('dodge')) return `${worst.label} ${worst.v}%: soak or mud it first.`;
  if (worst.label.includes('Smoke')) return `Smoke cloud ${worst.v}%: wait it out.`;
  return `${worst.label} ${worst.v}%.`;
}
