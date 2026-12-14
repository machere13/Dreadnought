import { useMemo, useState } from 'react';
import { useForm } from '@dreadnought/react/logic';
import type { FormValidators } from '@dreadnought/core';
import { Button, Form, FormField, Input, Select } from '@dreadnought/ui/react';

type Values = { team: string | null; project: string | null; code: string };
type CheckCode = (code: string, signal: AbortSignal) => Promise<string | undefined>;

const projects = {
  dev: [{ value: 'library', label: 'Библиотека' }],
  design: [{ value: 'docs', label: 'Документация' }],
};

const checkLocalCode: CheckCode = async (code, signal) => {
  await Promise.resolve();
  if (!signal.aborted && code.toLowerCase() === 'admin') return 'Этот код занят';
};

function ProjectField({
  team,
  value,
  error,
  onChange,
  onBlur,
}: {
  team: string | null;
  value: string | null;
  error?: string;
  onChange: (value: string | null) => void;
  onBlur: () => void;
}) {
  return (
    <FormField label="Проект" error={error} required>
      {(control) => (
        <Select
          {...control}
          name="project"
          value={value}
          onValueChange={onChange}
          onBlur={onBlur}
          disabled={!team}
          invalid={error !== undefined}
          options={team === 'dev' ? projects.dev : team === 'design' ? projects.design : []}
        />
      )}
    </FormField>
  );
}

export function FormCompositionDemo({ checkCode = checkLocalCode }: { checkCode?: CheckCode }) {
  const [saved, setSaved] = useState('');
  const validators = useMemo<FormValidators<Values>>(
    () => ({
      team: (value) => (value ? undefined : 'Выберите команду'),
      project: (value, values) => {
        const options =
          values.team === 'dev' ? projects.dev : values.team === 'design' ? projects.design : [];
        return options.some((item) => item.value === value) ? undefined : 'Выберите проект команды';
      },
      code: (value, _values, { signal }) =>
        value.trim() ? checkCode(value.trim(), signal) : 'Введите код заявки',
    }),
    [checkCode],
  );
  const form = useForm<Values>({
    initialValues: { team: null, project: null, code: '' },
    resetOnChange: { team: ['project'] },
    validators,
  });
  const team = form.field('team');
  const project = form.field('project');
  const code = form.field('code');
  return (
    <Form
      form={form}
      style={{ maxWidth: '32rem', width: '100%' }}
      onReset={() => setSaved('')}
      onFinish={async (values) => {
        await Promise.resolve();
        if (values.code.trim().toLowerCase() === 'offline') throw new Error('Сервис недоступен');
        setSaved(`Отправленная заявка: ${values.project} / ${values.code.trim()}`);
      }}
    >
      <FormField label="Команда" required error={team.error}>
        {(control) => (
          <Select
            {...control}
            name="team"
            value={team.value}
            onBlur={team.onBlur}
            invalid={team.error !== undefined}
            onValueChange={(value) => {
              team.setValue(value);
              setSaved('');
            }}
            options={[
              { value: 'dev', label: 'Разработка' },
              { value: 'design', label: 'Дизайн' },
            ]}
          />
        )}
      </FormField>
      <ProjectField
        team={team.value}
        value={project.value}
        error={project.error}
        onChange={project.setValue}
        onBlur={project.onBlur}
      />
      <FormField
        label="Код заявки"
        required
        error={code.error}
        help="admin занят; offline имитирует ошибку сохранения. Запросов к серверу нет."
      >
        {(control) => (
          <Input
            {...control}
            name="code"
            value={code.value}
            onChange={(event) => code.setValue(event.currentTarget.value)}
            onBlur={code.onBlur}
            invalid={code.error !== undefined}
          />
        )}
      </FormField>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <Button type="submit" loading={form.submitting}>
          Отправить заявку
        </Button>
        <Button type="reset" variant="secondary">
          Сбросить заявку
        </Button>
      </div>
      {form.validating && <p role="status">Проверяем код…</p>}
      {form.submitError !== undefined && (
        <p role="alert">Не удалось сохранить. Попробуйте снова.</p>
      )}
      {saved && <p role="status">{saved}</p>}
    </Form>
  );
}
