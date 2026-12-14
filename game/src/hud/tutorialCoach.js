// Shows the current tutorial lesson as a speech bubble from Bramble along the board's top edge,
// only in the first garden and only until each lesson is done.
import { TUTORIAL } from '../data/tutorialSteps.js';
import { BOARD_X, BOARD_Y, BOARD_W } from '../core/constants.js';
import { panel, text, wrapText } from '../render/draw.js';
import { PAL } from '../render/palette.js';

export function currentLesson(b, ui) {
  if (b.missionIndex !== 0 || b.skirmish || b.result) return null;
  b.lessonsDone = b.lessonsDone ?? new Set();
  for (const step of TUTORIAL) {
    if (b.lessonsDone.has(step.id)) continue;
    if (step.done(b, ui)) {
      b.lessonsDone.add(step.id);
      continue;
    }
    return step;
  }
  return null;
}

export function drawTutorial(ctx, b, ui) {
  const step = currentLesson(b, ui);
  if (!step) return;
  const w = BOARD_W - 120;
  const x = BOARD_X + 60;
  const y = BOARD_Y + 8;
  const lines = wrapText(ctx, step.text, w - 40, 18);
  panel(ctx, x, y, w, 22 + lines.length * 24, 'paper');
  text(ctx, 'TIP', x + 16, y + 30, { size: 16, color: '#9b4a1a' });
  lines.forEach((l, i) => text(ctx, l, x + 56, y + 30 + i * 24, { size: 18, color: PAL.ink }));
}
