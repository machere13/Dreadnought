import { cleanup, render, screen, fireEvent, act } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { CascaderBasicDemo } from '../src/content/components/Fields/Cascader/CascaderBasicDemo.tsx';
import { CascaderFormDemo } from '../src/content/components/Fields/Cascader/CascaderFormDemo.tsx';
afterEach(cleanup);
const click = (name: string, role = 'option') => fireEvent.click(screen.getByRole(role, { name }));
it('commits only a complete pickup path', () => {
  render(<CascaderBasicDemo />);
  click('Пункт выдачи', 'button');
  click('Россия');
  click('Пермь');
  expect(screen.getByText('Пункт не выбран')).toBeTruthy();
  click('Парк');
  expect(screen.getByText('Код пункта: ru / perm / park')).toBeTruthy();
});
it('submits the entire path with a custom label and restores the default on form reset', async () => {
  render(<CascaderFormDemo />);
  click('Категория проекта', 'button');
  click('Разработка');
  click('Сайты');
  click('Сохранить', 'button');
  expect(screen.getByText('Результат: dev / web')).toBeTruthy();
  await act(async () => {
    click('Сбросить', 'button');
  });
  click('Сохранить', 'button');
  expect(screen.getByText('Результат: design / ui')).toBeTruthy();
});
