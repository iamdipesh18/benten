// Tiny Web Audio synth for Omnitrix-style bleeps. No audio files needed.
// Off by default; the preference is remembered per browser.
import { useSyncExternalStore } from "react";

const KEY = "ben10:sound";
let enabled = false;
try {
  enabled = localStorage.getItem(KEY) === "1";
} catch {}

const listeners = new Set();
let ctx = null;

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone({ type = "square", from, to = from, dur = 0.08, at = 0, vol = 0.06 }) {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime + at;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(to, t + dur);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

function noise({ dur = 0.5, at = 0, vol = 0.08 }) {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime + at;
  const buf = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const src = ac.createBufferSource();
  const filter = ac.createBiquadFilter();
  const gain = ac.createGain();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(400, t);
  filter.frequency.exponentialRampToValueAtTime(3000, t + dur);
  gain.gain.setValueAtTime(vol, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.buffer = buf;
  src.connect(filter).connect(gain).connect(ac.destination);
  src.start(t);
}

const sounds = {
  tick: () => tone({ from: 1400, to: 1100, dur: 0.035, vol: 0.035 }),
  arm: () => {
    tone({ from: 520, to: 880, dur: 0.12 });
    tone({ from: 880, to: 1320, dur: 0.12, at: 0.1 });
  },
  disarm: () => tone({ from: 880, to: 420, dur: 0.15 }),
  transform: () => {
    tone({ type: "sawtooth", from: 180, to: 1800, dur: 0.75, vol: 0.05 });
    tone({ type: "sine", from: 90, to: 60, dur: 0.9, at: 0.65, vol: 0.12 });
    noise({ dur: 0.7, at: 0.55, vol: 0.06 });
  },
  evolve: () => {
    tone({ type: "sawtooth", from: 120, to: 2400, dur: 0.9, vol: 0.05 });
    tone({ type: "square", from: 2400, to: 2400, dur: 0.06, at: 0.95, vol: 0.04 });
    noise({ dur: 0.8, at: 0.7, vol: 0.07 });
  },
  timeout: () => {
    [0, 0.18, 0.36].forEach((at) => tone({ from: 960, to: 960, dur: 0.12, at, vol: 0.05 }));
    tone({ type: "sawtooth", from: 900, to: 120, dur: 0.5, at: 0.55, vol: 0.05 });
  },
};

export function play(name) {
  if (!enabled) return;
  try {
    sounds[name]?.();
  } catch {}
}

export function setSoundEnabled(on) {
  enabled = on;
  try {
    localStorage.setItem(KEY, on ? "1" : "0");
  } catch {}
  if (on) play("arm");
  listeners.forEach((l) => l());
}

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useSoundEnabled() {
  return useSyncExternalStore(subscribe, () => enabled, () => false);
}
