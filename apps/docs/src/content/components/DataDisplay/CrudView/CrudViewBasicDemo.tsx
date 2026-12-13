import { CrudView } from '@dreadnought/ui/react';
const contacts = [
  { id: 'one', name: 'Анна', email: 'anna@example.org' },
  { id: 'two', name: 'Иван', email: 'ivan@example.org' },
];
export function CrudViewBasicDemo() {
  return (
    <CrudView
      title="Контакты"
      defaultRows={contacts}
      rowKey={(person) => person.id}
      fields={[
        { key: 'name', label: 'Имя', required: true, defaultSortOrder: 'ascend' },
        { key: 'email', label: 'Почта', type: 'email', required: true },
      ]}
      onSave={({ name = '', email = '' }, person) => ({
        id: person?.id ?? crypto.randomUUID(),
        name: name.trim(),
        email,
      })}
    />
  );
}
