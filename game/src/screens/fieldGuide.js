// The Field Guide: every gnome class and every pest kind on one page each, drawn large, with
// stats, abilities, ranges and the minutes each costs. Left and right turn the page.
import { SCREEN_W, SCREEN_H } from '../core/constants.js';
import { PAL } from '../render/palette.js';
import { text, panel, wrapText } from '../render/draw.js';
import { GNOME_CLASSES, GNOME_ORDER } from '../data/gnomeClasses.js';
import { PEST_TYPES, PEST_ORDER } from '../data/pestTypes.js';
import { ABILITIES } from '../data/abilities.js';
import { drawGnome } from '../render/gnomeArt.js';
import { drawPest } from '../render/pestArt.js';
import { addButton } from '../hud/buttons.js';

function card(ctx, x, y, w, h, def, kind, isGnome, t) {
  panel(ctx, x, y, w, h, 'paper');
  if (isGnome) drawGnome(ctx, def, x + 58, y + 78, 96, t);
  else drawPest(ctx, { kind, boss: def.boss }, x + 58, y + 78, 84, t);
  text(ctx, def.name, x + 116, y + 36, { size: 24, color: isGnome ? PAL.gnomeDark : PAL.pestDark, maxWidth: w - 130 });
  text(ctx, def.title ?? (isGnome ? '' : ''), x + 116, y + 58, { size: 16, color: '#6a4a2a' });
  text(ctx, `HP ${def.hp} · move ${def.move} · armor ${def.armor} · dodge ${def.evade}%`, x + 116, y + 82, { size: 15, color: PAL.ink, maxWidth: w - 130 });
  def.abilities.forEach((k, i) => {
    const ab = ABILITIES[k];
    text(ctx, `${ab.name} · ${ab.minutes} min`, x + 116, y + 108 + i * 38, { size: 16, color: '#9b4a1a', maxWidth: w - 130 });
    text(ctx, ab.desc, x + 116, y + 126 + i * 38, { size: 13, color: PAL.ink, maxWidth: w - 130 });
  });
  const note = isGnome ? def.role : def.note;
  wrapText(ctx, note, w - 30, 14).slice(0, 2).forEach((l, i) => text(ctx, l, x + 16, y + h - 26 + i * 16 - (wrapText(ctx, note, w - 30, 14).length > 1 ? 8 : 0), { size: 14, color: '#4a3420' }));
}

export function drawFieldGuide(ctx, game, t, actions) {
  ctx.fillStyle = '#4a2e18';
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  const page = game.ui.guidePage ?? 0;
  const gnomes = page === 0;
  text(ctx, gnomes ? 'FIELD GUIDE: THE THIMBLEWICK GARDEN GUARD' : 'FIELD GUIDE: THE MULCH HORDE', 40, 54, { size: 34, color: PAL.gold, outline: '#1e140a', outlineWidth: 7 });
  const list = gnomes ? GNOME_ORDER : PEST_ORDER;
  const cols = 3;
  const w = 390;
  const h = gnomes ? 330 : 222;
  list.forEach((k, i) => {
    const x = 40 + (i % cols) * (w + 15);
    const y = 76 + Math.floor(i / cols) * (h + 12);
    card(ctx, x, y, w, h, gnomes ? GNOME_CLASSES[k] : PEST_TYPES[k], k, gnomes, t);
  });
  text(ctx, `Page ${page + 1}/2 · arrows turn the page · Esc back`, 40, SCREEN_H - 14, { size: 16, color: '#fff' });
  addButton('guideNext', 0, 0, SCREEN_W, SCREEN_H, actions.guidePage);
}
