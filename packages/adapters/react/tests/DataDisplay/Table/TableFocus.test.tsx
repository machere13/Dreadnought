import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { TableAdapter } from '../../../src/unstyled.ts';

afterEach(cleanup);

it.each(['dialog', 'popover'])(
  'still reveals actions when the table itself is inside %s',
  (wrapper) => {
    render(
      wrapper === 'dialog' ? (
        <dialog open>
          <Fixture />
        </dialog>
      ) : (
        <div popover="manual">
          <Fixture />
        </div>
      ),
    );
    const target = screen.getByRole('button', { name: 'Действие' });
    const reveal = vi.fn();
    Object.defineProperty(target, 'scrollIntoView', { value: reveal });
    fireEvent.focus(target);
    expect(reveal).toHaveBeenCalledExactlyOnceWith({ block: 'nearest', inline: 'nearest' });
  },
);

function Fixture({ prevent = false }: { prevent?: boolean }) {
  return (
    <TableAdapter
      dataSource={[{ id: 1 }]}
      rowKey="id"
      pagination={false}
      scroll={{ x: 800 }}
      onFocus={(event) => {
        if (prevent) event.preventDefault();
      }}
      columns={[
        {
          key: 'actions',
          title: 'Действия',
          render: () => (
            <>
              <button>Действие</button>
              <div popover="manual">
                <input aria-label="Popup" />
              </div>
            </>
          ),
        },
      ]}
    />
  );
}

it('reveals the whole focused action in its owned scrolling container', () => {
  render(<Fixture />);
  const target = screen.getByRole('button', { name: 'Действие' });
  const reveal = vi.fn();
  Object.defineProperty(target, 'scrollIntoView', { value: reveal });
  fireEvent.focus(target);
  expect(reveal).toHaveBeenCalledExactlyOnceWith({ block: 'nearest', inline: 'nearest' });
});

it('respects a consumer that prevents the focus scroll', () => {
  render(<Fixture prevent />);
  const target = screen.getByRole('button', { name: 'Действие' });
  const reveal = vi.fn();
  Object.defineProperty(target, 'scrollIntoView', { value: reveal });
  fireEvent.focus(target);
  expect(reveal).not.toHaveBeenCalled();
});

it('leaves focus inside an overlay to its own owner', () => {
  render(<Fixture />);
  const target = screen.getByLabelText('Popup');
  const reveal = vi.fn();
  Object.defineProperty(target, 'scrollIntoView', { value: reveal });
  fireEvent.focus(target);
  expect(reveal).not.toHaveBeenCalled();
});
