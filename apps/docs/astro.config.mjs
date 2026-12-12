import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  integrations: [react()],
  vite: {
    resolve: {
      alias: {
        '@dreadnought/ui/react': fileURLToPath(
          new URL('../../packages/ui/src/adapters/react/index.ts', import.meta.url),
        ),
      },
    },
    cacheDir: process.env.NODE_ENV === 'production'
      ? 'node_modules/.vite-production'
      : 'node_modules/.vite-development',
  },
});
