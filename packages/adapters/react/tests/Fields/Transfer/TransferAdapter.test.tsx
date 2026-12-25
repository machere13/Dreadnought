import { useState } from 'react';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';
import { TransferAdapter } from '../../../src/unstyled.ts';

afterEach(cleanup);

const items = [
  { id: 'm', label: 'Марк Соколов' },
  { id: 'n', label: 'Нина Лебедева' },
  { id: 'a', label: 'Анна Волкова', disabled: true },
];

it('moves checked items with the keyboard in both directions and returns focus to search', async () => {
  function Example() {
    const [value, setValue] = useState(['a']);
    return <TransferAdapter items={items} value={value} onValueChange={setValue} />;
  }

  const user = userEvent.setup({ document });
  render(<Example />);
  const source = within(screen.getByRole('region', { name: 'Доступные' }));
  const target = within(screen.getByRole('region', { name: 'Выбранные' }));
  const add = source.getByRole('button', { name: 'Добавить выбранные' });
  await user.tab();
  expect(document.activeElement).toBe(source.getByRole('searchbox'));
  await user.tab();
  expect(document.activeElement).toBe(source.getByRole('checkbox', { name: 'Марк Соколов' }));
  await user.keyboard(' ');
  await user.tab();
  await user.keyboard(' ');
  await user.tab();
  await user.keyboard('{Enter}');
  expect(document.activeElement).toBe(source.getByRole('searchbox'));
  expect(add).toHaveProperty('disabled', true);
  expect(source.queryByRole('checkbox')).toBeNull();
  expect(target.getByRole('checkbox', { name: 'Анна Волкова' })).toHaveProperty('disabled', true);
  expect(target.getByRole('checkbox', { name: 'Марк Соколов' })).toHaveProperty('checked', false);

  await user.click(target.getByRole('checkbox', { name: 'Марк Соколов' }));
  await user.click(target.getByRole('button', { name: 'Убрать выбранные' }));
  expect(source.getByRole('checkbox', { name: 'Марк Соколов' })).toBeTruthy();
  expect(target.getByRole('checkbox', { name: 'Нина Лебедева' })).toBeTruthy();
});

it('keeps hidden selections out of the request and leaves membership with the caller', async () => {
  const onValueChange = vi.fn();
  const user = userEvent.setup({ document });
  render(<TransferAdapter items={items} value={['a']} onValueChange={onValueChange} />);
  const source = within(screen.getByRole('region', { name: 'Доступные' }));
  await user.click(source.getByRole('checkbox', { name: 'Марк Соколов' }));
  await user.click(source.getByRole('checkbox', { name: 'Нина Лебедева' }));
  await user.type(source.getByRole('searchbox'), 'МАРК');
  await user.click(source.getByRole('button', { name: 'Добавить выбранные' }));
  expect(onValueChange).toHaveBeenCalledOnce();
  expect(onValueChange).toHaveBeenCalledWith(['a', 'm'], { direction: 'add', keys: ['m'] });
  expect(source.getByRole('checkbox', { name: 'Марк Соколов' })).toHaveProperty('checked', false);
  await user.clear(source.getByRole('searchbox'));
  expect(source.getByRole('checkbox', { name: 'Нина Лебедева' })).toHaveProperty('checked', true);
});
