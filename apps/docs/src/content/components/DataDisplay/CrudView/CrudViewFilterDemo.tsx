import { CrudView } from '@dreadnought/ui/react';

const members = [
  { id: '1', name: 'Анна', city: 'Москва' },
  { id: '2', name: 'Марк', city: 'Казань' },
  { id: '3', name: 'Нина', city: 'Москва' },
];

export function CrudViewFilterDemo() {
  return (
    <CrudView
      title="Участники"
      defaultRows={members}
      rowKey={(row) => row.id}
      fields={[
        { key: 'name', label: 'Имя', required: true },
        { key: 'city', label: 'Город', required: true, filter: true },
      ]}
      onSave={({ name = '', city = '' }, row) => ({
        id: row?.id ?? crypto.randomUUID(),
        name: name.trim(),
        city: city.trim(),
      })}
    />
  );
}
