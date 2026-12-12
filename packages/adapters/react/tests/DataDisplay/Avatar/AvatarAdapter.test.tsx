import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { AvatarAdapter } from '../../../src/unstyled.ts';

afterEach(cleanup);

it('exposes the full name once and derives initials from the first and last words', () => {
  const view = render(<AvatarAdapter name=" Анна   Мария Волкова " />);
  expect(screen.getByRole('img', { name: 'Анна Мария Волкова' }).textContent).toBe('АВ');
  view.rerender(<AvatarAdapter name="Нина" decorative />);
  expect(screen.queryByRole('img')).toBeNull();
  expect(screen.getByText('Н').getAttribute('aria-hidden')).toBe('true');
});

it('retries a changed source after a failed image and handles an absent source', () => {
  const view = render(<AvatarAdapter name="Нина" src="broken.png" fallback="НБ" />);
  fireEvent.error(view.container.querySelector('img')!);
  expect(screen.getByText('НБ')).toBeTruthy();
  view.rerender(<AvatarAdapter name="Нина" src="next.png" />);
  expect(view.container.querySelector('img')?.getAttribute('src')).toBe('next.png');
  view.rerender(<AvatarAdapter name="Нина" src=" " />);
  expect(screen.getByText('Н')).toBeTruthy();
});

it('uses initials when the image failed before React attached its listeners', () => {
  const complete = vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(true);
  try {
    render(<AvatarAdapter name="Анна Волкова" src="missing.png" />);
    expect(screen.getByText('АВ')).toBeTruthy();
  } finally {
    complete.mockRestore();
  }
});
