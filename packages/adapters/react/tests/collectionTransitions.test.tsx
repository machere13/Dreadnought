import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { useSelect } from '../src/logic.ts';
import type { UseSelectOptions } from '../src/logic.ts';
import { SelectOptionsAdapter } from '../src/unstyled.ts';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const options = [
  { value: 'alpha', label: 'Alpha' },
  { value: 'blocked', label: 'Blocked', disabled: true },
  { value: 'charlie', label: 'Charlie' },
  { value: 'chris', label: 'Chris' },
];

function Collection(props: UseSelectOptions) {
  const select = useSelect({
    ...props,
    defaultOpen: true,
    virtual: false,
    'aria-label': 'Collection',
  });
  return (
    <div {...select.rootProps}>
      <input {...select.controlProps} />
      <div {...select.popupProps}>
        <SelectOptionsAdapter select={select} />
      </div>
    </div>
  );
}

function activeLabel() {
  const id = screen.getByRole('combobox').getAttribute('aria-activedescendant');
  return id ? document.getElementById(id)?.textContent : undefined;
}

it('uses typeahead without selecting, skips disabled and cycles repeated letters', () => {
  const change = vi.fn();
  let now = 1000;
  vi.spyOn(Date, 'now').mockImplementation(() => now);
  render(<Collection options={options} onValueChange={change} />);
  const control = screen.getByRole('combobox');
  fireEvent.keyDown(control, { key: 'c' });
  expect(activeLabel()).toBe('Charlie');
  fireEvent.keyDown(control, { key: 'c' });
  expect(activeLabel()).toBe('Chris');
  now += 501;
  fireEvent.keyDown(control, { key: 'b' });
  expect(activeLabel()).toBe('Chris');
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(control, { key: 'Enter' });
  expect(change).toHaveBeenCalledExactlyOnceWith('chris');
});

it('leaves shortcuts, cancelled events and IME composition to the consumer', () => {
  render(
    <Collection
      options={options}
      slotProps={{
        control: {
          onKeyDown: (event) => {
            if (event.key === 'c' && event.shiftKey) event.preventDefault();
          },
        },
      }}
    />,
  );
  const control = screen.getByRole('combobox');
  for (const extra of [
    { ctrlKey: true },
    { metaKey: true },
    { altKey: true },
    { isComposing: true },
    { shiftKey: true },
  ]) {
    fireEvent.keyDown(control, { key: 'c', ...extra });
    expect(activeLabel()).toBe('Alpha');
  }
});

it('recovers the active descendant after removal, disabling and empty results', () => {
  const { rerender } = render(<Collection options={options} />);
  const control = screen.getByRole('combobox');
  fireEvent.keyDown(control, { key: 'End' });
  expect(activeLabel()).toBe('Chris');
  rerender(<Collection options={options.slice(0, 3)} />);
  expect(activeLabel()).toBe('Alpha');
  rerender(<Collection options={options.map((option) => ({ ...option, disabled: true }))} />);
  expect(activeLabel()).toBeUndefined();
  fireEvent.keyDown(control, { key: 'Home' });
  expect(activeLabel()).toBeUndefined();
  rerender(<Collection options={[]} />);
  expect(activeLabel()).toBeUndefined();
});

it('keeps selected items across search and only toggles on explicit selection', () => {
  const change = vi.fn();
  render(
    <Collection
      options={options}
      multiple
      showSearch
      defaultValue={['alpha']}
      onValueChange={change}
    />,
  );
  const control = screen.getByRole('combobox');
  fireEvent.change(control, { target: { value: 'Charlie' } });
  expect(activeLabel()).toBe('Charlie');
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(control, { key: 'Enter' });
  expect(change).toHaveBeenLastCalledWith(['alpha', 'charlie']);
  fireEvent.click(screen.getByRole('option', { name: 'Alpha' }));
  expect(change).toHaveBeenLastCalledWith(['charlie']);
});

it('preserves controlled selection when the owner rejects changes', () => {
  const change = vi.fn();
  render(<Collection options={options} multiple value={['alpha']} onValueChange={change} />);
  fireEvent.click(screen.getByRole('option', { name: 'Charlie' }));
  expect(change).toHaveBeenCalledWith(['alpha', 'charlie']);
  expect(screen.getByRole('option', { name: 'Charlie' }).getAttribute('aria-selected')).toBe(
    'false',
  );
  expect(screen.getByRole('option', { name: 'Alpha' }).getAttribute('aria-selected')).toBe('true');
});

it('starts a fresh typeahead session after controlled close and reopen', () => {
  vi.spyOn(Date, 'now').mockReturnValue(1000);
  const { rerender } = render(<Collection options={options} open />);
  fireEvent.keyDown(screen.getByRole('combobox'), { key: 'c' });
  expect(activeLabel()).toBe('Charlie');
  rerender(<Collection options={options} open={false} />);
  rerender(<Collection options={options} open />);
  fireEvent.keyDown(screen.getByRole('combobox'), { key: 'a' });
  expect(activeLabel()).toBe('Alpha');
});

it('extends a prefix and starts a new prefix after the timeout', () => {
  let now = 1000;
  vi.spyOn(Date, 'now').mockImplementation(() => now);
  render(<Collection options={options} />);
  const control = screen.getByRole('combobox');
  for (const key of ['c', 'h', 'r']) fireEvent.keyDown(control, { key });
  expect(activeLabel()).toBe('Chris');
  now += 501;
  fireEvent.keyDown(control, { key: 'a' });
  expect(activeLabel()).toBe('Alpha');
});
