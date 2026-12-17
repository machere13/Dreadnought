import { Button } from '@dreadnought/ui/react';
import { Film } from './Examples';
import styles from './Hero.module.css';

export function Actions() {
  return (
    <div className={styles.actions}>
      <Button href="/getting-started/">Начать работу</Button>
      <Film />
    </div>
  );
}

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="product-name">
      <div className={styles.art} aria-hidden="true">
        <div data-horizon="">
          <i />
          <div data-surface="">
            <i />
            <i />
            <i />
          </div>
          <i />
        </div>
      </div>
      <div className={styles.center} data-depth="">
        <p id="product-name">Dreadnought</p>
        <h1>Библиотека UI-компонентов для&nbsp;разработчиков и&nbsp;LLM</h1>
        <Actions />
      </div>
    </section>
  );
}
