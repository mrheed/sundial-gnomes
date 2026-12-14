// The briefing before a garden: the story line, dawn and dusk, the garden events on the sundial,
// the gnomes you bring with their abilities, and the pests waiting for them.
import { SCREEN_W, SCREEN_H, clockText } from '../core/constants.js';
import { PAL } from '../render/palette.js';
import { text, panel, roundRect, wrapText } from '../render/draw.js';
import { MISSIONS } from '../data/missions.js';
import { GARDEN_EVENTS } from '../data/gardenEvents.js';
import { GNOME_CLASSES } from '../data/gnomeClasses.js';
import { PEST_TYPES } from '../data/pestTypes.js';
import { ABILITIES } from '../data/abilities.js';
import { drawGnome } from '../render/gnomeArt.js';
import { drawPest } from '../render/pestArt.js';
import { drawEventIcon } from '../render/eventIcons.js';
import { addButton } from '../hud/buttons.js';
import { DIFFICULTY } from '../data/difficulty.js';
import { settings } from '../core/settings.js';

export function drawBriefingScreen(ctx, game, t, actions) {
  const i = game.briefing;
  const m = MISSIONS[i];
  ctx.fillStyle = '#4a2e18';
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  text(ctx, `GARDEN ${i + 1}: ${m.name.toUpperCase()}`, 40, 56, { size: 38, color: PAL.gold, outline: '#1e140a', outlineWidth: 8 });
  text(ctx, m.blurb, 40, 92, { size: 20, color: PAL.parchment, maxWidth: SCREEN_W - 80 });
  panel(ctx, 40, 112, 600, 300, 'paper');
  text(ctx, 'THE DAY', 64, 146, { size: 22, color: '#9b4a1a' });
  text(ctx, `Dawn ${clockText(m.start)}`, 64, 180, { size: 20, color: PAL.ink });
  text(ctx, `Dusk ${clockText(m.dusk + (DIFFICULTY[settings.difficulty]?.duskShift ?? 0))}: clear every pest before then`, 64, 208, { size: 20, color: '#a8261a' });
  text(ctx, `Difficulty: ${DIFFICULTY[settings.difficulty].name} (D to change)`, 64, 236, { size: 17, color: '#6a4a2a' });
  (GARDEN_EVENTS[i] ?? []).forEach((e, k) => {
    const y = 276 + k * 44;
    drawEventIcon(ctx, e.kind, 82, y - 6, 1);
    text(ctx, `${clockText(e.at)} ${e.name}`, 110, y, { size: 19, color: PAL.ink });
    text(ctx, e.note, 110, y + 18, { size: 14, color: '#6a4a2a', maxWidth: 510 });
  });
  panel(ctx, 660, 112, 580, 300, 'paper');
  text(ctx, 'PESTS IN THE BEDS', 684, 146, { size: 22, color: PAL.pestDark });
  const kinds = [...new Set(m.pests.map((p) => p[0]))];
  kinds.forEach((k, n) => {
    const y = 180 + n * 38;
    drawPest(ctx, { kind: k, boss: PEST_TYPES[k].boss }, 704, y - 6, 36, t);
    const count = m.pests.filter((p) => p[0] === k).length;
    text(ctx, `${count} x ${PEST_TYPES[k].name}`, 736, y, { size: 18, color: PAL.ink });
    text(ctx, PEST_TYPES[k].note, 736, y + 16, { size: 13, color: '#6a4a2a', maxWidth: 480 });
  });
  panel(ctx, 40, 428, 1200, 280, 'paper');
  text(ctx, 'YOUR GARDEN GUARD', 64, 462, { size: 22, color: PAL.gnomeDark });
  m.gnomes.forEach(([k], n) => {
    const c = GNOME_CLASSES[k];
    const x = 64 + n * 196;
    drawGnome(ctx, c, x + 30, 512, 64, t);
    text(ctx, c.name, x + 70, 506, { size: 20, color: PAL.ink });
    text(ctx, c.title, x + 70, 526, { size: 14, color: '#6a4a2a' });
    c.abilities.forEach((a, j) => text(ctx, `${ABILITIES[a].name} ${ABILITIES[a].minutes}m`, x, 572 + j * 22, { size: 15, color: PAL.ink, maxWidth: 186 }));
    wrapText(ctx, c.role, 180, 13).slice(0, 2).forEach((l, j) => text(ctx, l, x, 650 + j * 17, { size: 13, color: '#6a4a2a' }));
  });
  ctx.save();
  ctx.fillStyle = '#c8372d';
  roundRect(ctx, SCREEN_W - 340, 724, 300, 58, 12);
  ctx.fill();
  ctx.restore();
  text(ctx, 'BEGIN AT DAWN [Enter]', SCREEN_W - 190, 761, { size: 22, color: '#fff', align: 'center' });
  addButton('begin', SCREEN_W - 340, 724, 300, 58, () => actions.start(i));
  text(ctx, '[Esc] back to the gardens', 40, 762, { size: 18, color: '#fff' });
}
