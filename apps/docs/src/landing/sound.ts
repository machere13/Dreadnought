const cues = {
  enable: [0, 2.45, 1],
  disable: [7.5, 2.45, 0.75],
  open: [2.5, 2.45, 0.7],
  close: [5, 2.45, 0.52],
  navigate: [2.5, 2.45, 0.48],
  hover: [10, 0.96, 0.36],
} as const;

type Cue = keyof typeof cues;
type Player = { context: AudioContext; buffer: AudioBuffer; mix: GainNode };
let fading: AudioContext | undefined;
let player: Player | undefined;
let pending: AudioContext | undefined;
let lastNavigation = -Infinity;
let lastHover = -Infinity;

function trigger({ context, buffer, mix }: Player, cue: Cue) {
  const now = context.currentTime;
  const [offset, duration, level] = cues[cue];
  const source = context.createBufferSource();
  const gain = context.createGain();
  source.buffer = buffer;
  source.connect(gain).connect(cue === 'disable' ? context.destination : mix);
  gain.gain.setValueAtTime(level, now);
  const hover = cue === 'hover';
  const variant = hover ? Math.floor(Math.random() * 3) : 0;
  source.playbackRate.value = cue === 'navigate' ? 0.96 + Math.random() * 0.08 : 1;
  const end = now + duration / source.playbackRate.value;
  gain.gain.setValueAtTime(level, end - 0.12);
  gain.gain.linearRampToValueAtTime(0, end);
  source.start(now, offset + variant, duration);
  return source;
}

export function play(cue: Cue) {
  if (!player || document.hidden) return;
  const now = player.context.currentTime;
  if (cue === 'hover') {
    if (now - lastHover < 0.18 || now - lastNavigation < 0.3) return;
    lastHover = now;
  } else {
    if (cue === 'navigate' && now - lastNavigation < 0.15) return;
    lastNavigation = now;
  }
  trigger(player, cue);
}

export async function setSound(enabled: boolean) {
  if (!enabled) {
    if (pending) void pending.close();
    pending = undefined;
    if (player) {
      const current = player;
      player = undefined;
      const { context, mix } = current;
      mix.gain.setTargetAtTime(0, context.currentTime, 0.04);
      if (context.state === 'running') {
        fading = context;
        trigger(current, 'disable').onended = () => {
          if (fading !== context) return;
          fading = undefined;
          void context.close();
        };
      } else void context.close();
    }
    return;
  }

  void fading?.close();
  fading = undefined;
  const context = new AudioContext();
  pending = context;
  try {
    const [, buffer] = await Promise.all([
      context.resume(),
      fetch('/audio/abyss.mp3').then(async response => {
        if (!response.ok) throw new Error('Abyss audio unavailable');
        return context.decodeAudioData(await response.arrayBuffer());
      }),
    ]);
    if (pending !== context) return;
    pending = undefined;
    const bed = context.createBufferSource();
    bed.buffer = buffer;
    bed.loop = true;
    bed.loopStart = 13.5;
    bed.loopEnd = 21.5;
    const mix = context.createGain();
    const ambient = context.createGain();
    ambient.gain.value = 0;
    ambient.gain.setTargetAtTime(0.65, context.currentTime, 0.4);
    bed.connect(ambient).connect(mix).connect(context.destination);
    bed.start(0, bed.loopStart);
    player = { context, buffer, mix };
    lastNavigation = lastHover = -Infinity;
    play('enable');
    syncVisibility();
  } catch (error) {
    if (pending !== context) return;
    pending = undefined;
    void context.close();
    throw error;
  }
}

export function syncVisibility() {
  if (!player) return;
  if (document.hidden) void player.context.suspend();
  else void player.context.resume();
}

export function disposeSound() {
  void fading?.close();
  fading = undefined;
  void pending?.close();
  void player?.context.close();
  pending = player = undefined;
}

export function playDisclosure(open: boolean) {
  play(open ? 'open' : 'close');
}
