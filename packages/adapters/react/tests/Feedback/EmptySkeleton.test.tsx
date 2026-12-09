import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { EmptyAdapter, SkeletonAdapter } from '../../src/unstyled.ts';

afterEach(cleanup);

it('announces the empty message and keeps the action outside the live region', () => {
  const { rerender } = render(
    <EmptyAdapter reason="no-results" announce action={<button>Сбросить фильтры</button>} />,
  );
  const status = screen.getByRole('status');
  expect(within(status).getByText('Ничего не найдено')).toBeTruthy();
  expect(within(status).queryByRole('button')).toBeNull();
  expect(screen.getByRole('button', { name: 'Сбросить фильтры' })).toBeTruthy();

  rerender(<EmptyAdapter title="Нет участников" icon={<svg />} />);
  expect(screen.queryByRole('status')).toBeNull();
  expect(screen.getByText('Нет участников')).toBeTruthy();
  expect(document.querySelector('[data-slot="icon"]')?.getAttribute('aria-hidden')).toBe('true');
});

it('announces loading once and hides repeated placeholder shapes from assistive technology', () => {
  const { container, rerender } = render(
    <SkeletonAdapter
      count={3}
      label="Загрузка участников"
      variant="block"
      width="70%"
      height={20}
    />,
  );
  expect(screen.getByRole('status').textContent).toBe('Загрузка участников');
  const shapes = Array.from(container.querySelectorAll<HTMLElement>('[data-slot="shape"]'));
  expect(shapes).toHaveLength(3);
  for (const shape of shapes) {
    expect(shape.getAttribute('aria-hidden')).toBe('true');
    expect(shape.style.inlineSize).toBe('70%');
    expect(shape.style.blockSize).toBe('20px');
  }

  rerender(<SkeletonAdapter count={Infinity} />);
  expect(screen.queryByRole('status')).toBeNull();
  expect(container.querySelectorAll('[data-slot="shape"]')).toHaveLength(1);
});
