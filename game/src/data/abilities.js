// Every ability in the garden, gnome and pest alike, as one table. The `minutes` column is the
// price in daylight: a big swing pushes its user further down the sundial turn order.
export const ABILITIES = {
  // --- The Thimblewick Garden Guard ---
  whack: { name: 'Shovel Whack', key: 'whack', target: 'enemy', range: [1, 1], power: 10, minutes: 40, melee: true, desc: 'Heavy melee blow.' },
  shove: { name: 'Shield Shove', key: 'shove', target: 'enemy', range: [1, 1], power: 4, push: 2, minutes: 35, melee: true, desc: 'Push 2 tiles. Hedge or unit: +4 bump. Pond: drown.' },
  dig: { name: 'Dig Trench', key: 'dig', target: 'tile', range: [1, 1], minutes: 45, terrain: 't', desc: 'Turn a lawn tile into a trench (-40% ranged hits).' },
  acorn: { name: 'Acorn Shot', key: 'acorn', target: 'enemy', range: [2, 5], power: 8, acc: 5, minutes: 35, los: true, desc: 'Long slingshot shot. Needs a clear line.' },
  lob: { name: 'Pinecone Lob', key: 'lob', target: 'tile', range: [3, 5], power: 5, aoe: 1, aoeFoesOnly: true, acc: -10, minutes: 60, desc: 'Arcs over hedges. Hits a plus-shaped area.' },
  soak: { name: 'Soak', key: 'soak', target: 'enemy', range: [1, 3], power: 2, acc: 15, minutes: 30, los: true, effects: { wet: true }, mudTile: true, desc: 'Drench a foe: WET (sparks x2) and lawn turns to mud.' },
  mend: { name: 'Dewdrop Mend', key: 'mend', target: 'ally', range: [0, 2], heal: 12, minutes: 45, desc: 'Heal an ally 12 HP and wash off burns.' },
  spark: { name: 'Spark Jar', key: 'spark', target: 'enemy', range: [2, 4], power: 9, minutes: 50, los: true, conduct: 2, desc: 'Firefly shock. CONDUCT: x2 damage on WET targets.' },
  glow: { name: 'Glow Burst', key: 'glow', target: 'self', range: [0, 0], power: 6, aoe: 1, minutes: 70, effects: { burn: true }, desc: 'Burst around you: 6 damage and BURN to adjacent foes.' },
  hook: { name: 'Rake Hook', key: 'hook', target: 'enemy', range: [2, 3], power: 5, pull: 2, minutes: 40, line: true, desc: 'Straight line. Pull the foe 2 tiles toward you.' },
  jab: { name: 'Prong Jab', key: 'jab', target: 'enemy', range: [1, 1], power: 9, acc: 5, minutes: 35, melee: true, desc: 'Quick melee jab.' },
  sting: { name: 'Bee Sting', key: 'sting', target: 'enemy', range: [1, 3], power: 4, acc: 10, minutes: 30, ignoresCover: true, effects: { poison: true }, desc: 'Bees fly over cover: STING 2 a turn for 3 turns.' },
  smoke: { name: 'Smoker Puff', key: 'smoke', target: 'ally', range: [0, 2], minutes: 35, aoe: 1, effects: { smoke: true }, desc: 'Smoke an area: allies +25% evade for 2 turns.' },
  horn: { name: 'Brass Horn', key: 'horn', target: 'self', range: [0, 0], aoe: 2, minutes: 40, effects: { rally: true }, allies: true, desc: 'Rally allies within 2: +3 damage for 2 turns.' },
  sickle: { name: 'Sickle Sweep', key: 'sickle', target: 'enemy', range: [1, 1], power: 7, aoe: 1, aoeFoesOnly: true, minutes: 50, melee: true, desc: 'Cuts every foe adjacent to the target too.' },

  // --- The Mulch Horde ---
  slurp: { name: 'Slurp', key: 'slurp', target: 'enemy', range: [1, 1], power: 6, minutes: 45, melee: true, desc: 'Slimy bite.' },
  shellbash: { name: 'Shell Bash', key: 'shellbash', target: 'enemy', range: [1, 1], power: 5, minutes: 50, melee: true, desc: 'Slow but armoured.' },
  gore: { name: 'Horn Gore', key: 'gore', target: 'enemy', range: [1, 1], power: 9, push: 1, minutes: 45, melee: true, desc: 'Gores and knocks back 1.' },
  claw: { name: 'Burrow Claw', key: 'claw', target: 'enemy', range: [1, 1], power: 7, minutes: 40, melee: true, desc: 'Pops up and claws.' },
  peck: { name: 'Peck', key: 'peck', target: 'enemy', range: [1, 1], power: 6, acc: 5, minutes: 30, melee: true, desc: 'Fast peck from above.' },
  nibble: { name: 'Nibble', key: 'nibble', target: 'enemy', range: [1, 1], power: 3, minutes: 30, melee: true, desc: 'Tiny but many.' },
  stinger: { name: 'Wasp Dart', key: 'stinger', target: 'enemy', range: [2, 3], power: 6, minutes: 40, los: true, effects: { poison: true }, desc: 'Ranged sting.' },
  chomp: { name: 'Rot Chomp', key: 'chomp', target: 'enemy', range: [1, 1], power: 12, minutes: 55, melee: true, desc: 'The Queen bites.' },
  brood: { name: 'Brood', key: 'brood', target: 'self', range: [0, 0], minutes: 60, spawn: 'aphid', desc: 'Lays two aphids beside her.' },
  spit: { name: 'Acid Spit', key: 'spit', target: 'enemy', range: [2, 4], power: 7, minutes: 50, los: true, desc: 'Spits rot at range.' },
};

export function ability(key) {
  return ABILITIES[key];
}
