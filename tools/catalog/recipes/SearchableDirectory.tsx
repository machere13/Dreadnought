import { useId, useMemo, useState } from 'react';
import { Button, Input, Table } from '@dreadnought/ui/react';

type TextRow = Record<string, string>;
type Order = 'ascending' | 'descending' | 'none';

function originalOrder<R extends TextRow>(rows: readonly R[], key: keyof R): Order {
  let order: Order = 'none';
  for (let i = 1; i < rows.length; i++) {
    const change = rows[i - 1][key].localeCompare(rows[i][key]);
    if (!change) continue;
    const direction = change < 0 ? 'ascending' : 'descending';
    if (order !== 'none' && order !== direction) return 'none';
    order = direction;
  }
  return order;
}
type DirectoryProps<R extends TextRow> = {
  rows: readonly R[];
  columns: readonly { key: Extract<keyof R, string>; title: string }[];
  rowKey: Extract<keyof R, string>;
  sortBy: Extract<keyof R, string>;
  labels: { search: string; sort: string; reset: string; empty: string };
};

export function SearchableDirectory<R extends TextRow>({
  rows, columns, rowKey, sortBy, labels,
}: DirectoryProps<R>) {
  const [query, setQuery] = useState('');
  const [order, setOrder] = useState<Order>('none');
  const initialOrder = useMemo(() => originalOrder(rows, sortBy), [rows, sortBy]);
  const displayOrder = order === 'none' ? initialOrder : order;
  const searchId = useId();
  const visible = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    const filtered = rows.filter(row =>
      columns.some(({ key }) => row[key].toLocaleLowerCase().includes(term)));
    if (order === 'none') return filtered;
    const sign = order === 'ascending' ? 1 : -1;
    return filtered.sort((a, b) => sign * a[sortBy].localeCompare(b[sortBy]));
  }, [rows, columns, query, sortBy, order]);

  return <div style={{ display: 'grid', gap: 16, minWidth: 0 }}>
    <div style={{ display: 'grid', gap: 6 }}>
      <label htmlFor={searchId}>{labels.search}</label>
      <Input id={searchId} value={query} onChange={event => setQuery(event.target.value)} />
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Button type="button" onClick={() => setOrder(displayOrder === 'ascending' ? 'descending' : 'ascending')}>
        {labels.sort} <span aria-hidden="true">{{ none: '↕', ascending: '↑', descending: '↓' }[displayOrder]}</span>
      </Button>
      <Button type="button" variant="outlined" onClick={() => { setQuery(''); setOrder('none'); }}>
        {labels.reset}
      </Button>
    </div>
    <div style={{ overflowX: 'auto' }}>
      <Table>
        <Table.Head><Table.Row>
          {columns.map(column => <Table.HeaderCell key={column.key} scope="col"
            aria-sort={column.key === sortBy ? displayOrder : undefined}>{column.title}</Table.HeaderCell>)}
        </Table.Row></Table.Head>
        <Table.Body>
          {visible.map(row => <Table.Row key={row[rowKey]}>
            {columns.map(column => <Table.Cell key={column.key}>{row[column.key]}</Table.Cell>)}
          </Table.Row>)}
          {!visible.length && <Table.Row><Table.Cell colSpan={columns.length}>{labels.empty}</Table.Cell></Table.Row>}
        </Table.Body>
      </Table>
    </div>
  </div>;
}
