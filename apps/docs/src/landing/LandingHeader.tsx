import { Button, Dropdown, Icon } from '@dreadnought/ui/react';
import styles from './LandingHeader.module.css';

const sections = [
  { value: 'components', label: 'Компоненты' },
  { value: 'layers', label: 'Архитектура' },
  { value: 'ai', label: 'Для ИИ' },
].map((section) => ({ ...section, href: '#' + section.value }));

export function LandingHeader() {
  return (
    <nav aria-label="Основная навигация" className={styles.bar}>
      <a href="#top" className={styles.logo} aria-label="Dreadnought — наверх">
        <img width="30" height="30" src="/brand/dreadnought-mark-light.svg" alt="" />
      </a>
      <div className={styles.links}>
        {sections.map(({ value, label, href }) => (
          <a key={value} href={href}>{label}</a>
        ))}
      </div>
      <Button href="/getting-started/" className={styles.docs}>
        Документация <span aria-hidden="true">↗</span>
      </Button>
      <div className={styles.mobile}>
        <Dropdown items={sections} placement="bottomRight" aria-label="Разделы страницы">
          {(trigger) => (
            <Button {...trigger} variant="ghosted" icon={<Icon name="menu" />} aria-label="Меню" />
          )}
        </Dropdown>
      </div>
    </nav>
  );
}
