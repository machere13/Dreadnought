import { useState } from 'react';
import { Button, Cascader } from '@dreadnought/ui/react';

const options = [
  {
    value: 'design',
    label: 'Дизайн',
    children: [
      { value: 'ui', label: 'Интерфейсы' },
      { value: 'brand', label: 'Айдентика' },
    ],
  },
  {
    value: 'dev',
    label: 'Разработка',
    children: [
      { value: 'web', label: 'Сайты' },
      { value: 'mobile', label: 'Приложения' },
    ],
  },
];

export function CascaderFormDemo() {
  const [result, setResult] = useState('');
  return (
    <form
      style={{ display: 'grid', gap: 12, justifyItems: 'start' }}
      onReset={() => setResult('')}
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setResult(data.getAll('category').join(' / ') || 'Категория не выбрана');
      }}
    >
      <Cascader
        name="category"
        aria-label="Категория проекта"
        options={options}
        defaultValue={['design', 'ui']}
        displayRender={(path) => path.at(-1)?.label}
        optionRender={(item, level) => (level === 0 ? <strong>{item.label}</strong> : item.label)}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <Button type="submit">Сохранить</Button>
        <Button type="reset" variant="outlined">
          Сбросить
        </Button>
      </div>
      {result && <span role="status">Результат: {result}</span>}
    </form>
  );
}
