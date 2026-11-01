import { useState } from 'react';
import { useInlineEdit } from '@dreadnought/react/logic';
import { Button, Card, Select } from '@dreadnought/ui/react';

const people = [
  { value: 'anna', label: 'Анна' },
  { value: 'nina', label: 'Нина' },
];

export function InlineEditSelectDemo() {
  const [value, setValue] = useState<string | null>('anna');
  const edit = useInlineEdit({
    value,
    onValueChange: setValue,
    validate: (draft) => (draft ? undefined : 'Выберите исполнителя'),
  });
  const label = people.find((person) => person.value === value)?.label ?? 'Не назначен';
  return (
    <Card title="Исполнитель">
      <div {...edit.rootProps} style={{ display: 'grid', gap: 8 }}>
        {edit.editing ? (
          <>
            <Select
              {...edit.editorProps}
              aria-label="Исполнитель"
              options={people}
              allowClear
              value={edit.draft}
              onValueChange={edit.setDraft}
            />
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Button {...edit.confirmProps} size="compact">
                Подтвердить
              </Button>
              <Button {...edit.cancelProps} size="compact" variant="outlined">
                Отмена
              </Button>
            </div>
            {edit.error && <p {...edit.errorProps}>{edit.error}</p>}
          </>
        ) : (
          <Button
            {...edit.previewProps}
            variant="ghosted"
            aria-label={`Изменить исполнителя: ${label}`}
          >
            {label}
          </Button>
        )}
      </div>
      <p role="status">Сохранено: {label}</p>
    </Card>
  );
}
