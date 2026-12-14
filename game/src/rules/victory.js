// How a map ends: every pest gone is a win; every gnome down, or dusk reached with pests still in
// the beds, is a loss. Stars reward a clean, quick win.
import { FACTION } from '../core/constants.js';

export function checkOutcome(b) {
  const gnomes = b.units.filter((u) => u.alive && u.faction === FACTION.GNOME);
  const pests = b.units.filter((u) => u.alive && u.faction === FACTION.PEST);
  if (!pests.length) return { won: true, reason: 'Every pest is out of the garden.' };
  if (!gnomes.length) return { won: false, reason: 'All gnomes were knocked over.', tip: 'Stand in tulips or trenches and let the Tender heal before you push.' };
  if (b.clock >= b.dusk) return { won: false, reason: `Dusk fell at the sundial with ${pests.length} pest${pests.length > 1 ? 's' : ''} left.`, tip: duskTip(b) };
  return null;
}

// A dusk loss names where the daylight went, from the battle's own tallies.
function duskTip(b) {
  const gnomes = b.units.filter((u) => u.faction === FACTION.GNOME);
  const waits = gnomes.reduce((s, u) => s + u.stats.waits, 0);
  const waitMin = gnomes.reduce((s, u) => s + u.stats.waitMinutes, 0);
  const walk = gnomes.reduce((s, u) => s + u.stats.walked, 0);
  const parts = [];
  if (waits) parts.push(`${waits} turns without an action cost ${waitMin} min`);
  parts.push(`walking cost ${walk} min (path stones are 2 min a step)`);
  return `${parts.join('; ')}. Strike with cheap abilities and keep gnomes on the path.`;
}

export function starsFor(b) {
  if (!b.result?.won) return 0;
  let stars = 1;
  const fallen = b.units.filter((u) => u.faction === FACTION.GNOME && !u.alive).length;
  if (fallen === 0) stars++;
  if (b.dusk - b.clock >= 60) stars++;
  return stars;
}

export function starRules(b) {
  const fallen = b.units.filter((u) => u.faction === FACTION.GNOME && !u.alive).length;
  return [
    { text: 'Clear the garden', ok: !!b.result?.won },
    { text: 'No gnome knocked over', ok: !!b.result?.won && fallen === 0 },
    { text: 'Finish 60+ min before dusk', ok: !!b.result?.won && b.dusk - b.clock >= 60 },
  ];
}
