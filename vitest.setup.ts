import { expect } from 'vitest';

if (typeof document !== 'undefined' && expect.getState().testPath?.endsWith('.tsx')) {
  const { screen, within } = await import('@testing-library/react/pure');
  Object.assign(screen, within(document.body));
}
