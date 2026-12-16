import { Button } from '@dreadnought/ui/react';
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
  return (
    <section className={styles.hero} aria-labelledby="product-name">
      <div className={styles.art} aria-hidden="true">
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
    </section>
  );
}
