// The Thimblewick Garden Guard: six gnome classes, each with a name, a title, a tool that gives
// it a distinct silhouette, its stats and its two or three abilities.
export const GNOME_CLASSES = {
  warden: {
    name: 'Bramble', title: 'Shovel Warden', tool: 'shovel', hat: '#c8372d', coat: '#3f6fb5',
    hp: 34, armor: 3, move: 3, acc: 85, evade: 5, abilities: ['whack', 'shove', 'dig'],
    role: 'Tank. Shoves pests into ponds and digs trenches.',
  },
  scout: {
    name: 'Pip', title: 'Slingshot Scout', tool: 'slingshot', hat: '#e2a12b', coat: '#4c8f3a',
    hp: 20, armor: 0, move: 5, acc: 90, evade: 20, abilities: ['acorn', 'lob'],
    role: 'Long range. Loves flowerpots (+1 range).',
  },
  tender: {
    name: 'Moss', title: 'Rain Tender', tool: 'can', hat: '#3a9bd8', coat: '#6c4f9e',
    hp: 22, armor: 0, move: 4, acc: 85, evade: 10, abilities: ['soak', 'mend'],
    role: 'Healer. Soak makes foes WET for the Sage.',
  },
  sage: {
    name: 'Fizz', title: 'Firefly Sage', tool: 'lantern', hat: '#7b3fb0', coat: '#c0612c',
    hp: 18, armor: 0, move: 3, acc: 82, evade: 10, abilities: ['spark', 'glow'],
    role: 'Striker. Sparks deal x2 to WET pests.',
  },
  lancer: {
    name: 'Thorn', title: 'Rake Lancer', tool: 'rake', hat: '#2f8a6a', coat: '#9c3b52',
    hp: 26, armor: 1, move: 4, acc: 85, evade: 10, abilities: ['hook', 'jab', 'sickle'],
    role: 'Puller. Hooks pests off compost and into reach.',
  },
  keeper: {
    name: 'Hettie', title: 'Beekeeper', tool: 'smoker', hat: '#f0d24a', coat: '#7a6a4a',
    hp: 20, armor: 0, move: 4, acc: 88, evade: 15, abilities: ['sting', 'smoke', 'horn'],
    role: 'Support. Stings, smokes allies, rallies the line.',
  },
};

export const GNOME_ORDER = ['warden', 'scout', 'tender', 'sage', 'lancer', 'keeper'];
