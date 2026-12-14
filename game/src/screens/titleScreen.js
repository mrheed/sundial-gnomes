// The title screen: the game's one rule in a line, the Thimblewick Garden Guard and the Mulch Horde
// lined up by name, and the way in.
import { SCREEN_W, SCREEN_H } from '../core/constants.js';
import { PAL } from '../render/palette.js';
import { text, panel, roundRect } from '../render/draw.js';
import { GNOME_CLASSES, GNOME_ORDER } from '../data/gnomeClasses.js';
import { PEST_TYPES, PEST_ORDER } from '../data/pestTypes.js';
import { drawGnome } from '../render/gnomeArt.js';
import { drawPest } from '../render/pestArt.js';
import { addButton } from '../hud/buttons.js';
import { drawSundial } from '../render/sundialArt.js';

export function drawTitleScreen(ctx, game, t, actions) {
  const sky = ctx.createLinearGradient(0, 0, 0, SCREEN_H);
  sky.addColorStop(0, '#ffb86a');
  sky.addColorStop(0.45, '#ffd9a0');
  sky.addColorStop(0.46, '#86bb50');
  sky.addColorStop(1, '#5d9334');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.arc(1080, 120, 64, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 9; i++) {
    ctx.fillStyle = i % 2 ? '#2d5a22' : '#3a6e2a';
    ctx.beginPath();
    ctx.arc(i * 160 + 40, 372, 70, Math.PI, 0);
    ctx.fill();
  }
  drawSundial(ctx, 1080, 300, 1.2, t);

  text(ctx, 'SUNDIAL GNOMES', 60, 112, { size: 76, color: PAL.gold, outline: '#3a1e0a', outlineWidth: 12 });
  text(ctx, 'Every action burns daylight.', 64, 162, { size: 32, color: '#3a1e0a' });
  text(ctx, 'Clear the garden of pests before dusk. The turn order IS the clock.', 64, 198, { size: 22, color: '#5a2e0a' });

  panel(ctx, 40, 400, 1200, 300, 'paper');
  text(ctx, 'THE THIMBLEWICK GARDEN GUARD', 64, 436, { size: 21, color: PAL.gnomeDark });
  GNOME_ORDER.forEach((k, i) => {
    const c = GNOME_CLASSES[k];
    const cx = 110 + i * 190;
    drawGnome(ctx, { ...c, tool: c.tool, hat: c.hat, coat: c.coat }, cx, 488, 84, t);
    text(ctx, c.name, cx, 548, { size: 20, color: PAL.ink, align: 'center' });
    text(ctx, c.title, cx, 568, { size: 14, color: '#6a4a2a', align: 'center' });
  });
  text(ctx, 'THE MULCH HORDE', 64, 604, { size: 21, color: PAL.pestDark });
  PEST_ORDER.forEach((k, i) => {
    const cx = 100 + i * 128;
    drawPest(ctx, { kind: k, boss: PEST_TYPES[k].boss }, cx, 640, 56, t);
    text(ctx, PEST_TYPES[k].name, cx, 690, { size: 14, color: PAL.ink, align: 'center' });
  });

  const buttons = [
    ['PLAY CAMPAIGN', actions.campaign],
    ['SKIRMISH', () => actions.skirmish()],
    ['FIELD GUIDE', actions.guide],
    ['HOW TO PLAY', actions.help],
  ];
  buttons.forEach(([label, fn], i) => {
    const bx = 64 + i * 228;
    const by = 238;
    const sel = game.ui.titleCursor === i;
    ctx.save();
    ctx.fillStyle = sel ? '#c8372d' : '#7a3a1a';
    roundRect(ctx, bx, by, 216, 60, 14);
    ctx.fill();
    ctx.strokeStyle = '#3a1e0a';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();
    text(ctx, label, bx + 108, by + 39, { size: 22, color: '#fff', align: 'center' });
    addButton(`title${i}`, bx, by, 216, 60, fn);
  });
  text(ctx, 'Mouse: click tiles and actions · Keys: 1-3 abilities, W end turn, Z undo, L log, H help, M sound', 64, 338, { size: 18, color: '#fff', outline: '#2a1a0a' });
  text(ctx, '6 gardens · 6 gnome classes · 9 pest kinds · 25 abilities · 11 terrains · 8 combos', 64, 370, { size: 20, color: PAL.gold, outline: '#2a1a0a' });
  text(ctx, 'Press ENTER to start', SCREEN_W - 60, 780, { size: 18, color: '#fff', align: 'right', outline: '#2a1a0a' });
}
