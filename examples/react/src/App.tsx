import { useEffect, useState } from 'react';
import { Button } from '@dreadnought/ui/react';
import {
  CrudScreen,
  DependentFormScreen,
  FileManagerScreen,
  KanbanScreen,
} from './scenarios/index.ts';
import { Primitives } from './Primitives.tsx';
import styles from './App.module.css';

export function App() {
  const [screen, setScreen] = useState(() => window.location.hash.slice(1));
  useEffect(() => {
    const change = () => setScreen(window.location.hash.slice(1));
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  const active = ['dependent-form', 'primitives', 'files', 'board'].includes(screen)
    ? screen
    : 'crud';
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
        {active === 'files' ? (
          <FileManagerScreen />
        ) : active === 'board' ? (
          <KanbanScreen />
        ) : active === 'dependent-form' ? (
          <DependentFormScreen />
        ) : active === 'primitives' ? (
          <Primitives />
        ) : (
          <CrudScreen />
        )}
      </main>
      <footer className={styles.footer}>Dreadnought · Примеры композиции компонентов</footer>
    </div>
  );
}
