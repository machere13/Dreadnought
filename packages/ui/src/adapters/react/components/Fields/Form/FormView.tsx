import { useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useForm } from '@dreadnought/react/logic';
import { Button } from '../../Controls/Button/Button.tsx';
import { Form } from './Form.tsx';
import styles from '#presentation/Fields/Form/FormView.module.css';

type Values = Record<string, string | boolean>;
type Options = readonly string[];

export interface FormViewField {
  key: string;
  label: string;
  type?: 'text' | 'textarea' | 'select' | 'checkbox' | 'url';
  required?: boolean;
  options?: Options | ((values: Values) => Options);
  visible?: (values: Values) => boolean;
}

export interface FormViewProps<Result> {
  title?: string;
  fields: readonly FormViewField[];
  resetOnChange?: Record<string, readonly string[]>;
  onSubmit: (values: Values, signal: AbortSignal) => Result | Promise<Result>;
  renderResult?: (result: Result) => ReactNode;
  testIds?: boolean;
}

function isWebUrl(value: string) {
  try {
    return /^https?:\/\//i.test(value) && !!new URL(value).hostname;
  } catch {
    return false;
  }
}

function control(
  field: FormViewField,
  values: Values,
  change: (value: string | boolean) => void,
  testIds: boolean,
) {
  const { key, type = 'text', required, options } = field;
  const props = { name: key, required, 'data-testid': testIds ? key : undefined };
  if (type === 'checkbox') {
    return (
      <input
        {...props}
        type="checkbox"
        checked={values[key] === true}
        onChange={(e) => change(e.target.checked)}
      />
    );
  }
  const input = {
    ...props,
    value: String(values[key] ?? ''),
    onChange: (e: { target: { value: string } }) => change(e.target.value),
  };
  if (type === 'select') {
    const choices = typeof options === 'function' ? options(values) : options;
    return (
      <select {...input} disabled={!choices?.length}>
        <option value="">Выберите</option>
        {choices?.map((choice) => (
          <option key={choice}>{choice}</option>
        ))}
      </select>
    );
  }
  if (type === 'textarea') return <textarea {...input} />;
  return <input {...input} type={type} />;
}

export function FormView<Result>(props: FormViewProps<Result>) {
  const shape = props.fields
    .map(({ key, type }) => [key, type ?? 'text'])
    .sort(([a], [b]) => String(a).localeCompare(String(b)));
  return <FormSession key={JSON.stringify(shape)} {...props} />;
}

function FormSession<Result>({
  title,
  fields,
  resetOnChange,
  onSubmit,
  renderResult,
  testIds = false,
}: FormViewProps<Result>) {
  const initialValues: Values = Object.fromEntries(
    fields.map((field) => [field.key, field.type === 'checkbox' ? false : '']),
  );
  const { values, setValue, reset } = useForm<Values>({ initialValues, resetOnChange });
  const visible = fields.filter((field) => !field.visible || field.visible(values));
  const active = useRef<AbortController | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ value: Result }>();
  useLayoutEffect(() => () => active.current?.abort(), []);

  function clear() {
    active.current?.abort();
    active.current = null;
    setBusy(false);
    setError('');
    setResult(undefined);
  }

  async function submit() {
    if (active.current) return;
    clear();
    const payload: Values = Object.fromEntries(visible.map(({ key }) => [key, values[key]]));
    for (const { key, label, type, required, options } of visible) {
      const value = payload[key];
      const text = typeof value === 'string' ? value.trim() : value;
      if (required && !text) return setError('Заполните поле «' + label + '»');
      if (type === 'select' && value) {
        const choices = typeof options === 'function' ? options(values) : options;
        if (!choices?.includes(String(value)))
          return setError('Выберите поле «' + label + '» заново');
      }
      if (type === 'url' && text && !isWebUrl(String(text))) {
        return setError(label + ' — укажите полный адрес с http:// или https://');
      }
    }
    const request = new AbortController();
    active.current = request;
    setBusy(true);
    try {
      const value = await onSubmit(payload, request.signal);
      if (!request.signal.aborted) setResult({ value });
    } catch (reason) {
      if (!request.signal.aborted)
        setError(reason instanceof Error ? reason.message : String(reason));
    } finally {
      if (active.current === request) {
        active.current = null;
        setBusy(false);
      }
    }
  }

  return (
    <section className={styles.view}>
      {title && <h1>{title}</h1>}
      <Form
        className={styles.panel}
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
      >
        {visible.map((field) => (
          <label key={field.key} data-kind={field.type}>
            <span>
              {field.label}
              {field.required && ' *'}
            </span>
            {control(
              field,
              values,
              (value) => {
                clear();
                setValue(field.key, value);
              },
              testIds,
            )}
          </label>
        ))}
        {error && (
          <div role="alert" data-testid={testIds ? 'error' : undefined}>
            {error}
          </div>
        )}
        <div className={styles.actions}>
          <Button type="submit" disabled={busy} data-testid={testIds ? 'submit' : undefined}>
            {busy ? 'Отправка…' : 'Отправить'}
          </Button>
          <Button
            type="button"
            variant="ghosted"
            data-testid={testIds ? 'reset' : undefined}
            onClick={() => {
              clear();
              reset();
            }}
          >
            Сбросить
          </Button>
        </div>
      </Form>
      {result && renderResult && (
        <output data-testid={testIds ? 'result' : undefined}>{renderResult(result.value)}</output>
      )}
    </section>
  );
}
