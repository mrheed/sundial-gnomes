// Checks that each screenshot scene is reachable by real play and reports the seed and clock.
import { reachScene, SCENES } from '../game/src/shots.js';
import { clockText } from '../game/src/core/constants.js';

for (const name of Object.keys(SCENES)) {
  const t0 = Date.now();
  const r = reachScene(name);
  console.log(name, r ? `seed ${r.seed} at ${clockText(r.b.clock)} active ${r.b.active.name}` : 'NOT FOUND', `${Date.now() - t0}ms`);
}
