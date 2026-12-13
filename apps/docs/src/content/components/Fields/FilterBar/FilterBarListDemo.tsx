import { useState } from 'react';
import { getFilterBarItems } from '@dreadnought/core';
import { FilterBar, List, type FilterBarValue } from '@dreadnought/ui/react';

const files = [
  { name: 'Макет.fig', kind: 'Дизайн' },
  { name: 'Макет.pdf', kind: 'Документы' },
  { name: 'Отчёт.pdf', kind: 'Документы' },
];

export function FilterBarListDemo() {
  const [value, setValue] = useState<FilterBarValue>({ query: '', filters: { kind: 'Документы' } });
  const visible = getFilterBarItems(files, value, {
    getSearchText: (file) => file.name,
    filters: { kind: (file) => file.kind },
  });
  return (
    <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'minmax(0, 1fr)' }}>
      <FilterBar
        value={value}
        onValueChange={setValue}
        searchLabel="Имя файла"
        filters={[
          {
            key: 'kind',
            label: 'Тип',
            options: ['Дизайн', 'Документы'].map((kind) => ({ value: kind, label: kind })),
          },
        ]}
      />
      <List
        aria-label="Файлы"
        items={visible}
        bordered
        getKey={(file) => file.name}
        renderItem={(file) => file.name}
        renderDescription={(file) => file.kind}
        emptyContent="Нет подходящих файлов"
      />
    </div>
  );
}
