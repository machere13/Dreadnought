import { DataGrid } from '@dreadnought/ui/react';
const orders = [
  { id: 34, buyer: 'Иван', paid: false },
  { id: 35, buyer: 'Иван', paid: true },
  { id: 36, buyer: 'Мария', paid: true },
];
export function DataGridFiltersDemo() {
  return (
    <DataGrid
      aria-label="Заказы"
      dataSource={orders}
      rowKey="id"
      searchBy={['buyer']}
      pagination={false}
      filters={[
        {
          key: 'paid',
          label: 'Статус',
          options: [
            { label: 'Оплачен', value: 'true' },
            { label: 'Ожидает', value: 'false' },
          ],
        },
      ]}
      columns={[
        { key: 'id', title: '№', dataIndex: 'id' },
        { key: 'buyer', title: 'Клиент', dataIndex: 'buyer' },
        { key: 'paid', title: 'Статус', render: (_, row) => (row.paid ? 'Оплачен' : 'Ожидает') },
      ]}
    />
  );
}
