// The first garden's lessons, each shown until the player does what it asks.
export const TUTORIAL = [
  { id: 'walk', text: 'Blue tiles show where Bramble can walk. The arrow shows the walk\'s price in minutes. Click a tile.', done: (b) => b.turn?.moved || b.turnCount > 3 },
  { id: 'aim', text: 'Press 1-3 (or click an action) to aim. Hover a marked pest: the forecast shows hit %, damage and why.', done: (b, ui) => !!ui.selectedAbility || b.turnCount > 4 },
  { id: 'dial', text: 'The sundial on top is the turn order. Cheap turns act again sooner. Path stones cost 2 min, mud 10.', done: (b) => b.turnCount > 6 },
  { id: 'dusk', text: 'Clear every pest before dusk at 15:00. In the last 90 minutes pests frenzy (+2 dmg).', done: (b) => b.turnCount > 10 },
];
