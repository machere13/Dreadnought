import { useState } from 'react';
import { useInlineEdit } from '@dreadnought/react/logic';
import { Button, Input, Table } from '@dreadnought/ui/react';

async function validateTitle(value: string, { signal }: { signal: AbortSignal }) {
  if (!value.trim()) return 'Введите название';
  await Promise.resolve();
  if (!signal.aborted && value.toLowerCase() === 'admin') return 'Это название занято';
}

function EditableTitle({
  value,
  onValueChange,
}: {
  value: string;
  onValueChange: (value: string) => void;
}) {
  const edit = useInlineEdit({ value, onValueChange, validate: validateTitle });
  return (
    <div {...edit.rootProps}>
      {edit.editing ? (
        <div style={{ display: 'grid', gap: 8 }}>
          <Input
            {...edit.editorProps}
            aria-label="Название задачи"
            value={edit.draft}
            onChange={(event) => edit.setDraft(event.target.value)}
          />
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Button {...edit.confirmProps} size="compact">
              {edit.pending ? 'Проверяем…' : 'Сохранить'}
            </Button>
            <Button {...edit.cancelProps} size="compact" variant="outlined">
              Отмена
            </Button>
          </div>
          {edit.error && <p {...edit.errorProps}>{edit.error}</p>}
        </div>
      ) : (
        <Button {...edit.previewProps} variant="ghosted" aria-label={`Изменить название: ${value}`}>
          {value}
        </Button>
      )}
    </div>
  );
}

export function InlineEditTextDemo() {
  const [title, setTitle] = useState('План релиза');
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <Table
        aria-label="Редактирование задачи"
        bordered
        pagination={false}
        dataSource={[{ key: 'task', title }]}
        columns={[
          {
            key: 'title',
            title: 'Название задачи',
            render: () => <EditableTitle value={title} onValueChange={setTitle} />,
          },
        ]}
      />
      <Button
        variant="outlined"
        onClick={() =>
          setTitle((value) => (value === 'Обновлено извне' ? 'План релиза' : 'Обновлено извне'))
        }
      >
        Изменить значение извне
      </Button>
      <p role="status">Сохранено: {title}</p>
    </div>
  );
}
