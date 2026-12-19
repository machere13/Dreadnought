import { useEffect, useRef, useState } from 'react';
import { Button, Input, Modal, Select, Table } from '@dreadnought/ui/react';

const states = ['В плане', 'В работе', 'На проверке', 'Готово'];
const owners = ['Анна Орлова', 'Марк Серов', 'Даша Волкова', 'Илья Ким', 'Вера Белова'];
const teams = ['Платформа', 'Продукт', 'Дизайн'];
const names = [
  'Редактор тем',
  'Командная палитра',
  'Таблица данных',
  'Мобильная навигация',
  'Библиотека иконок',
  'Конструктор форм',
  'Файловый менеджер',
  'Каталог компонентов',
  'Система уведомлений',
  'Клавиатурная навигация',
  'Графики и отчёты',
  'Токены типографики',
];
const seed = names.map((name, i) => ({
  id: i + 1,
  name,
  team: teams[[2, 0, 0, 1, 2, 1, 1, 0, 1, 0, 1, 2][i]],
  owner: owners[[0, 1, 3, 2, 4, 0, 3, 1, 4, 2, 0, 4][i]],
  progress: [65, 90, 40, 0, 100, 30, 85, 100, 55, 0, 20, 100][i],
  day: [4, 6, 9, 12, 13, 16, 17, 19, 21, 23, 26, 29][i],
}));
type Project = (typeof seed)[number];
const stage = (n: number) => (n === 100 ? 3 : n >= 80 ? 2 : n ? 1 : 0);
const paths = [
  'M12 2 22 7 12 12 2 7Z M2 12l10 5 10-5M2 17l10 5 10-5',
  'M4 6l6 6-6 6M13 18h7',
  'M3 4h18v16H3zM3 10h18M10 10v10',
  'M6 3h12v18H6zM11 17h2',
  'M12 2l10 17H2zM12 9v10',
  'M4 4h16v16H4zM8 9h8M8 14h4',
  'M2 5h8l3 3h9v12H2z',
  'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  'M5 16v-6a7 7 0 0 1 14 0v6l2 2H3zM10 21h4',
  'M2 5h20v14H2zM6 10h1m4 0h1m4 0h1M8 15h8',
  'M4 20v-7m5 7V4m5 16V9m5 11V6',
  'M3 8V4h18v4M12 4v16M8 20h8',
];
function Glyph({ path }: { path: string }) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}
function Person({ name }: { name: string }) {
  return (
    <span className="person">
      <b className={'avatar dye' + owners.indexOf(name)}>{name.split(' ').map((s) => s[0])}</b>
      {name}
    </span>
  );
}
const choices = (values: string[]) => values.map((value) => ({ value, label: value }));
export function Workspace() {
  const [mode, setMode] = useState(1);
  const [items, setItems] = useState(seed);
  const [query, search] = useState('');
  const [team, setTeam] = useState('');
  const [status, setStatus] = useState(-1);
  const [draft, edit] = useState<Project | null>(null);
  const [sort, order] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sync = () =>
      setMode([2, 3].includes(+location.hash.slice(1)) ? +location.hash.slice(1) : 1);
    sync();
    window.addEventListener('hashchange', sync);
    const key = (e: KeyboardEvent) => {
      if (!draft && e.key === '/' && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        box.current?.querySelector('input')?.focus();
      }
    };
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('keydown', key);
    };
  }, [draft]);
  useEffect(() => {
    document.documentElement.dataset.mode = String(mode);
    document.documentElement.dataset.dreadnoughtSurface = mode === 2 ? 'light' : 'dark';
  }, [mode]);
  const base = items.filter(
    (p) =>
      (!team || p.team === team) &&
      [p.name, p.owner].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  );
  const rows = base
    .filter((p) => status < 0 || stage(p.progress) === status)
    .sort((a, b) => sort * (a.day - b.day));
  const reset = () => {
    setTeam('');
    search('');
    setStatus(-1);
  };
  const filters = ['Все проекты', ...states].map((s, i) => (
    <button key={s} aria-pressed={i === status + 1} onClick={() => setStatus(i - 1)}>
      {i ? <i className={'dot s' + (i - 1)} /> : <Glyph path={paths[7]} />} {s}
      <em>{i ? base.filter((p) => stage(p.progress) === i - 1).length : base.length}</em>
    </button>
  ));
  const brand = (
    <strong className="brand">
      <img
        width="23"
        height="23"
        alt=""
        src={import.meta.env.BASE_URL + 'brand/dreadnought-mark-light.svg'}
      />
      Dreadnought
    </strong>
  );
  const tabs = (
    <nav aria-label="Варианты дизайна">
      {['Графит', 'Бумага', 'Терминал'].map((m, i) => (
        <a key={m} href={'#' + (i + 1)} aria-current={mode === i + 1 ? 'page' : undefined}>
          {m}
        </a>
      ))}
    </nav>
  );
  const add = (
    <Button
      variant="primary"
      onClick={() =>
        edit({
          id: items.length + 1,
          name: '',
          owner: owners[0],
          team: team || teams[0],
          progress: 0,
          day: 30,
        })
      }
    >
      <Glyph path="M12 4v16M4 12h16" />
      Новый проект
    </Button>
  );
  const columns = [
    {
      key: 'name',
      title: 'Проект',
      render: (_: unknown, p: Project) => (
        <button className="project" onClick={() => edit(p)}>
          {mode === 3 ? (
            <small>DN-{100 + p.id}</small>
          ) : (
            <b className={'symbol dye' + ((p.id - 1) % 5)}>
              <Glyph path={paths[(p.id - 1) % paths.length]} />
            </b>
          )}
          {p.name}
        </button>
      ),
    },
    { key: 'team', title: 'Команда', dataIndex: 'team' as const },
    {
      key: 'owner',
      title: 'Ответственный',
      render: (_: unknown, p: Project) => <Person name={p.owner} />,
    },
    {
      key: 'state',
      title: 'Статус',
      render: (_: unknown, p: Project) => (
        <span className={'state s' + stage(p.progress)}>
          <i className="dot" />
          {states[stage(p.progress)]}
        </span>
      ),
    },
    {
      key: 'progress',
      title: 'Прогресс',
      render: (_: unknown, p: Project) => (
        <span className="meter">
          <i>
            <b style={{ width: p.progress + '%' }} />
          </i>
          {p.progress}%
        </span>
      ),
    },
    {
      key: 'day',
      title: (
        <button onClick={() => order(sort === 1 ? -1 : 1)}>
          Срок {sort === -1 ? '↑' : sort ? '↓' : '↕'}
        </button>
      ),
      render: (_: unknown, p: Project) => p.day + ' июн',
    },
    {
      key: 'edit',
      title: '',
      render: (_: unknown, p: Project) => (
        <button className="edit" aria-label={'Изменить ' + p.name} onClick={() => edit(p)}>
          <Glyph path="M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4" />
        </button>
      ),
    },
  ];
  return (
    <div className="workspace">
      {mode === 1 && (
        <aside>
          {brand}
          <label>Представления</label>
          <div className="filters">{filters}</div>
          <label>Команды</label>
          {teams.map((t, i) => (
            <button key={t} aria-pressed={team === t} onClick={() => setTeam(team === t ? '' : t)}>
              <Glyph path={paths[[0, 4, 7][i]]} />
              {t}
            </button>
          ))}
          <footer>
            <Person name={owners[0]} />
          </footer>
        </aside>
      )}
      <main>
        <header>
          {mode === 1 ? (
            <span>
              Рабочее пространство <small>/</small> Проекты
            </span>
          ) : (
            brand
          )}
          {tabs}
        </header>
        <section>
          <div className="heading">
            <h1>
              Проекты<sup>{rows.length}</sup>
            </h1>
            {add}
          </div>
          {mode !== 1 && <div className="filters">{filters}</div>}
          <div className="tools">
            <div className="search" ref={box}>
              <Glyph path="M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6" />
              <Input
                aria-label="Поиск"
                placeholder="Поиск по проектам"
                value={query}
                onChange={(e) => search(e.target.value)}
              />
              <kbd>/</kbd>
            </div>
            <div className="select">
              <Select
                aria-label="Команда"
                options={choices(teams)}
                placeholder="Все команды"
                value={team || null}
                allowClear
                onValueChange={(v) => setTeam(v || '')}
              />
            </div>
            {(query || team || status >= 0) && <button onClick={reset}>Сбросить</button>}
            <span className="month">
              <Glyph path="M3 5h18v16H3zM3 10h18M8 3v4M16 3v4" />
              Июнь 2026
            </span>
          </div>
          <div className="grid">
            <Table
              columns={columns}
              rowKey="id"
              dataSource={rows}
              bordered={false}
              pagination={false}
            />
          </div>
        </section>
      </main>
      <Modal
        open={!!draft}
        onOpenChange={(v) => {
          if (!v) edit(null);
        }}
        title={draft && draft.id <= items.length ? 'Изменить проект' : 'Новый проект'}
        content={
          draft && (
            <form
              id="project"
              onSubmit={(e) => {
                e.preventDefault();
                if (!draft.name.trim()) return;
                setItems(
                  [draft, ...items.filter((p) => p.id !== draft.id)].sort((a, b) => a.id - b.id),
                );
                if (draft.id > items.length) reset();
                edit(null);
              }}
            >
              <label>
                Название
                <Input
                  required
                  value={draft.name}
                  onChange={(e) => edit({ ...draft, name: e.target.value })}
                />
              </label>
              {(['team', 'owner'] as const).map((k) => (
                <div key={k}>
                  {k === 'team' ? 'Команда' : 'Ответственный'}
                  <Select
                    aria-label={k === 'team' ? 'Команда проекта' : 'Ответственный'}
                    value={draft[k]}
                    options={choices(k === 'team' ? teams : owners)}
                    onValueChange={(v) => v && edit({ ...draft, [k]: v })}
                  />
                </div>
              ))}
              <label>
                Срок в июне
                <Input
                  type="number"
                  required
                  min={1}
                  max={30}
                  value={draft.day}
                  onChange={(e) => edit({ ...draft, day: +e.target.value })}
                />
              </label>
              <label>
                Прогресс {draft.progress}% — {states[stage(draft.progress)]}
                <input
                  type="range"
                  value={draft.progress}
                  onChange={(e) => edit({ ...draft, progress: +e.target.value })}
                />
              </label>
            </form>
          )
        }
        footer={
          <>
            <Button onClick={() => edit(null)}>Отмена</Button>
            <Button variant="primary" type="submit" form="project">
              Сохранить
            </Button>
          </>
        }
      >
        {() => null}
      </Modal>
    </div>
  );
}
