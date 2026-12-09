import { Layout } from '@dreadnought/ui/react';
import type { ReactNode } from 'react';
import styles from './DocsShell.module.css';

export function Header({ children }: { children?: ReactNode }) {
  return (
    <Layout.Header className={styles.header}>
      <h4 className={styles.brand}>
        <a href="/" title="На главную">
          Dreadnought
        </a>
      </h4>
      {children}
    </Layout.Header>
  );
}
