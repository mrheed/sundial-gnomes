// Draws the medal row on the end screen: a round gold badge for each medal earned, grey if not.
import { text } from '../render/draw.js';
import { star } from '../render/draw.js';
import { earnedMedals } from '../data/medals.js';

export function drawMedals(ctx, b, x, y, w) {
  const medals = earnedMedals(b);
  const step = w / medals.length;
  medals.forEach((m, i) => {
    const cx = x + step * i + step / 2;
    ctx.save();
    ctx.fillStyle = m.ok ? '#e8a82a' : 'rgba(120,100,80,0.25)';
    ctx.beginPath();
    ctx.arc(cx, y + 22, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = m.ok ? '#7a4a0a' : 'rgba(80,60,40,0.4)';
    ctx.stroke();
    ctx.restore();
    star(ctx, cx, y + 23, 12, m.ok ? '#fff6c0' : 'rgba(255,255,255,0.4)');
    text(ctx, m.name, cx, y + 62, { size: 15, color: m.ok ? '#3a2410' : '#8a7a6a', align: 'center' });
    text(ctx, m.note, cx, y + 80, { size: 12, color: m.ok ? '#6a4a2a' : '#a09080', align: 'center', maxWidth: step - 8 });
  });
}
