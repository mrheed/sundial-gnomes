// What the player is looking at right now during a gnome's turn: the walk region and route, or the
// chosen ability's reach, its legal targets, the splash under the cursor and the full forecast.
import { reachableTiles, pathTo } from '../rules/moveRange.js';
import { rangeTiles, validTargets, isValidTarget } from '../rules/attackRange.js';
import { aoeTiles } from '../rules/areaOfEffect.js';
import { forecast } from '../rules/forecast.js';
import { turnMinutes } from '../rules/daylightCost.js';
import { previewQueue } from '../rules/turnOrder.js';
import { key } from '../rules/grid.js';
import { ABILITIES } from '../data/abilities.js';

let memo = { sig: '', view: null };

export function playerView(b, ui) {
  if (b.phase !== 'player' || !b.turn) return null;
  const unit = b.turn.unit;
  const hover = ui.hoverTile;
  const sig = `${b.version}|${ui.selectedAbility}|${hover ? key(hover[0], hover[1]) : '-'}`;
  if (memo.sig === sig && memo.battle === b) return memo.view;

  const view = { unit, mode: 'move', reach: null, path: null, pathMinutes: null, ability: null, range: null, targets: null, splash: null, forecast: null, target: null };
  if (ui.selectedAbility && !b.turn.acted) {
    view.mode = 'aim';
    view.ability = ABILITIES[ui.selectedAbility];
    view.range = rangeTiles(b, unit, ui.selectedAbility);
    view.targets = validTargets(b, unit, ui.selectedAbility);
    if (hover && isValidTarget(b, unit, ui.selectedAbility, hover[0], hover[1])) {
      view.target = hover;
      view.splash = aoeTiles(b, unit, ui.selectedAbility, hover[0], hover[1]);
      view.forecast = forecast(b, unit, ui.selectedAbility, hover[0], hover[1]);
    } else if (view.ability.target === 'self') {
      view.target = [unit.x, unit.y];
      view.splash = aoeTiles(b, unit, ui.selectedAbility, unit.x, unit.y);
      view.forecast = forecast(b, unit, ui.selectedAbility, unit.x, unit.y);
    }
  } else if (!b.turn.moved) {
    view.reach = reachableTiles(b, unit);
    if (hover) {
      const node = view.reach.get(key(hover[0], hover[1]));
      if (node && (node.x !== unit.x || node.y !== unit.y)) {
        view.path = pathTo(node);
        view.pathMinutes = node.minutes;
        view.node = node;
      }
    }
  }
  const moveMin = b.turn.moveMinutes + (view.pathMinutes ?? 0);
  const abKey = ui.selectedAbility ?? b.turn.abilityKey;
  view.cost = turnMinutes(unit, moveMin, abKey);
  view.nextAt = b.clock + view.cost.total;
  view.queue = previewQueue(b, unit, view.nextAt);
  memo = { sig, view, battle: b };
  return view;
}

export function resetPlayerView() {
  memo = { sig: '', view: null };
}
