import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { CrudViewFilterDemo } from '../src/content/components/DataDisplay/CrudView/CrudViewFilterDemo.tsx';

afterEach(cleanup);

it('combines the city filter and search in the documented directory', () => {
  render(<CrudViewFilterDemo />);
  fireEvent.click(screen.getByRole('combobox', { name: 'Город' }));
  fireEvent.click(screen.getByRole('option', { name: 'Москва' }));
  expect(screen.queryByText('Марк')).toBeNull();
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'Нина' } });
  expect(screen.queryByText('Анна')).toBeNull();
  expect(screen.getByText('Нина')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Сбросить' }));
  expect(screen.getByText('Анна')).toBeTruthy();
  expect(screen.getByText('Марк')).toBeTruthy();
});
