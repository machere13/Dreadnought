import { Mark } from '@dreadnought/ui/react';

export function MarkShapesDemo() {
  return (
    <ul
      aria-label="Формы маркера"
      style={{ display: 'grid', gap: 12, listStyle: 'none', padding: 0 }}
    >
      <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <Mark shape="circle" />
        <span>Ожидает проверки</span>
      </li>
      <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <Mark shape="square" color="var(--dreadnought-color-status-success)" />
        <span>Проверено</span>
      </li>
    </ul>
  );
}
