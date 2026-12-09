import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { EmptyAdapter } from '../../src/unstyled.ts';

afterEach(cleanup);

it('announces the empty message and keeps the action outside the live region', () => {
  const { rerender } = render(
    <EmptyAdapter reason="no-results" announce action={<button>Сбросить фильтры</button>} />,
  );
  const status = screen.getByRole('status');
  expect(within(status).getByText('Ничего не найдено')).toBeTruthy();
  expect(within(status).queryByRole('button')).toBeNull();
  expect(screen.getByRole('button', { name: 'Сбросить фильтры' })).toBeTruthy();

  rerender(<EmptyAdapter title="Нет участников" icon={<svg />} />);
  expect(screen.queryByRole('status')).toBeNull();
  expect(screen.getByText('Нет участников')).toBeTruthy();
  expect(document.querySelector('[data-slot="icon"]')?.getAttribute('aria-hidden')).toBe('true');
});
