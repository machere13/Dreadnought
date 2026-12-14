import {
  renderHook,
  act,
  cleanup,
  render,
  screen,
  fireEvent,
  within,
  waitFor,
} from '@testing-library/react';
import { afterEach, beforeEach, it, expect, vi } from 'vitest';
import { CrudViewAdapter } from '../../../src/unstyled.ts';
import { useCrudView, type UseCrudViewOptions } from '../../../src/logic.ts';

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
        this.dispatchEvent(new Event('close'));
      },
    },
  });
});
afterEach(() => {
  cleanup();
  delete (HTMLDialogElement.prototype as Partial<HTMLDialogElement>).showModal;
  delete (HTMLDialogElement.prototype as Partial<HTMLDialogElement>).close;
});

type Person = { id: number; name: string };
const options: UseCrudViewOptions<Person> = {
  fields: [{ key: 'name', label: 'Имя', required: true }],
  rowKey: (person) => person.id,
  defaultRows: [{ name: 'Анна', id: 1 }],
  onSave: ({ name = '' }, record) => ({ id: record?.id ?? 2, name }),
};
const button = (name: string) => screen.getByRole('button', { name });
it('keeps a failed draft, prevents empty names and applies the returned record', async () => {
  const save = vi.fn(options.onSave).mockRejectedValueOnce(Error('Занято'));
  render(<CrudViewAdapter {...options} title="Люди" onSave={save} />);
  fireEvent.click(button('Добавить'));
  const name = screen.getByRole('textbox');
  fireEvent.change(name, { target: { value: '   ' } });
  fireEvent.click(button('Сохранить'));
  expect(save).not.toHaveBeenCalled();
  fireEvent.change(name, { target: { value: 'Иван' } });
  fireEvent.click(button('Сохранить'));
  expect(await screen.findByText('Занято')).toBeTruthy();
  expect((name as HTMLInputElement).value).toBe('Иван');
  fireEvent.click(button('Сохранить'));
  expect(await screen.findByText('Иван')).toBeTruthy();
  expect(save).toHaveBeenCalledTimes(2);
});
it('cancel leaves the record intact and deletion focuses a surviving control', async () => {
  render(<CrudViewAdapter {...options} title="Люди" />);
  fireEvent.click(button('Изменить Анна'));
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Не сохранять' } });
  fireEvent.click(button('Отмена'));
  expect(screen.getByText('Анна')).toBeTruthy();
  fireEvent.click(button('Удалить Анна'));
  fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Удалить' }));
  await waitFor(() => expect(screen.queryByText('Анна')).toBeNull());
  expect(document.activeElement).toBe(button('Добавить'));
});
it('retries failed loads and ignores earlier responses', async () => {
  let resolve!: (rows: Person[]) => void;
  const load = vi
    .fn()
    .mockRejectedValueOnce(Error('Сбой'))
    .mockImplementationOnce(() => new Promise((r) => (resolve = r)))
    .mockResolvedValue([{ id: 3, name: 'Вера' }]);
  const { result } = renderHook(() => useCrudView({ ...options, load }));
  await waitFor(() => expect(result.current.loadError).toBe('Сбой'));
  await act(async () => result.current.reload());
  await act(async () => result.current.reload());
  await act(async () => resolve([]));
  expect(result.current.rows[0].name).toBe('Вера');
  expect(load.mock.calls[1][0].aborted).toBe(true);
});
it('aborts pending edits, ignores late completion and blocks double submission', async () => {
  let finish!: (row: Person) => void;
  const save = vi.fn(() => new Promise<Person>((resolve) => (finish = resolve)));
  const { result } = renderHook(() => useCrudView({ ...options, onSave: save }));
  act(() => result.current.edit(result.current.rows[0]));
  act(() => {
    void result.current.confirm();
    void result.current.confirm();
  });
  act(() => result.current.cancel());
  await act(async () => finish({ id: 1, name: 'Поздно' }));
  expect(result.current.rows[0].name).toBe('Анна');
  expect(save).toHaveBeenCalledOnce();
});
it('rejects duplicate row keys and keeps the editor open', async () => {
  const { result } = renderHook(() =>
    useCrudView({ ...options, onSave: () => ({ id: 1, name: 'Не уникально' }) }),
  );
  act(() => result.current.create());
  act(() => result.current.change('name', 'Дубль'));
  await act(() => result.current.confirm());
  expect(result.current.rows).toHaveLength(1);
  expect(result.current.operation?.kind).toBe('create');
  expect(result.current.error).toContain('ключ');
});

