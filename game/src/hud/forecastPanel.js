// The forecast: before you commit, the hit chance with each factor, the damage sum with its
// multipliers, and the result: HP left, KO, DROWNS or the push's bump.
import { PAL } from '../render/palette.js';
import { panel, text, pill, wrapText } from '../render/draw.js';


function sumLine(parts) {
  return parts.map((p, i) => (i === 0 ? `${p.label} ${p.v}` : `${p.label} ${p.v > 0 ? '+' : ''}${p.v}`)).join(' · ');
}

export function drawForecastPanel(ctx, b, view, x, y, w, h) {
  panel(ctx, x, y, w, h, 'paper');
  text(ctx, 'FORECAST', x + 16, y + 28, { size: 18, color: '#9b4a1a' });
  const fc = view?.forecast;
  if (!fc || !fc.rows.length) {
    let tip = 'Pests are planning. Watch the red arrow: it shows who they will hit and when.';
    if (view?.mode === 'aim') tip = `${view.ability.desc} Hover a marked target to see the odds.`;
    else if (view) tip = 'Blue tiles: where you can walk. The arrow shows the minutes the walk costs. Then pick an action (1-3).';
    wrapText(ctx, tip, w - 32, 18).slice(0, 5).forEach((line, i) => text(ctx, line, x + 16, y + 60 + i * 24, { size: 18, color: PAL.ink }));
    return;
  }
  const row = fc.rows.find((r) => r.foe) ?? fc.rows[0];
  text(ctx, `${fc.ability.name} → ${row.unit.name}`, x + 120, y + 28, { size: 17, color: PAL.ink, maxWidth: w - 135 });
  if (row.foe) {
    text(ctx, `${row.hit}%`, x + 16, y + 70, { size: 42, color: row.hit >= 70 ? '#2f8a2a' : row.hit >= 45 ? '#b8741a' : '#c0302a' });
    text(ctx, 'TO HIT', x + 18, y + 88, { size: 14, color: '#6a4a2a' });
    text(ctx, `-${row.dmg}`, x + 158, y + 70, { size: 42, color: '#c0302a' });
    text(ctx, 'DAMAGE', x + 160, y + 88, { size: 14, color: '#6a4a2a' });
    const res = row.slide?.drown ? 'DROWNS' : row.kill ? 'KO!' : `${row.unit.hp}→${row.hpAfter}`;
    text(ctx, res, x + w - 16, y + 66, { size: row.kill ? 34 : 28, color: row.kill ? '#c0302a' : PAL.ink, align: 'right' });
    text(ctx, row.kill ? 'if it hits' : 'HP after', x + w - 16, y + 88, { size: 14, color: '#6a4a2a', align: 'right' });
    const mult = row.mults.map((m) => ` × ${m.label} ${m.v}`).join('');
    text(ctx, `Hit: ${sumLine(row.hitParts)}`, x + 16, y + 110, { size: 15, color: '#4a3420', maxWidth: w - 32 });
    text(ctx, `Dmg: ${sumLine(row.dmgParts)}${mult}`, x + 16, y + 130, { size: 15, color: '#4a3420', maxWidth: w - 32 });
    let px = x + 16;
    for (const tag of row.tags.slice(0, 4)) {
      const color = tag.startsWith('CONDUCT') ? '#2a8ad8' : tag.startsWith('PINCER') ? '#c08a10' : tag === 'DROWNS' ? '#1a6ab8' : tag.startsWith('BUMP') ? '#c0602a' : '#6a5a3a';
      px += pill(ctx, tag, px, y + h - 28, color, '#fff', 14) + 6;
    }
    const others = fc.rows.length - 1;
    if (others > 0) text(ctx, `+${others} more in the splash`, x + w - 16, y + h - 12, { size: 15, color: '#6a4a2a', align: 'right' });
  } else {
    text(ctx, row.heal ? `+${row.heal} HP` : 'Applies to allies', x + 16, y + 80, { size: 36, color: '#2f8a2a' });
    text(ctx, fc.rows.map((r) => r.unit.name).join(', '), x + 16, y + 112, { size: 17, color: PAL.ink, maxWidth: w - 32 });
    wrapText(ctx, fc.ability.desc, w - 32, 16).slice(0, 2).forEach((l, i) => text(ctx, l, x + 16, y + 140 + i * 20, { size: 16, color: '#4a3420' }));
  }
}
