// The move preview: for an ability aimed at a tile, every unit it touches with its hit chance,
// damage sum, heal, push or pull result and whether it falls. The HUD and the AI both read it.
import { ABILITIES } from '../data/abilities.js';
import { affectedUnits } from './areaOfEffect.js';
import { hitChance } from './hitChance.js';
import { damageFor } from './damage.js';
import { pushPlan, pullPlan, BUMP_DAMAGE } from './pushPull.js';
import { isFoe } from './units.js';

export function forecast(b, user, abKey, tx, ty, fromX = user.x, fromY = user.y) {
  const ab = ABILITIES[abKey];
  const rows = [];
  for (const target of affectedUnits(b, user, abKey, tx, ty)) {
    const foe = isFoe(user, target);
    const hit = foe ? hitChance(b, user, ab, target, fromX, fromY) : { chance: 100, parts: [] };
    const dmg = foe ? damageFor(b, user, ab, target, fromX, fromY) : { amount: 0, parts: [], mults: [] };
    const tags = dmg.mults.map((m) => `${m.label} x${m.v}`);
    let slide = null;
    let total = dmg.amount;
    if (foe && ab.push) slide = pushPlan(b, user, target, ab.push, fromX, fromY);
    if (foe && ab.pull) slide = pullPlan(b, user, target, ab.pull, fromX, fromY);
    if (slide?.bump) {
      total += BUMP_DAMAGE;
      tags.push(`BUMP +${BUMP_DAMAGE}`);
    }
    if (slide?.drown) tags.push('DROWNS');
    if (foe && ab.effects?.wet) tags.push('WET');
    if (foe && ab.effects?.burn) tags.push('BURN');
    if (foe && ab.effects?.poison) tags.push('STING');
    const heal = !foe && ab.heal ? Math.min(ab.heal, target.maxHp - target.hp) : 0;
    const kill = foe && (slide?.drown || total >= target.hp);
    rows.push({
      unit: target, foe, hit: hit.chance, hitParts: hit.parts,
      dmg: total, dmgParts: dmg.parts, mults: dmg.mults, heal, slide, kill, tags,
      hpAfter: foe ? Math.max(0, target.hp - total) : target.hp + heal,
    });
  }
  return { ability: ab, rows };
}

export function expectedValue(fc) {
  let v = 0;
  for (const r of fc.rows) {
    if (r.foe) {
      const p = r.hit / 100;
      v += p * Math.min(r.dmg, r.unit.hp) + (r.kill ? p * (r.unit.boss ? 30 : 14) : 0);
      if (r.tags.includes('WET')) v += 3;
      if (r.tags.includes('BURN') || r.tags.includes('STING')) v += 3 * p;
    } else {
      v -= 0;
    }
  }
  return v;
}
