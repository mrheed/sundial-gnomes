// Terrain that changes in play: trenches dug by the Warden, lawns soaked into mud, slime trails
// left by slugs, and tulips trampled by charging beetles.
import { tileAt, setTile, terrainAt } from './grid.js';

export function digTrench(b, x, y) {
  setTile(b, x, y, 't');
  return { kind: 'terrain', x, y, text: 'TRENCH DUG' };
}

export function soakTile(b, x, y) {
  const id = terrainAt(b, x, y).id;
  if (id === 'grass' || id === 'slime') {
    setTile(b, x, y, 'm');
    return { kind: 'terrain', x, y, text: 'MUD' };
  }
  return null;
}

export function leaveTrail(b, unit, fromX, fromY) {
  if (!unit.trail) return;
  const ch = tileAt(b, fromX, fromY);
  if (ch === '.' || ch === '=') setTile(b, fromX, fromY, unit.trail);
}
