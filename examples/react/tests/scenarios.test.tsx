import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import * as screens from '../src/scenarios/index.ts';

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
  vi.useRealTimers();
  delete (HTMLDialogElement.prototype as Partial<HTMLDialogElement>).showModal;
  delete (HTMLDialogElement.prototype as Partial<HTMLDialogElement>).close;
});
async function ready() {
  await screen.findByRole('button', { name: 'Изменить Анна Смирнова' });
}
function choose(label: string, option: string) {
  fireEvent.click(screen.getByRole('combobox', { name: label }));
  fireEvent.click(screen.getByRole('option', { name: option }));
}
function fill(label: string, value: string) {
  fireEvent.change(
    screen.getByRole(label === 'Поиск участников' ? 'searchbox' : 'textbox', { name: label }),
    { target: { value } },
  );
}
async function click(name: string) {
  await act(async () => fireEvent.click(screen.getByRole('button', { name })));
}

it('CRUD searches, sorts and selects participants, then handles empty/error/retry', async () => {
  render(<screens.CrudScreen />);
  expect(screen.getByRole('status', { name: 'Загрузка участников' })).toBeTruthy();
  await ready();
  fill('Поиск участников', 'Казань');
  expect(screen.queryByRole('button', { name: 'Изменить Анна Смирнова' })).toBeNull();
  expect(screen.getByRole('button', { name: 'Изменить Марк Петров' })).toBeTruthy();
  fill('Поиск участников', '');
  fireEvent.click(within(screen.getByRole('table')).getAllByRole('checkbox')[1]);
  expect(screen.getByRole('status', { name: 'Выбор участников' }).textContent).toContain('1');
  fireEvent.click(screen.getByRole('button', { name: /Сортировать по имени/ }));
  expect(screen.getByRole('table').querySelectorAll('tbody tr')[0].textContent).toContain('Анна');
  fireEvent.click(screen.getByRole('button', { name: /Сортировать по имени/ }));
  expect(screen.getByRole('table').querySelectorAll('tbody tr')[0].textContent).toContain('Нина');
  choose('Набор данных', 'Пустой список');
  await screen.findByText('Участников пока нет');
  choose('Набор данных', 'Ошибка загрузки');
  await screen.findByText('Не удалось загрузить участников');
  await click('Повторить загрузку');
  await ready();
});

it('closing a submitting participant form cancels creation', async () => {
  render(<screens.CrudScreen />);
  await ready();
  await click('Добавить участника');
  fill('Имя', 'Cancelled');
  fill('Email', 'cancelled@example.com');
  fill('Город', 'Тула');
  vi.useFakeTimers();
  await click('Сохранить участника');
  await act(async () => {
    await vi.advanceTimersByTimeAsync(120);
  });
  await click('Отмена');
  await act(async () => {
    await vi.advanceTimersByTimeAsync(300);
  });
  expect(screen.queryByRole('button', { name: 'Изменить Cancelled' })).toBeNull();
  expect(screen.queryByRole('dialog')).toBeNull();
});

it('CRUD validates, creates, edits and confirms deletion while leaving a surviving focus target', async () => {
  render(<screens.CrudScreen />);
  await ready();
  await click('Добавить участника');
  await click('Сохранить участника');
  await screen.findByText('Введите имя');
  fill('Имя', 'Олег');
  fill('Email', 'oleg@example.com');
  fill('Город', 'Тула');
  await click('Сохранить участника');
  await screen.findByRole('button', { name: 'Изменить Олег' });
  await click('Изменить Олег');
  fill('Имя', 'Олег Новый');
  await click('Сохранить участника');
  await screen.findByRole('button', { name: 'Изменить Олег Новый' });
  await click('Удалить Олег Новый');
  await click('Отмена');
  expect(screen.getByRole('button', { name: 'Изменить Олег Новый' })).toBeTruthy();
  await click('Удалить Олег Новый');
  await click('Подтвердить удаление');
  expect(screen.queryByRole('button', { name: 'Изменить Олег Новый' })).toBeNull();
  expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'Участники', level: 1 }));
});

it('CRUD reports occupied email and save errors, then accepts a corrected retry', async () => {
  render(<screens.CrudScreen />);
  await ready();
  await click('Добавить участника');
  fill('Имя', 'offline');
  fill('Email', 'occupied@example.com');
  fill('Город', 'Тула');
  await click('Сохранить участника');
  await screen.findByText('Этот email занят');
  fill('Email', 'new@example.com');
  await click('Сохранить участника');
  await screen.findByText('Не удалось сохранить участника');
  fill('Имя', 'Новый участник');
  await click('Сохранить участника');
  await screen.findByRole('button', { name: 'Изменить Новый участник' });
});

it('an older directory request cannot replace a newer fixture', async () => {
  let resolve!: (people: object[]) => void;
  const load = (mode: string) =>
    mode === 'ready'
      ? new Promise<object[]>((done) => {
          resolve = done;
        })
      : Promise.resolve([]);
  render(<screens.CrudScreen load={load} />);
  choose('Набор данных', 'Пустой список');
  await screen.findByText('Участников пока нет');
  await act(async () =>
    resolve([{ id: 99, name: 'Stale', email: 'old@example.com', city: 'Old' }]),
  );
  expect(screen.queryByText('Stale')).toBeNull();
});

function selectProject() {
  choose('Команда', 'Разработка');
  choose('Проект', 'Библиотека');
}

it('dependent form resets the child, validates required fields and submits a snapshot', async () => {
  render(<screens.DependentFormScreen />);
  await click('Отправить заявку');
  await screen.findByText('Выберите команду');
  selectProject();
  choose('Команда', 'Дизайн');
  expect(screen.getByRole('combobox', { name: 'Проект' }).getAttribute('value')).toBe('');
  choose('Проект', 'Документация');
  fill('Код заявки', 'release');
  await click('Отправить заявку');
  await screen.findByText('Заявка отправлена');
  expect(screen.getByRole('status', { name: 'Результат заявки' }).textContent).toContain('release');
  await click('Сбросить');
  expect(screen.getByRole('textbox', { name: 'Код заявки' }).getAttribute('value')).toBe('');
  expect(screen.queryByText('Заявка отправлена')).toBeNull();
});

it('dependent form supports async occupied validation and retry after a server error', async () => {
  render(<screens.DependentFormScreen />);
  selectProject();
  fill('Код заявки', 'admin');
  await click('Отправить заявку');
  await screen.findByText('Этот код занят');
  fill('Код заявки', 'offline');
  await click('Отправить заявку');
  await screen.findByText('Не удалось отправить заявку');
  fill('Код заявки', 'release');
  await click('Отправить заявку');
  await screen.findByText('Заявка отправлена');
});

it('reset cancels the pending submission result', async () => {
  render(<screens.DependentFormScreen />);
  selectProject();
  fill('Код заявки', 'release');
  vi.useFakeTimers();
  await click('Отправить заявку');
  await act(async () => {
    await vi.advanceTimersByTimeAsync(120);
  });
  await click('Сбросить');
  await act(async () => {
    await vi.advanceTimersByTimeAsync(300);
  });
  expect(screen.getByRole('button', { name: 'Отправить заявку' }).hasAttribute('disabled')).toBe(
    false,
  );
  expect(screen.queryByText('Заявка отправлена')).toBeNull();
});
