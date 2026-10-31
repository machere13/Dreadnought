import { createRef, StrictMode, useState } from 'react';
import type { Ref } from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import type { CollectionContainer } from '@dreadnought/core';
import * as logic from '../src/logic.ts';

const initial: readonly CollectionContainer<string, string>[] = [
  { id: 'todo', items: ['a', 'b'] },
  { id: 'done', items: [] },
];

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function Board({
  refuse = false,
  onMove = vi.fn(),
  collections,
  cancelKey = false,
  handleRef,
  disableHandle = false,
  disabledContainers,
  disabled = false,
  hideHandle = false,
  cancelPointer = false,
}: {
  refuse?: boolean;
  onMove?: (...args: unknown[]) => void;
  collections?: typeof initial;
  cancelKey?: boolean;
  handleRef?: Ref<HTMLButtonElement>;
  disableHandle?: boolean;
  disabledContainers?: readonly string[];
  disabled?: boolean;
  hideHandle?: boolean;
  cancelPointer?: boolean;
}) {
  const [value, setValue] = useState(initial);
  const reorder = logic.useCollectionReorder({
    collections: collections ?? value,
    disabledItems: ['b'],
    disabledContainers,
    disabled,
    onMove: (next, move) => {
      onMove(next, move);
      if (!refuse) setValue(next);
    },
  });
  return (
    <>
      <p {...reorder.instructionsProps} />
      {(collections ?? value).map((column) => (
        <div key={column.id} {...reorder.getContainerProps(column.id)} data-testid={column.id}>
          {column.items.map((item) => (
            <div key={item} {...reorder.getItemProps(column.id, item)}>
              {(!hideHandle || item !== 'a') && (
                <button
                  {...reorder.getHandleProps(column.id, item, {
                    ref: item === 'a' ? handleRef : undefined,
                    disabled: item === 'a' && disableHandle,
                    onPointerDown: (event) => {
                      if (cancelPointer) event.preventDefault();
                    },
                    onKeyDown: (event) => {
                      if (cancelKey) event.preventDefault();
                    },
                  })}
                >
                  {item}
                </button>
              )}
            </div>
          ))}
        </div>
      ))}
      <p {...reorder.statusProps} />
    </>
  );
}

it('moves by keyboard into an empty container and restores focus after reparenting', () => {
  const moved = vi.fn();
  render(<Board onMove={moved} />);
  const handle = screen.getByRole('button', { name: 'a' });
  act(() => handle.focus());
  fireEvent.keyDown(handle, { key: ' ' });
  fireEvent.keyDown(handle, { key: 'ArrowRight' });
  fireEvent.keyDown(handle, { key: 'Enter' });
  expect(moved).toHaveBeenCalledOnce();
  expect(screen.getByTestId('done').contains(screen.getByRole('button', { name: 'a' }))).toBe(true);
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'a' }));
});

it('preserves consumer refs across a move and cleans callback refs in StrictMode', () => {
  const ref = createRef<HTMLButtonElement>();
  const first = render(<Board handleRef={ref} />);
  const handle = screen.getByRole('button', { name: 'a' });
  expect(ref.current).toBe(handle);
  fireEvent.keyDown(handle, { key: 'Enter' });
  fireEvent.keyDown(handle, { key: 'ArrowRight' });
  fireEvent.keyDown(handle, { key: 'Enter' });
  expect(ref.current).toBe(screen.getByRole('button', { name: 'a' }));
  first.unmount();
  expect(ref.current).toBeNull();
  const dispose = vi.fn();
  const callback = vi.fn(() => dispose);
  const second = render(
    <StrictMode>
      <Board handleRef={callback} />
    </StrictMode>,
  );
  expect(callback).toHaveBeenCalled();
  second.unmount();
  expect(dispose).toHaveBeenCalled();
});

it('cancels when the active native handle becomes disabled', () => {
  const moved = vi.fn();
  const { rerender } = render(<Board onMove={moved} />);
  const handle = screen.getByRole('button', { name: 'a' });
  fireEvent.keyDown(handle, { key: 'Enter' });
  rerender(<Board onMove={moved} disableHandle />);
  expect(handle.getAttribute('aria-pressed')).toBe('false');
  expect(moved).not.toHaveBeenCalled();
});

it('updates native disabled semantics immediately when options change while idle', () => {
  const { rerender } = render(<Board />);
  const handle = screen.getByRole('button', { name: 'a' }) as HTMLButtonElement;
  rerender(<Board disabled />);
  expect(handle.disabled).toBe(true);
  rerender(<Board />);
  expect(handle.disabled).toBe(false);
});

