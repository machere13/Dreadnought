import { cleanup, fireEvent, render, screen, act } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import {
  FormView,
  type FormViewField,
} from '../src/adapters/react/components/Fields/Form/FormView.tsx';

afterEach(cleanup);
const fields: FormViewField[] = [
  { key: 'name', label: 'Name', required: true },
  { key: 'mode', label: 'Mode', type: 'select', options: ['web', 'local'], required: true },
  { key: 'url', label: 'Address', type: 'url', required: true, visible: (v) => v.mode === 'web' },
  {
    key: 'agree',
    label: 'Agree',
    type: 'checkbox',
    required: true,
    visible: (v) => v.mode === 'web',
  },
];
const change = (label: RegExp, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const submit = () => fireEvent.click(screen.getByText('Отправить'));

it('validates visible fields and omits hidden values from submission', async () => {
  const send = vi.fn(() => 'saved');
  render(
    <FormView
      fields={fields}
      resetOnChange={{ mode: ['url', 'agree'] }}
      onSubmit={send}
      renderResult={(r) => r}
    />,
  );
  change(/Name/, 'Ada');
  change(/Mode/, 'web');
  change(/Address/, 'ftp://example.org');
  submit();
  expect(screen.getByRole('alert').textContent).toContain('https');
  change(/Address/, 'https://example.org');
  submit();
  expect(screen.getByRole('alert').textContent).toContain('Agree');
  expect(send).not.toHaveBeenCalled();
  fireEvent.click(screen.getByLabelText(/Agree/));
  change(/Mode/, 'local');
  change(/Mode/, 'web');
  expect((screen.getByLabelText(/Address/) as HTMLInputElement).value).toBe('');
  expect((screen.getByLabelText(/Agree/) as HTMLInputElement).checked).toBe(false);
  change(/Mode/, 'local');
  submit();
  await screen.findByText('saved');
  expect(send).toHaveBeenCalledWith({ name: 'Ada', mode: 'local' }, expect.any(AbortSignal));
});

it('aborts on edit, reset and unmount and discards late results', async () => {
  const requests: { signal: AbortSignal; resolve: (value: string) => void }[] = [];
  const { unmount } = render(
    <FormView
      fields={fields.slice(0, 1)}
      onSubmit={(_, signal) => new Promise<string>((resolve) => requests.push({ signal, resolve }))}
      renderResult={(r) => r}
    />,
  );
  change(/Name/, 'First');
  submit();
  change(/Name/, 'Second');
  submit();
  expect(requests[0]!.signal.aborted).toBe(true);
  await act(async () => requests[0]!.resolve('obsolete'));
  expect(screen.queryByText('obsolete')).toBeNull();
  fireEvent.click(screen.getByText('Сбросить'));
  expect(requests[1]!.signal.aborted).toBe(true);
  change(/Name/, 'Third');
  submit();
  unmount();
  expect(requests[2]!.signal.aborted).toBe(true);
});

it('accepts new field keys and rejects a choice removed from the options', () => {
  const send = vi.fn();
  const view = (schema: FormViewField[]) => <FormView fields={schema} onSubmit={send} />;
  const { rerender } = render(view(fields.slice(0, 1)));
  rerender(view(fields.slice(0, 2)));
  change(/Name/, 'Ada');
  change(/Mode/, 'local');
  rerender(view([fields[0]!, { ...fields[1]!, options: ['web'] }]));
  submit();
  expect(screen.getByRole('alert').textContent).toContain('Mode');
  expect(send).not.toHaveBeenCalled();
});
