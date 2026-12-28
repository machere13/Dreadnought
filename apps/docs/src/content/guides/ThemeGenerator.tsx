import { useState, type CSSProperties } from 'react';
import { Button, CodeBlock, Input, Switch, Table, Avatar } from '@dreadnought/ui/react';
import {
  palette,
  density,
  typography,
  rounding,
  importVariables,
  editableTokens,
  parseTheme,
  themeCss,
  themeStyle,
  type Theme,
} from '@dreadnought/themes/generator';
import docs from '../../shared/Documentation.module.css';
import styles from './ThemeGenerator.module.css';

const initial = parseTheme({
  version: 1,
  tokens: { ...palette('#9de6c5'), ...density(1), ...rounding(8), ...typography(14) },
});
const colors = [
  ['color-action-primary', 'Акцент', '#9de6c5'],
  ['color-focus-ring', 'Фокус', '#a1bafb'],
  ['color-status-success', 'Успех', '#76d3a0'],
  ['color-status-warning', 'Внимание', '#f5bc66'],
  ['color-status-error', 'Ошибка', '#ff7575'],
] as const;
const people = [
  { name: 'Анна Орлова', role: 'Владелец', status: 'success' },
  { name: 'Марк Серов', role: 'Редактор', status: 'warning' },
  { name: 'Даша Волкова', role: 'Гость', status: 'error' },
];
function Preview({ theme, light, toggle }: { theme: Theme; light: boolean; toggle: () => void }) {
  const [query, setQuery] = useState('');
  const rows = people.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div
      className={styles.preview}
      data-dreadnought-surface={light ? 'light' : 'dark'}
      style={themeStyle(theme) as CSSProperties}
    >
      <div className={styles.row}>
        <strong>Доступ к проекту</strong>
        <Button variant="secondary" size="compact" onClick={toggle}>
          {light ? 'Тёмный фон' : 'Светлый фон'}
        </Button>
      </div>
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
    </div>
  );
}

