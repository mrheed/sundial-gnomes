// Status effects as data: how long they last, what they do each turn and how the HUD tags them.
export const STATUS = {
  wet: { name: 'Wet', tag: 'WET', color: '#4aa8ff', turns: 3, note: 'Sparks deal x2. Puts out burning.' },
  burn: { name: 'Burning', tag: 'BURN', color: '#ff7a2a', turns: 2, tick: 3, note: 'Takes 3 damage at the start of each turn.' },
  poison: { name: 'Stung', tag: 'STING', color: '#c9d93a', turns: 3, tick: 2, note: 'Bee venom: 2 damage a turn.' },
  smoke: { name: 'Smoked', tag: 'SMOKE', color: '#cfc6b8', turns: 2, evade: 25, note: 'Hidden in smoke: +25% evade.' },
  shell: { name: 'Shelled', tag: 'SHELL', color: '#b98a5a', turns: 1, armor: 4, note: 'Pulled into its shell: +4 armor.' },
  rally: { name: 'Rallied', tag: 'RALLY', color: '#ffd34a', turns: 2, power: 3, note: '+3 damage on every hit.' },
  stuck: { name: 'Stuck', tag: 'STUCK', color: '#a0764a', turns: 1, note: 'Next turn starts 15 min later.' },
};
