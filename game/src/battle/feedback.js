// Turns rule events into things you can see and hear: floating numbers, the "why it missed"
// bubble, combo callouts, particles and sound cues.
import { emit } from '../core/events.js';

const COLORS = {
  hit: '#ffffff', miss: '#ffe28a', kill: '#ff5a4a', drown: '#6ec8ff', heal: '#7dff8a',
  status: '#bfe6ff', bump: '#ffb35a', dot: '#ffb35a', terrain: '#f3dca5', spawn: '#c6ff6e', whiff: '#e0d6c0',
};

export function addFloater(b, x, y, text, color, size = 26, life = 1.6) {
  const stack = b.floaters.filter((f) => f.x === x && f.y === y && f.age < 0.5).length;
  b.floaters.push({ x, y, text, color, size, age: 0, life, dy: stack * 0.42 });
}

export function burst(b, x, y, color, count = 14) {
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + i;
    const s = 0.8 + ((i * 37) % 10) / 10;
    b.particles.push({ x: x + 0.5, y: y + 0.5, vx: Math.cos(a) * s * 1.6, vy: Math.sin(a) * s * 1.6 - 1, age: 0, life: 0.7 + (i % 4) * 0.12, color });
  }
}

export function showEvents(b, user, events) {
  for (const e of events) {
    const x = e.unit ? e.unit.x : e.x;
    const y = e.unit ? e.unit.y : e.y;
    const color = COLORS[e.kind] ?? '#fff';
    if (e.kind === 'hit') {
      addFloater(b, x, y, e.text, color, e.amount >= 12 ? 34 : 28);
      for (const t of e.tags ?? []) {
        addFloater(b, x, y, `${t}!`, t === 'CONDUCT' ? '#7fe3ff' : '#ffd34a', 24);
        if (t === 'CONDUCT') b.combos.conduct++;
        if (t === 'PINCER') b.combos.pincer++;
      }
      burst(b, x, y, user?.faction === 'gnome' ? '#ffe07a' : '#b6ff6a', 10);
      emit('sfx', 'hit');
    } else if (e.kind === 'miss') {
      addFloater(b, x, y, `MISS (${e.chance}%)`, color, 24, 2.2);
      b.lastMiss = { text: e.reason, at: b.clock, who: user?.name ?? '?', chance: e.chance };
      emit('sfx', 'miss');
    } else if (e.kind === 'kill' || e.kind === 'drown') {
      addFloater(b, x, y, e.text, color, 30, 2.0);
      burst(b, x, y, e.kind === 'drown' ? '#6ec8ff' : '#ff8a5a', 22);
      if (e.kind === 'drown') b.combos.drown++;
      emit('sfx', e.kind);
    } else if (e.kind === 'bump') {
      b.combos.bump++;
      addFloater(b, x, y, e.text, color, 24);
      emit('sfx', 'bump');
    } else {
      addFloater(b, x, y, e.text, color, 22);
      if (e.kind === 'heal') emit('sfx', 'heal');
      if (e.kind === 'terrain') emit('sfx', 'dig');
      if (e.kind === 'spawn') emit('sfx', 'spawn');
    }
  }
}
