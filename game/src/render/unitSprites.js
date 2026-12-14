// Draws a unit on the board: team base ring, the gnome or pest art, a lunge toward its target,
// a red flash when hurt, its HP bar with the number, and status tags such as WET or BURN.
import { TILE, BOARD_X, BOARD_Y, FACTION } from '../core/constants.js';
import { PAL } from './palette.js';
import { drawGnome } from './gnomeArt.js';
import { drawPest } from './pestArt.js';
import { roundRect, text } from './draw.js';
import { STATUS } from '../data/statusEffects.js';

export function unitScreenPos(u) {
  let x = BOARD_X + u.px * TILE + TILE / 2;
  let y = BOARD_Y + u.py * TILE + TILE / 2;
  if (u.lunge) {
    const k = Math.sin(u.lunge.t * Math.PI) * 14;
    const dx = u.lunge.tx - u.x;
    const dy = u.lunge.ty - u.y;
    const len = Math.hypot(dx, dy) || 1;
    x += (dx / len) * k;
    y += (dy / len) * k;
  }
  return { x, y };
}

export function drawUnitArt(ctx, u, x, y, size, t) {
  if (u.faction === FACTION.GNOME) drawGnome(ctx, u, x, y, size, t);
  else drawPest(ctx, u, x, y, size, t);
}

export function drawUnit(ctx, u, t, opts = {}) {
  const { x, y } = unitScreenPos(u);
  const gnome = u.faction === FACTION.GNOME;
  ctx.save();
  // team base: a coloured ring on the ground
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(x, y + 22, 22, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = gnome ? PAL.gnome : PAL.pest;
  ctx.beginPath();
  ctx.ellipse(x, y + 22, 22, 8, 0, 0, Math.PI * 2);
  ctx.stroke();
  if (opts.active) {
    ctx.strokeStyle = PAL.gold;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(x, y + 22, 27 + Math.sin(t * 5) * 2, 11, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  drawUnitArt(ctx, u, x, y - 2, TILE * 0.92, t);
  if (u.flash > 0) {
    ctx.globalAlpha = u.flash * 1.8;
    ctx.fillStyle = '#ff3a2a';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  drawHp(ctx, u, x, y);
  drawStatusTags(ctx, u, x, y);
  if (opts.active) {
    ctx.fillStyle = PAL.gold;
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 2;
    const by = y - 46 + Math.sin(t * 5) * 3;
    ctx.beginPath();
    ctx.moveTo(x - 8, by - 8);
    ctx.lineTo(x + 8, by - 8);
    ctx.lineTo(x, by);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

function drawHp(ctx, u, x, y) {
  const w = 40;
  const bx = x - w / 2 + 6;
  const by = y - 34;
  const frac = u.hp / u.maxHp;
  ctx.save();
  ctx.fillStyle = 'rgba(20,12,6,0.85)';
  roundRect(ctx, bx - 14, by - 3, w + 16, 12, 6);
  ctx.fill();
  ctx.fillStyle = frac > 0.5 ? '#6ee06a' : frac > 0.25 ? '#ffcf4a' : '#ff5a46';
  roundRect(ctx, bx + 1, by, Math.max(4, (w - 2) * frac), 6, 3);
  ctx.fill();
  ctx.restore();
  text(ctx, String(u.hp), bx - 7, by + 4, { size: 13, color: '#fff', align: 'center', baseline: 'middle' });
}

function drawStatusTags(ctx, u, x, y) {
  const ids = Object.keys(u.status);
  if (!ids.length) return;
  let ty = y + 13;
  ids.slice(0, 2).forEach((id, i) => {
    const st = STATUS[id];
    const label = st.tag;
    ctx.save();
    ctx.font = 'bold 11px sans-serif';
    const w = ctx.measureText(label).width + 8;
    const tx = x - 28 + i * 2;
    ctx.fillStyle = st.color;
    roundRect(ctx, tx, ty + i * 13, w, 13, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.6)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#111';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, tx + 4, ty + i * 13 + 7);
    ctx.restore();
  });
}
