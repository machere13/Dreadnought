import { useState } from 'react';
import { Button, CommandPalette } from '@dreadnought/ui/react';

const items = [
  { value: 'files', label: 'Открыть файлы', group: 'Навигация', keywords: ['документы'] },
  { value: 'archive', label: 'Открыть архив', group: 'Навигация', disabled: true },
  { value: 'invite', label: 'Пригласить участника', group: 'Команда' },
];

export function CommandPaletteBasicDemo() {
  const [selected, setSelected] = useState('');
  return (
    <>
      <CommandPalette
        title="Команды проекта"
        placeholder="Найти действие"
        items={items}
        onSelect={(item) => setSelected(item.label)}
      >
        {(trigger) => <Button {...trigger}>Открыть команды</Button>}
      </CommandPalette>
      {selected && <p role="status">{selected}</p>}
    </>
  );
}
