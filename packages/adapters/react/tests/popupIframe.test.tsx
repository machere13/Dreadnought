import { useRef } from 'react';
import { act, cleanup, fireEvent, render, within } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { useAnchoredPopover, useDismissableLayer } from '../src/logic.ts';
import { PopoverAdapter } from '../src/unstyled.ts';

const frames: HTMLIFrameElement[] = [];

afterEach(() => {
  cleanup();
  frames.splice(0).forEach((frame) => frame.remove());
  vi.restoreAllMocks();
});

function frameDocument() {
  const frame = document.createElement('iframe');
  document.body.append(frame);
  frames.push(frame);
  return frame.contentDocument!;
}

it('uses the iframe document for outside events, focus restoration and cleanup', () => {
  const doc = frameDocument();
  const view = doc.defaultView!;
  const change = vi.fn();
  const { unmount } = render(
    <PopoverAdapter onOpenChange={change} content={<input aria-label="Frame field" />}>
      {(trigger) => <button {...trigger}>Frame trigger</button>}
    </PopoverAdapter>,
    { container: doc.body },
  );
  const query = within(doc.body);
  const trigger = query.getByRole('button');
  fireEvent.click(trigger);
  const field = query.getByRole('textbox');
  expect(doc.activeElement).toBe(field);
  change.mockClear();
  field.dispatchEvent(new view.MouseEvent('pointerdown', { bubbles: true }));
  fireEvent.pointerDown(document.body);
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(field, { key: 'Escape' });
  expect(change).toHaveBeenCalledExactlyOnceWith(false);
  expect(doc.activeElement).toBe(trigger);
  fireEvent.click(trigger);
  change.mockClear();
  doc.body.dispatchEvent(new view.MouseEvent('pointerdown', { bubbles: true }));
  expect(change).toHaveBeenCalledExactlyOnceWith(false);
  fireEvent.click(trigger);
  expect(query.getByRole('textbox')).toBeTruthy();
  unmount();
  change.mockClear();
  fireEvent.keyDown(doc.body, { key: 'Escape' });
  fireEvent.pointerDown(doc.body);
  expect(change).not.toHaveBeenCalled();
});

it('recognizes an iframe event target inside an unregistered nested native popup', () => {
  const doc = frameDocument();
  const dismiss = vi.fn();
  function Panel() {
    const anchor = useRef<HTMLButtonElement>(null);
    const popup = useRef<HTMLDivElement>(null);
    useDismissableLayer({ open: true, anchor, popup, onDismiss: dismiss });
    return (
      <>
        <button ref={anchor}>Anchor</button>
        <div ref={popup} popover="manual">
          <input aria-label="Parent field" />
          <div popover="manual">
            <button>Native child</button>
          </div>
        </div>
      </>
    );
  }
  render(<Panel />, { container: doc.body });
  const query = within(doc.body);
  act(() => query.getByRole('textbox').focus());
  fireEvent.keyDown(query.getByText('Native child'), { key: 'Escape' });
  expect(dismiss).not.toHaveBeenCalled();
  fireEvent.keyDown(query.getByRole('textbox'), { key: 'Escape' });
  expect(dismiss).toHaveBeenCalledExactlyOnceWith('escape', expect.anything());
});

it('positions against the iframe viewport and cleans resize observers and listeners', () => {
  const doc = frameDocument();
  const view = doc.defaultView!;
  Object.defineProperty(doc.documentElement, 'clientWidth', { value: 320 });
  Object.defineProperty(doc.documentElement, 'clientHeight', { value: 240 });
  const observe = vi.fn();
  const disconnect = vi.fn();
  let resized: () => void = () => {};
  Object.defineProperty(view, 'ResizeObserver', {
    configurable: true,
    value: class {
      constructor(callback: () => void) {
        resized = callback;
      }
      observe = observe;
      disconnect = disconnect;
    },
  });
  const { unmount } = render(<Positioned />, { container: doc.body });
  const anchor = doc.querySelector('button')!;
  const popup = doc.querySelector('div[popover]') as HTMLDivElement;
  let left = 290;
  const rect = vi
    .spyOn(anchor, 'getBoundingClientRect')
    .mockImplementation(
      () => ({ left, top: 200, right: left + 30, bottom: 220, width: 30, height: 20 }) as DOMRect,
    );
  vi.spyOn(popup, 'getBoundingClientRect').mockReturnValue({ width: 100, height: 80 } as DOMRect);
  view.dispatchEvent(new view.Event('resize'));
  expect(popup.style.left).toBe('220px');
  expect(popup.style.top).toBe('120px');
  left = 40;
  doc.body.dispatchEvent(new view.Event('scroll', { bubbles: true }));
  expect(popup.style.left).toBe('40px');
  left = 70;
  act(() => resized());
  expect(popup.style.left).toBe('70px');
  expect(observe.mock.calls.some(([element]) => element === anchor)).toBe(true);
  expect(observe.mock.calls.some(([element]) => element === popup)).toBe(true);
  unmount();
  expect(disconnect).toHaveBeenCalledOnce();
  rect.mockClear();
  view.dispatchEvent(new view.Event('resize'));
  doc.body.dispatchEvent(new view.Event('scroll', { bubbles: true }));
  expect(rect).not.toHaveBeenCalled();
});

function Positioned() {
  const anchor = useRef<HTMLButtonElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  useAnchoredPopover(true, anchor, popup);
  return (
    <>
      <button ref={anchor}>Anchor</button>
      <div ref={popup} popover="manual">
        Popup
      </div>
    </>
  );
}
