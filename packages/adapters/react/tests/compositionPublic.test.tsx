import { afterEach, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import * as logic from '../src/logic.ts';

afterEach(cleanup);

const items = [
  { value: 'a', label: 'Alpha' },
  { value: 'b', label: 'Blocked', disabled: true },
  { value: 'c', label: 'Charlie' },
];

it('builds a custom Select from the public hook with keyboard, form data and reset', async () => {
  function CustomSelect() {
    const select = logic.useSelect({
      options: items,
      defaultValue: 'a',
      name: 'choice',
      'aria-label': 'Choice',
    });
    return (
      <form data-testid="form">
        <section {...select.rootProps}>
          <input {...select.controlProps} />
          <select {...select.nativeProps}>
            <option value="" />
            {select.state.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <div {...select.popupProps}>
            {select.state.filteredOptions.map((option) => (
              <div key={option.value} {...select.getOptionProps(option.value)}>
                {option.label}
              </div>
            ))}
          </div>
        </section>
        <button type="reset">Reset</button>
      </form>
    );
  }
  render(<CustomSelect />);
  const input = screen.getByRole('combobox');
  fireEvent.keyDown(input, { key: 'ArrowDown' });
  fireEvent.keyDown(input, { key: 'ArrowDown' });
  expect(document.getElementById(input.getAttribute('aria-activedescendant')!)?.textContent).toBe(
    'Charlie',
  );
  fireEvent.keyDown(input, { key: 'Enter' });
  expect(new FormData(screen.getByTestId('form') as HTMLFormElement).get('choice')).toBe('c');
  await act(async () => (screen.getByTestId('form') as HTMLFormElement).reset());
  expect(new FormData(screen.getByTestId('form') as HTMLFormElement).get('choice')).toBe('a');
});

it('builds a custom Menu with typeahead, disabled items and action cancellation', () => {
  const action = vi.fn();
  function CustomMenu() {
    const menu = logic.useMenu({
      items,
      onAction: action,
      slotProps: {
        item: {
          onClick: (event) => {
            if (event.currentTarget.textContent === 'Alpha') event.preventDefault();
          },
        },
      },
    });
    return (
      <div {...menu.rootProps}>
        {menu.rows.map((row) => (
          <button key={row.key} {...menu.getItemProps(row.key)}>
            <strong>{row.record.label}</strong>
          </button>
        ))}
      </div>
    );
  }
  render(<CustomMenu />);
  screen.getByRole('menuitem', { name: 'Alpha' }).focus();
  fireEvent.keyDown(document.activeElement!, { key: 'c' });
  expect(document.activeElement?.textContent).toBe('Charlie');
  fireEvent.click(document.activeElement!);
  expect(action).toHaveBeenCalledWith('c');
  fireEvent.click(screen.getByRole('menuitem', { name: 'Blocked' }));
  expect(action).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByRole('menuitem', { name: 'Alpha' }));
  expect(action).toHaveBeenCalledTimes(1);
});

it('builds a custom Tree with expansion, selection and focus recovery', () => {
  type Node = { id: string; children?: Node[] };
  const records: Node[] = [{ id: 'Root', children: [{ id: 'Leaf' }] }];
  function CustomTree() {
    const tree = logic.useTreeView({
      records,
      getKey: (node) => node.id,
      getChildren: (node) => node.children,
      getLabel: (node) => node.id,
      selectable: true,
    });
    return (
      <ul {...tree.rootProps}>
        {tree.rows.map((row) => (
          <li key={row.key} {...tree.getItemProps(row.key)}>
            <span {...tree.contentProps}>{row.record.id}</span>
          </li>
        ))}
      </ul>
    );
  }
  render(<CustomTree />);
  const root = screen.getByRole('treeitem', { name: 'Root' });
  root.focus();
  fireEvent.keyDown(root, { key: 'ArrowRight' });
  fireEvent.keyDown(root, { key: 'ArrowRight' });
  expect(document.activeElement?.getAttribute('aria-label')).toBe('Leaf');
  fireEvent.keyDown(document.activeElement!, { key: 'Enter' });
  expect(document.activeElement?.getAttribute('aria-selected')).toBe('true');
  fireEvent.keyDown(document.activeElement!, { key: 'ArrowLeft' });
  fireEvent.keyDown(document.activeElement!, { key: 'ArrowLeft' });
  expect(screen.queryByRole('treeitem', { name: 'Leaf' })).toBeNull();
  expect(document.activeElement).toBe(root);
});
