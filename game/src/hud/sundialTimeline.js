// The turn order, drawn as the sundial's ribbon: every unit's next turn as a token in time order,
// gnomes ringed blue, pests red. While you plan, a ghost token shows where your choice lands you.
import { clockText, FACTION } from '../core/constants.js';
import { PAL } from '../render/palette.js';
import { text } from '../render/draw.js';
import { turnQueue } from '../rules/turnOrder.js';
import { drawUnitArt } from '../render/unitSprites.js';
import { upcomingEvents } from '../rules/gardenEvents.js';
import { drawEventIcon } from '../render/eventIcons.js';

const R = 23;

function token(ctx, u, x, y, t, opts = {}) {
  ctx.save();
  ctx.fillStyle = opts.ghost ? 'rgba(255,207,74,0.25)' : u.faction === FACTION.GNOME ? '#24506e' : '#5e1f18';
  ctx.beginPath();
  ctx.arc(x, y, R, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, R - 2, 0, Math.PI * 2);
  ctx.clip();
  if (opts.ghost) ctx.globalAlpha = 0.75;
  drawUnitArt(ctx, u, x, y + 8, 46, t);
  ctx.restore();
  ctx.lineWidth = opts.now || opts.ghost ? 4 : 3;
  ctx.strokeStyle = opts.ghost ? PAL.gold : opts.now ? PAL.gold : u.faction === FACTION.GNOME ? PAL.gnome : PAL.pest;
  if (opts.ghost) ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.arc(x, y, R, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawSundialTimeline(ctx, b, view, t, x0, x1) {
  const ribbonY = 36;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,207,74,0.5)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x0, ribbonY);
  ctx.lineTo(x1, ribbonY);
  ctx.stroke();
  ctx.restore();
  const entries = view?.queue
    ? view.queue.filter((e) => !(e.unit === b.active && !e.ghost)).map((e) => ({ unit: e.unit, at: e.at, ghost: !!e.ghost }))
    : turnQueue(b).filter((u) => u !== b.active).map((u) => ({ unit: u, at: u.nextAt }));
  for (const ev of upcomingEvents(b)) entries.push({ event: ev, at: ev.at });
  entries.sort((p, q) => p.at - q.at || (p.event ? -1 : 0) - (q.event ? -1 : 0));
  const step = 60;
  let x = x0 + R + 4;
  if (b.active) {
    token(ctx, b.active, x, ribbonY, t, { now: true });
    text(ctx, 'NOW', x, 80, { size: 15, color: PAL.gold, align: 'center' });
    x += step + 6;
  }
  for (const e of entries) {
    if (x > x1 - R) break;
    if (e.event) {
      ctx.save();
      ctx.fillStyle = '#f6e7c4';
      ctx.beginPath();
      ctx.arc(x, ribbonY, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#ffb84a';
      ctx.stroke();
      ctx.restore();
      drawEventIcon(ctx, e.event.kind, x, ribbonY, 1);
      text(ctx, clockText(e.at), x, 80, { size: 15, color: '#ffb84a', align: 'center' });
    } else {
      token(ctx, e.unit, x, ribbonY, t, { ghost: e.ghost });
      text(ctx, clockText(e.at), x, 80, { size: 15, color: e.ghost ? PAL.gold : '#f6e7c4', align: 'center' });
    }
    x += step;
  }
}
