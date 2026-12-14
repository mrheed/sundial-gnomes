// Difficulty levels: how tough the pests are and how much daylight the garden gives you.
export const DIFFICULTY = {
  sprout: { name: 'Sprout', pestHp: 0.8, duskShift: 60, note: 'Pests -20% HP, dusk 1 hour later.' },
  gardener: { name: 'Gardener', pestHp: 1, duskShift: 0, note: 'The garden as designed.' },
  master: { name: 'Master Gardener', pestHp: 1.2, duskShift: -30, note: 'Pests +20% HP, dusk 30 min sooner.' },
};

export const DIFFICULTY_ORDER = ['sprout', 'gardener', 'master'];

export function nextDifficulty(id) {
  const i = DIFFICULTY_ORDER.indexOf(id);
  return DIFFICULTY_ORDER[(i + 1) % DIFFICULTY_ORDER.length];
}

export function applyDifficulty(b, id) {
  const d = DIFFICULTY[id] ?? DIFFICULTY.gardener;
  b.difficulty = id;
  b.dusk += d.duskShift;
  for (const u of b.units) {
    if (u.faction !== 'pest') continue;
    u.maxHp = Math.max(1, Math.round(u.maxHp * d.pestHp));
    u.hp = u.maxHp;
  }
}
