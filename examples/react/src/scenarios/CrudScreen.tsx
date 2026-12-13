import { getFilterBarItems, type FilterBarValue } from '@dreadnought/core';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Alert, Button, Card, FormField, FilterBar, Select, Table } from '@dreadnought/ui/react';
import { loadParticipants } from './fixtures.ts';
import type { Dataset, Participant } from './fixtures.ts';
import { ParticipantActions, ParticipantEditor } from './ParticipantActions.tsx';
import styles from './scenarios.module.css';

export function CrudScreen({ load = loadParticipants }: { load?: typeof loadParticipants }) {
  const [people, setPeople] = useState<Participant[]>([]);
  const [mode, setMode] = useState<Dataset>('ready');
  const [reload, setReload] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filters, setFilters] = useState<FilterBarValue>({ query: '', filters: {} });
  const [selected, setSelected] = useState<(string | number)[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const focusAfterDelete = useRef(false);
  const nextId = useRef(4);
  useEffect(() => {
    const request = new AbortController();
    setLoading(true);
    setError(false);
    setPeople([]);
    setSelected([]);
    load(mode, request.signal)
      .then((records) => {
        if (!request.signal.aborted) setPeople(records);
      })
      .catch(() => {
        if (!request.signal.aborted) setError(true);
      })
      .finally(() => {
        if (!request.signal.aborted) setLoading(false);
      });
    return () => request.abort();
  }, [load, mode, reload]);
  useLayoutEffect(() => {
    if (focusAfterDelete.current) {
      focusAfterDelete.current = false;
      heading.current?.focus();
    }
  }, [people]);
  const filtered = getFilterBarItems(people, filters, {
    getSearchText: (person) => `${person.name} ${person.email} ${person.city}`,
    filters: { city: (person) => person.city },
  });
  const cities = Array.from(new Set(people.map((person) => person.city)));
  return (
    <div className={styles.screen}>
      <header className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>Рабочее пространство</p>
          <h1 ref={heading} tabIndex={-1}>
            Участники
          </h1>
          <p>Состав команды и контактные данные.</p>
        </div>
        <ParticipantEditor
          disabled={loading || error}
          onSave={(draft) => {
            const record = { ...draft, id: nextId.current++ };
            setPeople((current) => [...current, record]);
          }}
        />
      </header>
      <Card>
        <div className={styles.filters}>
          <FilterBar
            searchLabel="Поиск участников"
            placeholder="Имя, email или город"
            value={filters}
            onValueChange={setFilters}
            filters={[
              {
                key: 'city',
                label: 'Город участника',
                options: cities.map((city) => ({ label: city, value: city })),
              },
            ]}
          />
          <FormField label="Набор данных">
            {(control) => (
              <Select
                style={{ width: '100%' }}
                {...control}
                value={mode}
                onValueChange={(value) => {
                  if (value) setMode(value as Dataset);
                }}
                options={[
                  { value: 'ready', label: 'Команда' },
                  { value: 'empty', label: 'Пустой список' },
                  { value: 'error', label: 'Ошибка загрузки' },
                ]}
              />
            )}
          </FormField>
          <Button variant="outlined" onClick={() => setReload((value) => value + 1)}>
            Обновить список
          </Button>
        </div>
      </Card>
      {loading && (
        <p role="status" aria-label="Загрузка участников">
          Загружаем участников…
        </p>
      )}
      {error ? (
        <Alert
          type="error"
          title="Не удалось загрузить участников"
          description="Повторите загрузку или выберите другой набор данных."
          action={
            <Button
              variant="outlined"
              onClick={() => {
                setMode('ready');
                setReload((value) => value + 1);
              }}
            >
              Повторить загрузку
            </Button>
          }
        />
      ) : (
        <Card
          title="Команда"
          extra={
            <span role="status" aria-label="Выбор участников">
              Выбрано: {selected.length}
            </span>
          }
        >
          <Table
            aria-label="Участники команды"
            bordered
            loading={loading}
            pagination={false}
            rowKey="id"
            dataSource={filtered}
            scroll={{ x: 850 }}
            rowSelection={{ selectedRowKeys: selected, onChange: setSelected }}
            locale={{ emptyText: people.length ? 'Ничего не найдено' : 'Участников пока нет' }}
            columns={[
              {
                key: 'name',
                title: 'Имя',
                dataIndex: 'name',
                width: 210,
                sorter: (a, b) => a.name.localeCompare(b.name, 'ru'),
                sortLabel: 'Сортировать по имени',
              },
              { key: 'email', title: 'Email', dataIndex: 'email', width: 220 },
              { key: 'city', title: 'Город', dataIndex: 'city', width: 160 },
              {
                key: 'actions',
                title: 'Действия',
                width: 260,
                render: (_value, person) => (
                  <ParticipantActions
                    participant={person}
                    onSave={(draft) =>
                      setPeople((current) =>
                        current.map((item) =>
                          item.id === person.id ? { ...draft, id: item.id } : item,
                        ),
                      )
                    }
                    onDelete={() => {
                      focusAfterDelete.current = true;
                      setPeople((current) => current.filter((item) => item.id !== person.id));
                      setSelected((current) => current.filter((id) => id !== person.id));
                    }}
                  />
                ),
              },
            ]}
          />
          <p className={styles.muted}>
            Найдено: {filtered.length} из {people.length}
          </p>
        </Card>
      )}
    </div>
  );
}
