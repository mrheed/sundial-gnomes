// Timed steps for a battle (walks, swings, pauses). In fast mode, used by tests, the auto-battle
// and screenshot set-up, every step runs at once in order with no waiting.
export function schedule(b, delay, fn) {
  b.timers.push({ at: (b.now ?? 0) + (b.fast ? 0 : delay), fn });
}

export function tickTimers(b, dt) {
  b.now = (b.now ?? 0) + dt;
  let guard = 0;
  while (guard++ < 64) {
    b.timers.sort((p, q) => p.at - q.at);
    const due = b.timers[0];
    if (!due || due.at > b.now) break;
    b.timers.shift();
    due.fn();
  }
}

export function drain(b, maxSteps = 20000) {
  let steps = 0;
  while (b.timers.length && steps++ < maxSteps) {
    b.timers.sort((p, q) => p.at - q.at);
    const due = b.timers.shift();
    b.now = Math.max(b.now ?? 0, due.at);
    due.fn();
  }
  return steps;
}
