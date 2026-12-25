import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it } from 'vitest';
import * as adapters from '../../../src/unstyled.ts';
afterEach(cleanup);
const options = [
  { value: 'a', label: 'Анна' },
  { value: 'b', label: 'Борис', disabled: true },
  { value: 'c', label: 'Вера' },
];

it('stops keyboard navigation at the first and last available options', async () => {
  const user = userEvent.setup({ document });
  render(<adapters.SelectAdapter aria-label="Выбор" options={options} />);
  const input = screen.getByRole('combobox');
  input.focus();
  await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}');
  expect(input.getAttribute('aria-activedescendant')).toBe(
    screen.getByRole('option', { name: 'Вера' }).id,
  );
  await user.keyboard('{Home}{ArrowUp}');
  expect(input.getAttribute('aria-activedescendant')).toBe(
    screen.getByRole('option', { name: 'Анна' }).id,
  );
  await user.keyboard('{End}{Enter}');
  expect((input as HTMLInputElement).value).toBe('Вера');
});

it('keeps the final required selection when clear is requested', async () => {
  render(
    <adapters.SelectAdapter
      aria-label="Выбор"
      options={options}
      defaultValue="a"
      required
      allowClear
    />,
  );
  await userEvent.click(screen.getByRole('button', { name: 'Очистить выбор' }));
  expect((screen.getByRole('combobox') as HTMLInputElement).value).toBe('Анна');
});

it('leaves Home and End to the showSearch input rather than moving the active option', async () => {
  const user = userEvent.setup({ document });
  render(<adapters.SelectAdapter showSearch aria-label="Поиск" options={options} />);
  const input = screen.getByRole('combobox', { name: 'Поиск' });
  input.focus();
  await user.keyboard('{ArrowDown}{ArrowDown}');
  const last = screen.getByRole('option', { name: 'Вера' }).id;
  expect(input.getAttribute('aria-activedescendant')).toBe(last);
  expect(fireEvent.keyDown(input, { key: 'Home' })).toBe(true);
  expect(fireEvent.keyDown(input, { key: 'End' })).toBe(true);
  expect(input.getAttribute('aria-activedescendant')).toBe(last);
});

it('respects a cancelled form reset and dismisses without committing', async () => {
  const user = userEvent.setup({ document });
  render(
    <form onReset={(event) => event.preventDefault()}>
      <adapters.SelectAdapter aria-label="Выбор" options={options} defaultValue="a" />
    </form>,
  );
  const input = screen.getByRole('combobox', { name: 'Выбор' }) as HTMLInputElement;
  await user.click(input);
  await user.click(screen.getByRole('option', { name: 'Вера' }));
  await act(async () => {
    fireEvent.reset(input.closest('form')!);
  });
  expect(input.value).toBe('Вера');
  await user.click(input);
  await user.keyboard('{ArrowDown}{Escape}');
  expect(input.value).toBe('Вера');
  expect(screen.queryByRole('listbox')).toBeNull();
});

it('preserves consumer cancellation and refuses disabled options', async () => {
  const user = userEvent.setup({ document });
  render(
    <adapters.SelectAdapter
      aria-label="Выбор"
      options={options}
      onKeyDown={(event) => event.preventDefault()}
    />,
  );
  const input = screen.getByRole('combobox');
  input.focus();
  await user.keyboard('{ArrowDown}');
  expect(screen.queryByRole('listbox')).toBeNull();
  await user.click(input);
  await user.click(screen.getByRole('option', { name: 'Борис' }));
  expect((input as HTMLInputElement).value).toBe('');
});

it('uses combobox/listbox semantics, skips disabled options and commits with Enter', async () => {
  const user = userEvent.setup({ document });
  render(
    <form>
      <adapters.SelectAdapter aria-label="Исполнитель" options={options} name="owner" />
    </form>,
  );
  const input = screen.getByRole('combobox', { name: 'Исполнитель' });
  input.focus();
  await user.keyboard('{ArrowDown}{ArrowDown}{Enter}');
  expect((input as HTMLInputElement).value).toBe('Вера');
  expect(screen.queryByRole('listbox')).toBeNull();
  expect(new FormData(input.closest('form')!).get('owner')).toBe('c');
});

