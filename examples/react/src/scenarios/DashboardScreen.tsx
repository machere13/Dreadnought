import { useMemo, useState } from 'react';
import { Alert, Button, Card, FormField, LineChart, Select } from '@dreadnought/ui/react';
import common from './scenarios.module.css';
import styles from './analytics-chat.module.css';

const datasets = { library: 'Библиотека', website: 'Сайт' };
const rows = Array.from({ length: 1000 }, (_, x) => ({
  x,
  requests: 40 + ((x * 17) % 120),
  errors: 2 + ((x * 7) % 18),
}));
const formatDay = (x: number) => `День ${Math.round(x) + 1}`;

export function DashboardScreen() {
  const [project, setProject] = useState('library');
  const [period, setPeriod] = useState('30');
  const [mode, setMode] = useState('ready');
  const [visible, setVisible] = useState(['requests', 'errors']);
  const data = useMemo(() => rows.slice(0, Number(period)), [period]);
  const factor = project === 'website' ? 2 : 1;
  const series = useMemo(
    () => [
      {
        id: 'requests',
        label: 'Запросы',
        data: data.map((row) => ({ x: row.x, y: row.requests * factor })),
      },
      {
        id: 'errors',
        label: 'Ошибки',
        data: data.map((row) => ({ x: row.x, y: row.errors * factor })),
      },
    ],
    [data, factor],
  );
  const title = datasets[project as keyof typeof datasets];
  return (
    <div className={common.screen}>
      <header>
        <p className={common.eyebrow}>Рабочее пространство</p>
        <h1>Аналитика</h1>
        <p>Нагрузка проекта за выбранный период.</p>
      </header>
      <Card>
        <div className={common.fieldPair}>
          <FormField label="Проект">
            {(control) => (
              <Select
                {...control}
                value={project}
                onValueChange={(value) => {
                  if (value) setProject(value);
                }}
                options={Object.entries(datasets).map(([value, label]) => ({ value, label }))}
              />
            )}
          </FormField>
          <FormField label="Период">
            {(control) => (
              <Select
                {...control}
                value={period}
                onValueChange={(value) => {
                  if (value) setPeriod(value);
                }}
                options={[
                  { value: '30', label: '30 дней' },
                  { value: '1000', label: '1000 дней' },
                ]}
              />
            )}
          </FormField>
          <FormField label="Данные">
            {(control) => (
              <Select
                {...control}
                value={mode}
                onValueChange={(value) => {
                  if (value) setMode(value);
                }}
                options={[
                  { value: 'ready', label: 'Готово' },
                  { value: 'empty', label: 'Пусто' },
                  { value: 'error', label: 'Ошибка' },
                ]}
              />
            )}
          </FormField>
        </div>
      </Card>
      <p role="status">
        {title} · {period} дней ·{' '}
        {mode === 'ready' ? `${data.length} измерений` : 'нет загруженных измерений'}
      </p>
      {mode === 'error' ? (
        <Alert
          type="error"
          title="Не удалось загрузить аналитику"
          action={<Button onClick={() => setMode('ready')}>Повторить загрузку</Button>}
        />
      ) : mode === 'empty' ? (
        <Card>
          <p>За этот период данных нет</p>
        </Card>
      ) : (
        <>
          <div className={styles.metrics}>
            <Card title="Запросы">
              <strong>
                {(data.reduce((sum, row) => sum + row.requests, 0) * factor).toLocaleString(
                  'ru-RU',
                )}
              </strong>
            </Card>
            <Card title="Ошибки">
              <strong>
                {(data.reduce((sum, row) => sum + row.errors, 0) * factor).toLocaleString('ru-RU')}
              </strong>
            </Card>
            <Card title="Период">
              <strong>{period} дней</strong>
            </Card>
          </div>
          <Card>
            <LineChart
              label="Запросы и ошибки"
              description="Легенда скрывает серии. Диапазон ограничивает длинный ряд; исходные значения доступны в таблице ниже."
              series={series}
              xDomain={[0, Number(period) - 1]}
              yDomain={[0, 350]}
              xLabel="День"
              yLabel="Количество"
              formatX={formatDay}
              visibleSeries={visible}
              onVisibleSeriesChange={setVisible}
              zoom
              pageSize={10}
            />
          </Card>
        </>
      )}
    </div>
  );
}
