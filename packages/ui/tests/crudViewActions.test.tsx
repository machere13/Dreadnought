import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { Button } from '../src/adapters/react/components/Controls/Button/Button.tsx';
import { CrudView } from '../src/adapters/react/components/DataDisplay/CrudView/CrudView.tsx';

afterEach(cleanup);

it('marks the first editor input for native dialog focus before opening', () => {
  const prototype = HTMLDialogElement.prototype;
  const original = Object.getOwnPropertyDescriptors(prototype);
  let target: Element | null = null;
  Object.defineProperties(prototype, {
    showModal: {
      configurable: true,
      value(this: HTMLDialogElement) {
        target = this.querySelector('[autofocus]');
        this.open = true;
      },
    },
    close: {
      configurable: true,
      value(this: HTMLDialogElement) {
        this.open = false;
      },
    },
  });
  try {
    render(
      <CrudView<{ name: string; email: string }>
        title="Users"
        fields={[{ key: 'name', label: 'Name', required: true }, { key: 'email', label: 'Email' }]}
        rowKey={(row) => row.name}
        onSave={({ name = '', email = '' }) => ({ name, email })}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Добавить' }));
    const input = screen.getByRole('textbox', { name: 'Name' }) as HTMLInputElement;
    expect(target).toBe(input);
    expect(fireEvent.invalid(input)).toBe(false);
    const error = screen.getByRole('alert');
    expect(input.getAttribute('aria-describedby')).toBe(error.id);
    expect(error.textContent).toBe(input.validationMessage);
    fireEvent.change(input, { target: { value: 'Анна' } });
    expect(screen.queryByRole('alert')).toBeNull();
  } finally {
    cleanup();
    for (const method of ['showModal', 'close'] as const) {
      if (original[method]) Object.defineProperty(prototype, method, original[method]);
      else Reflect.deleteProperty(prototype, method);
    }
  }
});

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
