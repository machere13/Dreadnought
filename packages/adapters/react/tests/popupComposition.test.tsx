import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import * as logic from '../src/logic.ts';
import { PopoverAdapter, SelectOptionsAdapter } from '../src/unstyled.ts';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function Combobox() {
  const select = logic.useSelect({
    options: [
      { value: 'a', label: 'Anna' },
      { value: 'b', label: 'Blocked', disabled: true },
      { value: 'c', label: 'Charlie' },
    ],
    showSearch: true,
    'aria-label': 'Person',
  });
  return (
    <div {...select.rootProps}>
      <input {...select.controlProps} />
      {createPortal(
        <div {...select.popupProps}>
          <SelectOptionsAdapter select={select} />
        </div>,
        document.body,
      )}
    </div>
  );
}

it('keeps a portaled Combobox inside its parent and closes one level per Escape', () => {
  render(
    <PopoverAdapter content={<Combobox />}>
      {(trigger) => <button {...trigger}>People</button>}
    </PopoverAdapter>,
  );
  const trigger = screen.getByRole('button', { name: 'People' });
  fireEvent.click(trigger);
  const input = screen.getByRole('combobox');
  fireEvent.keyDown(input, { key: 'ArrowDown' });
  const option = screen.getByRole('option', { name: 'Charlie' });
  fireEvent.pointerDown(option);
  expect(screen.getByRole('dialog')).toBeTruthy();
  fireEvent.click(option);
  expect(input.getAttribute('value')).toBe('Charlie');
  expect(document.activeElement).toBe(input);
  expect(screen.getByRole('dialog')).toBeTruthy();
  fireEvent.keyDown(input, { key: 'ArrowDown' });
  fireEvent.keyDown(input, { key: 'Escape' });
  expect(screen.queryByRole('listbox')).toBeNull();
  expect(screen.getByRole('dialog')).toBeTruthy();
  fireEvent.keyDown(input, { key: 'Escape' });
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(document.activeElement).toBe(trigger);
});

it('exposes positioning and dismissal for custom panels with cleanup and cancellation', () => {
  expect(logic.useAnchoredPopover).toBeTypeOf('function');
  expect(logic.useDismissableLayer).toBeTypeOf('function');
  const dismiss = vi.fn();
  function Panel() {
    const anchor = useRef<HTMLButtonElement>(null);
    const popup = useRef<HTMLDivElement>(null);
    logic.useAnchoredPopover(true, anchor, popup);
    logic.useDismissableLayer({ open: true, anchor, popup, onDismiss: dismiss });
    return (
      <>
        <button ref={anchor}>Anchor</button>
        <div ref={popup} popover="manual">
          Panel
        </div>
      </>
    );
  }
  const { unmount } = render(<Panel />);
  fireEvent.pointerDown(screen.getByText('Panel'));
  expect(dismiss).not.toHaveBeenCalled();
  const cancelled = new KeyboardEvent('keydown', {
    key: 'Escape',
    bubbles: true,
    cancelable: true,
  });
  cancelled.preventDefault();
  fireEvent(document, cancelled);
  fireEvent.keyDown(document, { key: 'Escape', isComposing: true });
  expect(dismiss).not.toHaveBeenCalled();
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(dismiss).toHaveBeenLastCalledWith('escape', expect.any(Event));
  unmount();
  dismiss.mockClear();
  act(() => document.body.focus());
  fireEvent.pointerDown(document.body);
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(dismiss).not.toHaveBeenCalled();
});

it('preserves a parent while focus enters a portaled child Popover', () => {
  function Child() {
    const child = logic.usePopover();
    return (
      <>
        <button {...child.triggerProps}>Child</button>
        {child.open &&
          createPortal(
            <div {...child.contentProps} popover="manual">
              <input aria-label="Portaled field" />
            </div>,
            document.body,
          )}
      </>
    );
  }
  render(
    <PopoverAdapter content={<Child />}>
      {(trigger) => <button {...trigger}>Parent</button>}
    </PopoverAdapter>,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Parent' }));
  fireEvent.click(screen.getByRole('button', { name: 'Child' }));
  const field = screen.getByRole('textbox', { name: 'Portaled field' });
  expect(document.activeElement).toBe(field);
  expect(screen.getAllByRole('dialog')).toHaveLength(2);
  fireEvent.keyDown(field, { key: 'Escape' });
  expect(screen.getAllByRole('dialog')).toHaveLength(1);
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Child' }));
});

it('keeps focus in a controlled panel when its owner refuses to close', () => {
  const change = vi.fn();
  render(
    <PopoverAdapter open onOpenChange={change} content={<input aria-label="Controlled field" />}>
      {(trigger) => <button {...trigger}>Controlled trigger</button>}
    </PopoverAdapter>,
  );
  const field = screen.getByRole('textbox', { name: 'Controlled field' });
  expect(document.activeElement).toBe(field);
  fireEvent.keyDown(field, { key: 'Escape' });
  expect(change).toHaveBeenCalledWith(false);
  expect(screen.getByRole('dialog')).toBeTruthy();
  expect(document.activeElement).toBe(field);
});

it('does not accumulate dismissal handlers after a panel reopens', () => {
  const change = vi.fn();
  render(
    <PopoverAdapter onOpenChange={change} content={<input aria-label="Repeated field" />}>
      {(trigger) => <button {...trigger}>Repeated trigger</button>}
    </PopoverAdapter>,
  );
  const trigger = screen.getByRole('button', { name: 'Repeated trigger' });
  fireEvent.click(trigger);
  fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Escape' });
  fireEvent.click(trigger);
  change.mockClear();
  fireEvent.pointerDown(document.body);
  expect(change).toHaveBeenCalledTimes(1);
  expect(change).toHaveBeenCalledWith(false);
  expect(screen.queryByRole('dialog')).toBeNull();
});
