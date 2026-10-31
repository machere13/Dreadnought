import { StrictMode } from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import * as logic from '../src/logic.ts';
import type {
  UseSplitterOptions,
  SplitterElementProps,
} from '../src/Layout/Splitter/splitter.types.ts';

let width = 600;
let resized: () => void;
beforeEach(() => {
  width = 600;
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(function () {
    return this.dataset.ui === 'splitter' ? width : 0;
  });
  vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockImplementation(function () {
    return this.dataset.ui === 'splitter' ? 400 : 0;
  });
  vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(8);
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(8);
  vi.stubGlobal(
    'ResizeObserver',
    class {
      active = true;
      constructor(callback: () => void) {
        resized = () => {
          if (this.active) callback();
        };
      }
      observe() {}
      disconnect() {
        this.active = false;
      }
    },
  );
  vi.stubGlobal(
    'PointerEvent',
    class extends MouseEvent {
      pointerId: number;
      constructor(type: string, init: PointerEventInit = {}) {
        super(type, init);
        this.pointerId = init.pointerId ?? 1;
      }
    },
  );
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function Fixture({
  separatorProps,
  ...options
}: UseSplitterOptions & { separatorProps?: SplitterElementProps }) {
  const split = logic.useSplitter(options);
  return (
    <div {...split.getRootProps()}>
      <div {...split.getPrimaryProps()}>Primary</div>
      <div {...split.getSeparatorProps({ 'aria-label': 'Размер', ...separatorProps })} />
      <div {...split.getSecondaryProps()}>Secondary</div>
    </div>
  );
}

it('merges caller refs and subtracts root padding when measuring available space', () => {
  const detached = vi.fn();
  const attached = vi.fn(() => detached);
  function Custom() {
    const split = logic.useSplitter({ defaultSize: 1000 });
    return (
      <div {...split.getRootProps({ ref: attached, style: { padding: 20 } })}>
        <section {...split.getPrimaryProps()}>Primary</section>
        <div {...split.getSeparatorProps()} />
        <article {...split.getSecondaryProps()}>Secondary</article>
      </div>
    );
  }
  const rendered = render(<Custom />);
  expect(screen.getByRole('separator').getAttribute('aria-valuemax')).toBe('472');
  expect(attached).toHaveBeenCalledWith(rendered.container.firstChild);
  rendered.unmount();
  expect(detached).toHaveBeenCalled();
});

it('resizes with keyboard endpoints and links separator ARIA to the primary panel', () => {
  render(<Fixture />);
  const handle = screen.getByRole('separator');
  expect(document.getElementById(handle.getAttribute('aria-controls')!)?.textContent).toBe(
    'Primary',
  );
  expect(handle.getAttribute('aria-orientation')).toBe('vertical');
  fireEvent.keyDown(handle, { key: 'ArrowRight' });
  expect(handle.getAttribute('aria-valuenow')).toBe('250');
  fireEvent.keyDown(handle, { key: 'End' });
  expect(handle.getAttribute('aria-valuenow')).toBe('512');
  fireEvent.keyDown(handle, { key: 'Home' });
  expect(handle.getAttribute('aria-valuenow')).toBe('80');
});

it('keeps measurement subscribed after StrictMode cleanup and remount', () => {
  render(
    <StrictMode>
      <Fixture />
    </StrictMode>,
  );
  width = 300;
  act(() => resized());
  expect(screen.getByRole('separator').getAttribute('aria-valuenow')).toBe('212');
});

it('preserves intended size while hidden and normalizes a refused controlled overflow once', () => {
  width = 0;
  const { rerender } = render(<Fixture />);
  expect(screen.getByRole('separator').getAttribute('aria-valuenow')).toBe('240');
  width = 600;
  act(() => resized());
  const change = vi.fn();
  rerender(<Fixture size={1000} onSizeChange={change} />);
  expect(change).toHaveBeenCalledExactlyOnceWith(512);
  rerender(<Fixture size={1000} onSizeChange={change} />);
  expect(change).toHaveBeenCalledOnce();
});

it('respects consumer cancellation, disabled state, modifiers and composing input', () => {
  const { rerender } = render(
    <Fixture separatorProps={{ onKeyDown: (event) => event.preventDefault() }} />,
  );
  const handle = screen.getByRole('separator');
  fireEvent.keyDown(handle, { key: 'ArrowRight' });
  expect(handle.getAttribute('aria-valuenow')).toBe('240');
  rerender(<Fixture />);
  fireEvent.keyDown(handle, { key: 'ArrowRight', isComposing: true });
  fireEvent.keyDown(handle, { key: 'ArrowRight', ctrlKey: true });
  expect(handle.getAttribute('aria-valuenow')).toBe('240');
  rerender(<Fixture disabled />);
  expect(handle.getAttribute('tabindex')).toBe('-1');
  fireEvent.keyDown(handle, { key: 'End' });
  expect(handle.getAttribute('aria-valuenow')).toBe('240');
});

it.each(['pointercancel', 'lostcapture', 'disabled'])('cancels active resize on %s', (reason) => {
  const ended = vi.fn();
  const { rerender } = render(<Fixture onResizeEnd={ended} />);
  const handle = screen.getByRole('separator');
  fireEvent.pointerDown(handle, { pointerId: 1, button: 0, clientX: 10 });
  fireEvent.pointerMove(handle, { pointerId: 1, clientX: 100 });
  if (reason === 'disabled') rerender(<Fixture disabled onResizeEnd={ended} />);
  else if (reason === 'pointercancel') fireEvent.pointerCancel(handle, { pointerId: 1 });
  else fireEvent.lostPointerCapture(handle, { pointerId: 1 });
  expect(handle.getAttribute('aria-valuenow')).toBe('240');
  expect(ended).toHaveBeenCalledExactlyOnceWith(240, 'cancel');
});

it('commits pointer deltas in RTL and stops callbacks after unmount', () => {
  const ended = vi.fn();
  const { unmount } = render(<Fixture dir="rtl" onResizeEnd={ended} />);
  const handle = screen.getByRole('separator');
  const release = vi.fn();
  Object.assign(handle, {
    setPointerCapture: vi.fn(),
    hasPointerCapture: () => true,
    releasePointerCapture: release,
  });
  fireEvent.pointerDown(handle, { pointerId: 1, button: 0, clientX: 100 });
  fireEvent.pointerUp(handle, { pointerId: 1, clientX: 50 });
  expect(handle.getAttribute('aria-valuenow')).toBe('290');
  expect(ended).toHaveBeenCalledExactlyOnceWith(290, 'commit');
  fireEvent.pointerDown(handle, { pointerId: 2, button: 0, clientX: 100 });
  unmount();
  expect(release).toHaveBeenCalledTimes(2);
  expect(ended).toHaveBeenCalledOnce();
});

it('lets blur cancel without stealing focus from another control', () => {
  render(
    <>
      <Fixture />
      <button>Outside</button>
    </>,
  );
  const handle = screen.getByRole('separator');
  fireEvent.pointerDown(handle, { pointerId: 1, button: 0, clientX: 0 });
  fireEvent.pointerMove(handle, { pointerId: 1, clientX: 80 });
  act(() => screen.getByRole('button').focus());
  expect(document.activeElement).toBe(screen.getByRole('button'));
  expect(handle.getAttribute('aria-valuenow')).toBe('240');
});

it('supports vertical and RTL keyboard directions', () => {
  const { rerender } = render(<Fixture dir="rtl" />);
  const handle = screen.getByRole('separator');
  fireEvent.keyDown(handle, { key: 'ArrowLeft' });
  expect(handle.getAttribute('aria-valuenow')).toBe('250');
  rerender(<Fixture orientation="vertical" />);
  expect(handle.getAttribute('aria-orientation')).toBe('horizontal');
  fireEvent.keyDown(handle, { key: 'ArrowDown' });
  expect(handle.getAttribute('aria-valuenow')).toBe('260');
});

it('requests controlled changes without changing a refused size', () => {
  const change = vi.fn();
  render(<Fixture size={240} onSizeChange={change} />);
  const handle = screen.getByRole('separator');
  fireEvent.keyDown(handle, { key: 'ArrowRight' });
  expect(change).toHaveBeenCalledExactlyOnceWith(250);
  expect(handle.getAttribute('aria-valuenow')).toBe('240');
});

it('captures pointer input and restores the original size on Escape', () => {
  const ended = vi.fn();
  render(<Fixture onResizeEnd={ended} />);
  const handle = screen.getByRole('separator');
  const release = vi.fn();
  Object.assign(handle, {
    setPointerCapture: vi.fn(),
    hasPointerCapture: () => true,
    releasePointerCapture: release,
  });
  fireEvent.pointerDown(handle, { pointerId: 1, button: 0, clientX: 10 });
  fireEvent.pointerMove(handle, { pointerId: 1, clientX: 100 });
  expect(handle.getAttribute('aria-valuenow')).toBe('330');
  fireEvent.keyDown(handle, { key: 'Escape' });
  expect(handle.getAttribute('aria-valuenow')).toBe('240');
  expect(release).toHaveBeenCalledWith(1);
  expect(ended).toHaveBeenCalledExactlyOnceWith(240, 'cancel');
});

it('clamps when the container shrinks and handles impossible minima', () => {
  const change = vi.fn();
  render(<Fixture onSizeChange={change} />);
  width = 100;
  act(() => resized());
  const handle = screen.getByRole('separator');
  expect(handle.getAttribute('aria-valuenow')).toBe('12');
  expect(handle.getAttribute('aria-valuemin')).toBe('12');
  expect(handle.getAttribute('aria-valuemax')).toBe('12');
  expect(change).toHaveBeenCalledWith(12);
});
