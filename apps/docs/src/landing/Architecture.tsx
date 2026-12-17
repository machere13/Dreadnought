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
        <h2>Три слоя<br />Pagination</h2>
        <div>
          <a href="/components/pagination/">Документация Pagination</a>
          <p>Выберите страницу в любом ряду кнопок. Все три слоя обновятся вместе</p>
        </div>
      </div>
      <div className={styles.row}>
        <h3>UI</h3>
        <p>Готовый компонент с темой библиотеки. Текущая страница подсвечена и подчёркнута</p>
        <div className={styles.preview}>
          <Pagination {...controls} aria-label="Страницы с оформлением UI" />
          <code>{`current={${page.current}}`}</code>
        </div>
      </div>
      <div className={styles.row}>
        <h3>Adapters</h3>
        <p>Адаптер создаёт доступные кнопки и обрабатывает нажатия. Здесь у них собственные стили</p>
        <div className={styles.preview}>
          <PaginationAdapter {...controls} aria-label="Страницы со своими стилями"
            slotClassNames={{ button: styles.page }} />
          <code>{`<button aria-current="page">${page.current}</button>`}</code>
        </div>
      </div>
      <div className={styles.row}>
        <h3>Core</h3>
        <p>Ядро вычисляет границы выборки и определяет, куда можно перейти дальше</p>
        <div className={styles.preview}>
          <output aria-live="polite">{page.offset + 1}–{page.end} <span>из {page.total}</span></output>
          <code>previous: {page.previous ?? '—'} · next: {page.next ?? '—'}</code>
        </div>
      </div>
    </div>
  );
}
