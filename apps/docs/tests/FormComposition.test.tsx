import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { FormCompositionDemo } from '../src/content/components/Fields/Form/FormCompositionDemo.tsx';

afterEach(cleanup);

function chooseTeamAndProject() {
  fireEvent.click(screen.getByRole('combobox', { name: 'Команда' }));
  fireEvent.click(screen.getByRole('option', { name: 'Разработка' }));
  fireEvent.click(screen.getByRole('combobox', { name: 'Проект' }));
  fireEvent.click(screen.getByRole('option', { name: 'Библиотека' }));
}

it('shows a submission error and allows a corrected request', async () => {
  render(<FormCompositionDemo />);
  chooseTeamAndProject();
  const code = screen.getByRole('textbox', { name: 'Код заявки' });
  fireEvent.change(code, { target: { value: 'offline' } });
  fireEvent.click(screen.getByRole('button', { name: 'Отправить заявку' }));
  await waitFor(() =>
    expect(screen.getByRole('alert').textContent).toContain('Не удалось сохранить'),
  );
  fireEvent.change(code, { target: { value: 'release' } });
  fireEvent.click(screen.getByRole('button', { name: 'Отправить заявку' }));
  await waitFor(() =>
    expect(screen.getByText('Отправленная заявка: library / release')).toBeTruthy(),
  );
  expect(screen.queryByRole('alert')).toBeNull();
});

it('resets the dependent project when its team changes', () => {
  render(<FormCompositionDemo />);
  fireEvent.click(screen.getByRole('combobox', { name: 'Команда' }));
  fireEvent.click(screen.getByRole('option', { name: 'Разработка' }));
  fireEvent.click(screen.getByRole('combobox', { name: 'Проект' }));
  fireEvent.click(screen.getByRole('option', { name: 'Библиотека' }));
  expect(screen.getByRole('combobox', { name: 'Проект' }).getAttribute('value')).toBe('Библиотека');
  fireEvent.click(screen.getByRole('combobox', { name: 'Команда' }));
  fireEvent.click(screen.getByRole('option', { name: 'Дизайн' }));
  expect(screen.getByRole('combobox', { name: 'Проект' }).getAttribute('value')).toBe('');
});

it('ignores an old async check after native reset', async () => {
  let resolve!: (error: string | undefined) => void;
  let signal!: AbortSignal;
  const check = vi.fn((_code: string, current: AbortSignal) => {
    signal = current;
    return new Promise<string | undefined>((done) => {
      resolve = done;
    });
  });
  render(<FormCompositionDemo checkCode={check} />);
  const code = screen.getByRole('textbox', { name: 'Код заявки' });
  fireEvent.change(code, { target: { value: 'old' } });
  fireEvent.blur(code);
  expect(check).toHaveBeenCalledOnce();
  fireEvent.click(screen.getByRole('button', { name: 'Сбросить заявку' }));
  expect(signal.aborted).toBe(true);
  await act(async () => resolve('Старый код занят'));
  expect(screen.queryByText('Старый код занят')).toBeNull();
  expect((code as HTMLInputElement).value).toBe('');
});

it('exposes validation errors through accessible field descriptions', async () => {
  render(<FormCompositionDemo />);
  fireEvent.click(screen.getByRole('button', { name: 'Отправить заявку' }));
  await waitFor(() => expect(screen.getByText('Выберите проект команды')).toBeTruthy());
  const project = screen.getByRole('combobox', { name: 'Проект' });
  expect(project.getAttribute('aria-invalid')).toBe('true');
  const description = project.getAttribute('aria-describedby');
  expect(description).toBeTruthy();
  expect(document.getElementById(description!)?.textContent).toContain('Выберите проект команды');
});
