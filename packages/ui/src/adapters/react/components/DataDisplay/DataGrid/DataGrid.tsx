import { useState } from 'react';
import { Button } from '../../Controls/Button/Button.tsx';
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
  rowSelection,
  renderFilters,
  renderTable,
  bordered,
  size,
  rowHoverable,
  ...props
}: DataGridProps<T>) {
  const [localKeys, setLocalKeys] = useState(() => rowSelection?.defaultSelectedRowKeys ?? []);
  const keys = rowSelection?.selectedRowKeys ?? localKeys;
  const selection: DataGridProps<T>['rowSelection'] = rowSelection && {
    ...rowSelection,
    selectedRowKeys: keys,
    onChange(next, rows) {
      if (rowSelection.selectedRowKeys === undefined) setLocalKeys(next);
      rowSelection.onChange?.(next, rows);
    },
  };
  return (
    <div className={styles.root}>
      <DataGridAdapter<T>
        {...props}
        rowSelection={selection}
        actions={
          <>
            {selection && keys.length > 0 && (
              <div className={styles.selection}>
                <span role="status">Выбрано: {keys.length}</span>
                {(rowSelection?.selectedRowKeys === undefined || rowSelection.onChange) && (
                  <Button
                    type="button"
                    size="compact"
                    variant="ghosted"
                    onClick={() => selection.onChange?.([], [])}
                  >
                    Снять выделение
                  </Button>
                )}
              </div>
            )}
            {props.actions}
          </>
        }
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
