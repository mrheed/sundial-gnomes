// Shoves and hooks: slides a unit tile by tile. Hitting a hedge, a pot rim or another unit costs
// 4 bump damage; sliding into the pond drowns anything that cannot swim or fly.
import { inBounds, terrainAt, unitAt, stepToward, manhattan } from './grid.js';

export const BUMP_DAMAGE = 4;

export function slidePlan(b, mover, dx, dy, tiles, stopNear = null) {
  let x = mover.x;
  let y = mover.y;
  const path = [];
  for (let i = 0; i < tiles; i++) {
    if (stopNear && manhattan(x, y, stopNear.x, stopNear.y) <= 1) break;
    const nx = x + dx;
    const ny = y + dy;
    if (!inBounds(b, nx, ny) || terrainAt(b, nx, ny).blocksSight) {
      return { path, x, y, bump: inBounds(b, nx, ny) ? terrainAt(b, nx, ny).name : 'the garden wall', drown: false };
    }
    const other = unitAt(b, nx, ny);
    if (other && other !== mover) return { path, x, y, bump: other.name, bumpUnit: other, drown: false };
    x = nx;
    y = ny;
    path.push([x, y]);
    if (terrainAt(b, x, y).id === 'pond' && !mover.flies && !mover.swims) return { path, x, y, bump: null, drown: true };
  }
  return { path, x, y, bump: null, drown: false };
}

export function pushPlan(b, user, target, tiles, fromX = user.x, fromY = user.y) {
  const [dx, dy] = stepToward(fromX, fromY, target.x, target.y);
  return slidePlan(b, target, dx, dy, tiles);
}

export function pullPlan(b, user, target, tiles, fromX = user.x, fromY = user.y) {
  const [dx, dy] = stepToward(target.x, target.y, fromX, fromY);
  return slidePlan(b, target, dx, dy, tiles, { x: fromX, y: fromY });
}
