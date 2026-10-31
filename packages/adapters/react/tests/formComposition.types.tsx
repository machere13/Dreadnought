import { useForm } from '@dreadnought/react/logic';
import type { UseFormResult } from '@dreadnought/react/logic';
import { FormAdapter, FormFieldAdapter } from '@dreadnought/react/unstyled';

type Values = { title: string; enabled: boolean };
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;

export function PublicFormComposition() {
  const form: UseFormResult<Values> = useForm({
    initialValues: { title: '', enabled: false },
    validators: { title: (value) => (value.trim() ? undefined : 'Required') },
  });
  const title = form.field('title');
  const enabled = form.field('enabled');
  const types: [
    Equal<typeof title.value, string>,
    Equal<typeof enabled.value, boolean>,
    Equal<Parameters<typeof title.setValue>[0], string>,
    Equal<Parameters<typeof enabled.setValue>[0], boolean>,
    Equal<Parameters<Parameters<typeof form.submit>[0]>[0], Readonly<Values>>,
  ] = [true, true, true, true, true];
  void types;
  return (
    <FormAdapter
      form={form}
      onFinish={(values) => {
        void values.title;
      }}
    >
      <FormFieldAdapter label="Title" error={title.error}>
        {(control) => (
          <input
            {...control}
            value={title.value}
            onChange={(event) => title.setValue(event.target.value)}
            onBlur={title.onBlur}
          />
        )}
      </FormFieldAdapter>
      <input
        type="checkbox"
        aria-label="Enabled"
        checked={enabled.value}
        onChange={(event) => enabled.setValue(event.target.checked)}
        onBlur={enabled.onBlur}
      />
      <button type="submit">Save</button>
    </FormAdapter>
  );
}
