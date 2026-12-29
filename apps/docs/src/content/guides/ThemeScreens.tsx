import { useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  BarChart,
  Input,
  Switch,
  Button,
  Breadcrumb,
  Menu,
  Avatar,
  Table,
} from '@dreadnought/ui/react';
import { themeStyle, type Theme } from '@dreadnought/themes/generator';
import styles from './ThemeGenerator.module.css';

function Dashboard() {
  const [week, setWeek] = useState(true);
  const chart = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(300);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(1, Math.floor(entry.contentRect.width))));
    observer.observe(chart.current!);
    return () => observer.disconnect();
  }, []);
  const values = week ? [45, 68, 57, 88, 73, 92, 81] : [72, 56, 89, 61, 97, 77, 65];
  const categories = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((label, i) => ({
    label,
    id: String(i),
  }));
  const series = [
    {
      id: '0',
      label: 'Посещения',
      values: Object.fromEntries(values.map((v, i) => [String(i), v])),
    },
  ];
  const total = values.reduce((a, b) => a + b, 0);
  const registrations = week ? 96 : 81;
  return (
    <>
      <div className={styles.row}>
        <strong>Обзор проекта</strong>
        <Button size="compact" variant="secondary" onClick={() => setWeek(!week)}>
          {week ? 'Эта неделя' : 'Прошлая неделя'}
        </Button>
      </div>
      <div className={styles.metrics}>
        {[
          ['Посещения', total],
          ['Регистрации', registrations],
          ['Конверсия', (registrations / total).toLocaleString('ru', { style: 'percent', minimumFractionDigits: 1 })],
        ].map(([label, v]) => (
          <div key={label}>
            {label}
            <b>{v}</b>
          </div>
        ))}
      </div>
      <div ref={chart} style={{ minWidth: 0 }}>
      <BarChart width={width} height={220} minCategorySize={27} label="Посещения по дням" categories={categories} series={series} domain={[0, 100]}>
        <BarChart.Plot>{({ defaultContent }) => defaultContent}</BarChart.Plot>
      </BarChart>
      </div>
      <div className={styles.row}>
        <span>Еженедельный отчёт</span>
        <Switch defaultChecked aria-label="Еженедельный отчёт" />
      </div>
    </>
  );
}
function ProjectForm() {
  const [done, setDone] = useState(false);
  return (
    <form
      className={styles.form}
      onChange={() => setDone(false)}
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      onReset={() => setDone(false)}
    >
      <strong>Настройки проекта</strong>
      <label>
        Название
        <Input name="project" defaultValue="Dreadnought" required />
      </label>
      <label>
        Почта для отчётов
        <Input name="email" type="email" defaultValue="team@example.com" required />
      </label>
      <Switch name="weekly" defaultChecked>
        Присылать отчёты по понедельникам
      </Switch>
      <div className={styles.row}>
        <Button type="reset" variant="secondary">
          Сбросить
        </Button>
        <Button type="submit">Сохранить</Button>
      </div>
      {done && <span role="status">Изменения применены в примере</span>}
    </form>
  );
}
const pages = ['Обзор', 'Участники', 'Файлы', 'Настройки'];
function Navigation() {
  const [index, setIndex] = useState(0);
  return (
    <>
      <Breadcrumb
        aria-label="Текущий раздел"
        items={[{ label: 'Проекты' }, { label: 'Dreadnought' }, { label: pages[index] }]}
      />
      <div className={styles.navigation}>
        <Menu
          aria-label="Проект"
          mode="navigation"
          items={pages.map((label, i) => ({ label, value: String(i) }))}
          selectedValue={String(index)}
          onAction={(v) => setIndex(Number(v))}
        />
        <div className={styles.form}>
          <strong>{pages[index]}</strong>
          {index === 0 && (
            <>
              <span>Библиотека компонентов</span>
              <Button onClick={() => setIndex(1)}>Участники проекта</Button>
            </>
          )}
          {index === 1 &&
            people.map((p) => (
              <span className={styles.person} key={p.name}>
                <Avatar name={p.name} decorative size="compact" />
                {p.name}
              </span>
            ))}
          {index === 2 && (
            <>
              <span>Токены.json</span>
              <span>Компоненты.fig</span>
            </>
          )}
          {index === 3 && <Switch defaultChecked>Общий доступ</Switch>}
        </div>
      </div>
    </>
  );
}
export function ThemeScreen({
  screen,
  theme,
  light,
}: {
  screen: number;
  theme: Theme;
  light: boolean;
}) {
  return (
    <div
      className={styles.preview}
      data-dreadnought-surface={light ? 'light' : 'dark'}
      style={themeStyle(theme) as CSSProperties}
    >
      {screen === 0 ? (
        <Dashboard />
      ) : screen === 1 ? (
        <Members />
      ) : screen === 2 ? (
        <ProjectForm />
      ) : (
        <Navigation />
      )}
    </div>
  );
}

const people = [
  { name: 'Анна Орлова', role: 'Владелец', status: 'success' },
  { name: 'Марк Серов', role: 'Редактор', status: 'warning' },
  { name: 'Даша Волкова', role: 'Гость', status: 'error' },
];
function Members() {
  const [query, setQuery] = useState('');
  const rows = people.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <>
      <strong>Доступ к проекту</strong>{' '}
      <Input
        aria-label="Найти участника"
        placeholder="Найти участника"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <Table
        aria-label="Участники"
        rowKey="name"
        dataSource={rows}
        pagination={false}
        bordered={false}
        columns={[
          {
            key: 'name',
            title: 'Участник',
            render: (_, person) => (
              <span className={styles.person}>
                <Avatar name={person.name} decorative size="compact" />
                {person.name}
                <span className={styles.mobileRole}>
                  <i
                    style={{ background: 'var(--dreadnought-color-status-' + person.status + ')' }}
                  />
                  {person.role}
                </span>
              </span>
            ),
          },
          {
            key: 'role',
            title: 'Роль',
            render: (_, person) => (
              <span className={styles.person}>
                <i
                  style={{ background: 'var(--dreadnought-color-status-' + person.status + ')' }}
                />
                {person.role}
              </span>
            ),
          },
          {
            key: 'access',
            title: 'Доступ',
            render: (_, person) => (
              <Switch
                aria-label={'Доступ: ' + person.name}
                defaultChecked={person.status !== 'error'}
              />
            ),
          },
        ]}
      />
      <div className={styles.row}>
        <Switch defaultChecked>Уведомления</Switch>
        <Button onClick={() => setQuery('')}>Показать всех</Button>
      </div>
    </>
  );
}
