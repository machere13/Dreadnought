import { useForm } from '@dreadnought/react/logic';
import { Button, Form, FormField, Input } from '@dreadnought/ui/react';

const requiredName = (value: string) => value.trim() ? undefined : 'Введите имя';

export function EditForm({ initialName, save }: {
  initialName: string;
  save: (name: string) => Promise<void>;
}) {
  const form = useForm({ initialValues: { name: initialName }, validators: { name: requiredName } });
  const name = form.field('name');
  return <Form form={form} onFinish={values => save(values.name.trim())}>
    <FormField label="Имя" error={name.error} required>{props =>
      <Input {...props} value={name.value} invalid={name.error !== undefined}
        disabled={form.submitting} onChange={event => name.setValue(event.target.value)}
        onBlur={name.onBlur} />}
    </FormField>
    {form.submitError !== undefined && <p role="alert">Не удалось сохранить</p>}
    <Button type="submit" loading={form.submitting}>Сохранить</Button>
    <Button type="button" disabled={form.submitting} onClick={() => form.reset()}>Сбросить</Button>
  </Form>;
}
