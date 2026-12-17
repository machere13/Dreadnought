import { useRef, useState } from 'react';
import { Button, Icon } from '@dreadnought/ui/react';
import { play } from './sound';
import styles from './ScreenGallery.module.css';

const screens = [
  ['files', 'Файловый менеджер', 'Дерево папок, фильтры и предпросмотр файлов'],
  ['board', 'Канбан', 'Перенос задач между этапами мышью и клавиатурой'],
  ['analytics', 'Аналитика', 'Сравнение запросов и ошибок за выбранный период'],
  ['crud', 'Участники', 'Поиск по команде, добавление и редактирование профилей'],
  ['dependent-form', 'Заявка на проект', 'Список проектов зависит от выбранной команды'],
  ['chat', 'Чат с источниками', 'Постепенный вывод ответа и ссылка на документацию'],
];

export function ScreenGallery() {
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function move(index: number) {
    const node = rail.current;
    const slide = node?.children[index];
    if (!node || !slide) return;
    const left = slide.getBoundingClientRect().left - node.children[0].getBoundingClientRect().left;
    node.scrollTo({ left });
    play('navigate');
  }

  return (
    <>
      <div className={styles.heading}>
        <h2 id="screens-title">Примеры интерфейсов</h2>
        <div className={styles.controls}>
          <span aria-live="polite" aria-atomic="true">
            <span className={styles.hidden}>{screens[active][1]} </span>
            {active + 1} / {screens.length}
          </span>
          <Button
            variant="outlined"
            aria-label="Предыдущий экран"
            aria-controls="screen-list"
            disabled={active === 0}
            icon={<Icon name="left" />}
            onClick={() => move(active - 1)}
          />
          <Button
            variant="outlined"
            aria-label="Следующий экран"
            aria-controls="screen-list"
            disabled={active === screens.length - 1}
            icon={<Icon name="right" />}
            onClick={() => move(active + 1)}
          />
        </div>
      </div>
      <div
        id="screen-list"
        ref={rail}
        className={styles.rail}
        role="group"
        aria-labelledby="screens-title"
        tabIndex={0}
        onScroll={({ currentTarget }) => {
          const end = currentTarget.scrollWidth - currentTarget.clientWidth;
          if (end > 0) {
            const progress = Math.max(0, Math.min(1, currentTarget.scrollLeft / end));
            setActive(Math.round(progress * (screens.length - 1)));
          }
        }}
        onKeyDown={(event) => {
          const keys: Record<string, number> = {
            ArrowLeft: active - 1,
            ArrowRight: active + 1,
            Home: 0,
            End: screens.length - 1,
          };
          if (!(event.key in keys) || event.altKey || event.metaKey || event.ctrlKey) return;
          event.preventDefault();
          move(keys[event.key]);
        }}
      >
        {screens.map(([slug, title, caption], index) => (
          <figure key={slug} aria-current={index === active ? 'true' : undefined}>
            <picture>
              <source media="(max-width: 640px)" srcSet={`/screens/${slug}-mobile.webp`} />
              <img src={`/screens/${slug}.webp`} alt={`Снимок экрана «${title}»`} loading="lazy" />
            </picture>
            <figcaption>
              <strong>{title}</strong>
              <span>{caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
