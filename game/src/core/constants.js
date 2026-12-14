// Shared numbers: the board, the screen and the clock that every action spends.
export const SCREEN_W = 1280;
export const SCREEN_H = 800;
export const COLS = 14;
export const ROWS = 9;
export const TILE = 60;
export const BOARD_X = 16;
export const BOARD_Y = 96;
export const BOARD_W = COLS * TILE;
export const BOARD_H = ROWS * TILE;

// The one rule: daylight is the turn order. Every unit's next turn sits on a clock in minutes.
export const BASE_TURN_MINUTES = 20; // just standing up and looking around
export const MINUTES_PER_STEP = 5; // each grass tile walked
export const PATH_STEP_MINUTES = 2; // the stone path is quick
export const MUD_STEP_MINUTES = 10; // mud is slow
export const DEFAULT_DAWN = 6 * 60;
export const DEFAULT_DUSK = 20 * 60;

export const FACTION = { GNOME: 'gnome', PEST: 'pest' };

export function clockText(minutes) {
  const m = Math.max(0, Math.round(minutes));
  const h = Math.floor(m / 60) % 24;
  const mm = m % 60;
  return `${String(h).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}
