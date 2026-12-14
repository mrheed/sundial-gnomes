// Runs the garden's scheduled events when the sundial reaches them: rain soaks open ground,
// sprinklers leave puddles, trimmers open hedges, compost lands and reinforcements arrive.
import { GARDEN_EVENTS } from '../data/gardenEvents.js';
import { terrainAt, setTile, unitAt, neighbours } from './grid.js';
import { applyStatus } from './statusTick.js';
import { makePest } from './units.js';
import { clockText } from '../core/constants.js';

export function scheduleEvents(b) {
  const list = b.eventsOverride ?? GARDEN_EVENTS[b.missionIndex] ?? [];
  b.gardenEvents = list.filter((e) => e.at < b.dusk).map((e) => ({ ...e, done: false }));
}

export function upcomingEvents(b) {
  return (b.gardenEvents ?? []).filter((e) => !e.done);
}

function freeSpot(b, x, y) {
  if (!unitAt(b, x, y) && !terrainAt(b, x, y).blocksMove) return [x, y];
  for (const [nx, ny] of neighbours(b, x, y)) if (!unitAt(b, nx, ny) && !terrainAt(b, nx, ny).blocksMove) return [nx, ny];
  return null;
}

function run(b, e) {
  const out = [];
  if (e.kind === 'rain') {
    for (const u of b.units) {
      if (!u.alive) continue;
      const t = terrainAt(b, u.x, u.y);
      if (t.cover >= 25 || t.id === 'trench') continue;
      applyStatus(u, 'wet');
      out.push({ kind: 'status', unit: u, text: 'WET' });
    }
  } else if (e.kind === 'sprinkler') {
    for (const [x, y] of e.tiles) if (terrainAt(b, x, y).id === 'grass') { setTile(b, x, y, 'w'); out.push({ kind: 'terrain', x, y, text: 'PUDDLE' }); }
  } else if (e.kind === 'trim') {
    for (const [x, y] of e.tiles) if (terrainAt(b, x, y).id === 'hedge') { setTile(b, x, y, '.'); out.push({ kind: 'terrain', x, y, text: 'GAP CUT' }); }
  } else if (e.kind === 'compost') {
    for (const [x, y] of e.tiles) if (!terrainAt(b, x, y).blocksMove) { setTile(b, x, y, 'c'); out.push({ kind: 'terrain', x, y, text: 'COMPOST' }); }
  } else if (e.kind === 'reinforce') {
    for (const [kind, x, y] of e.spawn) {
      const spot = freeSpot(b, x, y);
      if (!spot) continue;
      const p = makePest(kind, spot[0], spot[1]);
      p.nextAt = e.at + 15;
      b.units.push(p);
      out.push({ kind: 'spawn', unit: p, text: 'ARRIVES' });
    }
  }
  return out;
}

// Fires every event whose hour has come before the next actor's turn. Returns fired events.
export function fireDueEvents(b, upTo) {
  const fired = [];
  for (const e of upcomingEvents(b)) {
    if (e.at > upTo) continue;
    e.done = true;
    b.version++;
    fired.push({ event: e, effects: run(b, e), label: `${clockText(e.at)} ${e.name.toUpperCase()}` });
  }
  return fired;
}
