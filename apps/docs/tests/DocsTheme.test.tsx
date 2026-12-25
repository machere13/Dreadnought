import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { DocsThemeToggle } from '../src/app/DocsTheme.tsx';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  delete document.documentElement.dataset.dreadnoughtSurface;
});

it('reflects the restored theme and saves both choices', () => {
  const setItem = vi.fn();
  vi.stubGlobal('localStorage', { setItem });
  const root = document.documentElement;
  root.dataset.dreadnoughtSurface = 'light';
  render(<DocsThemeToggle />);
  const button = screen.getByRole('button', { name: 'Светлая тема', pressed: true });
  fireEvent.click(button);
  expect(root.dataset.dreadnoughtSurface).toBeUndefined();
  expect(button.getAttribute('aria-pressed')).toBe('false');
  expect(setItem).toHaveBeenLastCalledWith('dreadnought.docs.theme', 'dark');
  fireEvent.click(button);
  expect(root.dataset.dreadnoughtSurface).toBe('light');
  expect(setItem).toHaveBeenLastCalledWith('dreadnought.docs.theme', 'light');
});

it('allows switching when persistent storage is blocked', () => {
  vi.stubGlobal('localStorage', { setItem: () => { throw new DOMException('Blocked'); } });
  render(<DocsThemeToggle />);
  fireEvent.click(screen.getByRole('button', { name: 'Светлая тема', pressed: false }));
  expect(document.documentElement.dataset.dreadnoughtSurface).toBe('light');
});
