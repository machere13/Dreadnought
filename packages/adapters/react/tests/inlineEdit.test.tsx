import { StrictMode, useState } from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import * as logic from '../src/logic.ts';
import { SelectAdapter } from '../src/unstyled.ts';

afterEach(cleanup);

it('restores focus after an external update closes the editor', () => {
  const view = render(
    <StrictMode>
      <Fixture value="A" />
    </StrictMode>,
  );
  start();
  view.rerender(
    <StrictMode>
      <Fixture value="Server" />
    </StrictMode>,
  );
  expect(document.activeElement).toBe(screen.getByText('Edit Server'));
});

it('keeps Select popup interactions inside the draft until explicit confirmation', async () => {
  const changed = vi.fn();
  function SelectFixture() {
    const [value, setValue] = useState<string | null>('a');
    const edit = logic.useInlineEdit({
      value,
      onValueChange: (next: string | null) => {
        changed(next);
        setValue(next);
      },
    });
    return (
      <div {...edit.rootProps}>
        {edit.editing ? (
          <>
            <SelectAdapter
              {...edit.editorProps}
              aria-label="Assignee"
              value={edit.draft}
              onValueChange={edit.setDraft}
              options={[
                { value: 'a', label: 'Anna' },
                { value: 'b', label: 'Boris' },
              ]}
            />
            <button {...edit.confirmProps}>Confirm</button>
            <button {...edit.cancelProps}>Cancel</button>
          </>
        ) : (
          <button {...edit.previewProps}>Edit {value}</button>
        )}
      </div>
    );
  }
  render(<SelectFixture />);
  start();
  const input = screen.getByRole('combobox');
  fireEvent.keyDown(input, { key: 'ArrowDown' });
  fireEvent.keyDown(input, { key: 'End' });
  fireEvent.keyDown(input, { key: 'Enter' });
  expect(changed).not.toHaveBeenCalled();
  expect((input as HTMLInputElement).value).toBe('Boris');
  fireEvent.keyDown(input, { key: 'ArrowDown' });
  const popup = screen.getByRole('listbox');
  popup.tabIndex = -1;
  popup.focus();
  fireEvent.blur(input, { relatedTarget: popup });
  expect(changed).not.toHaveBeenCalled();
  fireEvent.keyDown(input, { key: 'Escape' });
  expect(screen.getByRole('combobox')).toBe(input);
  fireEvent.keyDown(input, { key: 'Escape' });
  expect(screen.getByText('Edit a')).toBeTruthy();
  start();
  fireEvent.keyDown(screen.getByRole('combobox'), { key: 'ArrowDown' });
  fireEvent.click(screen.getByRole('option', { name: 'Boris' }));
  expect(changed).not.toHaveBeenCalled();
  await confirm();
  expect(changed).toHaveBeenCalledExactlyOnceWith('b');
});

type Options = {
  value?: string;
  reject?: boolean;
  disabled?: boolean;
  validate?: (
    value: string,
    context: { signal: AbortSignal },
  ) => string | undefined | Promise<string | undefined>;
  onChange?: (value: string) => void;
};

function Fixture({ value, reject, disabled, validate, onChange }: Options) {
  const [saved, setSaved] = useState('Original');
  const edit = logic.useInlineEdit({
    value: value ?? saved,
    disabled,
    validate,
    onValueChange(next: string) {
      onChange?.(next);
      if (!reject) setSaved(next);
    },
  });
  return (
    <>
      <div {...edit.rootProps}>
        {edit.editing ? (
          <>
            <input
              {...edit.editorProps}
              aria-label="Value"
              value={edit.draft}
              onChange={(event) => edit.setDraft(event.target.value)}
            />
            <button {...edit.confirmProps}>Confirm</button>
            <button {...edit.cancelProps}>Cancel</button>
            {edit.error && <p {...edit.errorProps}>{edit.error}</p>}
          </>
        ) : (
          <button {...edit.previewProps}>Edit {value ?? saved}</button>
        )}
      </div>
      <button>Outside</button>
    </>
  );
}

function start() {
  fireEvent.click(screen.getByRole('button', { name: /^Edit / }));
  return screen.queryByRole('textbox') ?? screen.getByRole('combobox');
}
function type(value: string) {
  fireEvent.change(screen.getByRole('textbox'), { target: { value } });
}
async function confirm() {
  await act(async () => fireEvent.click(screen.getByText('Confirm')));
}
function deferred() {
  let resolve!: (error?: string) => void;
  const promise = new Promise<string | undefined>((done) => {
    resolve = done;
  });
  return { promise, resolve };
}

it('keeps a draft until Enter confirms and returns focus to preview', async () => {
  const onChange = vi.fn();
  render(<Fixture onChange={onChange} />);
  const input = start();
  expect(document.activeElement).toBe(input);
  type('Updated');
  expect(onChange).not.toHaveBeenCalled();
  await act(async () => fireEvent.keyDown(input, { key: 'Enter' }));
  expect(onChange).toHaveBeenCalledExactlyOnceWith('Updated');
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Edit Updated' }));
});

