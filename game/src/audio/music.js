// A soft garden loop: a plucked pentatonic tune that shifts to a minor mood once dusk is near.
import { tone, audioState } from './synth.js';

const DAY = [523, 587, 659, 784, 880, 784, 659, 587];
const DUSK = [440, 523, 587, 523, 466, 440, 392, 440];
let step = 0;
let wait = 0;

export function updateMusic(dt, dusky) {
  if (!audioState.ready || audioState.muted) return;
  wait -= dt;
  if (wait > 0) return;
  wait = 0.42;
  const notes = dusky ? DUSK : DAY;
  const f = notes[step % notes.length];
  if (step % 2 === 0 || step % 8 === 5) tone(f / 2, 0.38, { type: 'sine', vol: 0.06 });
  if (step % 4 === 0) tone(f / 4, 0.7, { type: 'triangle', vol: 0.05 });
  step++;
}
