// Player settings kept between sessions: battle speed, sound and difficulty.
const KEY = 'sundial-gnomes-settings-v1';

export const settings = { speed: 1, muted: false, difficulty: 'gardener' };

export function loadSettings() {
  try {
    Object.assign(settings, JSON.parse(localStorage.getItem(KEY) ?? '{}'));
  } catch {
    /* defaults */
  }
  return settings;
}

export function saveSettings() {
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {
    /* ignore */
  }
}

export function cycleSpeed() {
  settings.speed = settings.speed === 1 ? 2 : settings.speed === 2 ? 3 : 1;
  saveSettings();
  return settings.speed;
}
