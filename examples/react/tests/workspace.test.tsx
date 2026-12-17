import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import * as screens from '../src/scenarios/index.ts';

afterEach(cleanup);

it('reorders inside a column while keeping the locked task unavailable', () => {
  render(<screens.KanbanScreen />);
  const handle = screen.getByRole('button', { name: 'Переместить План релиза' });
  fireEvent.keyDown(handle, { key: 'Enter' });
  fireEvent.keyDown(handle, { key: 'ArrowDown' });
  fireEvent.keyDown(handle, { key: 'Enter' });
  const handles = within(screen.getByRole('region', { name: 'Запланировано' })).getAllByRole(
    'button', { name: /^Переместить / },
  );
  expect(handles.map((button) => button.getAttribute('aria-label'))).toEqual([
    'Переместить Документация',
    'Переместить План релиза',
    'Переместить Согласование',
  ]);
  expect(
    screen.getByRole('button', { name: 'Переместить Согласование' }).hasAttribute('disabled'),
  ).toBe(true);
});

it('navigates folders through the list, Breadcrumb and Tree and shows empty folders', () => {
  render(<screens.FileManagerScreen />);
  fireEvent.click(screen.getByRole('button', { name: 'Открыть Документы' }));
  expect(screen.getByRole('button', { name: 'Открыть План релиза.md' })).toBeTruthy();
  fireEvent.click(
    within(screen.getByRole('navigation', { name: 'Путь к папке' })).getByRole('button', {
      name: 'Все файлы',
    }),
  );
  const folder = screen.getByRole('treeitem', { name: 'Дизайн' });
  fireEvent.keyDown(folder, { key: 'Enter' });
  expect(screen.getByRole('button', { name: 'Открыть Палитра.txt' })).toBeTruthy();
  fireEvent.keyDown(screen.getByRole('treeitem', { name: 'Пустая папка' }), { key: 'Enter' });
  expect(screen.getByText('Папка пуста')).toBeTruthy();
});

it('searches the current folder, previews and duplicates from the context menu', () => {
  render(<screens.FileManagerScreen />);
  fireEvent.click(screen.getByRole('button', { name: 'Открыть Документы' }));
  fireEvent.change(screen.getByRole('searchbox', { name: 'Поиск файлов' }), {
    target: { value: 'не существует' },
  });
  expect(screen.getByText('Ничего не найдено')).toBeTruthy();
  fireEvent.change(screen.getByRole('searchbox', { name: 'Поиск файлов' }), {
    target: { value: 'План релиза.md' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Открыть План релиза.md' }));
  expect(screen.getByRole('region', { name: 'Предпросмотр' }).textContent).toContain(
    'Проверить компоненты',
  );
  fireEvent.contextMenu(screen.getByRole('row', { name: /План релиза.md/ }));
  fireEvent.click(screen.getByRole('menuitem', { name: 'Создать копию' }));
  expect(screen.getByRole('button', { name: 'Открыть План релиза — копия.md' })).toBeTruthy();
});

it('opens file actions with Shift F10 and handles Splitter keyboard resizing', () => {
  render(<screens.FileManagerScreen />);
  fireEvent.click(screen.getByRole('button', { name: 'Открыть Документы' }));
  fireEvent.keyDown(screen.getByRole('button', { name: 'Открыть План релиза.md' }), {
    key: 'F10',
    shiftKey: true,
  });
  expect(screen.getByRole('menu')).toBeTruthy();
  fireEvent.keyDown(screen.getByRole('menu'), { key: 'Escape' });
  const separator = screen.getByRole('separator');
  const size = Number(separator.getAttribute('aria-valuenow'));
  fireEvent.keyDown(separator, { key: 'ArrowRight' });
  expect(Number(separator.getAttribute('aria-valuenow'))).toBe(size + 10);
});

function moveToDone() {
  const handle = screen.getByRole('button', { name: 'Переместить План релиза' });
  fireEvent.keyDown(handle, { key: 'Enter' });
  fireEvent.keyDown(handle, { key: 'ArrowRight' });
  fireEvent.keyDown(handle, { key: 'ArrowRight' });
  return handle;
}

it('moves a card into an empty column by keyboard, restores focus and resets', async () => {
  render(<screens.KanbanScreen />);
  const handle = moveToDone();
  expect(within(screen.getByRole('region', { name: 'Готово' })).queryByRole('button')).toBeNull();
  await act(async () => fireEvent.keyDown(handle, { key: 'Enter' }));
  const moved = within(screen.getByRole('region', { name: 'Готово' })).getByRole('button', {
    name: 'Переместить План релиза',
  });
  expect(document.activeElement).toBe(moved);
  fireEvent.click(screen.getByRole('button', { name: 'Восстановить доску' }));
  expect(
    within(screen.getByRole('region', { name: 'Запланировано' })).getByRole('button', {
      name: 'Переместить План релиза',
    }),
  ).toBeTruthy();
});

it('cancels a proposed move with Escape and respects controlled refusal', () => {
  render(<screens.KanbanScreen />);
  fireEvent.keyDown(moveToDone(), { key: 'Escape' });
  expect(within(screen.getByRole('region', { name: 'Готово' })).queryByRole('button')).toBeNull();
  fireEvent.click(screen.getByRole('checkbox', { name: 'Отклонять переносы' }));
  fireEvent.keyDown(moveToDone(), { key: 'Enter' });
  expect(
    within(screen.getByRole('region', { name: 'Запланировано' })).getByRole('button', {
      name: 'Переместить План релиза',
    }),
  ).toBeTruthy();
  expect(screen.getByRole('status').textContent).toContain('Запрошен');
});
