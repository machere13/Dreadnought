import { useState, type CSSProperties } from 'react';
import { Button, CodeBlock } from '@dreadnought/ui/react';
import {
  generateTheme,
  parseTheme,
  themeCss,
  themeStyle,
  type Theme,
} from '@dreadnought/themes/generator';
import docs from '../../shared/Documentation.module.css';
import styles from './ThemeGenerator.module.css';

const initial = generateTheme({ accent: '#ececf1', radius: 8, padding: 16 });
const variants = ['primary', 'secondary', 'outlined', 'ghosted'] as const;
function download(name: string, text: string) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(
    new Blob([text], { type: name.endsWith('.css') ? 'text/css' : 'application/json' }),
  );
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
export function ThemeGenerator() {
  const [theme, setTheme] = useState(initial);
  const [pending, setPending] = useState<Theme>();
  const [message, setMessage] = useState('');
  const tokens = theme.tokens;
  const css = themeCss(theme);
  const radius = parseFloat(tokens['button-radius'] ?? '8');
  const padding = parseFloat(tokens['button-padding-x'] ?? '16');
  function update(values: Theme['tokens']) {
    setTheme({ ...theme, tokens: { ...tokens, ...values } });
  }
  async function load(file: File) {
    setPending(undefined);
    try {
      if (file.size > 65536) throw Error('Файл больше 64 КБ');
      const raw = JSON.parse(await file.text());
      const data = parseTheme(raw);
      setPending(data);
      setMessage(
        raw.warnings?.length ? 'Часть свойств пропущена. Проверьте предупреждения в плагине.' : '',
      );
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
          <label>
            Основной цвет
            <input
              type="color"
              value={(tokens['button-primary-bg'] ?? '#ececf1').slice(0, 7)}
              onChange={(e) =>
                update(generateTheme({ accent: e.target.value, radius, padding }).tokens)
              }
            />
          </label>
          <label>
            Скругление <span>{radius} px</span>
            <input
              type="range"
              min="0"
              max="100"
              step="0.5"
              value={radius}
              onChange={(e) => update({ 'button-radius': e.target.value + 'px' })}
            />
          </label>
          <label>
            Отступ по горизонтали <span>{padding} px</span>
            <input
              type="range"
              min="0"
              max="64"
              step="0.5"
              value={padding}
              onChange={(e) => update({ 'button-padding-x': e.target.value + 'px' })}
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
        <div className={styles.samples}>
          {(['dark', 'light'] as const).map((surface) => (
            <div
              key={surface}
              data-dreadnought-surface={surface}
              style={themeStyle(theme) as CSSProperties}
            >
              {variants.map((variant, i) => (
                <Button key={variant} variant={variant}>
                  {['Сохранить', 'Отмена', 'Изменить', 'Ещё'][i]}
                </Button>
              ))}
              <Button disabled>Недоступно</Button>
              <Button size="compact">Готово</Button>
            </div>
          ))}
        </div>
      </div>
      <div className={docs.demoRow}>
        <Button onClick={() => download('theme.css', css)}>Скачать CSS</Button>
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
      <p role="status">{message}</p>
      {pending && (
        <div className={styles.changes}>
          <strong>Заменить текущую тему?</strong>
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
        <summary>Как перенести Button из Figma</summary>
        <p className={docs.bodyText}>
          Импортируйте tools/figma-theme/manifest.json в Figma Desktop через Plugins → Development.
          Выделите набор Button/primary или компонент с Variant и State. Запустите Dreadnought Theme
          Export и загрузите полученный JSON здесь. Для повторной синхронизации с проверкой
          локальных правок используйте tools/figma-theme/sync.mjs.
        </p>
      </details>
      <details>
        <summary>CSS темы</summary>
        <p className={docs.bodyText}>
          Подключите файл после стандартной темы. Цвет действия применяется в обеих темах, отступы и
          скругления меняются у Button.
        </p>
        <CodeBlock
          code={css}
          language="css"
          copyLabels={{ copy: 'Копировать', copied: 'Скопировано', error: 'Ошибка копирования' }}
        />
      </details>
    </section>
  );
}
