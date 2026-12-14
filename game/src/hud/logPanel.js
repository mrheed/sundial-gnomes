// The battle log (L key): the latest lines, each stamped with the sundial time it happened.
import { PAL } from '../render/palette.js';
import { panel, text } from '../render/draw.js';

const TONE = { gnome: '#1f5f8a', pest: '#a8261a', miss: '#9b6a10', kill: '#c0302a', heal: '#2f8a2a', time: '#7a5a3a', plain: PAL.ink };

export function drawLogPanel(ctx, b, x, y, w, h) {
  panel(ctx, x, y, w, h, 'paper');
  text(ctx, 'BATTLE LOG', x + 16, y + 28, { size: 18, color: '#9b4a1a' });
  const rows = Math.floor((h - 44) / 21);
  b.log.slice(-rows).forEach((l, i) => {
    text(ctx, `${l.at}`, x + 16, y + 54 + i * 21, { size: 14, color: '#8a6a4a' });
    text(ctx, l.text, x + 64, y + 54 + i * 21, { size: 14, color: TONE[l.tone] ?? PAL.ink, maxWidth: w - 76 });
  });
}
