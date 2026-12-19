import { useEffect, useRef, useState } from 'react';
import {
  Avatar,
  Badge,
  Button,
  Input,
  Modal,
  Progress,
  Select,
  Slider,
  Table,
} from '@dreadnought/ui/react';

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
const tones = ['violet', 'blue', 'amber', 'mint', 'rose'];
const phases = ['planned', 'active', 'review', 'done'];
function Phase({ index }: { index: number }) {
  return (
    <Badge appearance="ghosted" data-phase={phases[index]}>
      {states[index]}
    </Badge>
  );
}
function Person({ name, library }: { name: string; library: boolean }) {
  if (library)
    return (
      <span className="person">
        <Avatar decorative name={name} size="compact" data-tone={tones[owners.indexOf(name)]} />
        {name}
      </span>
    );
  return (
    <span className="person">
      <b className={'avatar dye' + owners.indexOf(name)}>{name.split(' ').map((s) => s[0])}</b>
      {name}
    </span>
  );
}
const choices = (values: string[]) => values.map((value) => ({ value, label: value }));
export function Workspace({ library: useLibrary = false }: { library?: boolean }) {
  const [mode, setMode] = useState(1);
  const library = useLibrary && mode === 1;
  const [items, setItems] = useState(seed);
  const [query, search] = useState('');
  const [team, setTeam] = useState('');
  const [status, setStatus] = useState(-1);
  const [draft, edit] = useState<Project | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState(1100);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    if (!library || !grid.current) return;
    const observer = new ResizeObserver(([entry]) => {
      setAvailable(entry.contentRect.width);
      setMobile(window.matchMedia('(max-width: 900px)').matches);
    });
    observer.observe(grid.current);
    return () => observer.disconnect();
  }, [library]);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sync = () =>
      setMode([2, 3].includes(+location.hash.slice(1)) ? +location.hash.slice(1) : 1);
    sync();
    window.addEventListener('hashchange', sync);
    const key = (e: KeyboardEvent) => {
      if (
        !draft &&
        !(e.target instanceof HTMLInputElement) &&
        e.key === '/' &&
        !e.ctrlKey &&
        !e.altKey
      ) {
        e.preventDefault();
        box.current?.querySelector('input')?.focus();
      }
    };
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('keydown', key);
    };
  }, [draft, library]);
  useEffect(() => {
    if (useLibrary) {
      document
        .getElementById('prototype-style')
        ?.setAttribute('media', library ? 'not all' : 'all');
      document.getElementById('graphite-style')?.setAttribute('media', library ? 'all' : 'not all');
    }
    document.documentElement.dataset.mode = String(mode);
    document.documentElement.dataset.dreadnoughtSurface = mode === 2 ? 'light' : 'dark';
  }, [mode, library, useLibrary]);
  const base = items.filter(
    (p) =>
      (!team || p.team === team) &&
      [p.name, p.owner].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  );
  const rows = base.filter((p) => status < 0 || stage(p.progress) === status);
  const reset = () => {
    setTeam('');
    search('');
    setStatus(-1);
  };
  const filters = ['Все проекты', ...states].map((s, i) =>
    library ? (
      <Button
        key={s}
        variant="ghosted"
        aria-pressed={i === status + 1}
        onClick={() => setStatus(i - 1)}
      >
        <span className="filterContent">
          {i ? (
            <Phase index={i - 1} />
          ) : (
            <span className="person">
              <Glyph path={paths[7]} />
              {s}
            </span>
          )}
          <em>{i ? base.filter((p) => stage(p.progress) === i - 1).length : base.length}</em>
        </span>
      </Button>
    ) : (
      <button key={s} aria-pressed={i === status + 1} onClick={() => setStatus(i - 1)}>
        {i ? <i className={'dot s' + (i - 1)} /> : <Glyph path={paths[7]} />} {s}
        <em>{i ? base.filter((p) => stage(p.progress) === i - 1).length : base.length}</em>
      </button>
    ),
  );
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
      icon={<Glyph path="M12 4v16M4 12h16" />}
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
      Новый проект
    </Button>
  );
  const columns = [
    {
      key: 'name',
      title: 'Проект',
      render: (_: unknown, p: Project) =>
        library ? (
          <button className="project" onClick={() => edit(p)}>
            <Avatar
              decorative
              name={p.name}
              size="compact"
              shape="square"
              data-tone={tones[(p.id - 1) % tones.length]}
              fallback={<Glyph path={paths[(p.id - 1) % paths.length]} />}
            />
            {p.name}
          </button>
        ) : (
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
      render: (_: unknown, p: Project) => <Person library={library} name={p.owner} />,
    },
    {
      key: 'state',
      title: 'Статус',
      render: (_: unknown, p: Project) =>
        library ? (
          <Phase index={stage(p.progress)} />
        ) : (
          <span className={'state s' + stage(p.progress)}>
            <i className="dot" />
            {states[stage(p.progress)]}
          </span>
        ),
    },
    {
      key: 'progress',
      title: 'Прогресс',
      render: (_: unknown, p: Project) =>
        library ? (
          <Progress value={p.progress} aria-label={p.name} />
        ) : (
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
      title: 'Срок',
      sorter: (a: Project, b: Project) => a.day - b.day,
      render: (_: unknown, p: Project) => p.day + ' июн',
    },
    {
      key: 'edit',
      title: '',
      render: (_: unknown, p: Project) =>
        library ? (
          <Button
            size="compact"
            variant="ghosted"
            aria-label={'Изменить ' + p.name}
            onClick={() => edit(p)}
            icon={<Glyph path="M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4" />}
          />
        ) : (
          <button className="edit" aria-label={'Изменить ' + p.name} onClick={() => edit(p)}>
            <Glyph path="M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4" />
          </button>
        ),
    },
  ];
  const shares: Record<string, number> = {
    team: 0.1095,
    owner: 0.17194,
    state: 0.14734,
    progress: 0.15886,
    day: 0.0848,
    edit: 0.06078,
  };
  const visibleColumns = !library
    ? columns
    : mobile
      ? columns
          .filter((c) => c.key === 'name' || c.key === 'state')
          .map((c) => (c.key === 'state' ? { ...c, width: 110 } : c))
      : columns.map((c) =>
          c.key === 'name' ? c : { ...c, width: Math.max(available, 810) * shares[c.key] },
        );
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
            <Person library={library} name={owners[0]} />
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
              {!library && <Glyph path="M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6" />}
              <Input
                variant={library ? undefined : 'outlined'}
                prefix={
                  library ? (
                    <Glyph path="M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6" />
                  ) : undefined
                }
                suffix={library && !mobile ? <kbd>/</kbd> : undefined}
                aria-label="Поиск"
                placeholder="Поиск по проектам"
                value={query}
                onChange={(e) => search(e.target.value)}
              />
              {!library && <kbd>/</kbd>}
            </div>
            <div className="select">
              <Select
                variant={library ? undefined : 'outlined'}
                aria-label="Команда"
                options={choices(teams)}
                placeholder="Все команды"
                value={team || null}
                allowClear
                onValueChange={(v) => setTeam(v || '')}
              />
            </div>
            {(query || team || status >= 0) && (
              <Button variant="ghosted" size="compact" onClick={reset}>
                Сбросить
              </Button>
            )}
            <span className="month">
              <Glyph path="M3 5h18v16H3zM3 10h18M8 3v4M16 3v4" />
              Июнь 2026
            </span>
          </div>
          <div className="grid" ref={grid}>
            <Table
              aria-label="Проекты"
              style={library ? { tableLayout: 'fixed', minWidth: mobile ? 0 : 810 } : undefined}
              columns={visibleColumns}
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
                <Slider
                  aria-label="Прогресс"
                  value={draft.progress}
                  onValueChange={(progress) => edit({ ...draft, progress })}
                />
              </label>
            </form>
          )
        }
        footer={
          <>
            <Button variant="ghosted" onClick={() => edit(null)}>
              Отмена
            </Button>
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
