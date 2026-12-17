import {
  Button,
  DatePicker,
  Form,
  FormField,
  Input,
  Select,
  TextArea,
} from '@dreadnought/ui/react';
import common from './scenarios.module.css';

export type Task = {
  title: string;
  description: string;
  priority: string;
  assignee?: string;
  due?: string | null;
};

export type Draft = Task & { id?: string; column: string };
export const names: Record<string, string> = {
  todo: 'Запланировано',
  doing: 'В работе',
  done: 'Готово',
};

export function TaskEditor({
  draft,
  onChange,
  onSave,
  onCancel,
  refuse,
}: {
  draft: Draft;
  onChange: (draft: Draft) => void;
  onSave: () => void;
  onCancel: () => void;
  refuse: boolean;
}) {
  const update = (patch: Partial<Draft>) => onChange({ ...draft, ...patch });
  return (
    <Form
      className={common.form}
      onSubmit={(event) => {
        event.preventDefault();
        if (draft.title.trim()) onSave();
      }}
    >
      <FormField label="Название" required>
        {(control) => (
          <Input
            {...control}
            autoFocus
            value={draft.title}
            onChange={(event) => update({ title: event.target.value })}
          />
        )}
      </FormField>
      <FormField label="Описание">
        {(control) => (
          <TextArea
            {...control}
            value={draft.description}
            onChange={(event) => update({ description: event.target.value })}
          />
        )}
      </FormField>
      <div className={common.fieldPair}>
        <FormField label="Статус">
          {(control) => (
            <Select
              {...control}
              disabled={Boolean(draft.id && refuse)}
              value={draft.column}
              options={Object.entries(names).map(([value, label]) => ({ value, label }))}
              onValueChange={(column) => {
                if (column) update({ column });
              }}
            />
          )}
        </FormField>
        <FormField label="Приоритет">
          {(control) => (
            <Select
              {...control}
              value={draft.priority}
              options={['Высокий', 'Обычный', 'Низкий'].map((value) => ({ value, label: value }))}
              onValueChange={(priority) => {
                if (priority) update({ priority });
              }}
            />
          )}
        </FormField>
        <FormField label="Исполнитель">
          {(control) => (
            <Select
              {...control}
              allowClear
              placeholder="Не назначен"
              value={draft.assignee ?? null}
              options={['Анна', 'Марк', 'Нина'].map((value) => ({ value, label: value }))}
              onValueChange={(assignee) => update({ assignee: assignee ?? undefined })}
            />
          )}
        </FormField>
        <FormField label="Срок">
          {(control) => (
            <DatePicker
              {...control}
              locale="ru-RU"
              value={draft.due ?? null}
              onChange={(due) => update({ due })}
            />
          )}
        </FormField>
      </div>
      <div className={common.actions}>
        <Button type="submit" disabled={!draft.title.trim()}>
          Сохранить
        </Button>
        <Button type="button" variant="ghosted" onClick={onCancel}>
          Отмена
        </Button>
      </div>
    </Form>
  );
}
