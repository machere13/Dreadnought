import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { InlineEditTextDemo } from '../src/content/guides/InlineEditTextDemo.tsx';
import { InlineEditSelectDemo } from '../src/content/guides/InlineEditSelectDemo.tsx';

afterEach(cleanup);

it('edits the actual table example, validates, and discards an externally obsolete draft', async () => {
  render(<InlineEditTextDemo />);
  fireEvent.click(screen.getByRole('button', { name: 'Изменить название: План релиза' }));
  const input = screen.getByRole('textbox', { name: 'Название задачи' });
  expect(document.activeElement).toBe(input);
  fireEvent.change(input, { target: { value: 'admin' } });
  await act(async () => fireEvent.keyDown(input, { key: 'Enter' }));
  expect(screen.getByRole('alert').textContent).toBe('Это название занято');
  expect(screen.getByRole('status').textContent).toBe('Сохранено: План релиза');
  fireEvent.change(input, { target: { value: 'Готовый план' } });
  await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Сохранить' })));
  expect(screen.getByRole('status').textContent).toBe('Сохранено: Готовый план');
  fireEvent.click(screen.getByRole('button', { name: 'Изменить название: Готовый план' }));
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Устарело' } });
  fireEvent.click(screen.getByRole('button', { name: 'Изменить значение извне' }));
  expect(screen.queryByRole('textbox')).toBeNull();
  expect(screen.getByRole('status').textContent).toBe('Сохранено: Обновлено извне');
});

it('the actual Select example saves only on confirmation and validates a cleared choice', async () => {
  render(<InlineEditSelectDemo />);
  fireEvent.click(screen.getByRole('button', { name: 'Изменить исполнителя: Анна' }));
  const input = screen.getByRole('combobox', { name: 'Исполнитель' });
  expect(document.activeElement).toBe(input);
  fireEvent.keyDown(input, { key: 'ArrowDown' });
  fireEvent.click(screen.getByRole('option', { name: 'Нина' }));
  expect(screen.getByRole('status').textContent).toBe('Сохранено: Анна');
  await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Подтвердить' })));
  expect(screen.getByRole('status').textContent).toBe('Сохранено: Нина');
  fireEvent.click(screen.getByRole('button', { name: 'Изменить исполнителя: Нина' }));
  fireEvent.click(screen.getByRole('button', { name: 'Очистить выбор' }));
  await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Подтвердить' })));
  expect(screen.getByRole('alert').textContent).toBe('Выберите исполнителя');
  fireEvent.click(screen.getByRole('button', { name: 'Отмена' }));
  expect(screen.getByRole('status').textContent).toBe('Сохранено: Нина');
});
