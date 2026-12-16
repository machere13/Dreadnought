const cues = {
  enable: [392, 587, 784],
  disable: [784, 587, 392],
  on: [523, 784],
  off: [523, 349],
  open: [294, 440],
  close: [440, 294],
  select: [880],
  remove: [330],
  clear: [494, 247],
  navigate: [659],
} as const;

type Cue = keyof typeof cues;
let audio: AudioContext | undefined;

export function play(cue: Cue) {
  const context = audio;
  if (!context) return;
  const notes = cues[cue];
  const duration = notes.length === 1 ? 0.075 : 0.13;
  const start = context.currentTime;

  notes.forEach((frequency, index) => {
    const at = start + index * 0.055;
    const tone = context.createOscillator();
    const gain = context.createGain();
    tone.frequency.setValueAtTime(frequency, at);
    tone.frequency.exponentialRampToValueAtTime(frequency * 0.94, at + duration);
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(0.045, at + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    tone.connect(gain).connect(context.destination);
    if (cue === 'disable' && index === notes.length - 1) {
      tone.onended = () => void context.close();
    }
    tone.start(at);
    tone.stop(at + duration);
  });
}

export function setSound(enabled: boolean) {
  if (enabled) {
    audio = new AudioContext();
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
