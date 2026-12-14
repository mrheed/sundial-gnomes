// Paints the battlefield in layers: tiles and grid, daylight, overlays (walk, reach, splash),
// pest intents, units back to front, particles and floating text, then the turn banner.
import { TILE, BOARD_X, BOARD_Y, BOARD_W, BOARD_H } from '../core/constants.js';
import { drawTile } from './tiles.js';
import { drawRegion, drawTargetMark } from './rangeOverlay.js';
import { drawPathArrow } from './pathArrow.js';
import { drawIntents } from './intentArrows.js';
import { drawUnit } from './unitSprites.js';
import { drawFloaters, drawParticles } from './floatingText.js';
import { drawDuskLight } from './duskLight.js';
import { pestIntents } from '../ai/enemyIntent.js';
import { playerView } from '../battle/playerView.js';
import { drawProjectiles } from './projectiles.js';
import { drawAmbientLife } from './ambientLife.js';
import { drawWeather } from './weatherFx.js';
import { drawDangerMarks } from './dangerMap.js';
import { roundRect, text } from './draw.js';
import { PAL } from './palette.js';

export function drawBoard(ctx, b, ui, t) {
  ctx.save();
  ctx.fillStyle = '#3a2614';
  roundRect(ctx, BOARD_X - 8, BOARD_Y - 8, BOARD_W + 16, BOARD_H + 16, 14);
  ctx.fill();
  ctx.beginPath();
  ctx.rect(BOARD_X, BOARD_Y, BOARD_W, BOARD_H);
  ctx.clip();
  for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) drawTile(ctx, b, x, y, BOARD_X + x * TILE, BOARD_Y + y * TILE);
  ctx.strokeStyle = 'rgba(30,50,10,0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x <= b.w; x++) { ctx.moveTo(BOARD_X + x * TILE + 0.5, BOARD_Y); ctx.lineTo(BOARD_X + x * TILE + 0.5, BOARD_Y + BOARD_H); }
  for (let y = 0; y <= b.h; y++) { ctx.moveTo(BOARD_X, BOARD_Y + y * TILE + 0.5); ctx.lineTo(BOARD_X + BOARD_W, BOARD_Y + y * TILE + 0.5); }
  ctx.stroke();
  drawDuskLight(ctx, b);
  drawAmbientLife(ctx, b, t);

  const view = playerView(b, ui);
  if (view) {
    if (view.reach) {
      drawRegion(ctx, [...view.reach.values()].map((n) => [n.x, n.y]), 'move', t);
      drawDangerMarks(ctx, b, view.unit, view.reach);
    }
    if (view.range) {
      const heal = view.ability.target === 'ally';
      drawRegion(ctx, view.range.filter((r) => !r.blocked).map((r) => [r.x, r.y]), heal ? 'heal' : 'attack', t);
      drawRegion(ctx, view.range.filter((r) => r.blocked).map((r) => [r.x, r.y]), 'blocked', t);
      for (const tg of view.targets) drawTargetMark(ctx, tg.x, tg.y, heal ? '#8dff9a' : '#ffe25a', t);
    }
    if (view.splash) drawRegion(ctx, view.splash, 'splash', t);
  }
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.rect(BOARD_X - 8, BOARD_Y - 30, BOARD_W + 16, BOARD_H + 38);
  ctx.clip();
  if (b.phase === 'player' || b.phase === 'enemy') drawIntents(ctx, pestIntents(b, 1), t);

  const order = b.units.filter((u) => u.alive).sort((p, q) => p.py - q.py);
  for (const u of order) drawUnit(ctx, u, t, { active: b.active === u });
  if (view?.path) drawPathArrow(ctx, view.path, view.pathMinutes);
  for (const row of view?.forecast?.rows ?? []) {
    const s = row.slide;
    if (!s || !s.path.length) continue;
    const label = s.drown ? 'DROWNS' : s.bump ? `BUMP +4` : null;
    drawPathArrow(ctx, [[row.unit.x, row.unit.y], ...s.path], null, s.drown ? '#7fd4ff' : '#ffb35a', label);
  }
  if (ui.keyCursor && ui.hoverTile) drawTargetMark(ctx, ui.hoverTile[0], ui.hoverTile[1], '#ffffff', t);
  drawProjectiles(ctx, b);
  drawParticles(ctx, b);
  drawFloaters(ctx, b);
  ctx.restore();
  drawWeather(ctx, b, t);
  if (b.banner) drawBanner(ctx, b.banner);
}

function drawBanner(ctx, banner) {
  const k = banner.age / banner.life;
  const a = k < 0.15 ? k / 0.15 : k > 0.8 ? (1 - k) / 0.2 : 1;
  ctx.save();
  ctx.globalAlpha = Math.max(0, a);
  ctx.fillStyle = 'rgba(30,18,8,0.82)';
  ctx.fillRect(BOARD_X, BOARD_Y + BOARD_H / 2 - 56, BOARD_W, 112);
  ctx.fillStyle = PAL.gold;
  ctx.fillRect(BOARD_X, BOARD_Y + BOARD_H / 2 - 56, BOARD_W, 4);
  ctx.fillRect(BOARD_X, BOARD_Y + BOARD_H / 2 + 52, BOARD_W, 4);
  text(ctx, banner.text, BOARD_X + BOARD_W / 2, BOARD_Y + BOARD_H / 2 + 2, { size: 42, color: PAL.gold, align: 'center', outline: '#1e140a' });
  text(ctx, banner.sub, BOARD_X + BOARD_W / 2, BOARD_Y + BOARD_H / 2 + 36, { size: 22, color: '#fff', align: 'center' });
  ctx.restore();
}

export function boardTileAt(mx, my, b) {
  const x = Math.floor((mx - BOARD_X) / TILE);
  const y = Math.floor((my - BOARD_Y) / TILE);
  if (x < 0 || y < 0 || x >= b.w || y >= b.h) return null;
  return [x, y];
}