it('skips disabled destination containers during keyboard navigation', () => {
  const moved = vi.fn();
  render(
    <Board
      onMove={moved}
      disabledContainers={['middle']}
      collections={[initial[0], { id: 'middle', items: [] }, initial[1]]}
    />,
  );
  const handle = screen.getByRole('button', { name: 'a' });
  fireEvent.keyDown(handle, { key: 'Enter' });
  fireEvent.keyDown(handle, { key: 'ArrowRight' });
  fireEvent.keyDown(handle, { key: 'Enter' });
  expect(moved.mock.calls[0][1].to).toBe('done');
});

it('ignores secondary pointers and cancels a captured pointer with Escape', () => {
  const fixture = pointerFixture();
  fireEvent.pointerDown(fixture.handle, { pointerId: 1, button: 2 });
  fireEvent.pointerDown(fixture.handle, { pointerId: 1, button: 0, isPrimary: false });
  expect(fixture.capture).not.toHaveBeenCalled();
  fireEvent.pointerDown(fixture.handle, { pointerId: 1, button: 0 });
  fixture.hit(screen.getByTestId('done'));
  fireEvent.pointerUp(fixture.handle, { pointerId: 2 });
  expect(fixture.moved).not.toHaveBeenCalled();
  fireEvent.keyDown(fixture.handle, { key: 'Escape' });
  fireEvent.pointerUp(fixture.handle, { pointerId: 1 });
  expect(fixture.moved).not.toHaveBeenCalled();
  expect(fixture.release).toHaveBeenCalledOnce();
});

it('cancels and releases capture if the active handle disappears without a data change', () => {
  const fixture = pointerFixture();
  fireEvent.pointerDown(fixture.handle, { pointerId: 1, button: 0 });
  fixture.rerender(<Board onMove={fixture.moved} hideHandle />);
  expect(fixture.release).toHaveBeenCalledOnce();
  expect(fixture.moved).not.toHaveBeenCalled();
  expect(document.activeElement).toBe(screen.getByTestId('todo'));
});

it('lets the consumer cancel pointer initiation', () => {
  const fixture = pointerFixture();
  fixture.rerender(<Board onMove={fixture.moved} cancelPointer />);
  fireEvent.pointerDown(fixture.handle, { pointerId: 1, button: 0 });
  expect(fixture.capture).not.toHaveBeenCalled();
  expect(fixture.handle.getAttribute('aria-pressed')).toBe('false');
});

it('does not steal focus explicitly moved by the owner after commit', () => {
  render(
    <>
      <input aria-label="Outside" />
      <Board onMove={() => screen.getByRole('textbox').focus()} />
    </>,
  );
  const handle = screen.getByRole('button', { name: 'a' });
  fireEvent.keyDown(handle, { key: 'Enter' });
  fireEvent.keyDown(handle, { key: 'ArrowRight' });
  fireEvent.keyDown(handle, { key: 'Enter' });
  expect(document.activeElement).toBe(screen.getByRole('textbox'));
});

const originalHitTest = Object.getOwnPropertyDescriptor(document, 'elementFromPoint');
afterEach(() => {
  if (originalHitTest) Object.defineProperty(document, 'elementFromPoint', originalHitTest);
  else Reflect.deleteProperty(document, 'elementFromPoint');
});

function pointerFixture() {
  class TestPointerEvent extends MouseEvent {
    pointerId: number;
    isPrimary: boolean;
    constructor(type: string, init: PointerEventInit = {}) {
      super(type, init);
      this.pointerId = init.pointerId ?? 1;
      this.isPrimary = init.isPrimary ?? true;
    }
  }
  vi.stubGlobal('PointerEvent', TestPointerEvent);
  let hit: Element | null = null;
  Object.defineProperty(document, 'elementFromPoint', { configurable: true, value: () => hit });
  const moved = vi.fn();
  const result = render(<Board onMove={moved} />);
  const handle = screen.getByRole('button', { name: 'a' });
  let captured = false;
  const capture = vi.fn(() => {
    captured = true;
  });
  const release = vi.fn(() => {
    captured = false;
  });
  Object.assign(handle, {
    setPointerCapture: capture,
    hasPointerCapture: () => captured,
    releasePointerCapture: release,
  });
  return {
    ...result,
    handle,
    moved,
    capture,
    release,
    hit: (node: Element | null) => {
      hit = node;
    },
  };
}

it('captures pointer input, commits into an empty target and releases capture', () => {
  const fixture = pointerFixture();
  fixture.hit(screen.getByTestId('todo'));
  fireEvent.pointerDown(fixture.handle, { pointerId: 1, button: 0, clientX: 10, clientY: 10 });
  expect(fixture.capture).toHaveBeenCalledExactlyOnceWith(1);
  fixture.hit(screen.getByTestId('done'));
  fireEvent.pointerMove(fixture.handle, { pointerId: 1, clientX: 200, clientY: 30 });
  fireEvent.pointerUp(fixture.handle, { pointerId: 1, clientX: 200, clientY: 30 });
  expect(fixture.moved).toHaveBeenCalledOnce();
  expect(fixture.release).toHaveBeenCalledExactlyOnceWith(1);
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'a' }));
});

