import { useState } from 'react';
import { Button, Empty, Icon, List, Skeleton } from '@dreadnought/ui/react';

type Status = 'loading' | 'empty' | 'ready';
const statuses: { value: Status; label: string }[] = [
  { value: 'loading', label: 'Загрузка' },
  { value: 'empty', label: 'Нет данных' },
  { value: 'ready', label: 'Есть данные' },
];
const files = [
  { id: 'notes', name: 'Заметки к встрече' },
  { id: 'brief', name: 'Бриф проекта' },
  { id: 'checklist', name: 'Чек-лист запуска' },
];

export function ListFeedbackDemo({ initialStatus = 'empty' }: { initialStatus?: Status }) {
  const [status, setStatus] = useState(initialStatus);
  return (
    <>
      <div
        role="group"
        aria-label="Состояние списка"
        style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBlockEnd: 16 }}
      >
        {statuses.map(({ value, label }) => (
          <Button
            key={value}
            variant={status === value ? 'primary' : 'outlined'}
            size="compact"
            aria-pressed={status === value}
            onClick={() => setStatus(value)}
          >
            {label}
          </Button>
        ))}
      </div>
      <List
        aria-label="Файлы проекта"
        bordered
        items={status === 'ready' ? files : []}
        getKey={(file) => file.id}
        renderItem={(file) => file.name}
        loading={status === 'loading'}
        loadingContent={
          <div style={{ display: 'grid', gap: 12, textAlign: 'start' }}>
            <span>Загружаем файлы…</span>
            {files.map((file, index) => (
              <div key={file.id} style={{ display: 'grid', alignItems: 'center', minHeight: '2rem' }}>
                <Skeleton width={['62%', '43%', '55%'][index]} />
              </div>
            ))}
          </div>
        }
        emptyContent={
          <Empty
            title="В папке пока нет файлов"
            description="Здесь появятся материалы проекта."
            icon={<Icon name="code-block" />}
          />
        }
      />
    </>
  );
}
