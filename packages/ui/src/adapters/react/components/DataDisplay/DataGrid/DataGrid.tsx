import { DataGridAdapter, type DataGridAdapterProps } from '@dreadnought/react/unstyled';
import { Table } from '../Table/index.ts';
import { FilterBar } from '../../Fields/FilterBar/index.ts';
import styles from '#presentation/DataDisplay/DataGrid/DataGrid.module.css';

export type DataGridProps<T extends object> = DataGridAdapterProps<T> & {
  bordered?: boolean;
  size?: 'default' | 'middle' | 'small';
  rowHoverable?: boolean;
};
export function DataGrid<T extends object>({
  renderFilters,
  renderTable,
  bordered,
  size,
  rowHoverable,
  ...props
}: DataGridProps<T>) {
  return (
    <div className={styles.root}>
      <DataGridAdapter<T>
        {...props}
        renderFilters={renderFilters ?? ((controls) => <FilterBar {...controls} />)}
        renderTable={
          renderTable ??
          ((table) => (
            <Table {...table} bordered={bordered} size={size} rowHoverable={rowHoverable} />
          ))
        }
      />
    </div>
  );
}
