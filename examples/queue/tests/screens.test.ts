import { afterEach, expect, it, vi } from 'vitest';
import { ScreensModel } from '../screens';

const model = () =>
  new ScreensModel(
    () => {},
    () => undefined,
  );
afterEach(() => vi.useRealTimers());
it('keeps task order, locked items and archive independent between boards', () => {
  const board = model();
  const todo = board.columnsBoard[0].items.slice();
  board.move('docs', 'todo', 'plan');
  expect(board.columnsBoard[0].items).toEqual(['docs', 'plan', 'locked']);
  board.refuse = true;
  board.move('docs', 'done');
  board.move('locked', 'archive');
  expect(board.archived).toEqual([]);
  board.move('docs', 'archive');
  board.move('table', 'archive');
  board.restore('docs');
  board.restore('docs');
  expect(board.columnsBoard[0].items).toEqual(['plan', 'locked', 'docs']);
  expect(board.archived.map((item) => item.id)).toEqual(['table']);
  expect(model().columnsBoard[0].items).toEqual(todo);
});
it('copies a task into its original column without changing the source', () => {
  const board = model();
  board.edit('table', true);
  board.save();
  const ids = board.columnsBoard[1].items;
  expect(ids).toHaveLength(2);
  expect(board.tasks[ids[1]].title).toBe(board.tasks.table.title + ' — копия');
});
it('ignores a failed request after reload and cancels pending validation on reset', async () => {
  vi.useFakeTimers();
  const m = model();
  const requests = Promise.all([m.load('error'), m.load('ready')]);
  await vi.runAllTimersAsync();
  await requests;
  expect(m.message).toBe('');
  expect(m.people).toHaveLength(3);
  m.team = 'dev';
  m.project = 'library';
  m.code = 'admin';
  const request = m.submit();
  m.reset();
  await vi.runAllTimersAsync();
  await request;
  expect(m.message).toBe('');
  expect(m.busy).toBe(false);
});
it('does not append a cancelled answer after clearing history', async () => {
  vi.useFakeTimers();
  const m = model();
  m.question = 'Какие слои?';
  const request = m.send();
  await vi.advanceTimersByTimeAsync(200);
  expect(m.messages[0].answer).not.toBe('');
  m.resetChat();
  await vi.runAllTimersAsync();
  await request;
  expect(m.messages).toEqual([]);
  expect(m.canRetry).toBe(false);
});
