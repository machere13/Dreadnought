import { Avatar, List } from '@dreadnought/ui/react';

const members = ['Анна Волкова', 'Марк Соколов', 'Нина'];

export function AvatarListDemo() {
  return (
    <List
      aria-label="Команда"
      bordered
      items={members}
      getKey={(name) => name}
      renderItem={(name) => (
        <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Avatar name={name} decorative />
          {name}
        </span>
      )}
    />
  );
}
