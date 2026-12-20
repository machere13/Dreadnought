import { useState } from 'react';
import { Table } from '@dreadnought/ui/react';

const people = [
  { key: 1, name: 'Анна', city: 'Москва', team: 'Платформа', role: 'Дизайнер' },
  { key: 2, name: 'Марк', city: 'Казань', team: 'Продукт', role: 'Редактор' },
  { key: 3, name: 'Нина', city: 'Москва', team: 'Продукт', role: 'Аналитик' },
];

export function TableSelectionDemo() {
  const [selected, setSelected] = useState<(string | number)[]>([1]);
  return (
    <div>
      <Table
        aria-label="Выбор участников"
        bordered
        pagination={false}
        size="small"
        scroll={{ x: 420 }}
        dataSource={people}
        columns={[
          { key: 'name', title: 'Участник', dataIndex: 'name', fixed: 'left', width: 100 },
          { key: 'city', title: 'Город', dataIndex: 'city', width: 100 },
          { key: 'team', title: 'Команда', dataIndex: 'team', width: 120 },
          { key: 'role', title: 'Роль', dataIndex: 'role', width: 100 },
        ]}
        rowSelection={{ selectedRowKeys: selected, onChange: setSelected }}
      />
      <p role="status">
        Выбраны:{' '}
        {people
          .filter((person) => selected.includes(person.key))
          .map((person) => person.name)
          .join(', ') || 'никого'}
      </p>
    </div>
  );
}
