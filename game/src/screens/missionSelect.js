// The garden map: six gardens as cards with a live thumbnail of the board, the pests waiting there,
// dawn and dusk times and the stars earned so far. Locked gardens open one by one.
import { SCREEN_W, SCREEN_H, clockText } from '../core/constants.js';
import { PAL } from '../render/palette.js';
import { text, panel, roundRect, wrapText, star } from '../render/draw.js';
import { MISSIONS } from '../data/missions.js';
import { PEST_TYPES } from '../data/pestTypes.js';
import { drawPest } from '../render/pestArt.js';
import { drawGnome } from '../render/gnomeArt.js';
import { GNOME_CLASSES } from '../data/gnomeClasses.js';
import { addButton } from '../hud/buttons.js';
import { DIFFICULTY } from '../data/difficulty.js';
import { settings } from '../core/settings.js';

const MINI = { '.': '#88bd52', '=': '#c9bba0', f: '#e0506a', H: '#2d5a22', '~': '#2f7fb8', m: '#7a5530', P: '#c4622d', c: '#4b3420', w: '#4aa0d8' };

function thumbnail(ctx, m, x, y, cell) {
  m.map.forEach((row, ry) => [...row].forEach((ch, rx) => {
    ctx.fillStyle = MINI[ch] ?? '#88bd52';
    ctx.fillRect(x + rx * cell, y + ry * cell, cell, cell);
  }));
  for (const [, gx, gy] of m.gnomes) {
    ctx.fillStyle = PAL.gnome;
    ctx.beginPath();
    ctx.arc(x + gx * cell + cell / 2, y + gy * cell + cell / 2, cell * 0.38, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const [, px, py] of m.pests) {
    ctx.fillStyle = PAL.pest;
    ctx.beginPath();
    ctx.arc(x + px * cell + cell / 2, y + py * cell + cell / 2, cell * 0.38, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawMissionSelect(ctx, game, t, actions) {
  const g = ctx.createLinearGradient(0, 0, 0, SCREEN_H);
  g.addColorStop(0, '#5d9334');
  g.addColorStop(1, '#3a6a22');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  text(ctx, 'THE GARDENS OF THIMBLEWICK', 40, 58, { size: 40, color: PAL.gold, outline: '#1e140a', outlineWidth: 8 });
  const total = Object.values(game.campaign.stars).reduce((s, v) => s + v, 0);
  text(ctx, `Stars ${total}/18 · pick a garden (click, or arrows + Enter)`, SCREEN_W - 40, 54, { size: 20, color: '#fff', align: 'right', outline: '#1e140a' });
  MISSIONS.forEach((m, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 40 + col * 404;
    const y = 86 + row * 352;
    const w = 388;
    const h = 336;
    const locked = i + 1 > game.campaign.unlocked;
    const sel = game.ui.missionCursor === i;
    panel(ctx, x, y, w, h, 'paper');
    if (sel) {
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 6;
      roundRect(ctx, x - 3, y - 3, w + 6, h + 6, 14);
      ctx.stroke();
      ctx.restore();
    }
    text(ctx, `${i + 1}. ${m.name}`, x + 16, y + 34, { size: 24, color: PAL.ink, maxWidth: w - 32 });
    thumbnail(ctx, m, x + 16, y + 48, 13);
    const stars = game.campaign.stars[String(i)] ?? 0;
    for (let s = 0; s < 3; s++) star(ctx, x + 236 + s * 38, y + 74, 16, s < stars ? PAL.gold : 'rgba(80,60,40,0.25)');
    text(ctx, `Dawn ${clockText(m.start)}`, x + 220, y + 116, { size: 17, color: '#6a4a2a' });
    text(ctx, `Dusk ${clockText(m.dusk)}`, x + 220, y + 138, { size: 17, color: '#a8261a' });
    text(ctx, `${m.gnomes.length} gnomes vs ${m.pests.length} pests`, x + 220, y + 160, { size: 15, color: '#4a3420' });
    wrapText(ctx, m.blurb, w - 32, 16).slice(0, 3).forEach((l, k) => text(ctx, l, x + 16, y + 194 + k * 20, { size: 16, color: '#4a3420' }));
    const kinds = [...new Set(m.pests.map((p) => p[0]))];
    kinds.slice(0, 6).forEach((k, n) => drawPest(ctx, { kind: k, boss: PEST_TYPES[k].boss }, x + 30 + n * 40, y + 272, 36, t));
    m.gnomes.slice(0, 6).forEach(([k], n) => drawGnome(ctx, GNOME_CLASSES[k], x + w - 28 - n * 30, y + 306, 34, t));
    if (locked) {
      ctx.save();
      ctx.fillStyle = 'rgba(30,20,10,0.66)';
      roundRect(ctx, x, y, w, h, 12);
      ctx.fill();
      ctx.restore();
      text(ctx, 'LOCKED', x + w / 2, y + h / 2, { size: 34, color: '#ddd', align: 'center' });
      text(ctx, `Clear garden ${i} first`, x + w / 2, y + h / 2 + 30, { size: 18, color: '#ddd', align: 'center' });
    } else addButton(`m${i}`, x, y, w, h, () => actions.brief(i));
  });
  text(ctx, `[Esc] back to title · [D] difficulty: ${DIFFICULTY[settings.difficulty].name}`, 40, SCREEN_H - 12, { size: 16, color: '#fff' });
}
