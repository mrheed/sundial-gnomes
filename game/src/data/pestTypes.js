// The Mulch Horde: every pest kind with its stats, its way of moving and its abilities.
export const PEST_TYPES = {
  slug: { name: 'Glum Slug', hp: 16, armor: 0, move: 2, acc: 80, evade: 0, abilities: ['slurp'], trail: 's', note: 'Leaves slime where it crawls.' },
  snail: { name: 'Shellback Snail', hp: 18, armor: 3, move: 2, acc: 80, evade: 0, abilities: ['shellbash'], shellsUp: true, note: 'Hides in its shell when hurt (+4 armor).' },
  beetle: { name: 'Ironhorn Beetle', hp: 26, armor: 3, move: 3, acc: 82, evade: 5, abilities: ['gore'], note: 'Armoured charger, knocks gnomes back.' },
  mole: { name: 'Tunnel Mole', hp: 18, armor: 1, move: 4, acc: 80, evade: 10, abilities: ['claw'], burrows: true, note: 'Tunnels under hedges and mud.' },
  crow: { name: 'Rook Crow', hp: 14, armor: 0, move: 6, acc: 85, evade: 25, abilities: ['peck'], flies: true, note: 'Flies over ponds and hedges.' },
  aphid: { name: 'Aphid Mob', hp: 8, armor: 0, move: 3, acc: 75, evade: 10, abilities: ['nibble'], note: 'Weak, but they swarm.' },
  wasp: { name: 'Paper Wasp', hp: 12, armor: 0, move: 4, acc: 85, evade: 20, abilities: ['stinger'], flies: true, note: 'Stings from 2-3 tiles away.' },
  toad: { name: 'Bog Toad', hp: 22, armor: 1, move: 3, acc: 80, evade: 5, abilities: ['spit'], swims: true, note: 'Spits acid, swims through ponds.' },
  queen: { name: 'Queen Rotmaw', title: 'Grub Matriarch', hp: 64, armor: 2, move: 2, acc: 85, evade: 0, abilities: ['chomp', 'brood'], boss: true, note: 'Boss. Broods aphids. Defeat her to end the night.' },
};

export const PEST_ORDER = ['slug', 'snail', 'beetle', 'mole', 'crow', 'aphid', 'wasp', 'toad', 'queen'];
