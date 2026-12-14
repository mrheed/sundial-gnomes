// The end of a map: VICTORY or NIGHTFALL, the stars and the rules behind them, each gnome's tally,
// the combos landed, and for a loss the reason and what would have saved the day.
import { SCREEN_W, SCREEN_H, clockText, FACTION } from '../core/constants.js';
import { PAL } from '../render/palette.js';
import { text, panel, roundRect, star } from '../render/draw.js';
import { starRules } from '../rules/victory.js';
import { drawGnome } from '../render/gnomeArt.js';
import { addButton } from '../hud/buttons.js';
import { MISSIONS } from '../data/missions.js';

export function drawEndScreen(ctx, game, t, actions) {
  const b = game.battle;
  const won = b.result?.won;
  const g = ctx.createLinearGradient(0, 0, 0, SCREEN_H);
  g.addColorStop(0, won ? '#ffcf7a' : '#2a1a4a');
  g.addColorStop(1, won ? '#7ab04a' : '#140c22');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  if (won) {
    for (let i = 0; i < 70; i++) {
      const x = (i * 197 + t * 40 * (1 + (i % 3))) % SCREEN_W;
      const y = (i * 89 + t * 120 * (1 + (i % 4) * 0.3)) % SCREEN_H;
      ctx.fillStyle = ['#ff4f6d', '#ffd23f', '#4fc3ff', '#7dff8a'][i % 4];
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(t * 3 + i);
      ctx.fillRect(-5, -3, 10, 6);
      ctx.restore();
    }
  } else {
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = 'rgba(255,255,220,0.8)';
      ctx.fillRect((i * 263) % SCREEN_W, (i * 71) % 300, 2, 2);
    }
  }
  text(ctx, won ? 'VICTORY!' : 'NIGHTFALL', SCREEN_W / 2, 92, { size: 72, color: won ? PAL.gold : '#c9a0ff', align: 'center', outline: '#1e140a', outlineWidth: 12 });
  text(ctx, `${b.mission.name} · ended ${clockText(b.clock)} · dusk ${clockText(b.dusk)}`, SCREEN_W / 2, 132, { size: 22, color: '#fff', align: 'center', outline: '#1e140a' });

  panel(ctx, 60, 156, 520, 250, 'paper');
  text(ctx, won ? 'WHY YOU WON' : 'WHY YOU LOST', 84, 190, { size: 22, color: won ? '#2f6a2a' : '#a8261a' });
  text(ctx, b.result?.reason ?? '', 84, 222, { size: 19, color: PAL.ink, maxWidth: 480 });
  if (!won && b.result?.tip) text(ctx, `Try: ${b.result.tip}`, 84, 250, { size: 16, color: '#6a3a1a', maxWidth: 480 });
  starRules(b).forEach((r, i) => {
    star(ctx, 100, 286 + i * 34, 14, r.ok ? '#ffcf4a' : 'rgba(120,100,80,0.3)');
    text(ctx, r.text, 124, 292 + i * 34, { size: 20, color: r.ok ? PAL.ink : '#8a7a6a' });
  });

  panel(ctx, 600, 156, 620, 250, 'paper');
  text(ctx, 'COMBOS & CLOCK', 624, 190, { size: 22, color: '#9b4a1a' });
  const c = b.combos;
  const items = [['CONDUCT x2', c.conduct, '#2a8ad8'], ['PINCER x1.5', c.pincer, '#c08a10'], ['DROWNED', c.drown, '#1a6ab8'], ['BUMPS', c.bump, '#c0602a']];
  items.forEach(([label, n, col], i) => {
    text(ctx, String(n), 640 + i * 148, 250, { size: 44, color: col });
    text(ctx, label, 640 + i * 148, 276, { size: 15, color: '#4a3420' });
  });
  const misses = b.units.filter((u) => u.faction === FACTION.GNOME).reduce((s, u) => s + u.stats.misses, 0);
  text(ctx, `Turns ${b.turnCount} · Daylight used ${b.clock - b.start} min · Gnome misses ${misses}`, 624, 322, { size: 18, color: PAL.ink, maxWidth: 580 });
  const lastMiss = b.misses.filter((m) => m.by && b.units.some((u) => u.name === m.by && u.faction === FACTION.GNOME)).slice(-1)[0];
  if (lastMiss) text(ctx, `Last miss: ${lastMiss.by} at ${lastMiss.chance}%: ${lastMiss.reason}`, 624, 352, { size: 15, color: '#6a3a1a', maxWidth: 580 });

  panel(ctx, 60, 424, 1160, 236, 'paper');
  text(ctx, 'THE GARDEN GUARD', 84, 456, { size: 22, color: PAL.gnomeDark });
  const heads = ['', 'Dealt', 'Healed', 'KOs', 'Hits', 'Misses', 'Minutes'];
  heads.forEach((h, i) => text(ctx, h, 230 + i * 130, 456, { size: 16, color: '#6a4a2a' }));
  const gnomes = b.units.filter((u) => u.faction === FACTION.GNOME);
  const mvp = gnomes.reduce((m, u) => (u.stats.dealt + u.stats.healed > m.stats.dealt + m.stats.healed ? u : m), gnomes[0]);
  gnomes.forEach((u, i) => {
    const y = 484 + i * 29;
    drawGnome(ctx, u, 100, y + 2, 28, t);
    text(ctx, `${u.name}${u.alive ? '' : ' (down)'}`, 124, y + 8, { size: 17, color: u.alive ? PAL.ink : '#a8261a' });
    if (u === mvp) { star(ctx, 252, y + 2, 10, '#ffcf4a'); text(ctx, 'MVP', 266, y + 8, { size: 15, color: '#b8741a' }); }
    const s = u.stats;
    [s.dealt, s.healed, s.kills, s.hits, s.misses, s.minutes].forEach((v, k) => text(ctx, String(v), 360 + k * 130, y + 8, { size: 17, color: PAL.ink }));
  });

  const next = won && b.missionIndex + 1 < MISSIONS.length;
  const buttons = [[won ? 'REPLAY' : 'RETRY', actions.retry], ['GARDENS', actions.missions]];
  if (next) buttons.push(['NEXT GARDEN', actions.next]);
  buttons.forEach(([label, fn], i) => {
    const bx = SCREEN_W / 2 - (buttons.length * 230) / 2 + i * 230;
    ctx.save();
    ctx.fillStyle = i === buttons.length - 1 ? '#c8372d' : '#6a4426';
    roundRect(ctx, bx, 680, 210, 56, 12);
    ctx.fill();
    ctx.strokeStyle = '#1e140a';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
    text(ctx, label, bx + 105, 716, { size: 22, color: '#fff', align: 'center' });
    addButton(`end${i}`, bx, 680, 210, 56, fn);
  });
  text(ctx, 'Press any key: ' + (next ? 'next garden' : won ? 'garden map' : 'retry'), SCREEN_W / 2, 772, { size: 18, color: '#fff', align: 'center', outline: '#1e140a' });
}
