// The day on one chart: a row per gnome across the hours from dawn to dusk, each turn drawn as a bar
// from when it began to when that gnome acted again, so you can see who spent the daylight.
import { clockText, FACTION } from '../core/constants.js';
import { text, roundRect } from '../render/draw.js';
import { PAL } from '../render/palette.js';

export function drawSundialChart(ctx, b, x, y, w, h) {
  const rows = b.units.filter((u) => u.faction === FACTION.GNOME);
  const t0 = b.start;
  const t1 = Math.max(b.dusk, b.clock);
  const sx = (m) => x + ((m - t0) / (t1 - t0)) * w;
  const rowH = Math.min(22, (h - 30) / rows.length);
  // hour grid
  ctx.save();
  ctx.strokeStyle = 'rgba(90,60,30,0.25)';
  ctx.lineWidth = 1;
  for (let m = Math.ceil(t0 / 60) * 60; m <= t1; m += 60) {
    ctx.beginPath();
    ctx.moveTo(sx(m), y);
    ctx.lineTo(sx(m), y + rows.length * rowH);
    ctx.stroke();
    if ((m / 60) % 2 === 0) text(ctx, clockText(m), sx(m), y + rows.length * rowH + 16, { size: 12, color: '#6a4a2a', align: 'center' });
  }
  ctx.restore();
  rows.forEach((u, r) => {
    const ry = y + r * rowH;
    for (const turn of (b.history ?? []).filter((h2) => h2.unit === u)) {
      ctx.save();
      ctx.fillStyle = turn.ability ? u.coat : 'rgba(120,100,80,0.45)';
      roundRect(ctx, sx(turn.from) + 1, ry + 3, Math.max(3, sx(turn.to) - sx(turn.from) - 2), rowH - 6, 4);
      ctx.fill();
      ctx.restore();
    }
  });
  // dusk line and the end of the battle
  ctx.save();
  ctx.strokeStyle = '#a8261a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(sx(b.dusk), y - 4);
  ctx.lineTo(sx(b.dusk), y + rows.length * rowH + 2);
  ctx.stroke();
  ctx.strokeStyle = PAL.gnomeDark;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(sx(b.clock), y - 4);
  ctx.lineTo(sx(b.clock), y + rows.length * rowH + 2);
  ctx.stroke();
  ctx.restore();
  text(ctx, 'DUSK', sx(b.dusk) - 4, y - 6, { size: 12, color: '#a8261a', align: 'right' });
}
