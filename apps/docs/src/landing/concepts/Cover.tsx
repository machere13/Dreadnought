import { useState, useEffect } from 'react';
import {
  Avatar,
  Button,
  Card,
  CodeBlock,
  Icon,
  Select,
  Slider,
  Switch,
} from '@dreadnought/ui/react';
import { Actions, Hero } from '../Hero';

const roles = ['Просмотр', 'Куратор', 'Редактор'].map((label) => ({ label, value: label }));
const people = ['Анна Волкова', 'Марк Соколов', 'Вера Орлова'];
function Access() {
  const [open, setOpen] = useState(true);
  const [values, set] = useState(['Редактор', 'Куратор', 'Просмотр']);
  const [saved, save] = useState(false);
  useEffect(() => {
    const raw = sessionStorage.getItem('dreadnought:access-demo');
    if (raw) {
      const prev = JSON.parse(raw);
      set(prev.values);
      setOpen(prev.open);
    }
  }, []);
  return (
    <div className="access">
      <div className="folds" aria-hidden>
        <i />
        <i />
        <i />
      </div>
      <div className="intro">
        <h1>Dreadnought</h1>
        <p>Библиотека компонентов для генерации интерфейсов с&nbsp;помощью LLM</p>
        <Actions />
      </div>
      <div className="specimen">
        <Card className="sheet">
          <h2>Доступ к проекту</h2>
          {people.map((name, i) => (
            <div className="person" key={name}>
              <Avatar decorative name={name} />
              <span>{name}</span>
              <Select
                controlSize="compact"
                variant="borderless"
                aria-label={'Роль • ' + name}
                options={roles}
                value={values[i]}
                onValueChange={(v) => {
                  if (v) {
                    set(values.map((x, j) => (j === i ? v : x)));
                    save(false);
                  }
                }}
              />
            </div>
          ))}
          <div className="permission">
            <Icon name="link" />
            Доступ по ссылке
            <Switch
              aria-label="Доступ по ссылке"
              checked={open}
              onChange={(e) => {
                setOpen(e.currentTarget.checked);
                save(false);
              }}
            />
          </div>
          <div className="apply">
            <Button
              onClick={() => {
                sessionStorage.setItem('dreadnought:access-demo', JSON.stringify({ values, open }));
                save(true);
              }}
              disabled={saved}
              icon={saved ? <Icon name="check" /> : undefined}
            >
              {saved ? 'Сохранено' : 'Сохранить'}
            </Button>
          </div>
        </Card>
        <a href="/components/select/" className="foot">
          Select · Avatar · Switch · Button <span>↗</span>
        </a>
      </div>
    </div>
  );
}
const examples = {
  Select: {
    code: '<Select\n  aria-label="Роль"\n  defaultValue="Редактор"\n  options={[\n    { value: "Редактор", label: "Редактор" },\n    { value: "Просмотр", label: "Просмотр" },\n  ]}\n/>',
    view: <Select aria-label="Роль" defaultValue="Редактор" options={[roles[2], roles[0]]} />,
  },
  Slider: {
    code: '<Slider aria-label="Размер" defaultValue={64} />',
    view: <Slider aria-label="Размер" defaultValue={64} />,
  },
  Switch: {
    code: '<Switch defaultChecked>Уведомления</Switch>',
    view: <Switch defaultChecked>Уведомления</Switch>,
  },
  Button: {
    code: '<Button href="/getting-started/">Начать работу</Button>',
    view: <Button href="/getting-started/">Начать работу</Button>,
  },
};
function Index() {
  const [key, set] = useState<keyof typeof examples>('Select');
  return (
    <div className="index">
      <div className="indexTitle">
        <h1>Dreadnought</h1>
        <p>Библиотека компонентов с&nbsp;документацией для людей и&nbsp;LLM</p>
      </div>
      <div className="catalog">
        <div className="items" aria-label="Компоненты" role="group">
          {(Object.keys(examples) as (keyof typeof examples)[]).map((name, i) => (
            <Button
              key={name}
              variant="ghosted"
              aria-pressed={name === key}
              onClick={() => set(name)}
            >
              <small>0{i + 1}</small>
              {name}
              <span aria-hidden>→</span>
            </Button>
          ))}
        </div>
        <div className="inspector">
          <div className="display">
            <div key={key}>{examples[key].view}</div>
          </div>
          <CodeBlock language="tsx" code={examples[key].code} />
        </div>
      </div>
      <div className="end">
        <a href="/landing/#components">Все компоненты ↗</a>
        <a href={'/components/' + key.toLowerCase() + '/'}>Документация {key} ↗</a>
      </div>
    </div>
  );
}
export function Cover({ variant }: { variant: string }) {
  return variant === 'form' ? <Access /> : variant === 'wave' ? <Hero /> : <Index />;
}
