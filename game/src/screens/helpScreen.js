// How to play: the sundial rule, the controls, every terrain tile and the combos, on one page.
import { SCREEN_W, SCREEN_H } from '../core/constants.js';
import { PAL } from '../render/palette.js';
import { text, panel, wrapText } from '../render/draw.js';
import { TERRAIN } from '../data/terrainTypes.js';
import { drawTile } from '../render/tiles.js';

const fakeBoard = { w: 1, h: 1, map: [['.']] };

export function drawHelpScreen(ctx) {
  ctx.fillStyle = '#3b2614';
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  text(ctx, 'HOW TO PLAY', 40, 56, { size: 40, color: PAL.gold, outline: '#1e140a' });
  panel(ctx, 40, 76, 580, 330, 'paper');
  const rules = [
    'THE SUNDIAL: whoever has the earliest time acts next. A turn costs 20 min, plus 5 per lawn step (2 on the path, 10 in mud), plus the ability\'s minutes.',
    'Cheap turns come round sooner. Big swings push you down the dial.',
    'Clear every pest before dusk. In the last 90 minutes pests frenzy: +2 damage.',
    'Each turn: walk once and act once, in any order. W ends the turn, Z undoes a walk.',
  ];
  let y = 108;
  for (const r of rules) for (const l of wrapText(ctx, r, 540, 18)) { text(ctx, l, 60, y, { size: 18, color: PAL.ink }); y += 24; }
  panel(ctx, 40, 420, 580, 360, 'paper');
  text(ctx, 'COMBOS', 60, 452, { size: 22, color: '#9b4a1a' });
  const combos = [
    ['CONDUCT x2', 'Soak a pest (Moss), then Spark it (Fizz).'],
    ['PINCER x1.5', 'Hit a pest that has a gnome on its far side.'],
    ['DROWN', 'Shove or hook a walking pest into the pond.'],
    ['BUMP +4', 'Shove into a hedge, a pot rim or another unit.'],
    ['RALLY +3', 'Hettie\'s horn: every ally within 2 hits harder.'],
    ['HIGH GROUND', 'On a flowerpot: +15% to hit, +1 range.'],
    ['MUD TRAP', 'Soak turns lawn to mud: the pest is stuck, +15% to hit it.'],
    ['DOUSE', 'Water puts out BURN; Mend washes off burns and stings.'],
  ];
  combos.forEach(([a, d], i) => {
    text(ctx, a, 60, 484 + i * 36, { size: 18, color: '#2a6ab8' });
    text(ctx, d, 200, 484 + i * 36, { size: 16, color: PAL.ink, maxWidth: 410 });
  });
  panel(ctx, 640, 76, 600, 704, 'paper');
  text(ctx, 'TERRAIN', 660, 108, { size: 22, color: '#2f6a3a' });
  Object.entries(TERRAIN).forEach(([ch, t], i) => {
    const y0 = 124 + i * 59;
    fakeBoard.map = [[ch]];
    ctx.save();
    ctx.translate(660, y0);
    ctx.scale(0.85, 0.85);
    drawTile(ctx, fakeBoard, 0, 0, 0, 0);
    ctx.restore();
    text(ctx, t.name, 726, y0 + 20, { size: 18, color: PAL.ink });
    text(ctx, t.tip, 726, y0 + 42, { size: 14, color: '#4a3420', maxWidth: 500 });
  });
  text(ctx, 'Press any key to go back', SCREEN_W - 40, 30, { size: 16, color: '#fff', align: 'right' });
}
