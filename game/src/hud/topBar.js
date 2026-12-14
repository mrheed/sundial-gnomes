// The top bar: the game's name, the garden being fought over, and the sundial clock with the minutes
// of daylight left before dusk ends the map.
import { SCREEN_W, clockText } from '../core/constants.js';
import { PAL } from '../render/palette.js';
import { text, bar, roundRect } from '../render/draw.js';
import { daylightLeft, daylightFraction } from '../rules/daylightCost.js';
import { inFrenzy } from '../rules/damage.js';
import { drawSundialTimeline } from './sundialTimeline.js';
import { MISSIONS } from '../data/missions.js';

function sunIcon(ctx, x, y, f, t) {
  ctx.save();
  const dusk = f > 0.75;
  ctx.fillStyle = dusk ? '#ff7a3a' : '#ffd23f';
  ctx.strokeStyle = dusk ? '#ff7a3a' : '#ffd23f';
  ctx.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + t * 0.3;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * 17, y + Math.sin(a) * 17);
    ctx.lineTo(x + Math.cos(a) * 23, y + Math.sin(a) * 23);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(x, y, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawTopBar(ctx, b, view, t) {
  const f = daylightFraction(b);
  const sky = ctx.createLinearGradient(0, 0, SCREEN_W, 0);
  sky.addColorStop(0, '#4a2e18');
  sky.addColorStop(0.75, '#5a3820');
  sky.addColorStop(1, f > 0.7 ? '#8a3a2a' : '#6a4a2a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, SCREEN_W, 86);
  ctx.fillStyle = PAL.gold;
  ctx.fillRect(0, 84, SCREEN_W, 3);

  text(ctx, 'SUNDIAL GNOMES', 18, 34, { size: 27, color: PAL.gold, outline: '#1e140a' });
  text(ctx, b.skirmish ? `Skirmish: ${b.mission.name}` : `Garden ${b.missionIndex + 1}/${MISSIONS.length}: ${b.mission.name}`, 18, 62, { size: 18, color: PAL.parchment, maxWidth: 290 });
  text(ctx, 'EVERY ACTION BURNS DAYLIGHT', 18, 80, { size: 13, color: '#ffb84a' });

  drawSundialTimeline(ctx, b, view, t, 318, 1000);

  // the clock
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  roundRect(ctx, 1012, 8, 258, 70, 12);
  ctx.fill();
  ctx.restore();
  sunIcon(ctx, 1046, 40, f, t);
  text(ctx, clockText(b.clock), 1078, 46, { size: 34, color: '#fff', outline: '#1e140a' });
  const left = daylightLeft(b);
  text(ctx, `DUSK ${clockText(b.dusk)}`, 1180, 30, { size: 15, color: '#ffd0a0' });
  text(ctx, `${left} min left`, 1180, 50, { size: 16, color: left < 90 ? '#ff8a6a' : '#fff' });
  bar(ctx, 1022, 62, 238, 9, 1 - f, f > 0.75 ? '#ff7a3a' : '#ffd23f');
  if (inFrenzy(b)) text(ctx, 'DUSK FRENZY: pests +2 dmg', 1141, 100 - 2, { size: 13, color: '#e0b0ff', align: 'center' });
}
