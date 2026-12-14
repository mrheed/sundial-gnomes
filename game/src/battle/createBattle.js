// Builds a battle from a mission table: the map, both forces, the clock and the turn order.
import { MISSIONS } from '../data/missions.js';
import { makeGnome, makePest, resetUnitIds } from '../rules/units.js';
import { seedInitiative } from '../rules/turnOrder.js';
import { makeRng } from '../core/rng.js';
import { COLS, ROWS } from '../core/constants.js';

// `missionIndex` is a campaign garden number, or -1 with `custom` holding a generated skirmish garden.
export function createBattle(missionIndex, seed = 1, custom = null) {
  const m = custom ?? MISSIONS[missionIndex];
  resetUnitIds();
  const b = {
    missionIndex,
    mission: m,
    map: m.map.map((row) => row.padEnd(COLS, '.').slice(0, COLS).split('')),
    w: COLS,
    h: ROWS,
    units: [],
    start: m.start,
    dusk: m.dusk,
    clock: m.start,
    active: null,
    phase: 'starting', // player | enemy | busy | over
    turn: null, // { unit, moved, acted, moveMinutes, abilityKey, origin }
    turnCount: 0,
    rng: makeRng(seed * 7919 + missionIndex * 104729),
    log: [],
    misses: [],
    floaters: [],
    particles: [],
    timers: [],
    fast: false,
    version: 1,
    result: null,
    banner: null,
    lastEvent: null,
    combos: { conduct: 0, pincer: 0, drown: 0, bump: 0 },
    skirmish: !!custom,
    eventsOverride: custom?.events ?? null,
  };
  for (const [kind, x, y] of m.gnomes) b.units.push(makeGnome(kind, x, y));
  for (const [kind, x, y] of m.pests) b.units.push(makePest(kind, x, y));
  seedInitiative(b);
  return b;
}
