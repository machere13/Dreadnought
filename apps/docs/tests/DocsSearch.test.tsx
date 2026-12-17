import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { DocsSearch } from '../src/features/search/DocsSearch.tsx';
import type { KnowledgeEntry } from '../src/data/knowledge/types.ts';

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
  window.history.replaceState(null, '', '/');
});

function openSearch() {
  fireEvent.click(screen.getByRole('button', { name: 'Поиск по документации' }));
  return screen.getByRole('combobox', { name: 'Поиск по документации' });
}

const entries: KnowledgeEntry[] = [
  {
    id: 'catalog:input',
    sourceId: 'catalog:input',
    sourceKind: 'catalog',
    title: 'Input',
    url: '/components/input/',
    text: 'Input: поле для текста',
    code: [],
  },
  {
    id: 'catalog:textarea',
    sourceId: 'catalog:textarea',
    sourceKind: 'catalog',
    title: 'TextArea',
    url: '/components/textarea/',
    text: 'Input: многострочный текст',
    code: [],
  },
];

it('shows ranked results in the palette and returns to regular navigation on Escape', async () => {
  const user = userEvent.setup();
  render(
    <>
      <DocsSearch knowledge={{ entries, loading: false, error: null, retry: vi.fn() }} />
      <nav aria-label="Обычная навигация">Начало</nav>
    </>,
  );
  const search = openSearch();
  expect(screen.getByRole('group', { name: 'Быстрые переходы' })).toBeTruthy();
  expect(screen.getByRole('option', { name: 'Тема и токены' }).getAttribute('href')).toBe('/theming/');
  expect(screen.getByRole('button', { name: 'Закрыть' })).toBeTruthy();
  await user.type(search, 'Input');
  const results = screen.getByRole('listbox', { name: 'Результаты поиска' });
  const options = within(results).getAllByRole('option');
  expect(options).toHaveLength(2);
  expect(options[0].textContent).toContain('Input');
  expect(options[0].getAttribute('href')).toBe('/components/input/');
  expect(options[1].textContent).toContain('TextArea');
  await user.keyboard('{Escape}');
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(screen.getByRole('navigation', { name: 'Обычная навигация' })).toBeTruthy();
  expect((openSearch() as HTMLInputElement).value).toBe('');
});

it('lists a repeated destination once without exposing the raw contract', () => {
  const duplicates = Array.from({ length: 10 }, (_, i) => ({
    ...entries[0]!, id: 'catalog:input:react-ui:example:' + i, text: 'Contract 1, branch 1',
  }));
  render(<DocsSearch knowledge={{ entries: [...duplicates, ...entries], loading: false, error: null, retry: vi.fn() }} />);
  fireEvent.change(openSearch(), { target: { value: 'Input' } });
  expect(screen.getAllByRole('option')).toHaveLength(2);
  expect(screen.queryByText(/Contract 1/)).toBeNull();
});

it('navigates to the selected documentation anchor', () => {
  render(
    <DocsSearch
      knowledge={{
        entries: [{ ...entries[0]!, url: '#input-api' }],
        loading: false,
        error: null,
        retry: vi.fn(),
      }}
    />,
  );
  const input = openSearch();
  fireEvent.change(input, { target: { value: 'Input' } });
  fireEvent.keyDown(input, { key: 'Enter' });
  expect(window.location.hash).toBe('#input-api');
  expect(screen.queryByRole('dialog')).toBeNull();
});

it('labels loading without displaying an empty result message', () => {
  render(<DocsSearch knowledge={{ entries: [], loading: true, error: null, retry: vi.fn() }} />);
  fireEvent.change(openSearch(), { target: { value: 'Input' } });
  expect(screen.getByRole('status').textContent).toContain('Загрузка поиска');
  expect(screen.queryByText('Ничего не найдено')).toBeNull();
});

it('keeps the search error and retry action available', async () => {
  const retry = vi.fn();
  const user = userEvent.setup();
  render(
    <DocsSearch
      knowledge={{ entries: [], loading: false, error: 'Не удалось загрузить индекс', retry }}
    />,
  );
  fireEvent.change(openSearch(), { target: { value: 'Input' } });
  const alert = screen.getByRole('alert');
  expect(alert.textContent).toContain('Не удалось загрузить индекс');
  await user.click(within(alert).getByRole('button', { name: 'Повторить' }));
  expect(retry).toHaveBeenCalledTimes(1);
});
