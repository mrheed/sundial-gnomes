// A tiny WebAudio synth: one shared context (opened on the first click or key, as browsers ask),
// a master volume, and helpers for blips, sweeps and noise bursts. No sound files at all.
let ctx = null;
let master = null;
export const audioState = { muted: false, ready: false };

export function unlockAudio() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.32;
  master.connect(ctx.destination);
  audioState.ready = true;
}

export function setMuted(m) {
  audioState.muted = m;
  if (master) master.gain.value = m ? 0 : 0.32;
}

export function tone(freq, dur, { type = 'triangle', vol = 0.5, slide = 0, delay = 0 } = {}) {
  if (!ctx || audioState.muted) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g);
  g.connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function noise(dur, { vol = 0.3, freq = 1200, delay = 0 } = {}) {
  if (!ctx || audioState.muted) return;
  const t0 = ctx.currentTime + delay;
  const len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.value = vol;
  src.connect(filter);
  filter.connect(g);
  g.connect(master);
  src.start(t0);
}

export function audioTime() {
  return ctx ? ctx.currentTime : 0;
}
