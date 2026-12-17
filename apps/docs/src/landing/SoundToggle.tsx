import { useEffect, useState } from 'react';
import { Button } from '@dreadnought/ui/react';
import { disposeSound, play, setSound, syncVisibility } from './sound';
import styles from './SoundToggle.module.css';

export function SoundToggle() {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(typeof AudioContext !== 'undefined');
    const intro = document.querySelector<HTMLElement & { audioContext?: AudioContext }>('.intro');
    function enableIntroSound() {
      if (!intro?.audioContext) return;
      const context = intro.audioContext;
      delete intro.audioContext;
      setEnabled(true);
      void setSound(true, context).catch(() => {
        setEnabled(false);
        intro.removeAttribute('data-sound');
      });
    }
    intro?.addEventListener('enable-sound', enableIntroSound);
    enableIntroSound();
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
      intro?.removeEventListener('enable-sound', enableIntroSound);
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
      data-sound-toggle=""
      variant="ghosted"
      disabled={!ready}
      aria-label="Звуки интерфейса"
      aria-pressed={enabled}
      onClick={toggle}
    >
      <span className={styles.label} aria-hidden="true">
        Звук {enabled ? 'вкл' : 'выкл'}
      </span>
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" aria-hidden="true">
        <circle cx="16" cy="16" r="15" opacity=".42" />
        <circle className={styles.rim} cx="16" cy="16" r="15" pathLength="1" />
        <path className={styles.wave} strokeWidth="1.5" strokeLinecap="round"
          d="M7 16Q8.5 16 10 16T13 16T16 16T19 16T22 16T25 16" />
      </svg>
    </Button>
  );
}
