// Three cards along the bottom edge explain the systems in play: what this turn costs on the
// sundial, why the last shot missed, and the terrain under the cursor with the combo tally.
import { PAL } from '../render/palette.js';
import { panel, text, wrapText } from '../render/draw.js';
import { clockText, FACTION } from '../core/constants.js';
import { terrainAt } from '../rules/grid.js';

function card(ctx, x, y, w, h, title, color) {
  panel(ctx, x, y, w, h, 'paper');
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, 30, [12, 12, 0, 0]);
  ctx.fill();
  ctx.restore();
  text(ctx, title, x + 14, y + 22, { size: 17, color: '#fff' });
}

function lines(ctx, str, x, y, w, size = 17, color = PAL.ink, max = 3) {
  wrapText(ctx, str, w, size).slice(0, max).forEach((l, i) => text(ctx, l, x, y + i * (size + 5), { size, color }));
}

export function drawTipCards(ctx, b, view, ui, x, y, totalW, h) {
  const gap = 12;
  const w = (totalW - gap * 2) / 3;
  // 1. The sundial price of this turn
  card(ctx, x, y, w, h, 'EVERY ACTION BURNS DAYLIGHT', '#b8741a');
  if (view) {
    const parts = view.cost.parts.map((p) => `${p.label} ${p.v}`).join(' + ');
    text(ctx, `${parts} = ${view.cost.total} min`, x + 14, y + 56, { size: 17, color: PAL.ink, maxWidth: w - 28 });
    const ghost = view.queue.findIndex((e) => e.ghost);
    const before = view.queue[ghost - 1];
    const after = view.queue[ghost + 1];
    text(ctx, `${view.unit.name} acts again at ${clockText(view.nextAt)}`, x + 14, y + 82, { size: 18, color: '#9b4a1a' });
    const rel = before ? `after ${before.unit.name} (${clockText(before.at)})` : 'before everyone';
    text(ctx, rel + (after ? `, before ${after.unit.name}` : ''), x + 14, y + 106, { size: 16, color: '#4a3420', maxWidth: w - 28 });
    const spare = b.dusk - view.nextAt;
    text(ctx, spare >= 0 ? `${spare} min of daylight left after that` : 'Past dusk: the map is lost!', x + 14, y + 130, { size: 16, color: spare < 60 ? '#c0302a' : '#2f6a2a', maxWidth: w - 28 });
  } else {
    lines(ctx, 'Every step and swing costs minutes. Cheap turns come round again sooner; big ones push you down the dial. Clear the garden before dusk.', x + 14, y + 56, w - 28, 17);
  }
  // 2. Why the last shot missed
  const x2 = x + w + gap;
  card(ctx, x2, y, w, h, 'WHY IT MISSED', '#a8261a');
  if (b.lastMiss) {
    text(ctx, `${b.lastMiss.who} missed at ${b.lastMiss.chance}%`, x2 + 14, y + 56, { size: 18, color: '#a8261a', maxWidth: w - 28 });
    lines(ctx, b.lastMiss.text, x2 + 14, y + 82, w - 28, 17, PAL.ink, 3);
  } else {
    lines(ctx, 'No misses yet. Cover (tulips -25, trench -40), dodge and smoke lower your odds; high ground on a pot adds +15.', x2 + 14, y + 56, w - 28, 17);
  }
  // 3. Terrain under the cursor and the combo tally
  const x3 = x2 + w + gap;
  card(ctx, x3, y, w, h, 'TERRAIN & COMBOS', '#2f6a3a');
  const hv = ui.hoverTile ?? (b.active ? [b.active.x, b.active.y] : null);
  if (hv) {
    const t = terrainAt(b, hv[0], hv[1]);
    text(ctx, t.name, x3 + 14, y + 56, { size: 18, color: '#2f6a3a' });
    lines(ctx, t.tip, x3 + 14, y + 80, w - 28, 16, PAL.ink, 2);
  }
  const c = b.combos;
  text(ctx, `CONDUCT ${c.conduct} · PINCER ${c.pincer} · DROWN ${c.drown} · BUMP ${c.bump}`, x3 + 14, y + h - 14, { size: 15, color: '#6a3a1a', maxWidth: w - 28 });
}

export function countPests(b) {
  return b.units.filter((u) => u.alive && u.faction === FACTION.PEST).length;
}
