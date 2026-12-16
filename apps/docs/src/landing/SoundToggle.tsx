import { useEffect, useState } from 'react';
import { Button } from '@dreadnought/ui/react';
import { disposeSound, play, setSound } from './sound';
import styles from './LandingHeader.module.css';

export function SoundToggle() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    function navigate(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest('a[href]')) play('navigate');
    }
    document.addEventListener('click', navigate, true);
    return () => {
      document.removeEventListener('click', navigate, true);
      disposeSound();
    };
  }, []);

  function toggle() {
    setSound(!enabled);
    setEnabled(!enabled);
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
