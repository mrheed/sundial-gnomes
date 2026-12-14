// Garden tile art, drawn per tile with a fixed per-tile wobble so the lawn never looks tiled:
// lawn, stone path, tulips, box hedge, lily pond, mud, flowerpots, compost, trenches, slime, puddles.
import { TILE } from '../core/constants.js';
import { PAL } from './palette.js';
import { tileAt } from '../rules/grid.js';
import { drawLawnDecor } from './gardenDecor.js';

function hash(x, y, k = 0) {
  let h = (x * 374761393 + y * 668265263 + k * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function lawn(ctx, x, y, px, py) {
  ctx.fillStyle = (x + y) % 2 ? PAL.grassA : PAL.grassB;
  ctx.fillRect(px, py, TILE, TILE);
  ctx.strokeStyle = 'rgba(40,90,20,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const gx = px + 8 + hash(x, y, i) * (TILE - 16);
    const gy = py + 10 + hash(x, y, i + 9) * (TILE - 18);
    ctx.beginPath();
    ctx.moveTo(gx, gy + 6);
    ctx.lineTo(gx - 2, gy);
    ctx.moveTo(gx + 3, gy + 6);
    ctx.lineTo(gx + 4, gy + 1);
    ctx.stroke();
  }
}

function path(ctx, x, y, px, py) {
  ctx.fillStyle = '#b9a98c';
  ctx.fillRect(px, py, TILE, TILE);
  const s = TILE / 2;
  for (let i = 0; i < 4; i++) {
    const sx = px + (i % 2) * s + 3;
    const sy = py + Math.floor(i / 2) * s + 3;
    const shade = 200 + Math.floor(hash(x, y, i) * 30);
    ctx.fillStyle = `rgb(${shade},${shade - 8},${shade - 22})`;
    ctx.beginPath();
    ctx.roundRect(sx, sy, s - 6, s - 6, 7);
    ctx.fill();
    ctx.strokeStyle = 'rgba(90,70,40,0.5)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

function flowers(ctx, x, y, px, py) {
  lawn(ctx, x, y, px, py);
  ctx.fillStyle = '#5a3b22';
  ctx.fillRect(px + 3, py + 3, TILE - 6, TILE - 6);
  const colors = ['#ff4f6d', '#ffd23f', '#ff8fc8', '#ff7a2a'];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const fx = px + 12 + c * 18 + (hash(x, y, r * 3 + c) - 0.5) * 4;
      const fy = py + 14 + r * 17;
      ctx.strokeStyle = '#2f7a2a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(fx, fy + 9);
      ctx.lineTo(fx, fy + 2);
      ctx.stroke();
      ctx.fillStyle = colors[Math.floor(hash(x, y, 20 + r * 3 + c) * colors.length)];
      ctx.beginPath();
      ctx.moveTo(fx - 5, fy - 4);
      ctx.lineTo(fx - 5, fy + 3);
      ctx.quadraticCurveTo(fx, fy + 7, fx + 5, fy + 3);
      ctx.lineTo(fx + 5, fy - 4);
      ctx.lineTo(fx + 2, fy - 1);
      ctx.lineTo(fx, fy - 5);
      ctx.lineTo(fx - 2, fy - 1);
      ctx.closePath();
      ctx.fill();
    }
  }
}

function hedge(ctx, x, y, px, py) {
  ctx.fillStyle = '#2d5a22';
  ctx.fillRect(px, py, TILE, TILE);
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.fillRect(px, py + TILE - 10, TILE, 10);
  for (let i = 0; i < 7; i++) {
    const bx = px + 8 + hash(x, y, i) * (TILE - 16);
    const by = py + 8 + hash(x, y, i + 30) * (TILE - 22);
    const r = 9 + hash(x, y, i + 60) * 6;
    ctx.fillStyle = i % 2 ? '#3f7a2c' : '#4a8a33';
    ctx.beginPath();
    ctx.arc(bx, by, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(190,240,140,0.35)';
  ctx.beginPath();
  ctx.arc(px + 20, py + 16, 6, 0, Math.PI * 2);
  ctx.fill();
}

function pond(ctx, x, y, px, py, b) {
  ctx.fillStyle = '#2f7fb8';
  ctx.fillRect(px, py, TILE, TILE);
  const edge = (dx, dy) => tileAt(b, x + dx, y + dy) !== '~';
  ctx.fillStyle = '#6a5a3a';
  if (edge(0, -1)) ctx.fillRect(px, py, TILE, 4);
  if (edge(0, 1)) ctx.fillRect(px, py + TILE - 4, TILE, 4);
  if (edge(-1, 0)) ctx.fillRect(px, py, 4, TILE);
  if (edge(1, 0)) ctx.fillRect(px + TILE - 4, py, 4, TILE);
  ctx.strokeStyle = 'rgba(200,240,255,0.55)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 2; i++) {
    const wy = py + 18 + i * 22;
    ctx.beginPath();
    ctx.moveTo(px + 10, wy);
    ctx.quadraticCurveTo(px + 20, wy - 5, px + 30, wy);
    ctx.quadraticCurveTo(px + 40, wy + 5, px + 50, wy);
    ctx.stroke();
  }
  if (hash(x, y, 4) > 0.55) {
    const lx = px + 16 + hash(x, y, 5) * 26;
    const ly = py + 16 + hash(x, y, 6) * 26;
    ctx.fillStyle = '#4caa3c';
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.arc(lx, ly, 10, 0.4, Math.PI * 2 - 0.2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ff9fc6';
    ctx.beginPath();
    ctx.arc(lx + 2, ly - 2, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function mud(ctx, x, y, px, py) {
  ctx.fillStyle = '#7a5530';
  ctx.fillRect(px, py, TILE, TILE);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? '#5e3f22' : '#8d6a3e';
    ctx.beginPath();
    ctx.ellipse(px + 8 + hash(x, y, i) * 44, py + 8 + hash(x, y, i + 7) * 44, 7, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function pot(ctx, x, y, px, py) {
  lawn(ctx, x, y, px, py);
  const cx = px + TILE / 2;
  const cy = py + TILE / 2 + 2;
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(cx + 3, cy + 6, 27, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c4622d';
  ctx.beginPath();
  ctx.arc(cx, cy, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e07a3d';
  ctx.beginPath();
  ctx.arc(cx, cy, 26, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a2e18';
  ctx.beginPath();
  ctx.arc(cx, cy, 19, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8f3f18';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 26, 0, Math.PI * 2);
  ctx.stroke();
}

function compost(ctx, x, y, px, py) {
  ctx.fillStyle = '#4b3420';
  ctx.fillRect(px, py, TILE, TILE);
  ctx.fillStyle = '#3a2716';
  ctx.beginPath();
  ctx.ellipse(px + 30, py + 34, 26, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  const bits = ['#8bb04a', '#c9853a', '#e8d27a', '#6e8f3a', '#b04a3a'];
  for (let i = 0; i < 9; i++) {
    ctx.fillStyle = bits[i % bits.length];
    ctx.fillRect(px + 10 + hash(x, y, i) * 38, py + 14 + hash(x, y, i + 3) * 32, 6, 3);
  }
  ctx.fillStyle = 'rgba(200,255,120,0.25)';
  ctx.beginPath();
  ctx.arc(px + 22, py + 20, 3, 0, Math.PI * 2);
  ctx.arc(px + 40, py + 14, 2, 0, Math.PI * 2);
  ctx.fill();
}

function trench(ctx, x, y, px, py) {
  lawn(ctx, x, y, px, py);
  ctx.fillStyle = '#5a3a1e';
  ctx.beginPath();
  ctx.roundRect(px + 6, py + 6, TILE - 12, TILE - 12, 10);
  ctx.fill();
  ctx.fillStyle = '#3a240f';
  ctx.beginPath();
  ctx.roundRect(px + 11, py + 11, TILE - 22, TILE - 22, 8);
  ctx.fill();
  ctx.fillStyle = '#8d6a3e';
  ctx.fillRect(px + 6, py + 4, TILE - 12, 5);
}

function slime(ctx, x, y, px, py) {
  lawn(ctx, x, y, px, py);
  ctx.fillStyle = 'rgba(200,255,170,0.55)';
  ctx.beginPath();
  ctx.ellipse(px + 30, py + 30, 24, 12, hash(x, y) * 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.beginPath();
  ctx.ellipse(px + 24, py + 26, 8, 3, 0.3, 0, Math.PI * 2);
  ctx.fill();
}

function puddle(ctx, x, y, px, py) {
  lawn(ctx, x, y, px, py);
  ctx.fillStyle = '#4aa0d8';
  ctx.beginPath();
  ctx.ellipse(px + 30, py + 32, 24, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.beginPath();
  ctx.ellipse(px + 22, py + 26, 7, 3, -0.2, 0, Math.PI * 2);
  ctx.fill();
}

function lawnTile(ctx, x, y, px, py) {
  lawn(ctx, x, y, px, py);
  drawLawnDecor(ctx, x, y, px, py, TILE);
}

const PAINTERS = { '.': lawnTile, '=': path, f: flowers, H: hedge, '~': pond, m: mud, P: pot, c: compost, t: trench, s: slime, w: puddle };

export function drawTile(ctx, b, x, y, px, py) {
  const ch = tileAt(b, x, y);
  (PAINTERS[ch] ?? lawnTile)(ctx, x, y, px, py, b);
}
