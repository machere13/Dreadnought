import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { FilterBarTableDemo } from '../src/content/components/Fields/FilterBar/FilterBarTableDemo.tsx';
import { FilterBarListDemo } from '../src/content/components/Fields/FilterBar/FilterBarListDemo.tsx';
afterEach(cleanup);
function choose(name: string, option: string) {
  fireEvent.click(screen.getByRole('combobox', { name }));
  fireEvent.click(screen.getByRole('option', { name: option }));
}
it('combines order filters and recovers from an empty result', () => {
  render(<FilterBarTableDemo />);
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'Анна' } });
  choose('Статус', 'Оплачен');
  expect(screen.getByText('101')).toBeTruthy();
  expect(screen.queryByText('103')).toBeNull();
  choose('Город', 'Пермь');
  expect(screen.getByText('Заказов не найдено')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Снять: Город: Пермь' }));
  expect(screen.getByText('101')).toBeTruthy();
  expect(screen.queryByText('103')).toBeNull();
});
it('filters a list and clears the initial condition', () => {
  render(<FilterBarListDemo />);
  expect(screen.queryByText('Макет.fig')).toBeNull();
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'макет' } });
  fireEvent.click(screen.getByRole('button', { name: 'Снять: Тип: Документы' }));
  expect(screen.getByText('Макет.fig')).toBeTruthy();
  expect(screen.queryByText('Отчёт.pdf')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Сбросить' }));
  expect(screen.getByText('Отчёт.pdf')).toBeTruthy();
});
