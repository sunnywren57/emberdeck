// Synthesized WebAudio: no sound files, everything is oscillators and noise.

let ctx = null;
let muted = false;
let ambientNodes = null;

export function isMuted() { return muted; }
export function setMuted(value) {
  muted = value;
  if (ambientNodes) ambientNodes.gain.gain.value = muted ? 0 : 0.035;
}

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type = 'sine', vol = 0.16, slideTo = null, delay = 0) {
  if (muted || !ensure()) return;
  const t = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t + dur);
  gain.gain.setValueAtTime(vol, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

function noise(dur, vol = 0.12, freq = 900, delay = 0) {
  if (muted || !ensure()) return;
  const t = ctx.currentTime + delay;
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = freq;
  const gain = ctx.createGain();
  gain.gain.value = vol;
  src.connect(filter).connect(gain).connect(ctx.destination);
  src.start(t);
}

export const sfx = {
  click: () => tone(660, 0.07, 'triangle', 0.08),
  select: () => tone(880, 0.09, 'triangle', 0.1, 1180),
  card: () => { noise(0.16, 0.1, 1600); tone(520, 0.12, 'triangle', 0.07, 760); },
  hit: () => { noise(0.14, 0.18, 500); tone(160, 0.16, 'square', 0.1, 70); },
  bigHit: () => { noise(0.3, 0.24, 320); tone(110, 0.34, 'square', 0.14, 45); },
  block: () => { tone(340, 0.14, 'triangle', 0.12); tone(510, 0.18, 'triangle', 0.08, null, 0.05); },
  hurt: () => tone(220, 0.22, 'sawtooth', 0.12, 110),
  burn: () => noise(0.35, 0.1, 2400),
  frost: () => { tone(1320, 0.2, 'sine', 0.08, 1760); noise(0.2, 0.05, 4200); },
  coin: () => { tone(988, 0.09, 'square', 0.06); tone(1319, 0.16, 'square', 0.06, null, 0.07); },
  potion: () => { tone(440, 0.14, 'sine', 0.1, 880); tone(880, 0.16, 'sine', 0.07, 1174, 0.1); },
  power: () => [392, 523, 659, 784].forEach((f, i) => tone(f, 0.22, 'triangle', 0.1, null, i * 0.07)),
  turn: () => tone(392, 0.12, 'triangle', 0.09, 523),
  victory: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, 0.3, 'triangle', 0.12, null, i * 0.13)),
  defeat: () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0.4, 'triangle', 0.11, null, i * 0.18)),
  death: () => { noise(0.4, 0.14, 700); tone(300, 0.4, 'sawtooth', 0.08, 60); },
};

export function startAmbient() {
  if (ambientNodes || !ensure()) return;
  const gain = ctx.createGain();
  gain.gain.value = muted ? 0 : 0.035;
  gain.connect(ctx.destination);
  const oscs = [110, 164.8, 220].map((f, i) => {
    const o = ctx.createOscillator();
    o.type = i === 2 ? 'triangle' : 'sine';
    o.frequency.value = f;
    const g = ctx.createGain();
    g.gain.value = i === 0 ? 0.7 : 0.32;
    o.connect(g).connect(gain);
    o.start();
    return o;
  });
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.07;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.014;
  lfo.connect(lfoGain).connect(gain.gain);
  lfo.start();
  ambientNodes = { gain, oscs, lfo };
}
