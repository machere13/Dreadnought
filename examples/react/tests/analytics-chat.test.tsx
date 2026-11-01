import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import * as screens from '../src/scenarios/index.ts';

beforeEach(() => {
  Object.defineProperties(HTMLDialogElement.prototype, {
    showModal: {
      configurable: true,
      value() {
        this.open = true;
      },
    },
    close: {
      configurable: true,
      value() {
        this.open = false;
        this.dispatchEvent(new Event('close'));
      },
    },
  });
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  delete (HTMLDialogElement.prototype as Partial<HTMLDialogElement>).showModal;
  delete (HTMLDialogElement.prototype as Partial<HTMLDialogElement>).close;
});
function choose(label: string, name: string) {
  fireEvent.click(screen.getByRole('combobox', { name: label }));
  fireEvent.click(screen.getByRole('option', { name, exact: true }));
}
function send(text = 'Как устроена библиотека?') {
  fireEvent.change(screen.getByRole('textbox', { name: 'Сообщение' }), { target: { value: text } });
  fireEvent.click(screen.getByRole('button', { name: 'Отправить', exact: true }));
}
async function advance(ms: number) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}
it('filters analytics, preserves a long paged table and handles empty/error recovery', () => {
  render(<screens.DashboardScreen />);
  expect(screen.getByRole('figure', { name: 'Запросы и ошибки' })).toBeTruthy();
  choose('Проект', 'Сайт');
  expect(screen.getByRole('status').textContent).toContain('Сайт');
  choose('Период', '1000 дней');
  expect(screen.getByRole('status').textContent).toContain('1000');
  expect(screen.getByRole('table')).toBeTruthy();
  const start = screen.getByRole('slider', { name: 'Начало диапазона' });
  fireEvent.change(start, { target: { value: '20' } });
  fireEvent.click(screen.getByRole('button', { name: 'Следующая страница данных' }));
  fireEvent.click(screen.getByRole('button', { name: 'Запросы', exact: true }));
  expect((start as HTMLInputElement).value).toBe('20');
  expect(
    (screen.getByRole('spinbutton', { name: 'Страница данных' }) as HTMLInputElement).value,
  ).toBe('2');
  choose('Данные', 'Пусто');
  expect(screen.getByText('За этот период данных нет')).toBeTruthy();
  choose('Данные', 'Ошибка');
  expect(screen.getByRole('alert')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Повторить загрузку' }));
  expect(screen.getByRole('figure', { name: 'Запросы и ошибки' })).toBeTruthy();
});
it('streams a response and opens its source using the public Modal', async () => {
  vi.useFakeTimers();
  render(<screens.SourceChatScreen />);
  send();
  expect(document.activeElement).toBe(screen.getByRole('textbox', { name: 'Сообщение' }));
  expect(screen.getByRole('button', { name: 'Остановить' })).toBeTruthy();
  await advance(2000);
  expect(screen.queryByRole('button', { name: 'Остановить' })).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Источник: Архитектура' }));
  expect(screen.getByRole('dialog', { name: 'Архитектура' }).textContent).toContain('три слоя');
});
it('stops a partial response and retries without duplicating the user turn', async () => {
  vi.useFakeTimers();
  render(<screens.SourceChatScreen />);
  send();
  await advance(150);
  fireEvent.click(screen.getByRole('button', { name: 'Остановить' }));
  expect(document.activeElement).toBe(screen.getByRole('textbox', { name: 'Сообщение' }));
  const text = screen.getByRole('log').textContent;
  await advance(2000);
  expect(screen.getByRole('log').textContent).toBe(text);
  fireEvent.click(screen.getByRole('button', { name: 'Повторить ответ' }));
  await advance(2000);
  expect(within(screen.getByRole('log')).getAllByText('Как устроена библиотека?')).toHaveLength(1);
  expect(screen.getByRole('button', { name: 'Источник: Архитектура' })).toBeTruthy();
});
it('recovers from a stream error and ignores cancelled work after history reset', async () => {
  vi.useFakeTimers();
  render(<screens.SourceChatScreen />);
  fireEvent.click(screen.getByRole('checkbox', { name: 'Ошибка следующего ответа' }));
  send();
  await advance(1000);
  expect(screen.getByRole('alert')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Повторить ответ' }));
  await advance(2000);
  expect(screen.queryByRole('alert')).toBeNull();
  send('Другой вопрос');
  fireEvent.click(screen.getByRole('button', { name: 'Очистить чат' }));
  await advance(2000);
  expect(screen.queryByText('Другой вопрос')).toBeNull();
  expect(screen.queryByRole('button', { name: 'Остановить' })).toBeNull();
});
it('keeps old-history scroll position while chunks arrive and jumps only on request', async () => {
  vi.useFakeTimers();
  render(<screens.SourceChatScreen />);
  fireEvent.click(screen.getByRole('button', { name: 'Показать длинную историю' }));
  const log = screen.getByRole('log');
  Object.defineProperties(log, {
    scrollHeight: { configurable: true, value: 4000 },
    clientHeight: { configurable: true, value: 400 },
  });
  log.scrollTop = 300;
  fireEvent.scroll(log);
  send();
  await advance(2000);
  expect(log.scrollTop).toBe(300);
  fireEvent.click(screen.getByRole('button', { name: 'К последнему сообщению' }));
  expect(log.scrollTop).toBe(4000);
  expect(document.activeElement).toBe(log);
});
it('cancels a stream on unmount before another chat is opened', async () => {
  vi.useFakeTimers();
  const view = render(<screens.SourceChatScreen />);
  send('Старый запрос');
  view.unmount();
  render(<screens.SourceChatScreen />);
  await advance(2000);
  expect(screen.queryByText('Старый запрос')).toBeNull();
  expect(screen.queryByRole('button', { name: 'Источник: Архитектура' })).toBeNull();
});
