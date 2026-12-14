// The end of a map: VICTORY or NIGHTFALL, the stars and the rules behind them, the combos landed,
// the medals, each gnome's tally, and for a loss the reason and what would have saved the day.
import { SCREEN_W, SCREEN_H, clockText, FACTION } from '../core/constants.js';
import { PAL } from '../render/palette.js';
import { text, panel, roundRect, star, wrapText } from '../render/draw.js';
import { starRules } from '../rules/victory.js';
import { drawGnome } from '../render/gnomeArt.js';
import { addButton } from '../hud/buttons.js';
import { MISSIONS } from '../data/missions.js';
import { drawMedals } from '../hud/medalBadges.js';
import { drawConfetti, drawNightSky } from '../render/celebration.js';
import { drawSundialChart } from '../hud/sundialChart.js';

function backdrop(ctx, won, t) {
  const g = ctx.createLinearGradient(0, 0, 0, SCREEN_H);
  g.addColorStop(0, won ? '#ffcf7a' : '#2a1a4a');
  g.addColorStop(1, won ? '#7ab04a' : '#140c22');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  if (won) drawConfetti(ctx, t);
  else drawNightSky(ctx, t);
}

export function drawEndScreen(ctx, game, t, actions) {
  const b = game.battle;
  const won = b.result?.won;
  backdrop(ctx, won, t);
  const squad = b.units.filter((u) => u.faction === FACTION.GNOME);
  squad.forEach((u, i) => {
    const left = i % 2 === 0;
    const k = Math.floor(i / 2);
    const x = left ? 130 + k * 70 : SCREEN_W - 130 - k * 70;
    const hop = won && u.alive ? Math.abs(Math.sin(t * 5 + i)) * 14 : 0;
    ctx.save();
    if (!u.alive || !won) ctx.globalAlpha = 0.55;
    drawGnome(ctx, u, x, 74 - hop, 76, t);
    ctx.restore();
  });
  text(ctx, won ? 'VICTORY!' : 'NIGHTFALL', SCREEN_W / 2, 80, { size: 68, color: won ? PAL.gold : '#c9a0ff', align: 'center', outline: '#1e140a', outlineWidth: 12 });
  text(ctx, `${b.mission.name} · ended ${clockText(b.clock)} · dusk ${clockText(b.dusk)}`, SCREEN_W / 2, 118, { size: 22, color: '#fff', align: 'center', outline: '#1e140a' });

  // why, and the stars
  panel(ctx, 40, 136, 560, 214, 'paper');
  text(ctx, won ? 'WHY YOU WON' : 'WHY YOU LOST', 64, 168, { size: 22, color: won ? '#2f6a2a' : '#a8261a' });
  text(ctx, b.result?.reason ?? '', 64, 198, { size: 19, color: PAL.ink, maxWidth: 516 });
  if (!won && b.result?.tip) wrapText(ctx, `What saves it: ${b.result.tip}`, 516, 15).slice(0, 3).forEach((l, i) => text(ctx, l, 64, 222 + i * 18, { size: 15, color: '#6a3a1a' }));
  starRules(b).forEach((r, i) => {
    const sy = won ? 254 + i * 32 : 284 + i * 22;
    star(ctx, 82, sy, won ? 13 : 9, r.ok ? '#ffcf4a' : 'rgba(120,100,80,0.3)');
    text(ctx, r.text, 106, sy + 6, { size: won ? 19 : 16, color: r.ok ? PAL.ink : '#8a7a6a' });
  });

  // combos and the clock
  panel(ctx, 620, 136, 620, 214, 'paper');
  text(ctx, 'COMBOS & THE SUNDIAL', 644, 168, { size: 22, color: '#9b4a1a' });
  const c = b.combos;
  [['CONDUCT x2', c.conduct, '#2a8ad8'], ['PINCER x1.5', c.pincer, '#c08a10'], ['DROWNED', c.drown, '#1a6ab8'], ['BUMPS', c.bump, '#c0602a']].forEach(([label, n, col], i) => {
    text(ctx, String(n), 660 + i * 148, 226, { size: 44, color: col });
    text(ctx, label, 660 + i * 148, 250, { size: 15, color: '#4a3420' });
  });
  const misses = b.units.filter((u) => u.faction === FACTION.GNOME).reduce((s, u) => s + u.stats.misses, 0);
  text(ctx, `Turns ${b.turnCount} · daylight used ${b.clock - b.start} min · ${Math.max(0, b.dusk - b.clock)} min to spare`, 644, 290, { size: 18, color: PAL.ink, maxWidth: 580 });
  const lastMiss = b.misses.filter((m) => b.units.some((u) => u.name === m.by && u.faction === FACTION.GNOME)).slice(-1)[0];
  text(ctx, lastMiss ? `Gnome misses ${misses} · last: ${lastMiss.by} at ${lastMiss.chance}%: ${lastMiss.reason}` : `Gnome misses ${misses}`, 644, 322, { size: 15, color: '#6a3a1a', maxWidth: 580 });

  // medals
  panel(ctx, 40, 362, 1200, 104, 'paper');
  drawMedals(ctx, b, 56, 372, 1168);

  // the garden guard's tallies
  panel(ctx, 40, 478, 1200, 196, 'paper');
  text(ctx, 'THE GARDEN GUARD', 64, 506, { size: 20, color: PAL.gnomeDark });
  ['Dealt', 'Heal', 'KOs', 'Miss', 'Min'].forEach((h, i) => text(ctx, h, 300 + i * 62, 506, { size: 15, color: '#6a4a2a' }));
  text(ctx, 'THE DAY ON THE SUNDIAL (bars = turns, grey = waited)', 640, 506, { size: 15, color: '#6a4a2a' });
  drawSundialChart(ctx, b, 640, 520, 580, 140);
  const gnomes = b.units.filter((u) => u.faction === FACTION.GNOME);
  const mvp = gnomes.reduce((m, u) => (u.stats.dealt + u.stats.healed > m.stats.dealt + m.stats.healed ? u : m), gnomes[0]);
  gnomes.forEach((u, i) => {
    const y = 532 + i * 24;
    drawGnome(ctx, u, 78, y - 4, 24, t);
    text(ctx, `${u.name}${u.alive ? '' : ' (down)'}`, 100, y + 2, { size: 17, color: u.alive ? PAL.ink : '#a8261a' });
    if (u === mvp) {
      star(ctx, 232, y - 4, 9, '#ffcf4a');
      text(ctx, 'MVP', 245, y + 2, { size: 14, color: '#b8741a' });
    }
    const s = u.stats;
    [s.dealt, s.healed, s.kills, s.misses, s.minutes].forEach((v, k) => text(ctx, String(v), 300 + k * 62, y + 2, { size: 17, color: PAL.ink }));
  });

  const next = won && !b.skirmish && b.missionIndex + 1 < MISSIONS.length;
  const buttons = [[won ? 'REPLAY' : 'RETRY', actions.retry], [b.skirmish ? 'NEW GARDEN' : 'GARDENS', b.skirmish ? () => actions.skirmish() : actions.missions]];
  if (next) buttons.push(['NEXT GARDEN', actions.next]);
  buttons.forEach(([label, fn], i) => {
    const bx = SCREEN_W / 2 - (buttons.length * 230) / 2 + i * 230;
    ctx.save();
    ctx.fillStyle = i === buttons.length - 1 ? '#c8372d' : '#6a4426';
    roundRect(ctx, bx, 690, 210, 54, 12);
    ctx.fill();
    ctx.strokeStyle = '#1e140a';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
    text(ctx, label, bx + 105, 725, { size: 22, color: '#fff', align: 'center' });
    addButton(`end${i}`, bx, 690, 210, 54, fn);
  });
  text(ctx, `Press any key: ${b.skirmish ? 'new garden' : next ? 'next garden' : won ? 'garden map' : 'retry'}`, SCREEN_W / 2, 776, { size: 18, color: '#fff', align: 'center', outline: '#1e140a' });
}
