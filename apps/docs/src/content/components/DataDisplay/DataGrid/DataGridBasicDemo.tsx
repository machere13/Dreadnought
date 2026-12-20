import { DataGrid } from '@dreadnought/ui/react';
const rows = [
  { id: 1, name: 'Анна', city: 'Пермь' },
  { id: 2, name: 'Борис', city: 'Казань' },
  { id: 3, name: 'Ирина', city: 'Пермь' },
];
export function DataGridBasicDemo() {
  return (
    <DataGrid
      aria-label="Участники"
      dataSource={rows}
      rowKey="id"
      searchBy={['name', 'city']}
      filterBar={{ placeholder: 'Имя или город' }}
      rowSelection={{}}
      pagination={{ pageSize: 2 }}
      scroll={{ x: '100%' }}
      columns={[
        {
          key: 'name',
          title: 'Имя',
          dataIndex: 'name',
          sorter: (a, b) => a.name.localeCompare(b.name),
        },
        { key: 'city', title: 'Город', dataIndex: 'city' },
      ]}
    />
  );
}
