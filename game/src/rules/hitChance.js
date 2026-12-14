// Hit chance with every factor named: aim, evade, cover, high ground, mud, slime and smoke.
// The forecast prints these parts, and missReason.js quotes the biggest one against you.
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
