import { useEffect, useState } from 'react';
import { Button } from '@dreadnought/ui/react';
import styles from './LandingHeader.module.css';

function playTone(context: AudioContext, frequency: number) {
  const tone = context.createOscillator();
  const gain = context.createGain();
  const now = context.currentTime;
  tone.frequency.setValueAtTime(frequency, now);
  tone.frequency.exponentialRampToValueAtTime(frequency * 0.75, now + 0.08);
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.055, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
  tone.connect(gain).connect(context.destination);
  tone.start(now);
  tone.stop(now + 0.11);
}

export function SoundToggle() {
  const [audio, setAudio] = useState<AudioContext | null>(null);
  const enabled = audio !== null;

  useEffect(() => {
    if (!audio) return;
    const click = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest('button, a, [role="option"], [role="switch"]');
      if (!target || target.matches('[aria-disabled="true"]') || target.classList.contains(styles.sound)) return;
      playTone(audio, target.matches('a') ? 620 : 440);
    };
    document.addEventListener('click', click, true);
    return () => {
      document.removeEventListener('click', click, true);
      void audio.close();
    };
  }, [audio]);

  function toggle() {
    if (audio) return setAudio(null);
    const context = new AudioContext();
    playTone(context, 740);
    setAudio(context);
  }

  return (
    <Button
      className={styles.sound}
      variant="ghosted"
      aria-label="Звуки интерфейса"
      aria-pressed={enabled}
      title={enabled ? 'Выключить звуки' : 'Включить звуки'}
      onClick={toggle}
    >
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor"
        strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 8h4l5-4v14l-5-4H2z" />
        <path d={enabled ? 'M14 8q3 3 0 6M17 5q6 6 0 12' : 'M15 9l4 4m0-4-4 4'} />
      </svg>
    </Button>
  );
}
