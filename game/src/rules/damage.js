// Damage with its sum shown: power, rally, dusk frenzy, armour, then the CONDUCT and PINCER
// multipliers that reward combining gnomes.
import { STATUS } from '../data/statusEffects.js';
import { FACTION } from '../core/constants.js';
import { unitAt, stepToward } from './grid.js';
import { isFoe } from './units.js';

export const FRENZY_WINDOW = 90; // minutes before dusk when pests turn vicious

export function inFrenzy(b) {
  return b.clock >= b.dusk - FRENZY_WINDOW;
}

export function pincerAlly(b, user, target, fromX = user.x, fromY = user.y) {
  const [dx, dy] = stepToward(fromX, fromY, target.x, target.y);
  const ally = unitAt(b, target.x + dx, target.y + dy);
  return ally && ally !== user && !isFoe(user, ally) ? ally : null;
}

export function damageFor(b, user, ab, target, fromX = user.x, fromY = user.y) {
  if (!ab.power) return { amount: 0, parts: [], mults: [] };
  const parts = [{ label: ab.name, v: ab.power }];
  if (user.status.rally) parts.push({ label: 'Rallied', v: STATUS.rally.power });
  if (user.faction === FACTION.PEST && inFrenzy(b)) parts.push({ label: 'Dusk frenzy', v: 2 });
  const armor = target.armor + (target.status.shell ? STATUS.shell.armor : 0);
  if (armor) parts.push({ label: target.status.shell ? 'Armor+shell' : 'Armor', v: -armor });
  const mults = [];
  if (ab.conduct && target.status.wet) mults.push({ label: 'CONDUCT', v: ab.conduct });
  if (pincerAlly(b, user, target, fromX, fromY)) mults.push({ label: 'PINCER', v: 1.5 });
  const sum = parts.reduce((s, p) => s + p.v, 0);
  const mult = mults.reduce((m, p) => m * p.v, 1);
  return { amount: Math.max(1, Math.round(sum * mult)), parts, mults };
}
