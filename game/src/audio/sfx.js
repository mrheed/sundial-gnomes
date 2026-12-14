// Sound cues for every event: each ability has its own voice (a shovel thunk, a slingshot twang,
// a splash, a firefly zap, bees), plus hits, misses, drownings, steps and the win and loss tunes.
import { tone, noise } from './synth.js';
import { on } from '../core/events.js';

const CUES = {
  click: () => tone(660, 0.06, { type: 'square', vol: 0.15 }),
  deny: () => tone(180, 0.12, { type: 'square', vol: 0.15, slide: -60 }),
  step: () => { noise(0.05, { vol: 0.2, freq: 500 }); noise(0.05, { vol: 0.2, freq: 450, delay: 0.12 }); },
  hit: () => { noise(0.08, { vol: 0.4, freq: 900 }); tone(140, 0.12, { type: 'sine', vol: 0.4, slide: -60 }); },
  miss: () => tone(520, 0.22, { type: 'sine', vol: 0.25, slide: -300 }),
  kill: () => { tone(330, 0.12, { vol: 0.35 }); tone(220, 0.25, { vol: 0.35, delay: 0.1, slide: -120 }); },
  drown: () => { noise(0.4, { vol: 0.4, freq: 400 }); tone(300, 0.5, { type: 'sine', vol: 0.3, slide: -220 }); },
  bump: () => tone(90, 0.15, { type: 'square', vol: 0.3, slide: -30 }),
  heal: () => { tone(660, 0.12, { vol: 0.25 }); tone(880, 0.18, { vol: 0.25, delay: 0.08 }); },
  dig: () => { noise(0.12, { vol: 0.35, freq: 300 }); noise(0.12, { vol: 0.3, freq: 260, delay: 0.15 }); },
  spawn: () => tone(1200, 0.1, { type: 'square', vol: 0.12, slide: 400 }),
  whack: () => tone(110, 0.14, { type: 'square', vol: 0.3, slide: -40 }),
  shove: () => noise(0.2, { vol: 0.35, freq: 250 }),
  acorn: () => tone(900, 0.12, { type: 'sawtooth', vol: 0.15, slide: -500 }),
  lob: () => tone(400, 0.35, { type: 'sine', vol: 0.25, slide: 300 }),
  soak: () => noise(0.35, { vol: 0.35, freq: 2500 }),
  mend: () => [523, 659, 784].forEach((f, i) => tone(f, 0.15, { vol: 0.2, delay: i * 0.07 })),
  spark: () => { tone(1400, 0.08, { type: 'square', vol: 0.18 }); noise(0.15, { vol: 0.3, freq: 4000, delay: 0.03 }); },
  glow: () => tone(300, 0.4, { type: 'sawtooth', vol: 0.2, slide: 600 }),
  hook: () => tone(700, 0.18, { type: 'triangle', vol: 0.25, slide: -400 }),
  jab: () => tone(250, 0.08, { type: 'square', vol: 0.25 }),
  sickle: () => noise(0.18, { vol: 0.3, freq: 3000 }),
  sting: () => { for (let i = 0; i < 5; i++) tone(240 + i * 9, 0.06, { type: 'sawtooth', vol: 0.08, delay: i * 0.04 }); },
  smoke: () => noise(0.4, { vol: 0.2, freq: 800 }),
  horn: () => { tone(392, 0.2, { type: 'sawtooth', vol: 0.18 }); tone(523, 0.35, { type: 'sawtooth', vol: 0.18, delay: 0.18 }); },
  brood: () => tone(180, 0.4, { type: 'sine', vol: 0.3, slide: 80 }),
  win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.25, { vol: 0.25, delay: i * 0.13 })),
  lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0.3, { type: 'sine', vol: 0.25, delay: i * 0.18 })),
  turn: () => tone(880, 0.07, { type: 'sine', vol: 0.15 }),
};

export function installSfx() {
  on('sfx', (name) => (CUES[name] ?? CUES.hit)());
  on('turnStart', (u) => { if (u.faction === 'gnome') CUES.turn(); });
}
