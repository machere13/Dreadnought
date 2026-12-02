import { useState, type CSSProperties, type FormEvent } from 'react';
import { Button, FormField, Input, Select } from '@dreadnought/ui/react';

type Labels = Record<'group' | 'choice' | 'text' | 'submit' | 'reset' | 'success', string>;
type Choices = { group: string; choice: string; text: string };

export interface DependentChoiceFormProps {
  groups: Readonly<Record<string, readonly string[]>>;
  labels: Labels;
  placeholders?: { group?: string; choice?: string; disabledChoice?: string };
  validateText?: (text: string) => string | undefined;
  onSubmit?: (values: Choices) => void;
}

const layout: CSSProperties & Record<'--dreadnought-select-width' | '--dreadnought-select-disabled-opacity', string> = {
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: '1rem',
  '--dreadnought-select-width': '100%',
  '--dreadnought-select-disabled-opacity': '.75',
};

const options = (values: readonly string[]) => values.map(value => ({ value, label: value }));

export function DependentChoiceForm({ groups, labels, placeholders, validateText, onSubmit }: DependentChoiceFormProps) {
  const [group, setGroup] = useState<string | null>(null);
  const [choice, setChoice] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [error, setError] = useState<string>();
  const [result, setResult] = useState<Choices>();
  const choices = group !== null && Object.hasOwn(groups, group) ? groups[group] : [];

  function clearFeedback() {
    setError(undefined);
    setResult(undefined);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (group === null || choice === null || !choices.includes(choice)) return;
    const trimmed = text.trim();
    const input = event.currentTarget.elements.namedItem('detail');
    const message = validateText?.(trimmed);
    setError(message);
    if (!trimmed || message) {
      setResult(undefined);
      if (input instanceof HTMLInputElement) input.focus();
      return;
    }
    const values = { group, choice, text: trimmed };
    setResult(values);
    onSubmit?.(values);
  }

  return <form style={layout} onSubmit={submit} onReset={() => {
    setGroup(null);
    setChoice(null);
    setText('');
    clearFeedback();
  }}>
    <FormField label={labels.group}>{field =>
      <Select {...field} value={group} options={options(Object.keys(groups))}
        placeholder={placeholders?.group ?? labels.group}
        onValueChange={value => {
          setGroup(value);
          setChoice(null);
          clearFeedback();
        }} />
    }</FormField>
    <FormField label={labels.choice}>{field =>
      <Select {...field} disabled={group === null} value={choice} options={options(choices)}
        placeholder={group === null ? (placeholders?.disabledChoice ?? '—') : (placeholders?.choice ?? labels.choice)}
        onValueChange={value => { setChoice(value); clearFeedback(); }} />
    }</FormField>
    <FormField label={labels.text} required error={error}>{field =>
      <Input {...field} name="detail" required pattern={'.*\\S.*'} value={text} invalid={Boolean(error)}
        onChange={event => { setText(event.currentTarget.value); clearFeedback(); }} />
    }</FormField>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Button type="submit" disabled={!choices.includes(choice ?? '')}>{labels.submit}</Button>
      <Button type="reset" variant="outlined">{labels.reset}</Button>
    </div>
    <div role="status" aria-live="polite">
      {result && <><strong>{labels.success}</strong>
        <dl>{(['group', 'choice', 'text'] as const).map(key =>
          <div key={key}><dt>{labels[key]}</dt><dd>{result[key]}</dd></div>
        )}</dl>
      </>}
    </div>
  </form>;
}
