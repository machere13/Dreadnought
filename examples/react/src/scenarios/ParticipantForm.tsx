import { useEffect, useRef } from 'react';
import { useForm } from '@dreadnought/react/logic';
import { Alert, Button, Form, FormField, Input } from '@dreadnought/ui/react';
import { pause } from './fixtures.ts';
import type { ParticipantDraft } from './fixtures.ts';
import styles from './scenarios.module.css';

const initial: ParticipantDraft = { name: '', email: '', city: '' };
const validators = {
  name: (value: string) => (value.trim() ? undefined : 'Введите имя'),
  city: (value: string) => (value.trim() ? undefined : 'Введите город'),
  email: async (value: string, _values: ParticipantDraft, { signal }: { signal: AbortSignal }) => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return 'Введите корректный email';
    await pause(120, signal);
    if (value.trim().toLowerCase() === 'occupied@example.com') return 'Этот email занят';
  },
};

export function ParticipantForm({
  value = initial,
  onSave,
  onCancel,
}: {
  value?: ParticipantDraft;
  onSave: (value: ParticipantDraft) => void;
  onCancel: () => void;
}) {
  const form = useForm({ initialValues: value, validators, validateOn: 'submit' });
  const saving = useRef<AbortController | null>(null);
  useEffect(() => () => saving.current?.abort(), []);
  return (
    <Form
      form={form}
      className={styles.form}
      onFinish={async (values) => {
        const request = new AbortController();
        saving.current = request;
        await pause(150, request.signal);
        if (values.name.trim().toLowerCase() === 'offline') throw new Error('Save unavailable');
        if (!request.signal.aborted)
          onSave({
            name: values.name.trim(),
            email: values.email.trim(),
            city: values.city.trim(),
          });
      }}
    >
      {(['name', 'email', 'city'] as const).map((key) => {
        const field = form.field(key);
        return (
          <FormField
            key={key}
            label={{ name: 'Имя', email: 'Email', city: 'Город' }[key]}
            required
            error={field.error}
          >
            {(control) => (
              <Input
                {...control}
                type={key === 'email' ? 'email' : 'text'}
                value={field.value}
                disabled={form.submitting}
                invalid={Boolean(field.error)}
                onChange={(event) => field.setValue(event.target.value)}
                onBlur={field.onBlur}
              />
            )}
          </FormField>
        );
      })}
      {form.submitError !== undefined && (
        <Alert
          type="error"
          title="Не удалось сохранить участника"
          description="Измените данные и попробуйте снова."
        />
      )}
      <div className={styles.actions}>
        <Button type="submit" loading={form.submitting}>
          Сохранить участника
        </Button>
        <Button type="button" variant="outlined" onClick={onCancel}>
          Отмена
        </Button>
      </div>
    </Form>
  );
}
