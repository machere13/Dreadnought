import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { PopconfirmTableDemo } from '../src/content/components/Overlays/Popconfirm/PopconfirmTableDemo.tsx';

beforeEach(() => {
  vi.useFakeTimers();
  render(<PopconfirmTableDemo />);
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const action = (id: number) => screen.getByRole('button', { name: `Удалить заказ №${id}` });
const sort = () => screen.getByRole('button', { name: 'Сортировать Номер заказа' });

function confirm() {
  const button = within(screen.getByRole('dialog')).getByRole('button', { name: 'Удалить' });
  act(() => button.focus());
  fireEvent.click(button);
}

function start(id: number) {
  fireEvent.click(action(id));
  confirm();
}

async function finish() {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(350);
  });
}

it('keeps focus on retry, then follows the next and previous order and finally the heading', async () => {
  start(1042);
  await finish();
  expect(screen.getByRole('alert').textContent).toContain('Не удалось удалить');
  expect(screen.getByRole('dialog').contains(document.activeElement)).toBe(true);
  confirm();
  await finish();
  expect(document.activeElement).toBe(action(1043));
  start(1044);
  await finish();
  expect(document.activeElement).toBe(action(1043));
  start(1043);
  await finish();
  expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'Заказы' }));
});

it('uses the latest visual order when sorting changes without moving focus', async () => {
  start(1043);
  fireEvent.click(sort());
  fireEvent.click(sort());
  expect(screen.getAllByRole('row')[1].textContent).toContain('1044');
  await finish();
  expect(document.activeElement).toBe(action(1042));
});

it('respects focus moved to the sort button during deletion', async () => {
  start(1043);
  const header = sort();
  act(() => header.focus());
  fireEvent.click(header);
  await finish();
  expect(screen.queryByRole('button', { name: 'Удалить заказ №1043' })).toBeNull();
  expect(document.activeElement).toBe(header);
});
