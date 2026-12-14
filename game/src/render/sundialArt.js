// The garden sundial ornament: a stone plinth, the dial face with hour marks and the gnomon whose
// shadow swings with the time. Shown on the title and mission screens.
export function drawSundial(ctx, x, y, s = 1, t = 0, hour = null) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#8a8478';
  ctx.strokeStyle = '#3a3428';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-26, 70);
  ctx.lineTo(-18, 10);
  ctx.lineTo(18, 10);
  ctx.lineTo(26, 70);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#c9c2b0';
  ctx.beginPath();
  ctx.ellipse(0, 6, 70, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#5a5244';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 12; i++) {
    const a = Math.PI + (i / 12) * Math.PI;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 50, 6 + Math.sin(a) * 18);
    ctx.lineTo(Math.cos(a) * 62, 6 + Math.sin(a) * 22);
    ctx.stroke();
  }
  const h = hour ?? (Math.sin(t * 0.2) * 0.5 + 0.5);
  const a = Math.PI + h * Math.PI;
  ctx.strokeStyle = 'rgba(40,30,20,0.55)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, 6);
  ctx.lineTo(Math.cos(a) * 58, 6 + Math.sin(a) * 21);
  ctx.stroke();
  ctx.fillStyle = '#6a5a3a';
  ctx.strokeStyle = '#2a2418';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-4, 6);
  ctx.lineTo(0, -34);
  ctx.lineTo(4, 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}
