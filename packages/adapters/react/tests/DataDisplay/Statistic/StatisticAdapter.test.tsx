import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { StatisticAdapter } from '../../../src/unstyled.ts';

afterEach(cleanup);

it('associates the label and number and keeps the sign visible for an inverted tone', () => {
  const { container } = render(
    <StatisticAdapter
      label="Время ответа"
      value={242}
      unit="мс"
      change={{ value: -30, label: 'к прошлой неделе', tone: 'positive' }}
    />,
  );
  expect(container.querySelector('dt')?.textContent).toBe('Время ответа');
  expect(container.querySelector('dd')?.textContent).toContain('242');
  expect(screen.getByText('мс')).toBeTruthy();
  const change = container.querySelector('[data-slot=change]');
  expect(change?.getAttribute('data-direction')).toBe('down');
  expect(change?.getAttribute('data-tone')).toBe('positive');
  expect(change?.textContent).toContain('-30');
  expect(change?.textContent).toContain('к прошлой неделе');
});

it('shows custom fallback without the unit or change when no value is available', () => {
  render(
    <StatisticAdapter
      label="Заказы"
      value={null}
      unit="шт."
      change={{ value: 24 }}
      emptyText="Нет данных"
    />,
  );
  expect(screen.getByText('Нет данных')).toBeTruthy();
  expect(screen.queryByText('шт.')).toBeNull();
  expect(screen.queryByText('+24')).toBeNull();
});
