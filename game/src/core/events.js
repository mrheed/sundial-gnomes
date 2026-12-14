// A tiny publish/subscribe bus: rules announce what happened, the HUD, audio and log listen.
const listeners = new Map();

export function on(type, fn) {
  if (!listeners.has(type)) listeners.set(type, []);
  listeners.get(type).push(fn);
}

export function emit(type, payload) {
  for (const fn of listeners.get(type) ?? []) fn(payload);
  for (const fn of listeners.get('*') ?? []) fn(type, payload);
}

export function clearListeners() {
  listeners.clear();
}
