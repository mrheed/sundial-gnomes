// The twist, in one file: a turn's price in minutes of daylight. Walking, the ability you pick
// and any stuck status add up, and the total decides when on the sundial you act again.
import { BASE_TURN_MINUTES } from '../core/constants.js';
import { ABILITIES } from '../data/abilities.js';

export function turnMinutes(unit, moveMinutes, abKey) {
  const ab = abKey ? ABILITIES[abKey] : null;
  const parts = [{ label: 'Turn', v: BASE_TURN_MINUTES }];
  if (moveMinutes) parts.push({ label: 'Walk', v: moveMinutes });
  if (ab) parts.push({ label: ab.name, v: ab.minutes });
  if (unit.status.stuck) parts.push({ label: 'Stuck', v: 15 });
  return { total: parts.reduce((s, p) => s + p.v, 0), parts };
}

export function daylightLeft(b) {
  return Math.max(0, b.dusk - b.clock);
}

export function daylightFraction(b) {
  return Math.min(1, Math.max(0, (b.clock - b.start) / (b.dusk - b.start)));
}
