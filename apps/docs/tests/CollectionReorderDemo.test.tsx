import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { CollectionReorderDemo } from '../src/content/guides/CollectionReorderDemo.tsx';

afterEach(cleanup);

function move(name: string) {
  const handle = screen.getByRole('button', { name });
  fireEvent.keyDown(handle, { key: 'Enter' });
  fireEvent.keyDown(handle, { key: 'ArrowRight' });
  fireEvent.keyDown(handle, { key: 'Enter' });
}

it('composes the public hook with UI buttons without losing focus or touch behavior', () => {
  render(<CollectionReorderDemo />);
  const handle = screen.getByRole('button', { name: 'Спроектировать' });
  expect(handle.style.touchAction).toBe('none');
  expect(handle.style.width).toBe('100%');
  move('Спроектировать');
  const moved = screen.getByRole('button', { name: 'Спроектировать' });
  expect(screen.getByRole('list', { name: 'Готово' }).contains(moved)).toBe(true);
  expect(document.activeElement).toBe(moved);
});

it('demonstrates controlled refusal and disabled items', () => {
  render(<CollectionReorderDemo />);
  fireEvent.click(screen.getByRole('checkbox', { name: 'Отклонять запросы переноса' }));
  move('Реализовать');
  expect(screen.getByRole('list', { name: 'Запланировано' })
    .contains(screen.getByRole('button', { name: 'Реализовать' }))).toBe(true);
  expect(screen.getByRole('status').textContent).toContain('Запрошен');
  expect((screen.getByRole('button', { name: 'Проверить (недоступно)' }) as HTMLButtonElement).disabled).toBe(true);
});
