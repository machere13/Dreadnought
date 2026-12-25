import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';
import * as adapters from '../../../src/unstyled.ts';

afterEach(cleanup);

const files = [
  { id: 'notes', name: 'Notes', folder: 'Project', size: '8 KB' },
  { id: 'guide', name: 'Guide', folder: 'Archive', size: '12 KB' },
  { id: 'screen', name: 'Screen', folder: 'Project', size: '28 KB' },
];

function Example(overrides: Partial<adapters.ListAdapterProps<(typeof files)[number]>> = {}) {
  const List = adapters.ListAdapter;
  expect(List).toBeTypeOf('function');
  return (
    <List
      aria-label="Files"
      items={files}
      getKey={(item) => item.id}
      renderItem={(item) => item.name}
      {...overrides}
    />
  );
}

it('renders grouped native lists and leaves row actions keyboard accessible', async () => {
  const remove = vi.fn();
  const user = userEvent.setup({ document });
  render(
    <Example
      getGroup={(item) => item.folder}
      renderDescription={(item) => item.size}
      renderActions={(item) =>
        item.id === 'notes' && <button onClick={remove}>Remove Notes</button>
      }
    />,
  );
  const project = screen.getByRole('list', { name: 'Project' });
  expect(
    within(project)
      .getAllByRole('listitem')
      .map((item) => item.textContent),
  ).toEqual(['Notes8 KBRemove Notes', 'Screen28 KB']);
  expect(within(screen.getByRole('list', { name: 'Archive' })).getByText('12 KB')).toBeTruthy();
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Remove Notes' }));
  await user.keyboard('{Enter}');
  expect(remove).toHaveBeenCalledOnce();
});

it('keeps existing rows during loading and renders empty content after a cleared result', () => {
  const { rerender } = render(<Example loading loadingContent="Loading files" />);
  expect(screen.getByRole('list', { name: 'Files' })).toBeTruthy();
  expect(screen.getByRole('status').textContent).toBe('Loading files');
  rerender(<Example items={[]} loading emptyContent="No files" />);
  expect(screen.queryByText('No files')).toBeNull();
  rerender(<Example items={[]} emptyContent="No files" />);
  expect(screen.getByRole('status').textContent).toBe('No files');
  expect(screen.queryByRole('list')).toBeNull();
});
