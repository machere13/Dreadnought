import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it } from 'vitest';
import { Select } from '../../../../../../src/adapters/react/components/Fields/Select/Select.tsx';

afterEach(cleanup);

const options = [
  { value: 'a', label: 'Анна' },
  { value: 'b', label: 'Борис' },
];

it('marks selection independently of keyboard navigation and custom labels', async () => {
  const user = userEvent.setup({ document });
  render(
    <Select
      multiple
      options={options}
      defaultValue={['a']}
      optionRender={(option) => <strong>{option.label}</strong>}
    />,
  );
  await user.click(screen.getByRole('combobox'));
  await user.keyboard('{End}');
  const first = screen.getByRole('option', { name: 'Анна' });
  const last = screen.getByRole('option', { name: 'Борис' });
  const mark = '[data-slot="option-check"][aria-hidden="true"] svg';
  expect(first.querySelector(mark)).not.toBeNull();
  expect(last.querySelector('strong')?.textContent).toBe('Борис');
  expect(last.querySelector(mark)).toBeNull();
  await user.keyboard('{Enter}');
  expect(last.querySelector(mark)).not.toBeNull();
  await user.keyboard('{Enter}');
  expect(last.querySelector(mark)).toBeNull();
});
