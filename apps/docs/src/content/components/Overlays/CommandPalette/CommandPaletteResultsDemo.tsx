import { useState } from 'react';
import { Button, CommandPalette } from '@dreadnought/ui/react';

const pages = [
  { value: '/components/table/', label: 'Table', description: 'Сортировка и выбор строк' },
  { value: '/components/select/', label: 'Select', description: 'Одиночный и множественный выбор' },
];

export function CommandPaletteResultsDemo() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('');
  const term = query.trim().toLowerCase();
  const results = pages.filter(({ label, description }) =>
    `${label} ${description}`.toLowerCase().includes(term),
  );

  return (
    <>
      <CommandPalette
        title="Найти страницу"
        query={query}
        onQueryChange={setQuery}
        filter={false}
        items={results}
        onSelect={(item) => setSelected(item.value)}
      >
        {(trigger) => <Button {...trigger}>Найти страницу</Button>}
      </CommandPalette>
      {selected && <p role="status">Адрес страницы {selected}</p>}
    </>
  );
}
