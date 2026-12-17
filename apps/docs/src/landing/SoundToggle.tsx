import { useEffect, useState } from 'react';
import { Button } from '@dreadnought/ui/react';
import { disposeSound, play, setSound, syncVisibility } from './sound';
import styles from './LandingHeader.module.css';

export function SoundToggle() {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(typeof AudioContext !== 'undefined');
    function navigate(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest('a[href]')) play('navigate');
    }
    function hover(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return;
      const item = event.target.closest('a[href], button:enabled');
      if (!item || item.classList.contains(styles.sound) || item.getAttribute('aria-controls') === 'screen-list') return;
      if (!(event.relatedTarget instanceof Node && item.contains(event.relatedTarget))) play('hover');
    }
    document.addEventListener('pointerover', hover);
    document.addEventListener('visibilitychange', syncVisibility);
    document.addEventListener('click', navigate, true);
    return () => {
      document.removeEventListener('click', navigate, true);
      document.removeEventListener('pointerover', hover);
      document.removeEventListener('visibilitychange', syncVisibility);
      disposeSound();
    };
  }, []);

  function toggle() {
    void setSound(!enabled).catch(() => setEnabled(false));
    setEnabled(!enabled);
  }

  return (
    <Button
      className={styles.sound}
      variant="ghosted"
      disabled={!ready}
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
