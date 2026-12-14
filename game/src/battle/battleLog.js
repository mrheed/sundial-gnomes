// The battle log: one short line per thing that happened, newest last, with the clock time.
import { clockText } from '../core/constants.js';

export function logLine(b, text, tone = 'plain') {
  b.log.push({ at: clockText(b.clock), text, tone });
  if (b.log.length > 60) b.log.shift();
}

export function describeEvents(b, user, abName, events) {
  for (const e of events) {
    if (e.kind === 'hit') logLine(b, `${user.name} ${abName}: ${e.unit.name} ${e.text}${e.tags?.length ? ` (${e.tags.join(', ')})` : ''}`, user.faction);
    else if (e.kind === 'miss') logLine(b, `${user.name} missed ${e.unit.name} (${e.chance}%): ${e.reason}`, 'miss');
    else if (e.kind === 'kill' || e.kind === 'drown') logLine(b, `${e.unit.name} ${e.text}`, 'kill');
    else if (e.kind === 'heal') logLine(b, `${e.unit.name} ${e.text}`, 'heal');
    else if (e.kind === 'spawn') logLine(b, `${e.unit.name} hatched`, 'pest');
    else if (e.kind === 'terrain') logLine(b, `${e.text} at ${e.x + 1},${e.y + 1}`, 'plain');
  }
}
