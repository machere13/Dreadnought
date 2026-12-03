import { useId, useRef, useState } from 'react';
import { Button, Select } from '@dreadnought/ui/react';

type StatusLabels = {
  filter: string;
  all: string;
  action: string;
  empty: string;
};

export function useTableStatus<Row>(
  initial: readonly Row[],
  config: {
    key: (row: Row) => string;
    status: (row: Row) => string;
    complete: (row: Row) => Row;
    active: string;
    done: string;
    labels: StatusLabels;
  },
) {
  const [rows, setRows] = useState(initial);
  const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all');
  const labelId = useId();
  const filterContainer = useRef<HTMLDivElement>(null);
  const { key, status, complete, active, done, labels } = config;
  if (active === done) throw Error('Active and completed statuses must differ');
  const visibleRows = filter === 'all' ? rows : rows.filter(row => status(row) === (filter === 'active' ? active : done));
  const empty = (columns: number) => (
    <tr><td colSpan={columns}><span role="status">{labels.empty}</span></td></tr>
  );
  return {
    rows: visibleRows,
    filter: (
      <div ref={filterContainer} style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <span id={labelId}>{labels.filter}</span>
        <Select
          aria-labelledby={labelId}
          value={filter}
          options={[
            { value: 'all', label: labels.all },
            { value: 'active', label: active },
            { value: 'done', label: done },
          ]}
          onValueChange={value => setFilter(value === 'active' || value === 'done' ? value : 'all')}
          controlSize="compact"
          style={{ width: '8.5rem', maxWidth: '100%' }}
        />
      </div>
    ),
    action: (row: Row) => status(row) === active && (
      <Button
        type="button"
        onClick={event => {
          if (event.detail === 0 && event.currentTarget === event.currentTarget.ownerDocument.activeElement) {
            filterContainer.current?.querySelector<HTMLElement>('[role="combobox"]')?.focus();
          }
          setRows(current => current.map(item =>
            key(item) === key(row) && status(item) === active ? complete(item) : item));
        }}
      >
        {labels.action}
      </Button>
    ),
    empty,
    emptyIfNoRows: (columns: number) => visibleRows.length === 0 ? empty(columns) : null,
  };
}
