import { cleanup, fireEvent, render, renderHook, screen, act } from '@testing-library/react';
import { afterEach, it, expect, vi } from 'vitest';
import { FilterBarAdapter } from '../../../src/unstyled.ts';
import { useFilterBar } from '../../../src/logic.ts';
afterEach(cleanup);
const filters = [{ key: 'city', label: 'Город', options: [{ label: 'Пермь', value: 'perm' }] }];
const initial = { query: 'Ира', filters: { city: 'perm' } };
it('keeps the query on removal and returns focus to search without submitting', () => {
  const submit = vi.fn((e) => e.preventDefault());
  const change = vi.fn();
  render(
    <form onSubmit={submit}>
      <FilterBarAdapter filters={filters} defaultValue={initial} onValueChange={change} />
    </form>,
  );
  const search = screen.getByRole('searchbox') as HTMLInputElement;
  fireEvent.click(screen.getByRole('button', { name: 'Снять: Город: Пермь' }));
  expect(search.value).toBe('Ира');
  expect(document.activeElement).toBe(search);
  expect(change).toHaveBeenLastCalledWith({ query: 'Ира', filters: {} });
  fireEvent.click(screen.getByRole('button', { name: 'Сбросить' }));
  expect(search.value).toBe('');
  expect(submit).not.toHaveBeenCalled();
});
it('requests changes without mutating the controlled selection', () => {
  const change = vi.fn();
  render(<FilterBarAdapter value={initial} onValueChange={change} filters={filters} />);
  const button = screen.getByRole('button', { name: 'Сбросить' });
  button.focus();
  fireEvent.click(button);
  expect(document.activeElement).toBe(button);
  expect(change).toHaveBeenCalledWith({ query: '', filters: {} });
  expect(screen.getByRole('button', { name: 'Снять: Город: Пермь' })).toBeTruthy();
});
it('supports a custom control and preserves the change handler', () => {
  render(
    <FilterBarAdapter
      filters={filters}
      renderFilter={(props) => <button onClick={() => props.onValueChange('perm')}>Выбрать</button>}
    />,
  );
  fireEvent.click(screen.getByText('Выбрать'));
  expect(screen.getByRole('button', { name: 'Снять: Город: Пермь' })).toBeTruthy();
});
it('blocks edits and reset when disabled', () => {
  const change = vi.fn();
  const { result } = renderHook(() =>
    useFilterBar({ disabled: true, defaultValue: initial, onValueChange: change }),
  );
  act(() => {
    result.current.setQuery('x');
    result.current.setFilter('city', null);
    result.current.reset();
  });
  expect(result.current.value).toEqual(initial);
  expect(change).not.toHaveBeenCalled();
});

it('combines consecutive uncontrolled updates in one event', () => {
  const change = vi.fn();
  const { result } = renderHook(() => useFilterBar({ onValueChange: change }));
  act(() => {
    result.current.setQuery('Ира');
    result.current.setFilter('city', 'perm');
  });
  expect(result.current.value).toEqual(initial);
  expect(change).toHaveBeenLastCalledWith(initial);
});

it('restores focus when a controlled removal is accepted after an intermediate render', () => {
  const { rerender } = render(<FilterBarAdapter filters={filters} value={initial} />);
  const button = screen.getByRole('button', { name: 'Снять: Город: Пермь' });
  button.focus();
  fireEvent.click(button);
  rerender(<FilterBarAdapter filters={filters} value={{ ...initial }} />);
  expect(document.activeElement).toBe(button);
  rerender(<FilterBarAdapter filters={filters} value={{ query: 'Ира', filters: {} }} />);
  expect(document.activeElement).toBe(screen.getByRole('searchbox'));
});
