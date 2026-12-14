import { useEffect, useRef, useState } from 'react';
import { useForm } from '@dreadnought/react/logic';
import {
  Alert,
  Button,
  Card,
  Form,
  FormField,
  Input,
  Select,
  TextArea,
} from '@dreadnought/ui/react';
import { checkCode, pause, projects, teams } from './fixtures.ts';
import type { RequestValues, Team } from './fixtures.ts';
import styles from './scenarios.module.css';

const initial: RequestValues = { team: null, project: null, code: '', note: '' };
const validators = {
  team: (value: Team | null) => (value ? undefined : 'Выберите команду'),
  project: (value: string | null, values: RequestValues) =>
    values.team && projects[values.team].some((project) => project.value === value)
      ? undefined
      : 'Выберите проект команды',
  code: (value: string, _values: RequestValues, { signal }: { signal: AbortSignal }) =>
    checkCode(value, signal),
};

export function DependentFormScreen() {
  const form = useForm({
    initialValues: initial,
    resetOnChange: { team: ['project'] },
    validators,
    validateOn: 'submit',
  });
  const [saved, setSaved] = useState<RequestValues | null>(null);
  const saving = useRef<AbortController | null>(null);
  useEffect(() => () => saving.current?.abort(), []);
  const team = form.field('team');
  const project = form.field('project');
  const code = form.field('code');
  const note = form.field('note');
  const savedProject = saved?.team
    ? projects[saved.team].find((project) => project.value === saved.project)?.label
    : undefined;
  return (
    <div className={styles.screen}>
      <header>
        <p className={styles.eyebrow}>Рабочее пространство</p>
        <h1>Заявка на проект</h1>
        <p>Выберите команду и проект, затем задайте код заявки.</p>
      </header>
      <div className={styles.columns}>
        <Card title="Новая заявка">
          <Form
            form={form}
            className={styles.form}
            onReset={() => {
              saving.current?.abort();
              setSaved(null);
            }}
            onFinish={async (values) => {
              const request = new AbortController();
              saving.current = request;
              await pause(200, request.signal);
              if (values.code.trim().toLowerCase() === 'offline') throw new Error('Unavailable');
              if (!request.signal.aborted) setSaved({ ...values, code: values.code.trim() });
            }}
          >
            <div className={styles.fieldPair}>
              <FormField label="Команда" required error={team.error}>
                {(control) => (
                  <Select
                    style={{ width: '100%' }}
                    {...control}
                    value={team.value}
                    placeholder="Выберите команду"
                    options={teams}
                    disabled={form.submitting}
                    invalid={Boolean(team.error)}
                    onBlur={team.onBlur}
                    onValueChange={(value) => {
                      team.setValue(value as Team | null);
                      setSaved(null);
                    }}
                  />
                )}
              </FormField>
              <FormField label="Проект" required error={project.error}>
                {(control) => (
                  <Select
                    style={{ width: '100%' }}
                    {...control}
                    value={project.value}
                    placeholder={team.value ? 'Выберите проект' : 'Сначала выберите команду'}
                    options={team.value ? projects[team.value] : []}
                    disabled={!team.value || form.submitting}
                    invalid={Boolean(project.error)}
                    onBlur={project.onBlur}
                    onValueChange={(value) => {
                      project.setValue(value);
                      setSaved(null);
                    }}
                  />
                )}
              </FormField>
            </div>
            <FormField label="Код заявки" required error={code.error}>
              {(control) => (
                <Input
                  {...control}
                  value={code.value}
                  disabled={form.submitting}
                  invalid={Boolean(code.error)}
                  onBlur={code.onBlur}
                  onChange={(event) => {
                    code.setValue(event.target.value);
                    setSaved(null);
                  }}
                />
              )}
            </FormField>
            <FormField label="Комментарий">
              {(control) => (
                <TextArea
                  {...control}
                  rows={4}
                  value={note.value}
                  disabled={form.submitting}
                  onChange={(event) => {
                    note.setValue(event.target.value);
                    setSaved(null);
                  }}
                />
              )}
            </FormField>
            {form.submitError !== undefined && (
              <Alert
                type="error"
                title="Не удалось отправить заявку"
                description="Исправьте код и повторите отправку."
              />
            )}
            <div className={styles.actions}>
              <Button type="submit" loading={form.submitting}>
                Отправить заявку
              </Button>
              <Button type="reset" variant="outlined">
                Сбросить
              </Button>
            </div>
            {form.validating && <p role="status">Проверяем код…</p>}
          </Form>
        </Card>
        <aside className={styles.stack}>
          <Card title="Результат">
            {saved ? (
              <div role="status" aria-label="Результат заявки">
                <h2>Заявка отправлена</h2>
                <p>
                  {teams.find((item) => item.value === saved.team)?.label} · {savedProject}
                </p>
                <p>Код: {saved.code}</p>
                {saved.note && <p>{saved.note}</p>}
              </div>
            ) : (
              <p className={styles.muted}>Здесь появится отправленная заявка.</p>
            )}
          </Card>
          <Card title="Проверить сценарии">
            <p className={styles.muted}>
              Данные локальные. Код admin занят, offline вызывает ошибку сохранения. Любой другой
              непустой код проходит проверку.
            </p>
          </Card>
        </aside>
      </div>
    </div>
  );
}
