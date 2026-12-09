import { List } from '@dreadnought/ui/react';

const members = [
  { id: 'anna', name: 'Анна Волкова', role: 'Дизайнер интерфейсов' },
  { id: 'mark', name: 'Марк Соколов', role: 'Frontend-разработчик' },
  { id: 'nina', name: 'Нина Белова', role: 'Редактор документации' },
];

export function ListMembersDemo() {
  return (
    <List
      aria-label="Участники проекта"
      bordered
      items={members}
      getKey={(member) => member.id}
      renderItem={(member) => <strong>{member.name}</strong>}
      renderDescription={(member) => member.role}
    />
  );
}
