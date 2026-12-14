// Little garden details scattered on open lawn by a fixed hash, so every map feels tended:
// daisies, clover, pebbles and the odd mushroom. Pure decoration; rules never see it.
export function decorHash(x, y, k) {
  let h = (x * 73856093) ^ (y * 19349663) ^ (k * 83492791);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function daisy(ctx, x, y) {
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * 3, y + Math.sin(a) * 3, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#ffd23f';
  ctx.beginPath();
  ctx.arc(x, y, 1.8, 0, Math.PI * 2);
  ctx.fill();
}

function clover(ctx, x, y) {
  ctx.fillStyle = '#5e9a36';
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * 2.6, y + Math.sin(a) * 2.6, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

function pebble(ctx, x, y) {
  ctx.fillStyle = '#b9b2a0';
  ctx.beginPath();
  ctx.ellipse(x, y, 4, 3, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.beginPath();
  ctx.arc(x - 1, y - 1, 1.2, 0, Math.PI * 2);
  ctx.fill();
}

function mushroom(ctx, x, y) {
  ctx.fillStyle = '#f2e6d0';
  ctx.fillRect(x - 1.5, y, 3, 5);
  ctx.fillStyle = '#d8402e';
  ctx.beginPath();
  ctx.arc(x, y, 5, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(x - 2, y - 2, 1, 0, Math.PI * 2);
  ctx.arc(x + 2, y - 3, 1, 0, Math.PI * 2);
  ctx.fill();
}

const PIECES = [daisy, daisy, clover, pebble, daisy, clover, mushroom];

export function drawLawnDecor(ctx, x, y, px, py, tile) {
  const n = decorHash(x, y, 1) > 0.55 ? (decorHash(x, y, 2) > 0.7 ? 2 : 1) : 0;
  for (let i = 0; i < n; i++) {
    const piece = PIECES[Math.floor(decorHash(x, y, 10 + i) * PIECES.length)];
    piece(ctx, px + 10 + decorHash(x, y, 20 + i) * (tile - 20), py + 10 + decorHash(x, y, 30 + i) * (tile - 20));
  }
}
