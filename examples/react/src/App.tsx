import { useEffect, useState } from 'react';
import { Button } from '@dreadnought/ui/react';
import {
  CrudScreen,
  DependentFormScreen,
  FileManagerScreen,
  KanbanScreen,
  DashboardScreen,
  SourceChatScreen,
} from './scenarios/index.ts';
import { Primitives } from './Primitives.tsx';
import styles from './App.module.css';

const views = {
  crud: CrudScreen,
  'dependent-form': DependentFormScreen,
  files: FileManagerScreen,
  board: KanbanScreen,
  analytics: DashboardScreen,
  chat: SourceChatScreen,
  primitives: Primitives,
};

export function App() {
  const [screen, setScreen] = useState(() => window.location.hash.slice(1));
  useEffect(() => {
    const change = () => setScreen(window.location.hash.slice(1));
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  const active = Object.hasOwn(views, screen) ? (screen as keyof typeof views) : 'crud';
  const Screen = views[active];
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <a className={styles.brand} href="#crud">
          Dreadnought
        </a>
        <nav aria-label="Примеры приложения" className={styles.navigation}>
          {(
            [
              ['crud', 'Участники'],
              ['dependent-form', 'Заявка'],
              ['files', 'Файлы'],
              ['board', 'Доска'],
              ['analytics', 'Аналитика'],
              ['chat', 'Чат'],
              ['primitives', 'Примитивы'],
            ] as const
          ).map(([key, label]) => (
            <Button
              key={key}
              href={`#${key}`}
              size="compact"
              variant={active === key ? 'secondary' : 'ghosted'}
              aria-current={active === key ? 'page' : undefined}
            >
              {label}
            </Button>
          ))}
        </nav>
      </header>
      <main className={styles.content}>
        <Screen />
      </main>
      <footer className={styles.footer}>Dreadnought · Примеры композиции компонентов</footer>
    </div>
  );
}
