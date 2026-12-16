import { useEffect, useState } from 'react';
import { Button, Slider, Switch } from '@dreadnought/ui/react';
import { Film } from './Examples';
import styles from './Hero.module.css';

export function Actions() {
  return (
    <div className={styles.actions}>
      <Button href="/getting-started/">
        Начать работу <span aria-hidden>↗</span>
      </Button>
      <Film />
    </div>
  );
}

export function Hero() {
  const [light, setLight] = useState(68);
  const [moving, setMoving] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setMoving(!media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  return (
    <section className={styles.hero} aria-labelledby="product-name">
      <div
        className={styles.art}
        style={{ opacity: light / 100 }}
        data-moving={moving}
        aria-hidden="true"
      >
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className={styles.center}>
        <h1 id="product-name">Dreadnought</h1>
        <p>Библиотека UI-компонентов для&nbsp;разработчиков и&nbsp;LLM</p>
        <Actions />
      </div>
      <div className={styles.controls}>
        <div>
          <span>Свет</span>
          <Slider aria-label="Свет" value={light} onValueChange={setLight} />
          <output>{light}%</output>
        </div>
        <Switch checked={moving} onChange={(e) => setMoving(e.currentTarget.checked)}>
          Движение
        </Switch>
      </div>
    </section>
  );
}
