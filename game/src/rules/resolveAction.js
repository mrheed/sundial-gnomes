// Resolves one ability for real: rolls each hit against its forecast, deals damage, applies
// statuses, slides pushed units, drowns, digs, heals and broods. Returns events for the HUD.
import { ABILITIES } from '../data/abilities.js';
import { forecast } from './forecast.js';
import { missReason } from './missReason.js';
import { applyStatus } from './statusTick.js';
import { digTrench, soakTile } from './terrainChange.js';
import { neighbours, unitAt, terrainAt } from './grid.js';
import { makePest } from './units.js';
import { affectedUnits } from './areaOfEffect.js';
import { BUMP_DAMAGE } from './pushPull.js';

export function knockOut(b, unit, by, how) {
  unit.hp = 0;
  unit.alive = false;
  if (by) by.stats.kills++;
  b.version++;
  return { kind: how === 'drown' ? 'drown' : 'kill', unit, text: how === 'drown' ? 'DROWNED!' : unit.faction === 'gnome' ? 'KNOCKED OVER' : 'DEFEATED' };
}

function hurt(b, user, target, amount, events) {
  const dealt = Math.min(target.hp, amount);
  target.hp -= dealt;
  target.stats.taken += dealt;
  user.stats.dealt += dealt;
  target.flash = 0.35;
  if (target.hp <= 0) events.push(knockOut(b, target, user));
  else if (target.shellsUp && !target.status.shell) {
    applyStatus(target, 'shell');
    events.push({ kind: 'status', unit: target, text: 'SHELL UP +4' });
  }
}

export function performAbility(b, user, abKey, tx, ty) {
  const ab = ABILITIES[abKey];
  const events = [];
  b.version++;

  if (ab.terrain) {
    events.push(digTrench(b, tx, ty));
    return events;
  }
  if (ab.spawn) {
    b.broods = (b.broods ?? 0) + 1;
    let made = 0;
    for (const [x, y] of neighbours(b, user.x, user.y)) {
      if (made >= 2 || unitAt(b, x, y) || terrainAt(b, x, y).blocksMove) continue;
      const kid = makePest(ab.spawn, x, y);
      kid.nextAt = b.clock + 45;
      b.units.push(kid);
      events.push({ kind: 'spawn', unit: kid, text: 'HATCHED' });
      made++;
    }
    return events;
  }

  const fc = forecast(b, user, abKey, tx, ty);
  if (!fc.rows.length && ab.aoe) events.push({ kind: 'whiff', x: tx, y: ty, text: 'NO ONE THERE' });
  for (const row of fc.rows) {
    const target = row.unit;
    if (!target.alive) continue;
    if (!row.foe) {
      if (ab.heal) {
        target.hp += row.heal;
        user.stats.healed += row.heal;
        delete target.status.burn;
        delete target.status.poison;
        events.push({ kind: 'heal', unit: target, amount: row.heal, text: `+${row.heal} HP` });
      }
      for (const id of Object.keys(ab.effects ?? {})) {
        applyStatus(target, id);
        events.push({ kind: 'status', unit: target, text: id.toUpperCase() });
      }
      continue;
    }
    const roll = b.rng.roll100();
    if (roll >= row.hit) {
      user.stats.misses++;
      b.misses.push({ by: user.name, at: target.name, chance: row.hit, reason: missReason(row.hitParts) });
      events.push({ kind: 'miss', unit: target, text: 'MISS', reason: missReason(row.hitParts), chance: row.hit });
      continue;
    }
    user.stats.hits++;
    const base = row.dmg - (row.slide?.bump ? BUMP_DAMAGE : 0);
    events.push({ kind: 'hit', unit: target, amount: base, text: `-${base}`, tags: row.mults.map((m) => m.label) });
    hurt(b, user, target, base, events);
    if (!target.alive) continue;
    for (const id of Object.keys(ab.effects ?? {})) {
      if (applyStatus(target, id)) events.push({ kind: 'status', unit: target, text: id === 'poison' ? 'STUNG' : id.toUpperCase() });
    }
    if (ab.mudTile) {
      const ev = soakTile(b, target.x, target.y);
      if (ev) events.push(ev);
    }
    if (row.slide) {
      const s = row.slide;
      if (s.path.length) {
        target.anim = { path: [[target.x, target.y], ...s.path], t: 0 };
        target.x = s.x;
        target.y = s.y;
      }
      if (s.drown) events.push(knockOut(b, target, user, 'drown'));
      else if (s.bump) {
        events.push({ kind: 'bump', unit: target, amount: BUMP_DAMAGE, text: `BUMP -${BUMP_DAMAGE}` });
        hurt(b, user, target, BUMP_DAMAGE, events);
      }
    }
  }
  // Sweeps that touch nobody still count as a swing; affectedUnits keeps the AI honest.
  if (!fc.rows.length && !ab.aoe && affectedUnits(b, user, abKey, tx, ty).length === 0) {
    events.push({ kind: 'whiff', x: tx, y: ty, text: 'WHIFF' });
  }
  return events;
}
