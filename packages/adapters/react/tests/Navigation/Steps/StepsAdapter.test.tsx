import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';
import { StepsAdapter } from '../../../src/unstyled.ts';

afterEach(cleanup);

const items = [
  { id: 'team', title: 'Команда' },
  { id: 'details', title: 'Детали' },
  { id: 'review', title: 'Проверка', disabled: true },
];

it('marks the active step and activates only enabled, non-current steps with the keyboard', async () => {
  const change = vi.fn();
  const user = userEvent.setup({ document });
  render(<StepsAdapter items={items} current={2} onChange={change} />);
  const list = screen.getByRole('list');
  const [complete, current, pending] = within(list).getAllByRole('listitem');
  expect(complete.getAttribute('data-status')).toBe('complete');
  expect(current.getAttribute('aria-current')).toBe('step');
  expect(pending.getAttribute('data-status')).toBe('pending');
  expect(within(pending).queryByRole('button')).toBeNull();

  await user.tab();
  expect(document.activeElement).toBe(within(complete).getByRole('button', { name: 'Команда' }));
  await user.keyboard('{Enter}');
  expect(change).toHaveBeenCalledOnce();
  expect(change).toHaveBeenCalledWith(1);
  expect(current.getAttribute('aria-current')).toBe('step');
});

it('supports a passive indicator and an empty collection', () => {
  const { rerender } = render(<StepsAdapter items={items} current={8} />);
  expect(screen.queryByRole('button')).toBeNull();
  const steps = within(screen.getByRole('list')).getAllByRole('listitem');
  expect(steps[2].getAttribute('aria-current')).toBe('step');
  rerender(<StepsAdapter items={[]} current={1} />);
  expect(screen.queryByRole('list')).toBeNull();
});
