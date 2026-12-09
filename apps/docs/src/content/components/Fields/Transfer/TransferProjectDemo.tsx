import { useState } from 'react';
import { Transfer, type TransferItem } from '@dreadnought/ui/react';

const employees: readonly TransferItem[] = [
  { id: 'anna', label: 'Анна Волкова', description: 'Владелец проекта', disabled: true },
  { id: 'mark', label: 'Марк Соколов', description: 'Разработка' },
  { id: 'nina', label: 'Нина Лебедева', description: 'Аналитика' },
  { id: 'vera', label: 'Вера Миронова', description: 'Дизайн' },
  { id: 'olga', label: 'Ольга Орлова', description: 'Тестирование' },
  { id: 'leo', label: 'Лев Кузнецов', description: 'Разработка' },
];

export function TransferProjectDemo() {
  const [memberIds, setMemberIds] = useState(['anna', 'vera']);

  return (
    <Transfer
      aria-label="Участники проекта"
      items={employees}
      value={memberIds}
      onValueChange={setMemberIds}
      labels={{
        sourceTitle: 'Доступные сотрудники',
        targetTitle: 'Команда проекта',
        add: 'Добавить в команду',
        remove: 'Убрать из команды',
      }}
    />
  );
}
