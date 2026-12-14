// Skirmish setup: a garden grown from a seed, previewed as a map with both forces, ready to play.
// R re-rolls, D loads today's daily garden, Enter starts.
import { SCREEN_W, SCREEN_H, clockText } from '../core/constants.js';
import { PAL } from '../render/palette.js';
import { text, panel, roundRect } from '../render/draw.js';
import { drawTile } from '../render/tiles.js';
import { drawGnome } from '../render/gnomeArt.js';
import { drawPest } from '../render/pestArt.js';
import { GNOME_CLASSES } from '../data/gnomeClasses.js';
import { PEST_TYPES } from '../data/pestTypes.js';
import { addButton } from '../hud/buttons.js';

export function drawSkirmishScreen(ctx, game, t, actions) {
  ctx.fillStyle = '#3a6a22';
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  const m = game.skirmish;
  text(ctx, 'SKIRMISH GARDEN', 40, 56, { size: 40, color: PAL.gold, outline: '#1e140a', outlineWidth: 8 });
  if (!m) return;
  text(ctx, `${m.name} · seed ${m.seed}`, 40, 92, { size: 24, color: '#fff', outline: '#1e140a' });
  const cell = 46;
  const ox = 40;
  const oy = 112;
  const board = { w: 14, h: 9, map: m.map.map((r) => r.split('')) };
  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(cell / 60, cell / 60);
  for (let y = 0; y < 9; y++) for (let x = 0; x < 14; x++) drawTile(ctx, board, x, y, x * 60, y * 60);
  for (const [k, x, y] of m.gnomes) drawGnome(ctx, GNOME_CLASSES[k], x * 60 + 30, y * 60 + 30, 56, t);
  for (const [k, x, y] of m.pests) drawPest(ctx, { kind: k, boss: PEST_TYPES[k].boss }, x * 60 + 30, y * 60 + 30, 56, t);
  ctx.restore();
  panel(ctx, 700, 112, 540, 414, 'paper');
  text(ctx, 'YOUR SQUAD', 724, 148, { size: 22, color: PAL.gnomeDark });
  m.gnomes.forEach(([k], i) => text(ctx, `${GNOME_CLASSES[k].name}, ${GNOME_CLASSES[k].title}`, 724, 178 + i * 26, { size: 18, color: PAL.ink }));
  text(ctx, 'THE PESTS', 724, 312, { size: 22, color: PAL.pestDark });
  const counts = {};
  for (const [k] of m.pests) counts[k] = (counts[k] ?? 0) + 1;
  Object.entries(counts).forEach(([k, n], i) => text(ctx, `${n} x ${PEST_TYPES[k].name}`, 724, 342 + i * 24, { size: 18, color: PAL.ink }));
  text(ctx, `Dawn ${clockText(m.start)} · Dusk ${clockText(m.dusk)} · ${m.events[0].name} at ${clockText(m.events[0].at)}`, 40, 556, { size: 20, color: '#fff', outline: '#1e140a' });
  const buttons = [['START [Enter]', actions.startSkirmish], ['RE-ROLL [R]', actions.reroll], ['DAILY [D]', actions.daily], ['BACK [Esc]', actions.title]];
  buttons.forEach(([label, fn], i) => {
    const bx = 40 + i * 300;
    ctx.save();
    ctx.fillStyle = i === 0 ? '#c8372d' : '#6a4426';
    roundRect(ctx, bx, 600, 280, 60, 12);
    ctx.fill();
    ctx.strokeStyle = '#1e140a';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
    text(ctx, label, bx + 140, 638, { size: 22, color: '#fff', align: 'center' });
    addButton(`sk${i}`, bx, 600, 280, 60, fn);
  });
}
