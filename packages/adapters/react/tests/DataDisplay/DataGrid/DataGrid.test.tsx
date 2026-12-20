import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, render, screen, fireEvent, renderHook, act } from '@testing-library/react';
import { DataGridAdapter } from '../../../src/unstyled.ts';
import { useDataGrid } from '../../../src/logic.ts';
afterEach(cleanup);
const dataSource = [
  { id: 1, name: 'Артур', city: 'Москва' },
  { id: 2, name: 'Мария', city: 'Пермь' },
  { id: 3, name: 'Марк', city: 'Казань' },
];
const columns = [{ key: 'name', title: 'Имя', dataIndex: 'name' as const }];
it('distinguishes no matches from an empty source and honors custom messages', () => {
  const props = { rowKey: 'id' as const, dataSource, columns, searchBy: ['name'] as const };
  const view = render(<DataGridAdapter {...props} />);
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'zzz' } });
  expect(screen.getByText('По этим фильтрам ничего не найдено')).toBeTruthy();
  view.rerender(<DataGridAdapter {...props} locale={{ emptyText: 'Нет совпадений' }} />);
  expect(screen.getByText('Нет совпадений')).toBeTruthy();
  view.rerender(<DataGridAdapter {...props} dataSource={[]} />);
  expect(screen.getByText('Нет данных')).toBeTruthy();
});

it('returns to page one when the query changes and keeps the selected key', () => {
  const change = vi.fn();
  render(
    <DataGridAdapter
      rowKey="id"
      dataSource={dataSource}
      columns={columns}
      rowSelection={{}}
      searchBy={['name', 'city']}
      pagination={{ defaultCurrent: 2, pageSize: 1, onChange: change }}
    />,
  );
  expect(screen.getByText('Мария')).toBeTruthy();
  fireEvent.click(screen.getAllByRole('checkbox').at(-1)!);
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'мАр' } });
  expect(change).toHaveBeenCalledWith(1, 1);
  expect(screen.getByText('Мария')).toBeTruthy();
  expect((screen.getAllByRole('checkbox').at(-1) as HTMLInputElement).checked).toBe(true);
});
it('combines custom accessors with search, clearing restores the complete list', () => {
  const { result } = renderHook(() =>
    useDataGrid({
      dataSource,
      searchBy: (row) => row.name,
      filters: [{ key: 'place', label: 'Город', options: [], read: (row) => row.city }],
    }),
  );
  act(() =>
    result.current.controls.onValueChange?.({ query: 'мар', filters: { place: 'Казань' } }),
  );
  expect(result.current.rows).toEqual([dataSource[2]]);
  act(() => result.current.controls.onValueChange?.({ query: '', filters: {} }));
  expect(result.current.rows).toHaveLength(3);
});
it('manual mode publishes without filtering or overriding accepted values', () => {
  const change = vi.fn();
  const { result } = renderHook(() =>
    useDataGrid({
      dataSource,
      searchBy: ['city'],
      processing: 'manual',
      filterBar: { value: { query: 'нет', filters: {} }, onValueChange: change },
      pagination: { total: 50, current: 3 },
    }),
  );
  act(() => result.current.controls.onValueChange?.({ query: 'другое', filters: {} }));
  expect(change).toHaveBeenCalledOnce();
  expect(result.current.rows).toBe(dataSource);
  expect(result.current.controls.value?.query).toBe('нет');
  expect(result.current.pagination).toMatchObject({ current: 3 });
});

it('clamps a shrinking last page without resurrecting it and resets when size changes', () => {
  const { result, rerender } = renderHook(
    ({ count, size }) =>
      useDataGrid({
        dataSource: dataSource.slice(0, count),
        searchBy: ['name'],
        pagination: { defaultCurrent: 3, pageSize: size },
      }),
    { initialProps: { count: 3, size: 1 } },
  );
  rerender({ count: 2, size: 1 });
  rerender({ count: 3, size: 1 });
  expect(result.current.pagination).toMatchObject({ current: 2 });
  rerender({ count: 3, size: 2 });
  expect(result.current.pagination).toMatchObject({ current: 1 });
});
