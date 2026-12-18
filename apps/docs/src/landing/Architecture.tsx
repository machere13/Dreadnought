import { useState } from 'react';
import { getPaginationState } from '@dreadnought/core';
import { PaginationAdapter } from '@dreadnought/react/unstyled';
import { Pagination } from '@dreadnought/ui/react';
import styles from './Architecture.module.css';

export function Architecture() {
  const [current, setCurrent] = useState(2);
  const options = { total: 37, pageSize: 10, current };
  const page = getPaginationState(options);
  const controls = { ...options, onChange: setCurrent };

  return (
    <div className={styles.demo}>
      <h2 id="layers-title" className={styles.heading} data-depth="">Как устроена библиотека</h2>
      <div className={styles.row} data-depth="">
        <h3>UI</h3>
        <p>Готовые компоненты берут цвета, размеры и отступы из темы. Их можно настроить для всего интерфейса сразу</p>
        <div className={styles.preview}>
          <Pagination {...controls} aria-label="Страницы с оформлением UI" />
          <code>{`current={${page.current}}`}</code>
        </div>
      </div>
      <div className={styles.row} data-depth="">
        <h3>Adapters</h3>
        <p>Адаптеры связывают логику ядра с разметкой и обрабатывают действия пользователя. Стили можно написать самостоятельно</p>
        <div className={styles.preview}>
          <PaginationAdapter {...controls} aria-label="Страницы со своими стилями"
            slotClassNames={{ button: styles.page }} />
          <code>{`<button aria-current="page">${page.current}</button>`}</code>
        </div>
      </div>
      <div className={styles.row} data-depth="">
        <h3>Core</h3>
        <p>Ядро определяет, как меняется состояние компонента и какие действия доступны. Эта логика не зависит от фреймворка</p>
        <div className={styles.preview}>
          <output aria-live="polite">{page.offset + 1}–{page.end} <span>из {page.total}</span></output>
          <code>{`previous: ${page.previous}, next: ${page.next}`}</code>
        </div>
      </div>
    </div>
  );
}
