import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it } from 'vitest';
import { SelectCompositionDemo } from '../src/content/components/Fields/Select/SelectCompositionDemo.tsx';

afterEach(cleanup);

it('clears the custom team selection and returns focus to the closed combobox', async () => {
  render(<SelectCompositionDemo />);
  const user = userEvent.setup();
  const field = screen.getByRole('combobox', { name: 'Участники команды' });
  const team = within(field.closest('section')!);
  await user.type(field, 'Нет имени');
  expect(team.getByText('Нет вариантов')).toBeTruthy();
  await user.clear(field);
  await user.type(field, 'Нин{Enter}');
  expect(team.getByText('Выбрано: Нина')).toBeTruthy();
  await user.click(team.getByRole('button', { name: 'Очистить выбор' }));
  expect(team.getByText('Выбрано: никого')).toBeTruthy();
  expect(field.getAttribute('aria-expanded')).toBe('false');
  expect(document.activeElement).toBe(field);
});
