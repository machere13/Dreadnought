import { defineConfig } from 'vitest/config';

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  test: {
    maxWorkers: 2,
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: [
      'packages/**/tests/**/*.test.{ts,tsx}',
      'apps/**/tests/**/*.test.{ts,tsx}',
      'tools/**/tests/**/*.test.{ts,tsx}',
      'examples/**/tests/**/*.test.{ts,tsx}',
    ],
  },
});
