import type { ReactNode } from 'react';
import {
  FilterBarAdapter,
  type FilterBarAdapterProps,
} from '../../Fields/FilterBar/FilterBarAdapter.tsx';
import { TableAdapter, type TableDataAdapterProps } from '../Table/index.ts';
import { useDataGrid, type UseDataGridOptions } from './useDataGrid.ts';

export type DataGridAdapterProps<T extends object> = TableDataAdapterProps<T> &
  UseDataGridOptions<T> & {
    actions?: ReactNode;
    renderFilters?: (props: FilterBarAdapterProps) => ReactNode;
    renderTable?: (props: TableDataAdapterProps<T>) => ReactNode;
  };

export function DataGridAdapter<T extends object>({
  searchBy,
  filters,
  filterBar,
  actions,
  renderFilters,
  renderTable,
  ...table
}: DataGridAdapterProps<T>) {
  const model = useDataGrid({ ...table, searchBy, filters, filterBar });
  const noMatches = table.processing !== 'manual' && table.dataSource.length > 0 && !model.rows.length;
  const props = {
    ...table,
    dataSource: model.rows,
    pagination: model.pagination,
    locale: noMatches && table.locale?.emptyText == null
      ? { ...table.locale, emptyText: 'По этим фильтрам ничего не найдено' }
      : table.locale,
  };
  return (
    <div data-ui="data-grid">
      <div data-slot="toolbar">
        {renderFilters ? renderFilters(model.controls) : <FilterBarAdapter {...model.controls} />}
        {actions}
      </div>
      {renderTable ? renderTable(props) : <TableAdapter {...props} />}
    </div>
  );
}
