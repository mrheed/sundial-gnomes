// Builds unit records for both sides from the class and pest tables.
import { GNOME_CLASSES } from '../data/gnomeClasses.js';
import { PEST_TYPES } from '../data/pestTypes.js';
import { FACTION } from '../core/constants.js';

let nextId = 1;

export function resetUnitIds() {
  nextId = 1;
}

function baseUnit(faction, kind, def, x, y) {
  return {
    id: nextId++,
    faction,
    kind,
    name: def.name,
    title: def.title ?? '',
    hp: def.hp,
    maxHp: def.hp,
    armor: def.armor,
    move: def.move,
    acc: def.acc,
    evade: def.evade,
    abilities: [...def.abilities],
    x, y,
    px: x, py: y,
    nextAt: 0,
    status: {},
    alive: true,
    flies: !!def.flies,
    burrows: !!def.burrows,
    swims: !!def.swims,
    trail: def.trail ?? null,
    shellsUp: !!def.shellsUp,
    boss: !!def.boss,
    stats: { dealt: 0, taken: 0, hits: 0, misses: 0, kills: 0, healed: 0, minutes: 0, waits: 0, waitMinutes: 0, walked: 0 },
    anim: null,
    flash: 0,
    lunge: null,
  };
}

export function makeGnome(kind, x, y) {
  const def = GNOME_CLASSES[kind];
  const u = baseUnit(FACTION.GNOME, kind, def, x, y);
  u.tool = def.tool;
  u.hat = def.hat;
  u.coat = def.coat;
  return u;
}

export function makePest(kind, x, y) {
  return baseUnit(FACTION.PEST, kind, PEST_TYPES[kind], x, y);
}

export function isFoe(a, b) {
  return a.faction !== b.faction;
}

export function displayName(u) {
  return u.title ? `${u.name}, ${u.title}` : u.name;
}
