import { useEffect, useState } from 'react';
import { Button } from '@dreadnought/ui/react';
import styles from './DocsShell.module.css';

import { docsThemeKey } from './docsThemeKey.mjs';

export function DocsThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.dataset.dreadnoughtSurface === 'light');
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.dreadnoughtSurface !== 'light';
    if (next) root.dataset.dreadnoughtSurface = 'light';
    else delete root.dataset.dreadnoughtSurface;
    setLight(next);
    try {
      localStorage.setItem(docsThemeKey, next ? 'light' : 'dark');
    } catch {
      return;
    }
  }

  return (
    <Button
      variant="ghosted"
      size="compact"
      className={styles.themeToggle}
      aria-label="Светлая тема"
      aria-pressed={light}
      title={light ? 'Включить тёмную тему' : 'Включить светлую тему'}
      onClick={toggle}
      icon={
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <g className={styles.sun}>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
          </g>
          <path className={styles.moon} d="M20.8 14.2A9 9 0 0 1 9.8 3.2a9 9 0 1 0 11 11Z" />
        </svg>
      }
    />
  );
}
