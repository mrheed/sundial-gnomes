// Pest art for the Mulch Horde: each kind a different shape so the board reads at a glance:
// long slug, spiral snail, horned beetle, clawed mole, black crow, aphid trio, striped wasp,
// squat toad and the crowned grub queen.
const OUT = '#1e140a';

function eyes(ctx, pts, r = 2.6) {
  for (const [x, y] of pts) {
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.arc(x + 0.6, y + 0.4, r * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function slug(ctx, t) {
  const w = Math.sin(t * 3) * 1.5;
  ctx.fillStyle = '#c9b84a';
  ctx.strokeStyle = OUT;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-24, 14);
  ctx.quadraticCurveTo(-20, -2 + w, 0, -2);
  ctx.quadraticCurveTo(16, -6, 18, -10);
  ctx.quadraticCurveTo(26, 2, 22, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(120,100,20,0.6)';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(-14 + i * 8, 7, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(16, -8);
  ctx.lineTo(13, -20);
  ctx.moveTo(20, -8);
  ctx.lineTo(23, -20);
  ctx.stroke();
  eyes(ctx, [[13, -21], [23, -21]], 3);
}

function snail(ctx) {
  ctx.fillStyle = '#d9c38a';
  ctx.strokeStyle = OUT;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-24, 16);
  ctx.lineTo(22, 16);
  ctx.quadraticCurveTo(26, 4, 18, 0);
  ctx.lineTo(-20, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#b4622d';
  ctx.beginPath();
  ctx.arc(-4, 0, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#6a3214';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 5; a += 0.2) {
    const r = 2 + a * 0.85;
    const x = -4 + Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (a === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.strokeStyle = OUT;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(18, 2);
  ctx.lineTo(20, -12);
  ctx.moveTo(22, 4);
  ctx.lineTo(27, -9);
  ctx.stroke();
  eyes(ctx, [[20, -13], [27, -10]], 2.6);
}

function beetle(ctx) {
  ctx.strokeStyle = OUT;
  ctx.lineWidth = 2.5;
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(s * 10, -4 + i * 9);
      ctx.lineTo(s * 22, -8 + i * 11);
      ctx.stroke();
    }
  }
  ctx.fillStyle = '#2f5a8a';
  ctx.beginPath();
  ctx.ellipse(0, 6, 15, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(120,220,200,0.45)';
  ctx.beginPath();
  ctx.ellipse(-5, 0, 4, 10, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = OUT;
  ctx.beginPath();
  ctx.moveTo(0, -10);
  ctx.lineTo(0, 22);
  ctx.stroke();
  ctx.fillStyle = '#1e2e44';
  ctx.beginPath();
  ctx.arc(0, -14, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#d8d0b8';
  ctx.beginPath();
  ctx.moveTo(-3, -19);
  ctx.quadraticCurveTo(0, -36, 7, -33);
  ctx.quadraticCurveTo(3, -26, 3, -19);
  ctx.fill();
  ctx.stroke();
  eyes(ctx, [[-4, -14], [4, -14]], 2);
}

function mole(ctx) {
  ctx.fillStyle = '#4a4048';
  ctx.strokeStyle = OUT;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(0, 4, 18, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#7a5a3a';
  ctx.beginPath();
  ctx.ellipse(0, 18, 22, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f4a0a8';
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(s * 17, 8, 7, 6, s * 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(0, -4, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.arc(-7, -9, 1.8, 0, Math.PI * 2);
  ctx.arc(7, -9, 1.8, 0, Math.PI * 2);
  ctx.fill();
}

function crow(ctx, t) {
  const flap = Math.sin(t * 8) * 6;
  ctx.fillStyle = '#1c1c26';
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-4, 0);
  ctx.lineTo(-28, -10 - flap);
  ctx.lineTo(-16, 6);
  ctx.closePath();
  ctx.moveTo(4, 0);
  ctx.lineTo(28, -10 - flap);
  ctx.lineTo(16, 6);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, 4, 11, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -12, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffb02e';
  ctx.beginPath();
  ctx.moveTo(-3, -9);
  ctx.lineTo(0, 0);
  ctx.lineTo(3, -9);
  ctx.fill();
  ctx.fillStyle = '#ffde5a';
  ctx.beginPath();
  ctx.arc(-3.5, -14, 2, 0, Math.PI * 2);
  ctx.arc(3.5, -14, 2, 0, Math.PI * 2);
  ctx.fill();
}

function aphid(ctx) {
  for (const [x, y, r] of [[-11, 8, 8], [10, 10, 8], [0, -6, 9]]) {
    ctx.fillStyle = '#8fdc4a';
    ctx.strokeStyle = OUT;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 2, y - r * 0.7);
    ctx.lineTo(x - 5, y - r - 4);
    ctx.moveTo(x + 2, y - r * 0.7);
    ctx.lineTo(x + 5, y - r - 4);
    ctx.stroke();
    eyes(ctx, [[x - 3, y - 1], [x + 3, y - 1]], 1.8);
  }
}

function wasp(ctx, t) {
  ctx.fillStyle = 'rgba(220,240,255,0.75)';
  ctx.strokeStyle = 'rgba(40,40,60,0.8)';
  ctx.lineWidth = 1.5;
  const f = Math.sin(t * 20) * 3;
  ctx.beginPath();
  ctx.ellipse(-10, -10 - f, 12, 6, -0.5, 0, Math.PI * 2);
  ctx.ellipse(10, -10 - f, 12, 6, 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(0, 8, 9, 15, 0, 0, Math.PI * 2);
  ctx.clip();
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i % 2 ? '#1a1a1a' : '#ffd21f';
    ctx.fillRect(-10, -8 + i * 7, 20, 7);
  }
  ctx.restore();
  ctx.strokeStyle = OUT;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(0, 8, 9, 15, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath();
  ctx.moveTo(-2, 22);
  ctx.lineTo(0, 30);
  ctx.lineTo(2, 22);
  ctx.fill();
  ctx.fillStyle = '#ffd21f';
  ctx.beginPath();
  ctx.arc(0, -10, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  eyes(ctx, [[-3, -11], [3, -11]], 2.2);
}

function toad(ctx) {
  ctx.fillStyle = '#6f8a3a';
  ctx.strokeStyle = OUT;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(0, 6, 22, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#a7b86a';
  ctx.beginPath();
  ctx.ellipse(0, 12, 13, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4d6a24';
  for (const [x, y] of [[-12, 0], [10, -2], [-4, -4], [14, 6]]) {
    ctx.beginPath();
    ctx.arc(x, y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#6f8a3a';
  ctx.beginPath();
  ctx.arc(-10, -9, 7, 0, Math.PI * 2);
  ctx.arc(10, -9, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffd23f';
  ctx.beginPath();
  ctx.arc(-10, -10, 4.5, 0, Math.PI * 2);
  ctx.arc(10, -10, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#111';
  ctx.fillRect(-13, -11, 6, 2);
  ctx.fillRect(7, -11, 6, 2);
}

function queen(ctx, t) {
  const pulse = Math.sin(t * 2) * 1.5;
  ctx.strokeStyle = OUT;
  ctx.lineWidth = 2.5;
  for (let i = 3; i >= 0; i--) {
    ctx.fillStyle = i % 2 ? '#efe2c2' : '#e2d0a6';
    ctx.beginPath();
    ctx.ellipse(-14 + i * 9, 10 - i * 3, 13 + pulse * 0.3, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = '#d9c08a';
  ctx.beginPath();
  ctx.arc(16, -10, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#7a1a2a';
  ctx.beginPath();
  ctx.ellipse(22, -6, 5, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();
  eyes(ctx, [[12, -13], [20, -15]], 2.6);
  ctx.fillStyle = '#ffcf4a';
  ctx.strokeStyle = '#7a4a0a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(8, -19);
  ctx.lineTo(9, -31);
  ctx.lineTo(13, -24);
  ctx.lineTo(17, -33);
  ctx.lineTo(20, -24);
  ctx.lineTo(25, -31);
  ctx.lineTo(24, -18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ff4f6d';
  ctx.beginPath();
  ctx.arc(17, -26, 2.2, 0, Math.PI * 2);
  ctx.fill();
}

const PAINTERS = { slug, snail, beetle, mole, crow, aphid, wasp, toad, queen };

export function drawPest(ctx, unit, cx, cy, size = 60, t = 0) {
  const s = (size / 60) * (unit.boss ? 1.18 : 1);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.translate(0, 3);
  (PAINTERS[unit.kind] ?? slug)(ctx, t);
  ctx.restore();
}
