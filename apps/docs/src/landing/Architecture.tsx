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
      <div className={styles.heading}>
        <h2>Три слоя<br />одной библиотеки</h2>
        <div>
          <a href="/components/pagination/">Документация Pagination</a>
          <p>Выберите страницу и проследите, как связаны логика, поведение и оформление компонента</p>
        </div>
      </div>
      <div className={styles.row}>
        <h3>UI</h3>
        <p>Готовые компоненты используют тему библиотеки. В Pagination она задаёт вид кнопок и выделение текущей страницы</p>
        <div className={styles.preview}>
          <Pagination {...controls} aria-label="Страницы с оформлением UI" />
          <code>{`current={${page.current}}`}</code>
        </div>
      </div>
      <div className={styles.row}>
        <h3>Adapters</h3>
        <p>Адаптер отвечает за разметку и обработку нажатий. Кнопки можно оформить по-своему, сохранив управление с клавиатуры</p>
        <div className={styles.preview}>
          <PaginationAdapter {...controls} aria-label="Страницы со своими стилями"
            slotClassNames={{ button: styles.page }} />
          <code>{`<button aria-current="page">${page.current}</button>`}</code>
        </div>
      </div>
      <div className={styles.row}>
        <h3>Core</h3>
        <p>Ядро работает независимо от фреймворка. Для Pagination оно вычисляет диапазон записей и номера соседних страниц</p>
        <div className={styles.preview}>
          <output aria-live="polite">{page.offset + 1}–{page.end} <span>из {page.total}</span></output>
          <code>{`previous: ${page.previous}, next: ${page.next}`}</code>
        </div>
      </div>
    </div>
  );
}
