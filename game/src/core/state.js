// The single game state object: which screen is up, the battle in progress and the campaign save.
export const game = {
  screen: 'title', // title | missions | battle | end | help
  battle: null,
  campaign: { unlocked: 1, stars: {} },
  ui: {
    hoverTile: null,
    hoverButton: null,
    selectedAbility: null,
    pendingPath: null,
    mouse: { x: 0, y: 0 },
    shot: null,
    missionCursor: 0,
    titleCursor: 0,
  },
  time: 0,
  frozen: false, // screenshot mode: animations hold still
};
