import { memo, useLayoutEffect, useRef, useState } from 'react';
import { Button, CrudView } from '@dreadnought/ui/react';
import styles from './Customization.module.css';

const themes = [
  { id: 'graphite', name: 'Графит' },
  { id: 'paper', name: 'Бумага' },
  { id: 'studio', name: 'Студия' },
];

const projects = [
  { id: '1', name: 'Библиотека компонентов', team: 'Платформа', owner: 'Анна Орлова', status: 'В работе' },
  { id: '2', name: 'Личный кабинет', team: 'Продукт', owner: 'Марк Серов', status: 'На проверке' },
  { id: '3', name: 'Редактор тем', team: 'Платформа', owner: 'Даша Волкова', status: 'В плане' },
  { id: '4', name: 'Центр уведомлений', team: 'Продукт', owner: 'Марк Серов', status: 'В работе' },
  { id: '5', name: 'Поиск по документации', team: 'Платформа', owner: 'Анна Орлова', status: 'Готово' },
];

const Projects = memo(function Projects() {
  return (
    <CrudView
      title="Проекты"
      headingLevel={3}
      defaultRows={projects}
      rowKey={row => row.id}
      grid={{ scroll: { x: 880 } }}
      fields={[
        { key: 'name', label: 'Проект', required: true },
        { key: 'team', label: 'Команда', required: true, filter: true },
        { key: 'owner', label: 'Ответственный', required: true },
        { key: 'status', label: 'Статус', required: true, filter: true },
      ]}
      onSave={({ name = '', team = '', owner = '', status = '' }, row) => ({
        id: row?.id ?? crypto.randomUUID(),
        name: name.trim(),
        team: team.trim(),
        owner: owner.trim(),
        status: status.trim(),
      })}
    />
  );
});

export function Customization() {
  const [theme, setTheme] = useState(themes[0]!);
  const workspace = useRef<HTMLDivElement>(null);
  const previousHeight = useRef(0);

  function choose(item: typeof theme) {
    if (item === theme) return;
    previousHeight.current = workspace.current?.getBoundingClientRect().height ?? 0;
    setTheme(item);
  }

  useLayoutEffect(() => {
    const node = workspace.current;
    if (!node || !previousHeight.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Let the browser lay out the new density once, then interpolate on the compositor.
    const ratio = previousHeight.current / node.offsetHeight;
    if (!Number.isFinite(ratio) || ratio === 1) return;
    const animation = node.animate(
      [{ scale: '1 ' + ratio }, { scale: '1 1' }],
      { duration: 360, easing: 'cubic-bezier(.22, 1, .36, 1)' },
    );
    return () => animation.cancel();
  }, [theme]);

  return (
    <div className={styles.frame} data-theme={theme.id}>
      <div className={styles.copy} data-depth="">
        <h2 id="theme-title">Настройка оформления</h2>
        <div className={styles.choices} role="group" aria-label="Тема интерфейса">
          {themes.map(item => (
            <Button
              key={item.id}
              aria-pressed={theme === item}
              variant={theme === item ? 'primary' : 'ghosted'}
              onClick={() => choose(item)}
            >
              {item.name}
            </Button>
          ))}
        </div>
      </div>
      <div ref={workspace} className={styles.workspace} data-depth="" data-dreadnought-surface={theme.id === 'paper' ? 'light' : undefined}>
        <Projects />
      </div>
    </div>
  );
}
