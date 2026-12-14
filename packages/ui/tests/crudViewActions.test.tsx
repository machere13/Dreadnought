import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { Button } from '../src/adapters/react/components/Controls/Button/Button.tsx';
import { CrudView } from '../src/adapters/react/components/DataDisplay/CrudView/CrudView.tsx';

afterEach(cleanup);

it('keeps create primary and respects explicit toolbar variants', () => {
  render(
    <CrudView<{ name: string }>
      title="Users"
      fields={[{ key: 'name', label: 'Name' }]}
      rowKey={(row) => row.name}
      onSave={({ name = '' }) => ({ name })}
      actions={() => [
        <Button key="export">Export</Button>,
        <Button key="publish" variant="primary">
          Publish
        </Button>,
      ]}
    />,
  );
  const variant = (name: string) =>
    screen.getByRole('button', { name }).getAttribute('data-variant');
  expect(variant('Добавить')).toBe('primary');
  expect(variant('Export')).toBe('outlined');
  expect(variant('Publish')).toBe('primary');
});
