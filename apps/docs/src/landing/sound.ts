const cues = {
  enable:   { from: 63, to: 108, duration: 1.15, level: 0.091 },
  disable:  { from: 108, to: 48, duration: 0.62, level: 0.082 },
  on:       { from: 105, to: 145, duration: 0.36, level: 0.055 },
  off:      { from: 145, to: 85, duration: 0.32, level: 0.055 },
  open:     { from: 76, to: 114, duration: 0.55, level: 0.067 },
  close:    { from: 114, to: 71, duration: 0.42, level: 0.063 },
  select:   { from: 162, to: 154, duration: 0.21, level: 0.046 },
  remove:   { from: 129, to: 93, duration: 0.24, level: 0.048 },
  clear:    { from: 150, to: 65, duration: 0.4, level: 0.054 },
  navigate: { from: 93, to: 87, duration: 0.38, level: 0.061 },
} as const;

type Cue = keyof typeof cues;
let audio: AudioContext | undefined;
let lastNavigation = -Infinity;

export function play(cue: Cue) {
  const context = audio;
  if (!context) return;
  const start = context.currentTime;
  if (cue === 'navigate') {
    if (start - lastNavigation < 0.09) return;
    lastNavigation = start;
  }

  const { from, to, duration, level } = cues[cue];
  const resonance = (base: number, end: number, volume: number, attack: number, length: number, delay = 0) => {
    const at = start + delay;
    const tone = context.createOscillator();
    const gain = context.createGain();
    tone.frequency.setValueAtTime(base, at);
    tone.frequency.exponentialRampToValueAtTime(end, at + length * 0.56);
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(level * volume, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.00001, at + length);
    gain.gain.linearRampToValueAtTime(0, at + length + 0.005);
    tone.connect(gain).connect(context.destination);
    tone.start(at);
    tone.stop(at + length + 0.005);
    return tone;
  };

  resonance(from, to, 1, 0.012, duration);
  resonance(from * 2, to * 2, 0.49, 0.014, duration * 0.84);
  resonance(to * 7.13, to * 6.97, 0.21, 0.002, 0.085);
  resonance(to * 11.6, to * 11.5, 0.09, 0.002, 0.048);
  const ring = to * 3.17;
  resonance(ring, ring * 0.98, 0.25, 0.016, duration * 0.9);
  const echo = resonance(ring + 3, ring * 0.97, 0.11, 0.045, duration, duration * 0.22);
  if (cue === 'disable') echo.onended = () => void context.close();
}

export function setSound(enabled: boolean) {
  if (enabled === Boolean(audio)) return;
  if (enabled) {
    audio = new AudioContext();
    lastNavigation = -Infinity;
    play('enable');
  } else {
    play('disable');
    audio = undefined;
  }
}

export function disposeSound() {
  void audio?.close();
  audio = undefined;
}

export function playDisclosure(open: boolean) {
  play(open ? 'open' : 'close');
}
