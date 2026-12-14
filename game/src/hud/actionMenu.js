// The action list for the active gnome: each ability with its key, damage, range and its price in
// minutes, plus End Turn and Undo Walk. Picking one shows its reach on the board.
import { PAL } from '../render/palette.js';
import { panel, text, roundRect } from '../render/draw.js';
import { ABILITIES } from '../data/abilities.js';
import { addButton } from './buttons.js';
import { selectAbility, endPlayerTurn, undoPlayerMove } from '../battle/playerCommands.js';
import { BASE_TURN_MINUTES } from '../core/constants.js';
import { coachLine } from '../ai/coachAdvice.js';
import { wrapText } from '../render/draw.js';

function abilityLine(ab) {
  const bits = [];
  if (ab.power) bits.push(`${ab.power} dmg`);
  if (ab.heal) bits.push(`+${ab.heal} HP`);
  if (ab.push) bits.push(`push ${ab.push}`);
  if (ab.pull) bits.push(`pull ${ab.pull}`);
  if (ab.aoe) bits.push('area');
  bits.push(ab.range[1] === 0 ? 'self' : ab.range[0] === ab.range[1] ? `range ${ab.range[1]}` : `range ${ab.range[0]}-${ab.range[1]}`);
  return bits.join(' · ');
}

export function drawActionMenu(ctx, b, ui, x, y, w, h) {
  panel(ctx, x, y, w, h, 'dark');
  const turn = b.turn;
  if (!turn || b.phase === 'enemy' || turn.unit.faction !== 'gnome') {
    text(ctx, 'PEST TURN', x + 18, y + 34, { size: 22, color: PAL.pest });
    const u = b.active;
    if (u) text(ctx, `${u.name} is acting...`, x + 18, y + 64, { size: 18, color: PAL.parchment });
    return;
  }
  text(ctx, 'ACTIONS', x + 16, y + 26, { size: 17, color: PAL.gold });
  text(ctx, turn.acted ? 'action used' : turn.moved ? 'walked: now act' : 'walk, then act (any order)', x + w - 14, y + 26, { size: 14, color: '#d9c39a', align: 'right' });
  const rowH = 44;
  turn.unit.abilities.forEach((k, i) => {
    const ab = ABILITIES[k];
    const ry = y + 34 + i * (rowH + 4);
    const sel = ui.selectedAbility === k;
    const used = turn.acted;
    ctx.save();
    ctx.fillStyle = sel ? 'rgba(255,207,74,0.28)' : 'rgba(255,255,255,0.07)';
    roundRect(ctx, x + 10, ry, w - 20, rowH, 8);
    ctx.fill();
    if (sel) {
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = used ? 0.4 : 1;
    ctx.fillStyle = PAL.gold;
    roundRect(ctx, x + 18, ry + 8, 28, 28, 6);
    ctx.fill();
    text(ctx, String(i + 1), x + 32, ry + 29, { size: 19, color: PAL.ink, align: 'center' });
    text(ctx, ab.name, x + 56, ry + 20, { size: 19, color: '#fff' });
    text(ctx, abilityLine(ab), x + 56, ry + 38, { size: 14, color: '#d9c39a' });
    text(ctx, `+${ab.minutes}`, x + w - 54, ry + 25, { size: 21, color: '#ffb84a', align: 'right' });
    text(ctx, 'min', x + w - 20, ry + 25, { size: 13, color: '#ffb84a', align: 'right' });
    ctx.restore();
    if (!used) addButton(`ab${i}`, x + 10, ry, w - 20, rowH, () => selectAbility(i));
  });
  if (turn.unit.abilities.length <= 2) {
    const cy = y + 34 + turn.unit.abilities.length * (rowH + 4) + 6;
    text(ctx, 'COACH', x + 16, cy + 14, { size: 14, color: '#7fd4ff' });
    wrapText(ctx, coachLine(b), w - 90, 15).slice(0, 2).forEach((l, i) => text(ctx, l, x + 72, cy + 14 + i * 18, { size: 15, color: '#e8f6ff' }));
  }
  const by = y + h - 38;
  const bw = (w - 30) / 2;
  ctx.save();
  ctx.fillStyle = '#3f7a3a';
  roundRect(ctx, x + 10, by, bw, 32, 8);
  ctx.fill();
  ctx.fillStyle = turn.moved && !turn.acted ? '#6a4a2a' : 'rgba(106,74,42,0.4)';
  roundRect(ctx, x + 20 + bw, by, bw, 32, 8);
  ctx.fill();
  ctx.restore();
  text(ctx, turn.acted || turn.moved ? '[W] END TURN' : `[W] WAIT +${BASE_TURN_MINUTES}m`, x + 10 + bw / 2, by + 22, { size: 16, color: '#fff', align: 'center' });
  text(ctx, '[Z] UNDO WALK', x + 20 + bw * 1.5, by + 22, { size: 16, color: turn.moved && !turn.acted ? '#fff' : '#a08a6a', align: 'center' });
  addButton('end', x + 10, by, bw, 32, endPlayerTurn);
  addButton('undo', x + 20 + bw, by, bw, 32, undoPlayerMove);
}
