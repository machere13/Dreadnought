import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import * as adapters from '../../../src/unstyled.ts';

beforeEach(() => {
  Object.defineProperties(HTMLDialogElement.prototype, {
    showModal: {
      configurable: true,
      value() {
        this.open = true;
      },
    },
    close: {
      configurable: true,
      value() {
        this.open = false;
      },
    },
  });
});
afterEach(() => {
  cleanup();
  delete (HTMLDialogElement.prototype as Partial<HTMLDialogElement>).showModal;
  delete (HTMLDialogElement.prototype as Partial<HTMLDialogElement>).close;
});

const items = [
  { value: 'open', label: 'Open file', group: 'Files' },
  { value: 'export', label: 'Export', group: 'Files', disabled: true },
  { value: 'guide', label: 'Café guide', keywords: ['help'], group: 'Help' },
];

function Example({
  onSelect = vi.fn(),
  ...options
}: Partial<adapters.CommandPaletteAdapterProps> = {}) {
  const Palette = adapters.CommandPaletteAdapter;
  expect(Palette).toBeTypeOf('function');
  return (
    <Palette
      title="Commands"
      inputLabel="Search commands"
      items={items}
      onSelect={onSelect}
      {...options}
    >
      {(trigger) => <button {...trigger}>Open commands</button>}
    </Palette>
  );
}

it('keeps focus in the combobox and invokes the next enabled command', () => {
  const onSelect = vi.fn();
  render(<Example onSelect={onSelect} />);
  const trigger = screen.getByRole('button', { name: 'Open commands' });
  trigger.focus();
  fireEvent.click(trigger);
  const input = screen.getByRole('combobox');
  expect(document.activeElement).toBe(input);
  fireEvent.keyDown(input, { key: 'ArrowDown' });
  expect(input.getAttribute('aria-activedescendant')).toBe(
    screen.getByRole('option', { name: 'Café guide' }).id,
  );
  fireEvent.keyDown(input, { key: 'Enter', isComposing: true });
  expect(onSelect).not.toHaveBeenCalled();
  fireEvent.keyDown(input, { key: 'Enter' });
  expect(onSelect).toHaveBeenCalledWith(items[2]);
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(document.activeElement).toBe(trigger);
});

it('opens by shortcut and filters by keyword and accents, then closes on Escape', () => {
  render(<Example shortcut />);
  fireEvent.keyDown(document, { key: 'k', ctrlKey: true });
  const input = screen.getByRole('combobox');
  fireEvent.change(input, { target: { value: 'cafe help' } });
  expect(screen.getAllByRole('option')).toHaveLength(1);
  expect(screen.getByRole('option', { name: 'Café guide' })).toBeTruthy();
  fireEvent.keyDown(input, { key: 'Escape' });
  expect(screen.queryByRole('dialog')).toBeNull();
});

it('accepts controlled results without filtering and refuses disabled commands', () => {
  const onSelect = vi.fn();
  render(<Example defaultOpen query="unmatched" filter={false} onSelect={onSelect} />);
  fireEvent.click(screen.getByRole('option', { name: 'Export' }));
  expect(onSelect).not.toHaveBeenCalled();
  expect(screen.getByRole('dialog')).toBeTruthy();
  fireEvent.click(screen.getByRole('option', { name: 'Open file' }));
  expect(onSelect).toHaveBeenCalledWith(items[0]);
});
