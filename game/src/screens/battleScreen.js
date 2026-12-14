// The battle screen layout: sundial bar on top, the garden board centre-left, the active unit,
// its actions and the forecast on the right, three explainer cards along the bottom.
import { SCREEN_W, SCREEN_H, BOARD_X, BOARD_Y, BOARD_W, BOARD_H } from '../core/constants.js';
import { drawTopBar } from '../hud/topBar.js';
import { drawBoard } from '../render/boardRenderer.js';
import { drawUnitCard } from '../hud/unitCard.js';
import { drawActionMenu } from '../hud/actionMenu.js';
import { drawForecastPanel } from '../hud/forecastPanel.js';
import { drawTipCards } from '../hud/tipCards.js';
import { drawLogPanel } from '../hud/logPanel.js';
import { playerView } from '../battle/playerView.js';
import { PAL } from '../render/palette.js';
import { drawUnitTooltip } from '../hud/unitTooltip.js';
import { drawTutorial } from '../hud/tutorialCoach.js';

export const RIGHT_X = BOARD_X + BOARD_W + 16;
export const RIGHT_W = SCREEN_W - RIGHT_X - 16;

export function drawBattleScreen(ctx, game, t) {
  const b = game.battle;
  const ui = game.ui;
  const g = ctx.createLinearGradient(0, 0, 0, SCREEN_H);
  g.addColorStop(0, '#3b2614');
  g.addColorStop(1, '#2a1a0c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  const view = playerView(b, ui);
  drawTopBar(ctx, b, view, t);
  drawBoard(ctx, b, ui, t);
  const shown = b.active ?? null;
  drawUnitCard(ctx, shown, RIGHT_X, BOARD_Y, RIGHT_W, 128, t);
  drawActionMenu(ctx, b, ui, RIGHT_X, BOARD_Y + 136, RIGHT_W, 226);
  const fy = BOARD_Y + 370;
  if (ui.showLog) drawLogPanel(ctx, b, RIGHT_X, fy, RIGHT_W, BOARD_H - 370);
  else drawForecastPanel(ctx, b, view, RIGHT_X, fy, RIGHT_W, BOARD_H - 370);
  drawTipCards(ctx, b, view, ui, BOARD_X, BOARD_Y + BOARD_H + 14, SCREEN_W - BOARD_X * 2, SCREEN_H - (BOARD_Y + BOARD_H + 14) - 10);
  drawTutorial(ctx, b, ui);
  drawUnitTooltip(ctx, b, ui, view);
  ctx.fillStyle = PAL.gold;
}
