import { useState } from 'react';
import { CodeBlock, DatePicker, Slider, Switch, Tabs } from '@dreadnought/ui/react';
import styles from './CatalogExamples.module.css';

const examples = [
  {
    key: 'slider',
    label: 'Громкость',
    prompt: 'Добавь регулятор громкости с начальным значением 25% и подсказкой в процентах',
    preview: <Slider aria-label="Громкость" defaultValue={25} name="volume"
      tooltip={{ formatter: value => `${value}%` }} />,
  },
  {
    key: 'datepicker',
    label: 'Период',
    prompt: 'Добавь выбор периода и запрети даты до 1 января 2026 года',
    preview: <DatePicker mode="range" aria-label="Период" minDate="2026-01-01" />,
  },
  {
    key: 'switch',
    label: 'Уведомления',
    prompt: 'Добавь переключатель уведомлений. По умолчанию они включены',
    preview: <Switch name="alerts" defaultChecked>Уведомления</Switch>,
  },
] as const;

type Props = { code: Record<(typeof examples)[number]['key'], string> };

export function CatalogExamples({ code }: Props) {
  const [value, setValue] = useState('slider');
  return (
    <Tabs value={value} onValueChange={setValue}>
      <Tabs.List aria-label="Примеры запросов">
        {examples.map(item => (
          <Tabs.Tab key={item.key} value={item.key}>{item.label}</Tabs.Tab>
        ))}
      </Tabs.List>
      {examples.map(({ key, prompt, preview }) => (
        <Tabs.Panel key={key} value={key}>
          <div className={styles.example}>
            <div>
              <p>«{prompt}»</p>
              <div className={styles.preview}>{preview}</div>
            </div>
            <div>
              <div className={styles.caption}>Пример из каталога</div>
              <CodeBlock code={code[key]} language="tsx"
                copyLabels={{ copy: 'Копировать', copied: 'Скопировано', error: 'Ошибка копирования' }} />
            </div>
          </div>
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}
