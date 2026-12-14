// Gnome art: pointed hat, white beard, coat in the class colour and a tool that makes each class's
// silhouette distinct at a glance: shovel and shield, slingshot, watering can, firefly lantern,
// garden rake and bee smoker.
const SKIN = '#f2c09a';

function tool(ctx, kind, t) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (kind === 'shovel') {
    // round wooden shield on the left, shovel raised on the right
    ctx.fillStyle = '#a0662e';
    ctx.beginPath();
    ctx.arc(-15, 8, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#5a3414';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = '#d9d9d9';
    ctx.beginPath();
    ctx.arc(-15, 8, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#7a4a22';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(14, 18);
    ctx.lineTo(20, -18);
    ctx.stroke();
    ctx.fillStyle = '#c9ced6';
    ctx.strokeStyle = '#4b4f57';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(14, -18);
    ctx.lineTo(27, -16);
    ctx.lineTo(25, -30);
    ctx.quadraticCurveTo(21, -36, 17, -31);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (kind === 'slingshot') {
    ctx.strokeStyle = '#7a4a22';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(17, 12);
    ctx.lineTo(19, -2);
    ctx.lineTo(13, -14);
    ctx.moveTo(19, -2);
    ctx.lineTo(26, -13);
    ctx.stroke();
    ctx.strokeStyle = '#e04a3a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(13, -14);
    ctx.lineTo(8 - t * 2, -6);
    ctx.lineTo(26, -13);
    ctx.stroke();
    ctx.fillStyle = '#8a5a2a';
    ctx.beginPath();
    ctx.ellipse(8, -6, 4, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'can') {
    ctx.fillStyle = '#5bb4e8';
    ctx.strokeStyle = '#1f5f8a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(10, -2, 15, 16, 3);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(24, 2);
    ctx.lineTo(33, -9);
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(17, -3, 6, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = '#9fdcff';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(34 + i * 2, -6 + i * 5, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kind === 'lantern') {
    ctx.strokeStyle = '#5a3414';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(14, 16);
    ctx.lineTo(20, -22);
    ctx.stroke();
    const glow = ctx.createRadialGradient(24, -22, 2, 24, -22, 18);
    glow.addColorStop(0, 'rgba(255,240,120,0.95)');
    glow.addColorStop(1, 'rgba(255,200,60,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(24, -22, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff3a0';
    ctx.strokeStyle = '#6a4a1a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(18, -30, 12, 15, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath();
    ctx.arc(24, -22, 2.5 + Math.sin(t * 6) * 0.8, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'rake') {
    ctx.strokeStyle = '#8a5a2a';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(10, 18);
    ctx.lineTo(24, -30);
    ctx.stroke();
    ctx.strokeStyle = '#5b5f66';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(16, -32);
    ctx.lineTo(33, -27);
    ctx.stroke();
    ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      const rx = 17 + i * 4;
      const ry = -31.5 + i * 1.2;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 1, ry - 7);
      ctx.stroke();
    }
  } else if (kind === 'smoker') {
    ctx.fillStyle = '#b8b0a0';
    ctx.strokeStyle = '#4b4f57';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(11, -6, 12, 18, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#8a5a2a';
    ctx.beginPath();
    ctx.moveTo(13, -6);
    ctx.lineTo(17, -13);
    ctx.lineTo(21, -6);
    ctx.fill();
    ctx.fillStyle = 'rgba(235,230,220,0.85)';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(19 + i * 5, -17 - i * 6 - (t % 1) * 3, 4 + i, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath();
    ctx.ellipse(-14, -8, 4, 2.5, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#222';
    ctx.fillRect(-15, -9, 1.5, 3);
  }
}

export function drawGnome(ctx, unit, cx, cy, size = 60, t = 0) {
  const s = size / 60;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.translate(0, 4);
  // coat
  ctx.fillStyle = unit.coat;
  ctx.strokeStyle = '#1e140a';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-13, 20);
  ctx.quadraticCurveTo(-15, 2, -9, -6);
  ctx.lineTo(9, -6);
  ctx.quadraticCurveTo(15, 2, 13, 20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // belt and boots
  ctx.fillStyle = '#3a2414';
  ctx.fillRect(-13, 9, 26, 4);
  ctx.fillStyle = '#ffcf4a';
  ctx.fillRect(-2.5, 8.5, 5, 5);
  ctx.fillStyle = '#4a2e18';
  ctx.beginPath();
  ctx.ellipse(-7, 21, 6, 3.5, 0, 0, Math.PI * 2);
  ctx.ellipse(7, 21, 6, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();
  // face and beard
  ctx.fillStyle = SKIN;
  ctx.beginPath();
  ctx.arc(0, -10, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fbfaf5';
  ctx.strokeStyle = '#b9b2a4';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-9, -9);
  ctx.quadraticCurveTo(-10, 6, 0, 10);
  ctx.quadraticCurveTo(10, 6, 9, -9);
  ctx.quadraticCurveTo(0, -4, -9, -9);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#e88a7a';
  ctx.beginPath();
  ctx.arc(0, -8, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1e140a';
  ctx.beginPath();
  ctx.arc(-3.5, -12, 1.4, 0, Math.PI * 2);
  ctx.arc(3.5, -12, 1.4, 0, Math.PI * 2);
  ctx.fill();
  // pointed hat with a bent tip
  ctx.fillStyle = unit.hat;
  ctx.strokeStyle = '#1e140a';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-11, -13);
  ctx.quadraticCurveTo(-6, -30, 2, -40);
  ctx.quadraticCurveTo(8, -44, 10, -38);
  ctx.quadraticCurveTo(6, -30, 11, -13);
  ctx.quadraticCurveTo(0, -10, -11, -13);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.beginPath();
  ctx.moveTo(-7, -15);
  ctx.quadraticCurveTo(-3, -28, 2, -36);
  ctx.quadraticCurveTo(-1, -26, -3, -15);
  ctx.fill();
  tool(ctx, unit.tool, t);
  ctx.restore();
}
