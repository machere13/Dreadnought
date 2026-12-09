import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { TimelineAdapter } from '../../../src/unstyled.ts';

afterEach(cleanup);

const events = [
  { id: 'created', title: 'Заказ создан' },
  {
    id: 'paid',
    title: 'Заказ оплачен',
    timestamp: { dateTime: '2026-09-17T11:28:00+05:00', label: '17 сентября, 11:28' },
    description: <a href="/receipt">Чек</a>,
    marker: <span>Галочка</span>,
  },
];

it('preserves accessible timestamps and links when reversing the event order', () => {
  render(<TimelineAdapter items={events} reverse aria-label="История заказа" />);
  const list = screen.getByRole('list', { name: 'История заказа' });
  const [paid, created] = within(list).getAllByRole('listitem');
  expect(within(paid).getByText('Заказ оплачен')).toBeTruthy();
  expect(within(created).getByText('Заказ создан')).toBeTruthy();
  expect(paid.querySelector('time')?.dateTime).toBe(events[1].timestamp?.dateTime);
  expect(within(paid).getByRole('link', { name: 'Чек' })).toBeTruthy();
  expect(within(paid).getByText('Галочка').closest('[aria-hidden=true]')).toBeTruthy();
  expect(created.querySelector('time')).toBeNull();
  expect(events[0].id).toBe('created');
});

it('preserves input order by default and renders no list for an empty collection', () => {
  const { rerender } = render(<TimelineAdapter items={events} />);
  expect(screen.getAllByRole('listitem')[0].textContent).toBe('Заказ создан');
  rerender(<TimelineAdapter items={[]} />);
  expect(screen.queryByRole('list')).toBeNull();
});
