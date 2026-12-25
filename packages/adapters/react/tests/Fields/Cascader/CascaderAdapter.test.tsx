import { cleanup, render, screen, fireEvent, act, renderHook } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';
import { CascaderAdapter } from '../../../src/unstyled.ts';
import { useCascader } from '../../../src/logic.ts';
afterEach(cleanup);
const options = [
  {
    value: 'a',
    label: 'A',
    children: [
      { value: '1', label: 'One' },
      { value: '2', label: 'Two', disabled: true },
      { value: '3', label: 'Three' },
    ],
  },
  { value: 'b', label: 'B', children: [{ value: '1', label: 'Other' }] },
];
const trigger = () => screen.getByRole('button', { name: 'Path' });
const option = (name: string) => screen.getByRole('option', { name });
it('opens a branch without publishing, skips disabled rows and commits the leaf', async () => {
  const user = userEvent.setup({ document });
  const change = vi.fn();
  render(<CascaderAdapter options={options} aria-label="Path" onValueChange={change} />);
  trigger().focus();
  await user.keyboard('{ArrowDown}{ArrowRight}');
  expect(document.activeElement).toBe(option('One'));
  expect(change).not.toHaveBeenCalled();
  await user.keyboard('{ArrowDown}');
  expect(document.activeElement).toBe(option('Three'));
  expect(option('Three').tabIndex).toBe(0);
  expect(option('One').tabIndex).toBe(-1);
  await user.tab({ shift: true });
  expect(document.activeElement).toBe(option('A'));
  await user.tab();
  expect(document.activeElement).toBe(option('Three'));
  await user.keyboard('{ArrowLeft}');
  expect(document.activeElement).toBe(option('A'));
  await user.keyboard('{ArrowRight}{End}{Enter}');
  expect(change).toHaveBeenCalledExactlyOnceWith(['a', '3']);
  expect(trigger().textContent).toContain('A / Three');
  expect(document.activeElement).toBe(trigger());
  expect(screen.queryByRole('dialog')).toBeNull();
});
it('cancels a draft on Escape and clear returns focus', async () => {
  const user = userEvent.setup({ document });
  const change = vi.fn();
  render(
    <CascaderAdapter
      options={options}
      defaultValue={['b', '1']}
      aria-label="Path"
      onValueChange={change}
    />,
  );
  await user.click(trigger());
  await user.click(option('A'));
  await user.keyboard('{Escape}');
  expect(document.activeElement).toBe(trigger());
  expect(change).not.toHaveBeenCalled();
  await user.click(trigger());
  expect(option('Other')).toBeTruthy();
  await user.keyboard('{Escape}');
  await user.click(screen.getByRole('button', { name: 'Очистить выбор' }));
  expect(change).toHaveBeenCalledExactlyOnceWith([]);
  expect(document.activeElement).toBe(trigger());
});
it('publishes requests but keeps the controlled path and form fields', () => {
  const change = vi.fn();
  render(
    <form>
      <CascaderAdapter
        name="path"
        options={options}
        value={['a', '3']}
        aria-label="Path"
        onValueChange={change}
      />
    </form>,
  );
  fireEvent.click(trigger());
  fireEvent.click(option('B'));
  fireEvent.click(option('Other'));
  expect(change).toHaveBeenCalledWith(['b', '1']);
  expect(new FormData(trigger().closest('form')!).getAll('path')).toEqual(['a', '3']);
});
it('supports independent markup, cancellation and reset through the public hook', () => {
  const { result } = renderHook(() => useCascader({ options, defaultValue: ['a', '1'] }));
  act(() => {
    result.current.choose(0, 'b');
  });
  expect(result.current.columns[1]).toBe(options[1].children);
  act(() => result.current.cancel());
  expect(result.current.columns[1]).toBe(options[0].children);
  act(() => {
    result.current.choose(1, '2');
  });
  expect(result.current.value).toEqual(['a', '1']);
  act(() => result.current.clear());
  expect(result.current.value).toEqual([]);
  act(() => result.current.reset());
  expect(result.current.value).toEqual(['a', '1']);
});
it('keeps disabled and obsolete paths out of form data', () => {
  const { rerender } = render(
    <form>
      <CascaderAdapter
        name="path"
        options={options}
        disabled
        value={['a', '1']}
        aria-label="Path"
      />
    </form>,
  );
  fireEvent.click(trigger());
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(new FormData(trigger().closest('form')!).getAll('path')).toEqual([]);
  rerender(
    <form>
      <CascaderAdapter name="path" options={options} value={['a', 'unknown']} aria-label="Path" />
    </form>,
  );
  expect(new FormData(trigger().closest('form')!).getAll('path')).toEqual([]);
});
