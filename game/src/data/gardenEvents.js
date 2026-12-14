// Garden events pinned to the sundial: each garden has things that happen at set hours, shown on
// the turn order like any unit, so you can plan around them (fight before the rain, or wait for it).
export const GARDEN_EVENTS = [
  [
    { at: 10 * 60 + 30, kind: 'sprinkler', name: 'Sprinkler Burst', note: 'Puddles spread across the cabbages.', tiles: [[4, 2], [6, 5], [9, 3], [10, 6]] },
  ],
  [
    { at: 12 * 60, kind: 'rain', name: 'Rain Shower', note: 'Everyone on open ground is WET: sparks x2 on gnomes and pests alike.' },
    { at: 14 * 60, kind: 'reinforce', name: 'Slug Tide', note: 'Two more slugs crawl from the east bank.', spawn: [['slug', 13, 3], ['slug', 13, 5]] },
  ],
  [
    { at: 13 * 60, kind: 'trim', name: 'Hedge Trimmer', note: 'The old gardener cuts a gap in the maze.', tiles: [[6, 3], [8, 5]] },
  ],
  [
    { at: 11 * 60, kind: 'compost', name: 'Compost Delivery', note: 'A fresh heap lands: pests on it heal 4 a turn.', tiles: [[6, 4]] },
    { at: 13 * 60, kind: 'reinforce', name: 'Aphid Bloom', note: 'Aphids hatch in the compost.', spawn: [['aphid', 9, 0], ['aphid', 12, 6]] },
  ],
  [
    { at: 11 * 60, kind: 'rain', name: 'Greenhouse Mist', note: 'The vents open: everyone on open ground is WET.' },
    { at: 13 * 60, kind: 'reinforce', name: 'Wasp Nest Wakes', note: 'Two wasps leave the nest.', spawn: [['wasp', 13, 0], ['wasp', 13, 3]] },
  ],
  [
    { at: 9 * 60, kind: 'reinforce', name: 'Brood Wave', note: 'Grubs dig out of the compost.', spawn: [['aphid', 12, 2], ['aphid', 10, 0]] },
    { at: 13 * 60, kind: 'rain', name: 'Afternoon Drizzle', note: 'Everyone on open ground is WET.' },
    { at: 16 * 60, kind: 'reinforce', name: 'Night Shift', note: 'A mole comes up for the evening.', spawn: [['mole', 13, 1]] },
  ],
];
