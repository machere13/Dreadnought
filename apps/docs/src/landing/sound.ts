import { audioTrack } from './media';

const cues = {
  open: [0, 2.45, 0.55],
  close: [2.5, 2.45, 0.42],
  navigate: [17, 0.65, 0.5],
  turn: [17, 0.65, 0.55],
  hover: [5, 0.96, 0.28],
} as const;

type Cue = keyof typeof cues;
type Player = { context: AudioContext; buffer: AudioBuffer; mix: GainNode; bed: AudioBufferSourceNode };
let fading: AudioContext | undefined;
let player: Player | undefined;
let pending: AudioContext | undefined;
let lastNavigation = -Infinity;
let lastHover = -Infinity;

const preference = 'dreadnought.landing.sound';

export function soundChoice() {
  try {
    return sessionStorage.getItem(preference);
  } catch {
    return null;
  }
}

export function rememberSound(enabled: boolean) {
  try {
    sessionStorage.setItem(preference, enabled ? 'on' : 'off');
  } catch {
    // Storage can be blocked even when audio is available.
  }
}

function trigger({ context, buffer, mix }: Player, cue: Cue, direction: number) {
  const now = context.currentTime;
  const [offset, duration, level] = cues[cue];
  const source = context.createBufferSource();
  const gain = context.createGain();
  source.buffer = buffer;
  const attack = cue === 'turn' ? 0.19 : 0;
  if (cue === 'turn') {
    source.playbackRate.value = 0.76;
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 580;
    filter.Q.value = -3;
    source.connect(filter).connect(gain);
    const pan = context.createStereoPanner();
    const side = Math.sign(direction);
    pan.pan.setValueAtTime(-0.25 * side, now);
    pan.pan.linearRampToValueAtTime(0.35 * side, now + 0.48);
    gain.connect(pan).connect(mix);
  } else source.connect(gain).connect(mix);
  if (attack) {
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(level, now + attack);
  } else gain.gain.setValueAtTime(level, now);
  const hover = cue === 'hover';
  const variant = hover ? Math.floor(Math.random() * 3) : 0;
  const end = now + duration / source.playbackRate.value;
  gain.gain.setValueAtTime(level, end - 0.12);
  gain.gain.linearRampToValueAtTime(0, end);
  source.start(now, offset + variant, duration);
}

export function play(cue: Cue, direction = 0) {
  if (!player || document.hidden) return;
  const now = player.context.currentTime;
  if (cue === 'hover') {
    if (now - lastHover < 0.18 || now - lastNavigation < 0.3) return;
    lastHover = now;
  } else {
    if ((cue === 'navigate' || cue === 'turn') && now - lastNavigation < 0.15) return;
    lastNavigation = now;
  }
  trigger(player, cue, direction);
}

export async function setSound(enabled: boolean) {
  if (!enabled) {
    if (pending) void pending.close();
    pending = undefined;
    if (player) {
      const current = player;
      player = undefined;
      const { context, mix, bed } = current;
      mix.gain.setTargetAtTime(0, context.currentTime, 0.055);
      if (context.state === 'running') {
        fading = context;
        bed.onended = () => {
          if (fading !== context) return;
          fading = undefined;
          void context.close();
        };
        bed.stop(context.currentTime + 0.36);
      } else void context.close();
    }
    return;
  }

  void fading?.close();
  fading = undefined;
  const context = new AudioContext();
  pending = context;
  const unlock = new AbortController();
  function resume() {
    if (context.state === 'suspended') void syncContext(context, false);
  }
  window.addEventListener('pointerup', resume, { signal: unlock.signal });
  window.addEventListener('keydown', resume, { signal: unlock.signal });
  context.addEventListener('statechange', () => {
    if (context.state === 'closed') unlock.abort();
  }, { signal: unlock.signal });
  try {
    const [, buffer] = await Promise.all([
      context.resume(),
      audioTrack().then(async track => context.decodeAudioData(await track.arrayBuffer())),
    ]);
    if (pending !== context) return;
    pending = undefined;
    const bed = context.createBufferSource();
    bed.buffer = buffer;
    bed.loop = true;
    bed.loopStart = 8.5;
    bed.loopEnd = 16.5;
    const mix = context.createGain();
    const ambient = context.createGain();
    ambient.gain.value = 0;
    ambient.gain.setTargetAtTime(0.65, context.currentTime, 0.4);
    bed.connect(ambient).connect(mix).connect(context.destination);
    bed.start(0, bed.loopStart);
    player = { context, buffer, mix, bed };
    lastNavigation = lastHover = -Infinity;
    syncVisibility();
  } catch (error) {
    if (pending !== context) return;
    pending = undefined;
    void context.close();
    throw error;
  } finally {
    unlock.abort();
  }
}

async function syncContext(context: AudioContext, hidden: boolean) {
  try {
    if (hidden && context.state === 'running') await context.suspend();
    if (!hidden && context.state === 'suspended') await context.resume();
  } catch (error) {
    // Navigation can close the context while suspend/resume is in flight.
    if (context.state !== 'closed') throw error;
  }
}

export function syncVisibility() {
  if (player) void syncContext(player.context, document.hidden);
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