it.each(['outside', 'pointercancel', 'lostpointercapture'])(
  'cancels %s without committing',
  (reason) => {
    const fixture = pointerFixture();
    fireEvent.pointerDown(fixture.handle, { pointerId: 1, button: 0 });
    fixture.hit(screen.getByTestId('done'));
    fireEvent.pointerMove(fixture.handle, { pointerId: 1, clientY: 30 });
    if (reason === 'outside') {
      fixture.hit(null);
      fireEvent.pointerUp(fixture.handle, { pointerId: 1 });
    } else if (reason === 'pointercancel')
      fireEvent.pointerCancel(fixture.handle, { pointerId: 1 });
    else fireEvent.lostPointerCapture(fixture.handle, { pointerId: 1 });
    expect(fixture.moved).not.toHaveBeenCalled();
    expect(fixture.handle.getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByTestId('todo').contains(fixture.handle)).toBe(true);
  },
);

it('scrolls near a target edge and stops animation and capture on unmount', () => {
  let frame!: FrameRequestCallback;
  vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
    frame = callback;
    return 7;
  });
  const cancel = vi.spyOn(window, 'cancelAnimationFrame');
  const fixture = pointerFixture();
  const target = screen.getByTestId('done');
  vi.spyOn(target, 'getBoundingClientRect').mockReturnValue({ top: 0, bottom: 200 } as DOMRect);
  Object.defineProperties(target, { clientHeight: { value: 200 }, scrollHeight: { value: 600 } });
  fixture.hit(target);
  fireEvent.pointerDown(fixture.handle, { pointerId: 1, button: 0, clientY: 100 });
  fireEvent.pointerMove(fixture.handle, { pointerId: 1, clientY: 195 });
  act(() => frame(0));
  expect(target.scrollTop).toBeGreaterThan(0);
  fixture.unmount();
  expect(cancel).toHaveBeenCalledWith(7);
  expect(fixture.release).toHaveBeenCalledOnce();
  expect(fixture.moved).not.toHaveBeenCalled();
});

it('cancels without mutating and supports within-list movement', () => {
  const moved = vi.fn();
  render(<Board onMove={moved} />);
  const handle = screen.getByRole('button', { name: 'a' });
  fireEvent.keyDown(handle, { key: 'Enter' });
  fireEvent.keyDown(handle, { key: 'End' });
  fireEvent.keyDown(handle, { key: 'Escape' });
  expect(moved).not.toHaveBeenCalled();
  expect(screen.getByRole('status').textContent).toContain('отменён');
  fireEvent.keyDown(handle, { key: 'Enter' });
  fireEvent.keyDown(handle, { key: 'ArrowDown' });
  fireEvent.keyDown(handle, { key: ' ' });
  expect(moved.mock.calls[0][0][0].items).toEqual(['b', 'a']);
});

it('requests a controlled move once without claiming acceptance', () => {
  const moved = vi.fn();
  render(<Board refuse onMove={moved} />);
  const handle = screen.getByRole('button', { name: 'a' });
  fireEvent.keyDown(handle, { key: 'Enter' });
  fireEvent.keyDown(handle, { key: 'ArrowRight' });
  fireEvent.keyDown(handle, { key: 'Enter' });
  fireEvent.click(handle);
  expect(moved).toHaveBeenCalledOnce();
  expect(screen.getByTestId('todo').contains(handle)).toBe(true);
  expect(screen.getByRole('status').textContent).toContain('Запрошен');
});

it('respects disabled handles, IME, modifiers and consumer cancellation', () => {
  const moved = vi.fn();
  const { rerender } = render(<Board onMove={moved} />);
  const handle = screen.getByRole('button', { name: 'a' });
  fireEvent.keyDown(screen.getByRole('button', { name: 'b' }), { key: 'Enter' });
  fireEvent.keyDown(handle, { key: 'Enter', isComposing: true });
  fireEvent.keyDown(handle, { key: 'Enter', ctrlKey: true });
  rerender(<Board onMove={moved} cancelKey />);
  fireEvent.keyDown(handle, { key: 'Enter' });
  expect(handle.getAttribute('aria-pressed')).toBe('false');
  expect(moved).not.toHaveBeenCalled();
});

it('cancels a session when the owner replaces its snapshot', () => {
  const moved = vi.fn();
  const { rerender } = render(<Board onMove={moved} collections={initial} />);
  const handle = screen.getByRole('button', { name: 'a' });
  act(() => handle.focus());
  fireEvent.keyDown(handle, { key: 'Enter' });
  rerender(
    <Board
      onMove={moved}
      collections={[
        { id: 'todo', items: [] },
        { id: 'done', items: [] },
      ]}
    />,
  );
  expect(moved).not.toHaveBeenCalled();
  expect(screen.getByRole('status').textContent).toContain('отменён');
  expect(document.activeElement).toBe(screen.getByTestId('todo'));
});
