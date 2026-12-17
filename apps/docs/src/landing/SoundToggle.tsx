import { useEffect, useState } from 'react';
import { Button } from '@dreadnought/ui/react';
import { disposeSound, play, rememberSound, soundChoice, setSound, syncVisibility } from './sound';
import styles from './SoundToggle.module.css';

export function SoundToggle() {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(typeof AudioContext !== 'undefined');
    const intro = document.querySelector('.intro');
    function enableIntroSound() {
      setEnabled(true);
      void setSound(true).catch(() => {
        rememberSound(false);
        setEnabled(false);
      });
    }
    // A slow island can mount after the intro has already been dismissed.
    if (typeof AudioContext !== 'undefined' && soundChoice() === 'on') enableIntroSound();
    else intro?.addEventListener('enable-sound', enableIntroSound, { once: true });
    function navigate(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest('a[href]')) play('navigate');
    }
    function hover(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return;
      const item = event.target.closest('a[href], button:enabled');
      if (!item || item.classList.contains(styles.sound) || item.getAttribute('aria-controls') === 'screen-list') return;
      if (!(event.relatedTarget instanceof Node && item.contains(event.relatedTarget))) play('hover');
    }
    function pageHide(event: PageTransitionEvent) {
      if (!event.persisted) disposeSound();
    }
    window.addEventListener('pagehide', pageHide);
    document.addEventListener('pointerover', hover);
    document.addEventListener('visibilitychange', syncVisibility);
    document.addEventListener('click', navigate, true);
    return () => {
      intro?.removeEventListener('enable-sound', enableIntroSound);
      document.removeEventListener('click', navigate, true);
      document.removeEventListener('pointerover', hover);
      document.removeEventListener('visibilitychange', syncVisibility);
      window.removeEventListener('pagehide', pageHide);
      disposeSound();
    };
  }, []);

  function toggle() {
    rememberSound(!enabled);
    void setSound(!enabled).catch(() => {
      rememberSound(false);
      setEnabled(false);
    });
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
