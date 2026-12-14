// Little icons for garden events on the sundial: a rain cloud, a sprinkler, shears, a compost heap
// and a red alarm for reinforcements.
export function drawEventIcon(ctx, kind, x, y, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#1e140a';
  if (kind === 'rain') {
    ctx.fillStyle = '#dfe8f0';
    ctx.beginPath();
    ctx.arc(-6, -2, 7, 0, Math.PI * 2);
    ctx.arc(4, -5, 9, 0, Math.PI * 2);
    ctx.arc(10, 0, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#4aa8ff';
    ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-6 + i * 7, 8);
      ctx.lineTo(-9 + i * 7, 15);
      ctx.stroke();
    }
  } else if (kind === 'sprinkler') {
    ctx.fillStyle = '#4aa8ff';
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI * 0.9 + i * 0.45;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 11, 6 + Math.sin(a) * 11, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#8a8a8a';
    ctx.fillRect(-3, 2, 6, 12);
  } else if (kind === 'trim') {
    ctx.strokeStyle = '#c9ced6';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-10, -10);
    ctx.lineTo(8, 8);
    ctx.moveTo(10, -10);
    ctx.lineTo(-8, 8);
    ctx.stroke();
    ctx.fillStyle = '#c8372d';
    ctx.beginPath();
    ctx.arc(-9, 10, 4, 0, Math.PI * 2);
    ctx.arc(9, 10, 4, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'compost') {
    ctx.fillStyle = '#4b3420';
    ctx.beginPath();
    ctx.ellipse(0, 6, 14, 9, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#8bb04a';
    ctx.fillRect(-6, -1, 5, 3);
    ctx.fillStyle = '#e8d27a';
    ctx.fillRect(3, 1, 5, 3);
  } else {
    ctx.fillStyle = '#ff5a46';
    ctx.beginPath();
    ctx.moveTo(0, -13);
    ctx.lineTo(13, 10);
    ctx.lineTo(-13, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.fillRect(-1.5, -5, 3, 9);
    ctx.fillRect(-1.5, 6, 3, 3);
  }
  ctx.restore();
}
