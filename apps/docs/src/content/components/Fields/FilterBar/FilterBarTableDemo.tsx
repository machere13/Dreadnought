import { useState } from 'react';
import { getFilterBarItems } from '@dreadnought/core';
import { FilterBar, Table, type FilterBarValue } from '@dreadnought/ui/react';

const orders = [
  { id: 101, customer: 'Анна', status: 'paid', city: 'Москва' },
  { id: 102, customer: 'Марк', status: 'new', city: 'Пермь' },
  { id: 103, customer: 'Анна', status: 'new', city: 'Москва' },
];
const statuses = [
  { value: 'paid', label: 'Оплачен' },
  { value: 'new', label: 'Новый' },
];

export function FilterBarTableDemo() {
  const [value, setValue] = useState<FilterBarValue>({ query: '', filters: {} });
  const rows = getFilterBarItems(orders, value, {
    getSearchText: (order) => order.customer,
    filters: { status: (order) => order.status, city: (order) => order.city },
  });
  return (
    <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'minmax(0, 1fr)' }}>
      <FilterBar
        searchLabel="Имя клиента"
        value={value}
        onValueChange={setValue}
        filters={[
          { key: 'status', label: 'Статус', options: statuses },
          {
            key: 'city',
            label: 'Город',
            options: ['Москва', 'Пермь'].map((city) => ({ value: city, label: city })),
          },
        ]}
      />
      <span role="status">Заказов: {rows.length}</span>
      <Table
        aria-label="Заказы"
        bordered
        size="small"
        rowKey="id"
        dataSource={rows}
        pagination={false}
        scroll={{ x: '100%' }}
        locale={{ emptyText: 'Заказов не найдено' }}
        columns={[
          { key: 'id', title: '№', dataIndex: 'id' },
          { key: 'customer', title: 'Клиент', dataIndex: 'customer' },
          { key: 'city', title: 'Город', dataIndex: 'city' },
          {
            key: 'status',
            title: 'Статус',
            render: (_, order) => statuses.find((item) => item.value === order.status)?.label,
          },
        ]}
      />
    </div>
  );
}
