// The active unit's card: portrait, name and title, HP bar, movement, armour, dodge and statuses.
import { PAL } from '../render/palette.js';
import { panel, text, bar, pill } from '../render/draw.js';
import { drawUnitArt } from '../render/unitSprites.js';
import { STATUS } from '../data/statusEffects.js';
import { FACTION } from '../core/constants.js';
import { GNOME_CLASSES } from '../data/gnomeClasses.js';
import { PEST_TYPES } from '../data/pestTypes.js';

export function drawUnitCard(ctx, u, x, y, w, h, t) {
  panel(ctx, x, y, w, h, 'paper');
  if (!u) {
    text(ctx, 'Pests are moving...', x + 20, y + 50, { size: 20 });
    return;
  }
  const gnome = u.faction === FACTION.GNOME;
  ctx.save();
  ctx.fillStyle = gnome ? '#cfe9f7' : '#f7d2cc';
  ctx.beginPath();
  ctx.arc(x + 52, y + 62, 40, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = gnome ? PAL.gnomeDark : PAL.pestDark;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 52, y + 62, 38, 0, Math.PI * 2);
  ctx.clip();
  drawUnitArt(ctx, u, x + 52, y + 70, 86, t);
  ctx.restore();
  text(ctx, u.name, x + 104, y + 34, { size: 27, color: PAL.ink });
  const sub = gnome ? GNOME_CLASSES[u.kind].title : (u.title || PEST_TYPES[u.kind].note);
  text(ctx, sub, x + 104, y + 56, { size: 17, color: gnome ? PAL.gnomeDark : PAL.pestDark, maxWidth: w - 116 });
  bar(ctx, x + 104, y + 64, w - 190, 16, u.hp / u.maxHp, u.hp / u.maxHp > 0.5 ? '#4cbf50' : u.hp / u.maxHp > 0.25 ? '#e8a82a' : '#e0402e');
  text(ctx, `${u.hp}/${u.maxHp} HP`, x + w - 14, y + 78, { size: 17, color: PAL.ink, align: 'right' });
  text(ctx, `MOVE ${u.move}   ARMOR ${u.armor}   DODGE ${u.evade}%`, x + 104, y + 100, { size: 16, color: '#5a3a1e' });
  let px = x + 104;
  const ids = Object.keys(u.status);
  if (!ids.length) text(ctx, gnome ? GNOME_CLASSES[u.kind].role : '', x + 104, y + 120, { size: 14, color: '#6a4a2a', maxWidth: w - 118 });
  for (const id of ids) px += pill(ctx, `${STATUS[id].tag} ${u.status[id]}`, px, y + 106, STATUS[id].color, '#111', 14) + 6;
}
