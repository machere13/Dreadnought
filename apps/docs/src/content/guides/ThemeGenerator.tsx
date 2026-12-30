import { useState } from 'react';
import { Button } from '@dreadnought/ui/react';
import {
  palette,
  density,
  typography,
  rounding,
  importVariables,
  figmaTokens,
  reviewVariables,
  editableTokens,
  parseTheme,
  themePairCss,
  parseThemePair,
  type Theme,
  type ThemePair,
} from '@dreadnought/themes/generator';
import { useThemeWorkspace, preset, presets, type Mode } from './useThemeWorkspace';
import { ThemeScreen } from './ThemeScreens';
import { VariableMapping } from './VariableMapping';
import docs from '../../shared/Documentation.module.css';
import styles from './ThemeGenerator.module.css';
const modes: Mode[] = ['dark', 'light'];
const label = { dark: 'Тёмная', light: 'Светлая' };
export function ThemeGenerator() {
  const { history, dispatch, pair, mode, theme, change, replace, saved, save, remove, error } =
    useThemeWorkspace();
  const [screen, setScreen] = useState(0);
  const [name, setName] = useState('');
  const [editing, setEditing] = useState(false);
  const [pending, setPending] = useState<ThemePair>();
  const [variables, setVariables] = useState<unknown>(null);
  const [message, setMessage] = useState('');
  const tokens = theme.tokens;
  const linkedCount = Object.keys(theme.sources).length;
  function exportMode(linkedOnly: boolean) {
    try {
      download(
        `dreadnought-${mode}${linkedOnly ? '-linked' : ''}.tokens.json`,
        JSON.stringify(figmaTokens(theme, { linkedOnly }), null, 2),
      );
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Ошибка экспорта');
    }
  }
  const radius = parseFloat(tokens['border-radius-x1'] ?? '8');
  const font = parseFloat(tokens['font-size-body-2'] ?? '14');
  const scale = Math.round((parseFloat(tokens['spacing-cell'] ?? '12') / 12) * 100);
  function update(values: Theme['tokens'], group?: string) {
    change({ ...theme, tokens: { ...tokens, ...values } }, group);
  }
  function prepareVariables(raw: unknown, overrides: Record<number, string>) {
    const { theme: partial, skipped } = importVariables(raw, theme.sources, overrides);
    const sources = { ...theme.sources };
    const updated = new Set(Object.values(partial.sources));
    for (const [key, id] of Object.entries(sources)) {
      if (updated.has(id) || Object.hasOwn(partial.tokens, key)) delete sources[key];
    }
    setPending({
      ...pair,
      [mode]: parseTheme({
        version: 1,
        tokens: { ...tokens, ...partial.tokens },
        sources: { ...sources, ...partial.sources },
        figma: { ...theme.figma, ...partial.figma },
      }),
    });
    setVariables(null);
    setMessage(
      'Распознано ' + Object.keys(partial.tokens).length + ', пропущено ' + skipped.length,
    );
  }
  async function load(file: File) {
    setPending(undefined);
    setVariables(null);
    try {
      if (file.size > 2097152) throw Error('Файл больше 2 МБ');
      const raw = JSON.parse(await file.text());
      if (raw.format === 'dreadnought-themes-v1') {
        setPending(parseThemePair(raw));
        setMessage('Оба режима');
      } else if (raw.format === 'dreadnought-variables-v1') {
        const rows = reviewVariables(raw, theme.sources);
        if (
          rows.some((row) => row.issue || row.reason === 'inferred' || row.reason === 'unknown')
        ) {
          setVariables(raw);
          setMessage('');
        } else prepareVariables(raw, {});
      } else {
        setPending({ ...pair, [mode]: parseTheme(raw) });
        setMessage(
          raw.warnings?.length ? 'Проверьте предупреждения в плагине' : label[mode] + ' тема',
        );
      }
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Ошибка чтения файла');
    }
  }
  return (
    <div className={styles.builder}>
      <header className={styles.header}>
        <a href="/theming/">
          <img src="/brand/dreadnought-mark-light.svg" alt="" width="24" height="24" />
          Dreadnought
        </a>
        <h1>Генератор тем</h1>
        <div className={docs.demoRow}>
          <Button variant="ghosted" onClick={() => document.getElementById('theme-json')?.click()}>
            Импорт JSON
          </Button>
          <input
            id="theme-json"
            hidden
            type="file"
            accept=".json"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = '';
              if (file) void load(file);
            }}
          />
          <Button
            variant="secondary"
            onClick={() => download('theme.json', JSON.stringify(pair, null, 2))}
          >
            Скачать JSON
          </Button>
          <Button onClick={() => download('theme.css', themePairCss(pair))}>Скачать CSS</Button>
        </div>
      </header>
      {variables !== null && (
        <VariableMapping
          data={variables}
          sources={theme.sources}
          mode={label[mode]}
          onCancel={() => setVariables(null)}
          onNext={(overrides) => prepareVariables(variables, overrides)}
        />
      )}
      {pending ? (
        <div className={styles.diff}>
          <strong>Изменения темы</strong> {message}
          <div className={styles.changes}>
            {modes.map((m) =>
              Object.keys({ ...pair[m].tokens, ...pending[m].tokens }).map(
                (k) =>
                  pair[m].tokens[k] !== pending[m].tokens[k] && (
                    <div key={m + k}>
                      {label[m]} / {k}　{pair[m].tokens[k] ?? 'по умолчанию'} →{' '}
                      {pending[m].tokens[k] ?? 'по умолчанию'}
                    </div>
                  ),
              ),
            )}
          </div>
          <div className={docs.demoRow}>
            <Button
              onClick={() => {
                replace(pending);
                setPending(undefined);
                setMessage('Тема применена');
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
      ) : null}
      <main className={styles.space} inert={!!pending || variables !== null}>
        <aside className={styles.settings}>
          <div className={styles.tabs}>
            {modes.map((m) => (
              <button
                key={m}
                aria-pressed={mode === m}
                onClick={() => dispatch({ type: 'mode', mode: m })}
              >
                {label[m]}
              </button>
            ))}
          </div>
          <h2>Пресеты</h2>
          <div className={styles.presets}>
            {presets.map((item, i) => (
              <button key={item.label} onClick={() => change(preset(i, mode))}>
                <i style={{ background: item[mode] }} />
                {item.label}
              </button>
            ))}
          </div>
          <h2>Палитра</h2>
          <div
            className={styles.controls}
            onPointerUp={() => dispatch({ type: 'commit' })}
            onBlur={() => dispatch({ type: 'commit' })}
          >
            <div className={styles.palette}>
              {colors.map(([key, label, fallback]) => (
                <label key={key}>
                  {label}
                  <input
                    type="color"
                    value={/^#[0-9a-f]{6}/i.test(tokens[key]) ? tokens[key].slice(0, 7) : fallback}
                    onChange={(e) =>
                      update(
                        key === 'color-action-primary'
                          ? { ...palette(e.target.value), 'color-chart-series-1': e.target.value }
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
                onChange={(e) => update(typography(+e.target.value), 'font')}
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
                onChange={(e) => update(density(+e.target.value / 100), 'density')}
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
                  update(
                    {
                      ...rounding(+e.target.value),
                      ...(tokens['button-radius']
                        ? { 'button-radius': e.target.value + 'px' }
                        : {}),
                    },
                    'radius',
                  )
                }
              />
            </label>
          </div>
          <details onToggle={(e) => setEditing(e.currentTarget.open)}>
            <summary>Отдельные токены</summary>
            {editing && <TokenEditor key={mode} theme={theme} change={change} />}
          </details>
          <details open>
            <summary>Мои темы</summary>
            <form
              className={styles.save}
              onSubmit={(e) => {
                e.preventDefault();
                if (!name.trim()) return;
                save(name.trim());
                setMessage('Сохранено в этом браузере');
                setName('');
              }}
            >
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Название темы"
                aria-label="Название темы"
                maxLength={48}
              />
              <Button type="submit" disabled={!name.trim()} size="compact">
                {saved.some((s) => s.name === name.trim()) ? 'Обновить' : 'Сохранить'}
              </Button>
            </form>
            {saved.map((item) => (
              <div className={styles.saved} key={item.name}>
                <button
                  onClick={() => {
                    replace(item.pair);
                    setMessage('Открыта тема «' + item.name + '»');
                  }}
                >
                  {item.name}
                </button>
                <button
                  aria-label={'Удалить ' + item.name}
                  onClick={() => {
                    if (confirm('Удалить тему «' + item.name + '» из браузера?')) remove(item.name);
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </details>
          <details>
            <summary>Синхронизация с Figma</summary>
            <h3>Активная тема без плагина</h3>
            <p>
              В Variables импортируйте файл в отдельную коллекцию. Для повторной синхронизации
              откройте меню того же режима и выберите Import mode.
            </p>
            <Button
              size="compact"
              disabled={!!pending || !!variables}
              onClick={() => exportMode(linkedCount > 0)}
            >
              Скачать .tokens.json{linkedCount > 0 && ` (${linkedCount} привязанных)`}
            </Button>
            {linkedCount > 0 && linkedCount < Object.keys(tokens).length && (
              <Button size="compact" variant="ghosted" onClick={() => exportMode(false)}>
                Вся тема для новой коллекции
              </Button>
            )}
            <h3>Обе темы через плагин</h3>
            <p>
              Скачайте JSON обеих тем. В плагине Dreadnought Theme Export выберите «Из генератора в
              Figma», откройте файл и выберите тему. Для первого запуска используйте отдельную
              коллекцию. Чтобы обновить исходные переменные, выберите «Только привязанные
              переменные».
            </p>
            <Button
              size="compact"
              onClick={() => download('theme.json', JSON.stringify(pair, null, 2))}
            >
              Скачать JSON для плагина
            </Button>
            <h3>Из Figma</h3>
            <p>
              В Dreadnought Theme Export выберите Figma Variables и режим коллекции. Через «Импорт
              JSON» загрузите файл для активной темы. JSON из генератора восстанавливает оба режима.
            </p>
            <a href="/theming/">Инструкция по настройке</a>
          </details>
        </aside>
        <section className={styles.stage} aria-label="Предпросмотр">
          <div className={styles.bar}>
            <div className={styles.tabs}>
              {['Дашборд', 'Таблица', 'Форма', 'Навигация'].map((title, i) => (
                <button key={title} aria-pressed={screen === i} onClick={() => setScreen(i)}>
                  {title}
                </button>
              ))}
            </div>
            <div className={styles.undo}>
              {(['undo', 'redo'] as const).map((type, i) => (
                <button
                  key={type}
                  title={i ? 'Повторить' : 'Отменить'}
                  aria-label={i ? 'Повторить' : 'Отменить'}
                  disabled={!(i ? history.future : history.past).length}
                  onClick={() => dispatch({ type })}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ transform: i ? 'scaleX(-1)' : '' }}
                  >
                    <path d="M9 5 4 10l5 5M4 10h10a6 6 0 0 1 6 6v3" />
                  </svg>
                </button>
              ))}
            </div>
          </div>
          <div className={styles.canvas}>
            <ThemeScreen theme={theme} screen={screen} light={mode === 'light'} />
          </div>
          <div className={styles.foot}>
            <span role="status">
              {error || (!pending && message) || 'Изменения сохраняются в браузере'}
            </span>
            <a href="/theming/">Тема и токены</a>
          </div>
        </section>
      </main>
    </div>
  );
}

const colors = [
  ['color-action-primary', 'Акцент', '#9de6c5'],
  ['color-focus-ring', 'Фокус', '#a1bafb'],
  ['color-status-success', 'Успех', '#76d3a0'],
  ['color-status-warning', 'Внимание', '#f5bc66'],
  ['color-status-error', 'Ошибка', '#ff7575'],
] as const;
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
      change(parseTheme({ ...theme, tokens, sources }));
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
