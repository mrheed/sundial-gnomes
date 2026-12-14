// Every garden tile type, as a table: what it costs to cross, in steps and in minutes of daylight,
// what cover it gives, whether it blocks sight, and the one-line tip the HUD shows for it.
import { MINUTES_PER_STEP, PATH_STEP_MINUTES, MUD_STEP_MINUTES } from '../core/constants.js';

export const TERRAIN = {
  '.': { id: 'grass', name: 'Lawn', move: 1, minutes: MINUTES_PER_STEP, cover: 0, blocksMove: false, blocksSight: false, tip: 'Open lawn: no cover, 5 min a step.' },
  '=': { id: 'path', name: 'Stone Path', move: 1, minutes: PATH_STEP_MINUTES, cover: 0, blocksMove: false, blocksSight: false, tip: 'Garden path: only 2 min a step. Fast lanes save daylight.' },
  f: { id: 'flowers', name: 'Tulip Bed', move: 1, minutes: MINUTES_PER_STEP, cover: 25, blocksMove: false, blocksSight: false, tip: 'Tulips hide you: ranged shots -25% to hit.' },
  H: { id: 'hedge', name: 'Box Hedge', move: 99, minutes: 0, cover: 0, blocksMove: true, blocksSight: true, tip: 'Hedge walls block walking and sight. Shove foes into it: +4 bump.' },
  '~': { id: 'pond', name: 'Lily Pond', move: 99, minutes: 0, cover: 0, blocksMove: true, blocksSight: false, tip: 'Pond: walkers pushed in DROWN. Only crows cross.' },
  m: { id: 'mud', name: 'Mud Patch', move: 2, minutes: MUD_STEP_MINUTES, cover: 0, blocksMove: false, blocksSight: false, evade: -15, tip: 'Mud: 2 steps, 10 min each; stuck units -15% evade.' },
  P: { id: 'pot', name: 'Flowerpot', move: 2, minutes: MINUTES_PER_STEP * 2, cover: 10, blocksMove: false, blocksSight: false, high: true, tip: 'Up on a pot: +15% to hit and +1 range.' },
  c: { id: 'compost', name: 'Compost Heap', move: 1, minutes: MINUTES_PER_STEP, cover: 0, blocksMove: false, blocksSight: false, rot: 4, tip: 'Compost heals pests 4 HP a turn. Keep them off it.' },
  t: { id: 'trench', name: 'Dug Trench', move: 1, minutes: MINUTES_PER_STEP, cover: 40, blocksMove: false, blocksSight: false, tip: 'Trench: -40% to ranged shots at whoever stands in it.' },
  s: { id: 'slime', name: 'Slime Trail', move: 1, minutes: MINUTES_PER_STEP, cover: 0, blocksMove: false, blocksSight: false, evade: -20, slimy: true, tip: 'Slime: -20% evade. Gnomes who step in lose 10 min more.' },
  w: { id: 'puddle', name: 'Puddle', move: 1, minutes: MINUTES_PER_STEP, cover: 0, blocksMove: false, blocksSight: false, wets: true, tip: 'Puddle: whoever stands here is WET (sparks deal x2).' },
};

export const TERRAIN_KEYS = Object.keys(TERRAIN);

export function terrainOf(ch) {
  return TERRAIN[ch] ?? TERRAIN['.'];
}
