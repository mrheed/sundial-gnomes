// Range overlays drawn so they never hide the board: a light wash plus a bold outline around the
// region's edge. Blue for where a unit can walk, red for what an ability reaches, orange for splash.
import { TILE, BOARD_X, BOARD_Y } from '../core/constants.js';

const STYLES = {
  move: { fill: 'rgba(90,190,255,0.30)', edge: '#d8f2ff', width: 3 },
  attack: { fill: 'rgba(255,70,50,0.20)', edge: '#ff6a50', width: 3 },
  blocked: { fill: 'rgba(40,20,10,0.22)', edge: null, width: 0 },
  splash: { fill: 'rgba(255,170,40,0.42)', edge: '#ffd34a', width: 3 },
  heal: { fill: 'rgba(110,240,130,0.25)', edge: '#8dff9a', width: 3 },
};

export function drawRegion(ctx, tiles, styleName, t = 0) {
  const style = STYLES[styleName];
  const set = new Set(tiles.map(([x, y]) => `${x},${y}`));
  ctx.save();
  ctx.fillStyle = style.fill;
  for (const [x, y] of tiles) ctx.fillRect(BOARD_X + x * TILE + 1, BOARD_Y + y * TILE + 1, TILE - 2, TILE - 2);
  if (style.edge) {
    ctx.strokeStyle = style.edge;
    ctx.lineWidth = style.width;
    ctx.lineCap = 'round';
    ctx.setLineDash([]);
    ctx.globalAlpha = 0.85 + Math.sin(t * 4) * 0.15;
    ctx.beginPath();
    for (const [x, y] of tiles) {
      const px = BOARD_X + x * TILE;
      const py = BOARD_Y + y * TILE;
      if (!set.has(`${x},${y - 1}`)) { ctx.moveTo(px + 2, py + 2); ctx.lineTo(px + TILE - 2, py + 2); }
      if (!set.has(`${x},${y + 1}`)) { ctx.moveTo(px + 2, py + TILE - 2); ctx.lineTo(px + TILE - 2, py + TILE - 2); }
      if (!set.has(`${x - 1},${y}`)) { ctx.moveTo(px + 2, py + 2); ctx.lineTo(px + 2, py + TILE - 2); }
      if (!set.has(`${x + 1},${y}`)) { ctx.moveTo(px + TILE - 2, py + 2); ctx.lineTo(px + TILE - 2, py + TILE - 2); }
    }
    ctx.stroke();
  }
  ctx.restore();
}

// A target marker: a corner bracket in the ability's colour around a tile you can hit.
export function drawTargetMark(ctx, x, y, color, t = 0) {
  const px = BOARD_X + x * TILE;
  const py = BOARD_Y + y * TILE;
  const k = 4 + Math.sin(t * 6) * 2;
  const L = 14;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (const [cx, cy, sx, sy] of [[px + k, py + k, 1, 1], [px + TILE - k, py + k, -1, 1], [px + k, py + TILE - k, 1, -1], [px + TILE - k, py + TILE - k, -1, -1]]) {
    ctx.moveTo(cx, cy + sy * L);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + sx * L, cy);
  }
  ctx.stroke();
  ctx.restore();
}
