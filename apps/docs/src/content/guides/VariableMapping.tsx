import { useMemo, useState } from 'react';
import { Button } from '@dreadnought/ui/react';
import { editableTokens, reviewVariables } from '@dreadnought/themes/generator';
import styles from './ThemeGenerator.module.css';
import docs from '../../shared/Documentation.module.css';

const reasons = {
  exact: 'Точное совпадение',
  inferred: 'По названию',
  saved: 'По ID',
  manual: 'Вручную',
  unknown: 'Нет соответствия',
  invalid: 'Проверьте тип и значение',
  conflict: 'Токен занят',
};
const keys = editableTokens();
const limit = 30;
type Overrides = Record<number, string>;

export function VariableMapping({
  data,
  sources,
  mode,
  onNext,
  onCancel,
}: {
  data: unknown;
  sources: Record<string, string>;
  mode: string;
  onNext: (values: Overrides) => void;
  onCancel: () => void;
}) {
  const [values, setValues] = useState<Overrides>({});
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [error, setError] = useState('');
  const rows = useMemo(() => reviewVariables(data, sources, values), [data, sources, values]);
  const ready = rows.filter((row) => row.value && !row.issue).length;
  const visible = rows.filter((row) =>
    (row.name + ' ' + row.key).toLowerCase().includes(query.toLowerCase()),
  );
  const start = page * limit;
  function assign(index: number, value: string) {
    setError('');
    setValues((current) => {
      const next = { ...current, [index]: value };
      if (value && keys.includes(value)) {
        for (const [other, key] of Object.entries(current)) {
          if (key === value && Number(other) !== index) next[Number(other)] = '';
        }
      }
      return next;
    });
  }
  return (
    <section className={styles.diff} aria-label="Сопоставление переменных">
      <strong>Переменные Figma — {mode.toLowerCase()} тема</strong>
      <p role="status">
        К импорту {ready} из {rows.length}. Переменные без соответствия и с конфликтами будут
        пропущены.
      </p>
      <div className={styles.changes}>
        <input
          type="search"
          aria-label="Поиск переменных"
          placeholder="Переменная или токен"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(0);
          }}
        />
        <datalist id="mapping-keys">
          {keys.map((key) => (
            <option key={key} value={key} />
          ))}
        </datalist>
        {visible.slice(start, start + limit).map((row) => (
          <div key={row.index} className={styles.mappingRow}>
            <span>{row.name}</span>
            <input
              aria-label={'Токен для ' + row.name}
              list="mapping-keys"
              placeholder="Выберите токен"
              value={row.key}
              onChange={(e) => assign(row.index, e.target.value)}
            />
            <span>
              {!row.key && row.reason === 'manual' ? 'Пропуск' : reasons[row.issue || row.reason]}{' '}
              {row.issue ? '' : row.value}
            </span>
            {row.issue === 'conflict' && (
              <Button size="compact" variant="secondary" onClick={() => assign(row.index, row.key)}>
                Выбрать
              </Button>
            )}
            {row.key && (
              <Button size="compact" variant="ghosted" onClick={() => assign(row.index, '')}>
                Пропустить
              </Button>
            )}
          </div>
        ))}
        {!visible.length && <span>Нет совпадений</span>}
      </div>
      <div className={docs.demoRow}>
        {visible.length > limit && (
          <>
            <Button variant="secondary" disabled={!page} onClick={() => setPage(page - 1)}>
              Назад
            </Button>
            <span>
              {start + 1}–{Math.min(start + limit, visible.length)} из {visible.length}
            </span>
            <Button
              variant="secondary"
              disabled={start + limit >= visible.length}
              onClick={() => setPage(page + 1)}
            >
              Далее
            </Button>
          </>
        )}
        <Button
          disabled={!ready}
          onClick={() => {
            try {
              onNext(values);
            } catch (e) {
              setError(e instanceof Error ? e.message : 'Ошибка импорта');
            }
          }}
        >
          Проверить изменения
        </Button>
        <Button variant="secondary" onClick={onCancel}>
          Отмена
        </Button>
        {error && <span role="alert">{error}</span>}
      </div>
    </section>
  );
}
