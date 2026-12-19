import { Layout } from '@dreadnought/ui/react';
import type { ReactNode } from 'react';
import styles from './DocsShell.module.css';

export function Header({ children }: { children?: ReactNode }) {
  return (
    <Layout.Header className={styles.header}>
      <a className={styles.brand} href="/" title="На главную">
        <img src="/brand/dreadnought-mark-light.svg" alt="" width="28" height="28" />
        Dreadnought
      </a>
      {children}
    </Layout.Header>
  );
}