function download(name: string, text: string) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(
    new Blob([text], { type: name.endsWith('.css') ? 'text/css' : 'application/json' }),
  );
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
function TokenEditor({ theme, change }: { theme: Theme; change: (theme: Theme) => void }) {
  const [names] = useState(editableTokens);
  const [name, setName] = useState('');
  const [value, setValue] = useState('');
  const [result, setResult] = useState('');
  function apply(remove: boolean) {
    const tokens = { ...theme.tokens };
    const sources = { ...theme.sources };
    if (remove) {
      delete tokens[name];
      delete sources[name];
    } else tokens[name] = value.trim();
    try {
      change(parseTheme({ version: 1, tokens, sources }));
      setResult(remove ? 'Переопределение удалено' : 'Применено');
      if (remove) setValue('');
    } catch {
      setResult('Проверьте значение и единицы измерения');
    }
  }
  return (
    <form
      className={styles.changes}
      onSubmit={(e) => {
        e.preventDefault();
        apply(false);
      }}
    >
      <input
        aria-label="Имя токена"
        list="theme-tokens"
        placeholder="Например, color-surface-panel"
        value={name}
        onChange={(e) => {
          const key = e.target.value;
          setName(key);
          setValue(Object.hasOwn(theme.tokens, key) ? theme.tokens[key] : '');
          setResult('');
        }}
      />
      <datalist id="theme-tokens">
        {names.map((key) => (
          <option key={key} value={key} />
        ))}
      </datalist>
      <input
        aria-label="Значение токена"
        placeholder="#RRGGBB, 8px, число или шрифт"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setResult('');
        }}
      />
      <div className={docs.demoRow}>
        <Button type="submit" disabled={!names.includes(name) || !value.trim()}>
          Задать токен
        </Button>
        <Button
          type="button"
          variant="secondary"
          disabled={!Object.hasOwn(theme.tokens, name) || Object.keys(theme.tokens).length === 1}
          onClick={() => apply(true)}
        >
          Наследовать
        </Button>
      </div>
      <span role="status">{result}</span>
    </form>
  );
}
export function ThemeGenerator() {
  const [editing, setEditing] = useState(false);
  const [theme, setTheme] = useState(initial);
  const [pending, setPending] = useState<Theme>();
  const [message, setMessage] = useState('');
  const tokens = theme.tokens;

  const [codeOpen, setCodeOpen] = useState(false);
  const [light, setLight] = useState(false);
  const radius = parseFloat(tokens['border-radius-x1'] ?? tokens['button-radius'] ?? '8');
  const font = parseFloat(tokens['font-size-body-2'] ?? '14');
  const scale = Math.round((parseFloat(tokens['spacing-cell'] ?? '12') / 12) * 100);
  function update(values: Theme['tokens']) {
    setTheme({ ...theme, tokens: { ...tokens, ...values } });
  }
  async function load(file: File) {
    setPending(undefined);
    try {
      if (file.size > 1048576) throw Error('Файл больше 1 МБ');
      const raw = JSON.parse(await file.text());

      if (raw?.format) {
        const { theme: partial, skipped } = importVariables(raw);
        setPending({
          version: 1,
          tokens: { ...theme.tokens, ...partial.tokens },
          sources: { ...theme.sources, ...partial.sources },
        });
        setMessage(
          'Распознано переменных: ' +
            Object.keys(partial.tokens).length +
            '. Пропущено: ' +
            skipped.length +
            (skipped.length ? ' (' + skipped.slice(0, 5).join(', ') + ')' : ''),
        );
      } else {
        setPending(parseTheme(raw));
        setMessage(
          raw.warnings?.length
            ? 'Часть свойств пропущена. Проверьте предупреждения в плагине.'
            : '',
        );
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Ошибка чтения файла');
    }
  }
  return (
    <section className={docs.section} aria-labelledby="generator">
      <h2 className={docs.sectionTitle} id="generator">
        Генератор темы
      </h2>

      <div className={styles.grid}>
        <div className={styles.settings}>
          <div className={styles.palette}>
            {colors.map(([key, label, fallback]) => (
              <label key={key}>
                {label}
                <input
                  type="color"
                  value={(tokens[key] ?? fallback).slice(0, 7)}
                  onChange={(e) =>
                    update(
                      key === 'color-action-primary'
                        ? palette(e.target.value)
                        : { [key]: e.target.value },
                    )
                  }
                />
              </label>
            ))}
          </div>
          <label>
            Шрифт
            <select
              value={tokens['font-family-ui'] ?? 'Inter Variable, sans-serif'}
              onChange={(e) => update({ 'font-family-ui': e.target.value })}
            >
              {Array.from(
                new Set([
                  'Inter Variable, sans-serif',
                  'system-ui',
                  'Arial, sans-serif',
                  'Georgia, serif',
                  'Consolas, monospace',
                  tokens['font-family-ui'],
                ]),
              ).map(
                (v) =>
                  v && (
                    <option key={v} value={v}>
                      {v.split(',')[0]}
                    </option>
                  ),
              )}
            </select>
          </label>
          <label>
            Размер текста <span>{font} px</span>
            <input
              type="range"
              min="12"
              max="20"
              value={font}
              onChange={(e) => update(typography(+e.target.value))}
            />
          </label>
          <label>
            Плотность <span>{scale}%</span>
            <input
              type="range"
              min="80"
              max="130"
              step="5"
              value={scale}
              onChange={(e) => update(density(+e.target.value / 100))}
            />
          </label>
          <label>
            Скругление <span>{radius} px</span>
            <input
              type="range"
              min="0"
              max="24"
              value={radius}
              onChange={(e) =>
                update({
                  ...rounding(+e.target.value),
                  ...(tokens['button-radius'] ? { 'button-radius': e.target.value + 'px' } : {}),
                })
              }
            />
          </label>
          <Button
            variant="secondary"
            onClick={() => {
              setTheme(initial);
              setPending(undefined);
              setMessage('');
            }}
          >
            Сбросить
          </Button>
        </div>
        <Preview theme={theme} light={light} toggle={() => setLight(!light)} />
      </div>

      <div className={docs.demoRow}>
        <Button onClick={() => download('theme.css', themeCss(theme))}>Скачать CSS</Button>
        <Button
          variant="secondary"
          onClick={() => download('theme.json', JSON.stringify(theme, null, 2))}
        >
          Скачать JSON
        </Button>
        <Button variant="outlined" onClick={() => document.getElementById('theme-json')?.click()}>
          Импорт из Figma
        </Button>
        <input
          id="theme-json"
          hidden
          type="file"
          accept=".json"
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = '';
            if (file) void load(file);
          }}
        />
      </div>
      <details onToggle={(e) => setEditing(e.currentTarget.open)}>
        <summary>Отдельные токены</summary>
        {editing && <TokenEditor theme={theme} change={setTheme} />}
      </details>
      <p role="status">{message}</p>
      {pending && (
        <div className={styles.changes}>
          <strong>Изменения темы</strong>
          {Object.entries({ ...tokens, ...pending.tokens }).map(
            ([key]) =>
              tokens[key] !== pending.tokens[key] && (
                <div key={key}>
                  {key}　{tokens[key] ?? 'по умолчанию'} → {pending.tokens[key] ?? 'по умолчанию'}
                </div>
              ),
          )}
          <div className={docs.demoRow}>
            <Button
              onClick={() => {
                setTheme(pending);
                setPending(undefined);
              }}
            >
              Применить
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setPending(undefined);
                setMessage('');
              }}
            >
              Отмена
            </Button>
          </div>
        </div>
      )}
      <details>
        <summary>Как импортировать тему из Figma</summary>
        <p className={docs.bodyText}>
          Импортируйте tools/figma-theme/manifest.json в Figma Desktop через Plugins → Development.
          Запустите Dreadnought Theme Export, выберите Figma Variables, коллекцию и режим. Загрузите
          полученный JSON здесь. Укажите в поле Web значение var(--dreadnought-color-action-primary)
          или назовите переменную colors/color-action-primary. Переменные дополняют текущую тему. Для отдельной
          кнопки выберите Button в плагине. Для повторной синхронизации с проверкой локальных правок
          используйте tools/figma-theme/sync.mjs.
        </p>
      </details>
      <details onToggle={(e) => setCodeOpen(e.currentTarget.open)}>
        <summary>CSS темы</summary>
        <p className={docs.bodyText}>
          Подключите файл после стандартной темы. Настройки действуют на обеих поверхностях.
        </p>
        {codeOpen && (
          <CodeBlock
            code={themeCss(theme)}
            language="css"
            copyLabels={{ copy: 'Копировать', copied: 'Скопировано', error: 'Ошибка копирования' }}
          />
        )}
      </details>
    </section>
  );
}