it('filters by search, preserves multiple choices and allows clearing', async () => {
  const user = userEvent.setup({ document });
  render(
    <adapters.SelectAdapter multiple showSearch allowClear aria-label="Люди" options={options} />,
  );
  const input = screen.getByRole('combobox', { name: 'Люди' });
  await user.type(input, 'ан');
  expect(screen.queryByRole('option', { name: 'Вера' })).toBeNull();
  await user.click(screen.getByRole('option', { name: 'Анна' }));
  expect(screen.getByRole('option', { name: 'Анна' }).getAttribute('aria-selected')).toBe('true');
  await user.click(screen.getByRole('option', { name: 'Вера' }));
  await user.keyboard('{Escape}');
  expect(screen.getByRole('button', { name: 'Удалить Анна' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Удалить Вера' })).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Очистить выбор' }));
  expect((input as HTMLInputElement).value).toBe('');
  expect(screen.queryByRole('button', { name: 'Удалить Анна' })).toBeNull();
  expect(screen.queryByRole('button', { name: 'Удалить Вера' })).toBeNull();
});

it('controlled values remain caller-owned and form reset restores default values', async () => {
  let next: string | null = null;
  const { rerender } = render(
    <form>
      <adapters.SelectAdapter
        aria-label="Выбор"
        options={options}
        value="a"
        onValueChange={(v) => {
          next = v;
        }}
      />
    </form>,
  );
  const input = screen.getByRole('combobox', { name: 'Выбор' });
  await userEvent.click(input);
  await userEvent.click(screen.getByRole('option', { name: 'Вера' }));
  expect(next).toBe('c');
  expect((input as HTMLInputElement).value).toBe('Анна');
  rerender(
    <form>
      <adapters.SelectAdapter aria-label="Выбор" options={options} defaultValue="a" />
    </form>,
  );
  await userEvent.click(input);
  await userEvent.click(screen.getByRole('option', { name: 'Вера' }));
  fireEvent.reset(input.closest('form')!);
  await waitFor(() => expect((input as HTMLInputElement).value).toBe('Анна'));
});

it('validates and resets a multiple selection owned by an external form', async () => {
  render(
    <>
      <form id="external" aria-label="External" />
      <adapters.SelectAdapter
        form="external"
        name="people"
        options={options}
        multiple
        required
        showSearch
      />
    </>,
  );
  const form = screen.getByRole('form') as HTMLFormElement;
  const input = screen.getByRole('combobox');
  act(() => {
    expect(form.checkValidity()).toBe(false);
  });
  expect(document.activeElement).toBe(input);
  expect(input.getAttribute('aria-invalid')).toBe('true');
  await userEvent.click(input);
  await userEvent.click(screen.getByRole('option', { name: 'Анна' }));
  await userEvent.click(screen.getByRole('option', { name: 'Вера' }));
  expect(form.checkValidity()).toBe(true);
  expect(new FormData(form).getAll('people')).toEqual(['a', 'c']);
  await userEvent.type(input, 'Ан');
  form.addEventListener('reset', (event) => event.preventDefault(), { once: true });
  await act(async () => form.reset());
  expect((input as HTMLInputElement).value).toBe('Ан');
  expect(input.getAttribute('aria-expanded')).toBe('true');
  expect(new FormData(form).getAll('people')).toEqual(['a', 'c']);
  await act(async () => form.reset());
  expect(input.getAttribute('aria-expanded')).toBe('false');
  expect(new FormData(form).getAll('people')).toEqual([]);
  await userEvent.click(input);
  expect(screen.getAllByRole('option')).toHaveLength(3);
});
