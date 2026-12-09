import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { DescriptionsAdapter } from '../../../src/unstyled.ts';

afterEach(cleanup);

it('groups native terms and values in reading order and preserves links and zero', () => {
  const { container } = render(
    <DescriptionsAdapter
      aria-label="Детали заказа"
      columns={3}
      items={[
        { id: 'price', label: 'К оплате', value: 0 },
        { id: 'invoice', label: 'Счёт', value: <a href="/invoice">Открыть счёт</a>, span: 2 },
        { id: 'comment', label: 'Комментарий', value: null, span: 'full' },
      ]}
    />,
  );
  const dl = container.querySelector('dl');
  expect(dl?.getAttribute('aria-label')).toBe('Детали заказа');
  expect(dl?.getAttribute('data-columns')).toBe('3');
  expect(Array.from(dl?.children ?? [], (item) => item.getAttribute('data-span'))).toEqual([
    '1',
    '2',
    'full',
  ]);
  expect(Array.from(dl?.querySelectorAll('dt') ?? [], (item) => item.textContent)).toEqual([
    'К оплате',
    'Счёт',
    'Комментарий',
  ]);
  expect(dl?.querySelector('dd')?.textContent).toBe('0');
  expect(screen.getByRole('link', { name: 'Открыть счёт' }).closest('dd')).toBeTruthy();
  expect(dl?.lastElementChild?.querySelector('dd')?.textContent).toBe('—');
});

it('renders a custom missing value and skips an empty collection', () => {
  const { container, rerender } = render(
    <DescriptionsAdapter
      emptyText="Не указан"
      items={[{ id: 'team', label: 'Команда', value: undefined }]}
    />,
  );
  expect(screen.getByText('Не указан').tagName).toBe('DD');
  rerender(<DescriptionsAdapter items={[]} />);
  expect(container.querySelector('dl')).toBeNull();
});
