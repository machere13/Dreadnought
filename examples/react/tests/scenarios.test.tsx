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
async function advance(ms: number) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}
async function directory() {
  vi.useFakeTimers();
  render(<screens.CrudScreen />);
  expect(screen.getByRole('status', { name: 'Загрузка участников' })).toBeTruthy();
  await advance(150);
  expect(screen.getByRole('button', { name: 'Изменить Анна Смирнова' })).toBeTruthy();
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

it('CRUD searches, sorts and selects participants', async () => {
  await directory();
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
});

it('CRUD handles empty and failed loading and retries the directory', async () => {
  await directory();
  choose('Набор данных', 'Пустой список');
  await advance(150);
  expect(screen.getByText('Участников пока нет')).toBeTruthy();
  choose('Набор данных', 'Ошибка загрузки');
  await advance(150);
  expect(screen.getByText('Не удалось загрузить участников')).toBeTruthy();
  await click('Повторить загрузку');
  await advance(150);
  expect(screen.getByRole('button', { name: 'Изменить Анна Смирнова' })).toBeTruthy();
});

it('closing a submitting participant form cancels creation', async () => {
  await directory();
  await click('Добавить участника');
  fill('Имя', 'Cancelled');
  fill('Email', 'cancelled@example.com');
  fill('Город', 'Тула');
  await click('Сохранить участника');
  await advance(120);
  await click('Отмена');
  await advance(300);
  expect(screen.queryByRole('button', { name: 'Изменить Cancelled' })).toBeNull();
  expect(screen.queryByRole('dialog')).toBeNull();
});

it('CRUD validates fields and creates a participant after the pending save', async () => {
  await directory();
  await click('Добавить участника');
  await click('Сохранить участника');
  expect(screen.getByText('Введите имя')).toBeTruthy();
  expect(screen.getByText('Введите корректный email')).toBeTruthy();
  expect(screen.getByText('Введите город')).toBeTruthy();
  fill('Имя', 'Олег');
  fill('Email', 'oleg@example.com');
  fill('Город', 'Тула');
  await click('Сохранить участника');
  expect(screen.queryByRole('button', { name: 'Изменить Олег' })).toBeNull();
  await advance(120);
  expect(
    screen.getByRole('button', { name: 'Сохранить участника' }).getAttribute('aria-busy'),
  ).toBe('true');
  await advance(150);
  expect(screen.getByRole('button', { name: 'Изменить Олег' })).toBeTruthy();
});

it('CRUD edits and confirms deletion while leaving a surviving focus target', async () => {
  await directory();
  await click('Изменить Анна Смирнова');
  fill('Имя', 'Анна Новая');
  await click('Сохранить участника');
  await advance(270);
  expect(screen.queryByRole('button', { name: 'Изменить Анна Смирнова' })).toBeNull();
  expect(screen.getByRole('button', { name: 'Изменить Анна Новая' })).toBeTruthy();
  await click('Удалить Анна Новая');
  await click('Отмена');
  expect(screen.getByRole('button', { name: 'Изменить Анна Новая' })).toBeTruthy();
  await click('Удалить Анна Новая');
  await click('Подтвердить удаление');
  expect(screen.queryByRole('button', { name: 'Изменить Анна Новая' })).toBeNull();
  expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'Участники', level: 1 }));
});

it('CRUD reports an occupied email without creating a participant', async () => {
  await directory();
  await click('Добавить участника');
  fill('Имя', 'Занятый email');
  fill('Email', 'occupied@example.com');
  fill('Город', 'Тула');
  await click('Сохранить участника');
  await advance(120);
  expect(screen.getByText('Этот email занят')).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Изменить Занятый email' })).toBeNull();
});

it('CRUD preserves a failed save and accepts a corrected retry', async () => {
  await directory();
  await click('Добавить участника');
  fill('Имя', 'offline');
  fill('Email', 'new@example.com');
  fill('Город', 'Тула');
  await click('Сохранить участника');
  await advance(270);
  expect(screen.getByText('Не удалось сохранить участника')).toBeTruthy();
  expect((screen.getByRole('textbox', { name: 'Email' }) as HTMLInputElement).value).toBe(
    'new@example.com',
  );
  fill('Имя', 'Новый участник');
  await click('Сохранить участника');
  await advance(270);
  expect(screen.getByRole('button', { name: 'Изменить Новый участник' })).toBeTruthy();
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
  expect(screen.queryByText('Выберите проект команды')).toBeNull();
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

it('creates a card, archives it and restores it to its original column', async () => {
  render(<screens.KanbanScreen />);
  const button = (name: string) => screen.getByRole('button', { name });
  fireEvent.click(button('Добавить задачу'));
  const dialog = await screen.findByRole('dialog');
  fireEvent.change(within(dialog).getByRole('textbox', { name: /Название/ }), {
    target: { value: 'Сверить макеты' },
  });
  fireEvent.click(button('Сохранить'));
  fireEvent.click(await screen.findByRole('button', { name: 'Действия: Сверить макеты' }));
  fireEvent.click(await screen.findByRole('menuitem', { name: 'В архив' }));
  expect(screen.queryByText('Сверить макеты')).toBeNull();
  fireEvent.click(button('Архив (1)'));
  fireEvent.click(await screen.findByRole('menuitem', { name: 'Сверить макеты' }));
  const todo = screen.getByRole('region', { name: 'Запланировано' });
  expect(within(todo).getByText('Сверить макеты')).toBeTruthy();
});
