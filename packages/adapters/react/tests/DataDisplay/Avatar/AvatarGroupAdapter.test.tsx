import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it } from 'vitest';
import { AvatarGroupAdapter } from '../../../src/unstyled.ts';

afterEach(cleanup);

const items = [
  { id: 1, name: 'Анна Волкова' },
  { id: 2, name: 'Марк Соколов' },
];

it('opens only hidden members and restores keyboard focus on Escape', async () => {
  const user = userEvent.setup({ document });
  render(<AvatarGroupAdapter label="Авторы" items={items} maxCount={1} />);
  const trigger = screen.getByRole('button', { name: 'Авторы, показать ещё 1' });
  await user.tab();
  await user.keyboard('{Enter}');
  const dialog = screen.getByRole('dialog', { name: 'Авторы' });
  expect(dialog.textContent).toContain('Марк Соколов');
  expect(dialog.textContent).not.toContain('Анна Волкова');
  expect(document.activeElement).toBe(dialog);
  await user.keyboard('{Escape}');
  expect(document.activeElement).toBe(trigger);
  expect(screen.queryByRole('dialog')).toBeNull();
});

it('supports just a counter, an exact fit and an empty collection', () => {
  const view = render(<AvatarGroupAdapter label="Авторы" items={items} maxCount={0} />);
  expect(screen.getByRole('button').textContent).toBe('+2');
  expect(screen.queryByRole('img')).toBeNull();
  view.rerender(<AvatarGroupAdapter label="Авторы" items={items} maxCount={2} />);
  expect(screen.queryByRole('button')).toBeNull();
  expect(screen.getAllByRole('img')).toHaveLength(2);
  view.rerender(<AvatarGroupAdapter label="Авторы" items={[]} />);
  expect(screen.queryByRole('group')).toBeNull();
});