it('refuses non-finite row keys before updating the table', async () => {
  const { result } = renderHook(() =>
    useCrudView({ ...options, onSave: () => ({ id: NaN, name: 'Иван' }) }),
  );
  act(() => result.current.create());
  act(() => result.current.change('name', 'Иван'));
  await act(() => result.current.confirm());
  expect(result.current.error).toContain('ключ');
  expect(result.current.rows).toHaveLength(1);
});
it('does not let a previous reload interrupt an active save', async () => {
  const load = vi.fn(async () => [{ id: 1, name: 'Анна' }]);
  let finish!: (row: Person) => void;
  const { result } = renderHook(() =>
    useCrudView({
      ...options,
      load,
      onSave: () => new Promise<Person>((resolve) => (finish = resolve)),
    }),
  );
  await waitFor(() => expect(result.current.loading).toBe(false));
  const reload = result.current.reload;
  act(() => result.current.edit(result.current.rows[0]));
  act(() => {
    void result.current.confirm();
  });
  await act(async () => reload());
  await act(async () => finish({ id: 1, name: 'Мария' }));
  expect(result.current.saving).toBe(false);
  expect(result.current.rows[0].name).toBe('Мария');
  expect(load).toHaveBeenCalledOnce();
});

it('combines derived choices with search, resets both and refreshes choices after editing', async () => {
  render(
    <CrudViewAdapter
      {...options}
      title="Люди"
      defaultRows={[
        { id: 1, name: 'Анна' },
        { id: 2, name: 'Иван' },
        { id: 3, name: 'Иван' },
      ]}
      fields={[{ key: 'name', label: 'Имя', filter: true }]}
    />,
  );
  const open = () => fireEvent.click(screen.getByRole('combobox', { name: 'Имя' }));
  open();
  fireEvent.click(screen.getByRole('option', { name: 'Иван' }));
  expect(screen.queryByRole('button', { name: 'Изменить Анна' })).toBeNull();
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'Анна' } });
  expect(screen.getByText('Нет записей')).toBeTruthy();
  fireEvent.click(button('Сбросить'));
  fireEvent.click(button('Изменить Анна'));
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Марк' } });
  fireEvent.click(button('Сохранить'));
  await screen.findByRole('button', { name: 'Изменить Марк' });
  open();
  expect(screen.getByRole('option', { name: 'Марк' })).toBeTruthy();
  expect(screen.queryByRole('option', { name: 'Анна' })).toBeNull();
});

it('keeps an explicit filter for a derived key', () => {
  render(
    <CrudViewAdapter
      {...options}
      title="Люди"
      fields={[{ key: 'name', label: 'Имя', filter: true }]}
      grid={{ filters: [{ key: 'name', label: 'Участник', options: [] }] }}
    />,
  );
  expect(screen.getAllByRole('combobox')).toHaveLength(1);
  expect(screen.getByRole('combobox', { name: 'Участник' })).toBeTruthy();
});

it('drops a removed local filter without losing search or resurrecting the old choice', () => {
  const view = (filter: boolean) => (
    <CrudViewAdapter
      {...options}
      title="Люди"
      defaultRows={[
        { id: 1, name: 'Анна' },
        { id: 2, name: 'Иван' },
      ]}
      fields={[{ key: 'name', label: 'Имя', filter }]}
    />
  );
  const { rerender } = render(view(true));
  fireEvent.click(screen.getByRole('combobox', { name: 'Имя' }));
  fireEvent.click(screen.getByRole('option', { name: 'Иван' }));
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'Анна' } });
  expect(screen.getByText('Нет записей')).toBeTruthy();
  rerender(view(false));
  rerender(view(true));
  expect(button('Изменить Анна')).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Изменить Иван' })).toBeNull();
});
