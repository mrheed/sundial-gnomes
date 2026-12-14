// Small drawing helpers: rounded panels in wood and parchment, outlined text, bars and pills.
import { PAL, font } from './palette.js';

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function panel(ctx, x, y, w, h, style = 'paper') {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  roundRect(ctx, x + 3, y + 4, w, h, 12);
  ctx.fill();
  if (style === 'wood') {
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, PAL.woodLight);
    g.addColorStop(1, PAL.wood);
    ctx.fillStyle = g;
  } else if (style === 'dark') {
    ctx.fillStyle = 'rgba(40,26,14,0.92)';
  } else {
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, PAL.parchment);
    g.addColorStop(1, PAL.parchmentDark);
    ctx.fillStyle = g;
  }
  roundRect(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = style === 'paper' ? '#9b6b3c' : '#2a1a0c';
  ctx.stroke();
  ctx.restore();
}

export function text(ctx, str, x, y, opts = {}) {
  const { size = 20, color = PAL.ink, align = 'left', weight = 'bold', outline = null, baseline = 'alphabetic', maxWidth } = opts;
  ctx.save();
  ctx.font = font(size, weight);
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  if (outline) {
    ctx.lineJoin = 'round';
    ctx.lineWidth = opts.outlineWidth ?? Math.max(3, size / 5);
    ctx.strokeStyle = outline;
    ctx.strokeText(str, x, y, maxWidth);
  }
  ctx.fillStyle = color;
  ctx.fillText(str, x, y, maxWidth);
  ctx.restore();
}

export function textWidth(ctx, str, size = 20, weight = 'bold') {
  ctx.save();
  ctx.font = font(size, weight);
  const w = ctx.measureText(str).width;
  ctx.restore();
  return w;
}

export function pill(ctx, str, x, y, bg, fg = '#fff', size = 16) {
  const w = textWidth(ctx, str, size) + 14;
  const h = size + 8;
  ctx.save();
  ctx.fillStyle = bg;
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(0,0,0,0.45)';
  ctx.stroke();
  ctx.restore();
  text(ctx, str, x + 7, y + h / 2 + 1, { size, color: fg, baseline: 'middle' });
  return w;
}

export function bar(ctx, x, y, w, h, frac, color, back = 'rgba(0,0,0,0.45)') {
  ctx.save();
  ctx.fillStyle = back;
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.fill();
  if (frac > 0) {
    ctx.fillStyle = color;
    roundRect(ctx, x, y, Math.max(h, w * Math.min(1, frac)), h, h / 2);
    ctx.fill();
  }
  ctx.restore();
}

export function wrapText(ctx, str, maxWidth, size = 18) {
  const words = str.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (textWidth(ctx, test, size, 'bold') > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

// A five-pointed star drawn as a path (no font glyph needed), for ratings and the MVP badge.
export function star(ctx, cx, cy, r, fill, stroke = 'rgba(60,30,0,0.8)') {
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    const x = cx + Math.cos(a) * rr;
    const y = cy + Math.sin(a) * rr;
    if (i) ctx.lineTo(x, y);
    else ctx.moveTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = Math.max(1.5, r / 7);
  ctx.strokeStyle = stroke;
  ctx.stroke();
  ctx.restore();
}
