// Hover any unit to inspect it: name and title, HP, when it acts next on the sundial, its
// abilities with damage and range, its statuses, and for a pest what it plans to do.
import { PAL } from '../render/palette.js';
import { panel, text, pill } from '../render/draw.js';
import { ABILITIES } from '../data/abilities.js';
import { STATUS } from '../data/statusEffects.js';
import { TILE, BOARD_X, BOARD_Y, clockText, FACTION } from '../core/constants.js';
import { unitAt } from '../rules/grid.js';
import { pestIntents } from '../ai/enemyIntent.js';

export function drawUnitTooltip(ctx, b, ui, view) {
  if (!ui.hoverTile || view?.mode === 'aim') return;
  const u = unitAt(b, ui.hoverTile[0], ui.hoverTile[1]);
  if (!u || u === b.active) return;
  const w = 300;
  const lines = u.abilities.length;
  const h = 104 + lines * 22;
  let x = BOARD_X + (u.x + 1) * TILE + 6;
  if (x + w > BOARD_X + b.w * TILE) x = BOARD_X + u.x * TILE - w - 6;
  const y = Math.min(BOARD_Y + u.y * TILE - 10, BOARD_Y + b.h * TILE - h);
  panel(ctx, x, Math.max(BOARD_Y, y), w, h, 'paper');
  const ty = Math.max(BOARD_Y, y);
  const gnome = u.faction === FACTION.GNOME;
  text(ctx, u.name, x + 14, ty + 28, { size: 21, color: gnome ? PAL.gnomeDark : PAL.pestDark });
  text(ctx, `${u.hp}/${u.maxHp} HP`, x + w - 14, ty + 28, { size: 17, color: PAL.ink, align: 'right' });
  text(ctx, `Acts ${clockText(u.nextAt)} · move ${u.move} · armor ${u.armor} · dodge ${u.evade}%`, x + 14, ty + 50, { size: 14, color: '#5a3a1e', maxWidth: w - 28 });
  u.abilities.forEach((k, i) => {
    const ab = ABILITIES[k];
    const bits = [ab.power ? `${ab.power} dmg` : ab.heal ? `+${ab.heal} HP` : ab.spawn ? 'spawns' : 'utility', `rng ${ab.range[0]}-${ab.range[1]}`, `${ab.minutes}m`];
    text(ctx, `${ab.name}: ${bits.join(' · ')}`, x + 14, ty + 74 + i * 22, { size: 15, color: PAL.ink, maxWidth: w - 28 });
  });
  let px = x + 14;
  const sy = ty + 82 + lines * 22;
  for (const id of Object.keys(u.status)) px += pill(ctx, `${STATUS[id].tag} ${u.status[id]}`, px, sy - 8, STATUS[id].color, '#111', 13) + 4;
  if (!gnome) {
    const intent = pestIntents(b, 3).find((it) => it.unit === u);
    if (intent?.target) text(ctx, `Plans: ${intent.ability.name} on ${intent.target.name} (-${intent.dmg})`, x + w - 14, sy + 8, { size: 14, color: PAL.pestDark, align: 'right' });
  }
}
