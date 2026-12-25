import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';
import { PopconfirmAdapter } from '../../../src/unstyled.ts';

afterEach(cleanup);

it('focuses cancel, returns on Escape and runs only an explicit confirmation', async () => {
  const user = userEvent.setup({ document });
  const confirm = vi.fn();
  render(
    <PopconfirmAdapter title="Archive project?" onConfirm={confirm}>
      {(trigger) => <button {...trigger}>Archive</button>}
    </PopconfirmAdapter>,
  );
  const trigger = screen.getByRole('button', { name: 'Archive' });
  await user.tab();
  await user.keyboard('{Enter}');
  expect(screen.getByRole('dialog', { name: 'Archive project?' })).toBeTruthy();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Отмена' }));
  await user.keyboard('{Escape}');
  expect(document.activeElement).toBe(trigger);
  expect(confirm).not.toHaveBeenCalled();
  await user.keyboard('{Enter}{Tab}{Enter}');
  expect(confirm).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(document.activeElement).toBe(trigger);
});

it('blocks duplicate submissions across dismissal, reports rejection and allows a retry', async () => {
  let reject!: () => void;
  const confirm = vi
    .fn<() => Promise<void>>()
    .mockImplementationOnce(
      () =>
        new Promise<void>((_, fail) => {
          reject = fail;
        }),
    )
    .mockResolvedValue(undefined);
  render(
    <PopconfirmAdapter title="Delete?" onConfirm={confirm} errorMessage="Try again">
      {(trigger) => <button {...trigger}>Delete</button>}
    </PopconfirmAdapter>,
  );
  const trigger = screen.getByRole('button', { name: 'Delete' });
  fireEvent.click(trigger);
  fireEvent.click(screen.getByRole('button', { name: 'Подтвердить' }));
  fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
  fireEvent.click(trigger);
  fireEvent.click(screen.getByRole('button', { name: 'Выполняется…' }));
  expect(confirm).toHaveBeenCalledTimes(1);
  await act(async () => reject());
  expect(screen.getByRole('alert').textContent).toBe('Try again');
  await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Подтвердить' })));
  expect(confirm).toHaveBeenCalledTimes(2);
  expect(screen.queryByRole('dialog')).toBeNull();
});

it('stays closed when a previously open trigger is re-enabled', () => {
  function Example({ disabled }: { disabled: boolean }) {
    return (
      <PopconfirmAdapter title="Archive?" onConfirm={() => {}} disabled={disabled}>
        {(trigger) => <button {...trigger}>Archive</button>}
      </PopconfirmAdapter>
    );
  }
  const view = render(<Example disabled={false} />);
  fireEvent.click(screen.getByRole('button', { name: 'Archive' }));
  expect(screen.getByRole('dialog')).toBeTruthy();
  view.rerender(<Example disabled />);
  view.rerender(<Example disabled={false} />);
  expect(screen.queryByRole('dialog')).toBeNull();
});
