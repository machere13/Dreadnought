import { useState } from 'react';
import { getPaginationState, getFilterBarItems, type FilterBarValue } from '@dreadnought/core';
import type {
  FilterBarField,
  FilterBarAdapterProps,
} from '../../Fields/FilterBar/FilterBarAdapter.tsx';
import type { TablePagination } from '../Table/index.ts';

export type DataGridFilter<T> = FilterBarField & { read?: (row: T) => string };
export interface UseDataGridOptions<T extends object> {
  dataSource: readonly T[];
  searchBy: readonly (keyof T)[] | ((row: T) => string);
  filters?: readonly DataGridFilter<T>[];
  filterBar?: Omit<FilterBarAdapterProps, 'filters'>;
  processing?: 'local' | 'manual';
  pagination?: false | TablePagination;
}

export function useDataGrid<T extends object>({
  dataSource,
  searchBy,
  filters = [],
  filterBar = {},
  processing = 'local',
  pagination,
}: UseDataGridOptions<T>) {
  const [local, setLocal] = useState<FilterBarValue>(
    () => filterBar.defaultValue ?? { query: '', filters: {} },
  );
  let value = filterBar.value ?? local;
  if (processing === 'local') {
    const keys = new Set(filters.map((field) => field.key));
    const entries = Object.entries(value.filters);
    if (entries.some(([key]) => !keys.has(key))) {
      value = { ...value, filters: Object.fromEntries(entries.filter(([key]) => keys.has(key))) };
      if (filterBar.value === undefined) setLocal(value);
    }
  }
  const config = pagination || {};
  const [page, setPage] = useState(() => config.defaultCurrent ?? 1);
  const [size, setSize] = useState(() => config.pageSize ?? config.defaultPageSize ?? 10);
  const pageSize = config.pageSize ?? size;
  function changePage(next: number, limit: number) {
    if (config.current === undefined) setPage(next);
    if (config.pageSize === undefined) setSize(limit);
    config.onChange?.(next, limit);
  }
  function changeFilters(next: FilterBarValue) {
    if (filterBar.value === undefined) setLocal(next);
    if (pagination !== false) changePage(1, pageSize);
    filterBar.onValueChange?.(next);
  }
  const rows =
    processing === 'manual'
      ? dataSource
      : getFilterBarItems(dataSource, value, {
          getSearchText:
            typeof searchBy === 'function'
              ? searchBy
              : (row) => searchBy.map((key) => row[key] ?? '').join(' '),
          filters: Object.fromEntries(
            filters.map(({ key, read }) => [
              key,
              read ?? ((row: T) => String(row[key as keyof T] ?? '')),
            ]),
          ),
        });
  const total = processing === 'manual' ? config.total : rows.length;
  const resized = pageSize !== size;
  const current = config.current ?? (resized ? 1 : page);
  if (resized) setSize(pageSize);
  if (pagination !== false && config.current === undefined && total !== undefined) {
    const clamped = getPaginationState({ total, current, pageSize }).current;
    if (page !== clamped) setPage(clamped);
  }
  const controls: FilterBarAdapterProps = {
    ...filterBar,
    filters,
    value,
    onValueChange: changeFilters,
  };
  const pages: false | TablePagination =
    pagination === false ? false : { ...config, current, pageSize, onChange: changePage };
  return { rows, controls, pagination: pages };
}