it('Escape cancels and reopen starts from the accepted value', () => {
  const onChange = vi.fn();
  render(<Fixture onChange={onChange} />);
  const input = start();
  type('Discarded');
  fireEvent.keyDown(input, { key: 'Escape' });
  expect(onChange).not.toHaveBeenCalled();
  expect((start() as HTMLInputElement).value).toBe('Original');
});

it('ignores IME, modifiers and consumed Enter', async () => {
  const onChange = vi.fn();
  render(<Fixture onChange={onChange} />);
  const input = start();
  for (const init of [{ isComposing: true }, { ctrlKey: true }, { shiftKey: true }])
    fireEvent.keyDown(input, { key: 'Enter', ...init });
  input.addEventListener('keydown', (event) => event.preventDefault());
  fireEvent.keyDown(input, { key: 'Enter' });
  expect(onChange).not.toHaveBeenCalled();
  expect(screen.getByRole('textbox')).toBe(input);
});

it('does not save on blur, reports invalid input and clears error on correction', async () => {
  render(<Fixture validate={(value) => (value.trim() ? undefined : 'Required')} />);
  const input = start();
  type('');
  screen.getByText('Outside').focus();
  fireEvent.blur(input);
  expect(screen.getByRole('textbox')).toBe(input);
  await confirm();
  expect(screen.getByRole('alert').textContent).toBe('Required');
  expect(input.getAttribute('aria-invalid')).toBe('true');
  expect(input.getAttribute('aria-describedby')).toBe(screen.getByRole('alert').id);
  expect(document.activeElement).toBe(screen.getByText('Outside'));
  type('Good');
  expect(screen.queryByRole('alert')).toBeNull();
  await confirm();
  expect(screen.getByText('Edit Good')).toBeTruthy();
});

it('external changes discard an obsolete draft; a refusing owner keeps its accepted value', async () => {
  const changed = vi.fn();
  const view = render(<Fixture value="A" reject onChange={changed} />);
  start();
  type('B');
  view.rerender(<Fixture value="C" reject onChange={changed} />);
  expect(screen.queryByRole('textbox')).toBeNull();
  expect(screen.getByText('Edit C')).toBeTruthy();
  start();
  type('D');
  await confirm();
  expect(changed).toHaveBeenCalledExactlyOnceWith('D');
  expect(screen.getByText('Edit C')).toBeTruthy();
});

it.each(['cancel', 'external', 'disabled', 'unmount', 'draft'] as const)(
  'invalidates pending validation on %s',
  async (reason) => {
    const pending = deferred();
    let signal!: AbortSignal;
    const changed = vi.fn();
    const validate = vi.fn((_value: string, context: { signal: AbortSignal }) => {
      signal = context.signal;
      return pending.promise;
    });
    const view = render(<Fixture validate={validate} onChange={changed} />);
    start();
    type('Old');
    await confirm();
    expect(signal.aborted).toBe(false);
    if (reason === 'cancel') fireEvent.click(screen.getByText('Cancel'));
    if (reason === 'external')
      view.rerender(<Fixture value="Server" validate={validate} onChange={changed} />);
    if (reason === 'disabled')
      view.rerender(<Fixture disabled validate={validate} onChange={changed} />);
    if (reason === 'unmount') view.unmount();
    if (reason === 'draft') type('New');
    expect(signal.aborted).toBe(true);
    await act(async () => pending.resolve());
    expect(changed).not.toHaveBeenCalled();
  },
);

it('only the latest validation can commit, and duplicate Enter does not start another check', async () => {
  const first = deferred();
  const second = deferred();
  const changed = vi.fn();
  const validate = vi.fn().mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise);
  render(<Fixture validate={validate} onChange={changed} />);
  const input = start();
  type('Old');
  await confirm();
  fireEvent.keyDown(input, { key: 'Enter' });
  expect(validate).toHaveBeenCalledTimes(1);
  type('New');
  await confirm();
  await act(async () => second.resolve());
  expect(changed).toHaveBeenCalledExactlyOnceWith('New');
  await act(async () => first.resolve('Obsolete error'));
  expect(screen.queryByRole('alert')).toBeNull();
  expect(changed).toHaveBeenCalledTimes(1);
});

it('a rejected validator leaves the editor available for retry', async () => {
  const validate = vi
    .fn()
    .mockRejectedValueOnce(new Error('offline'))
    .mockResolvedValueOnce(undefined);
  render(<Fixture validate={validate} />);
  start();
  type('Retry');
  await confirm();
  expect(screen.getByRole('alert').textContent).toContain('Не удалось проверить');
  await confirm();
  expect(screen.getByText('Edit Retry')).toBeTruthy();
});
