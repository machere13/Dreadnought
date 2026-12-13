import { useState } from 'react';
import { Cascader } from '@dreadnought/ui/react';

const options = [
  {
    value: 'ru',
    label: 'Россия',
    children: [
      {
        value: 'perm',
        label: 'Пермь',
        children: [
          { value: 'center', label: 'Центр' },
          { value: 'station', label: 'Вокзал', disabled: true },
          { value: 'park', label: 'Парк' },
        ],
      },
      { value: 'kazan', label: 'Казань', children: [{ value: 'center', label: 'Центр' }] },
    ],
  },
  {
    value: 'kz',
    label: 'Казахстан',
    children: [
      { value: 'almaty', label: 'Алматы', children: [{ value: 'center', label: 'Центр' }] },
    ],
  },
];

export function CascaderBasicDemo() {
  const [path, setPath] = useState<string[]>([]);
  return (
    <div style={{ display: 'grid', gap: 12, minWidth: 0 }}>
      <Cascader
        aria-label="Пункт выдачи"
        placeholder="Пункт выдачи"
        options={options}
        value={path}
        onValueChange={setPath}
      />
      <span role="status">
        {path.length ? 'Код пункта: ' + path.join(' / ') : 'Пункт не выбран'}
      </span>
    </div>
  );
}
