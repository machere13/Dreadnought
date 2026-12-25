import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { fileURLToPath } from 'node:url';

import { writeFile } from 'node:fs/promises';
import { docsThemeKey } from './src/app/docsThemeKey.mjs';

const site = process.env.SITE_URL;
const docsTheme = {
  name: 'docs-theme',
  hooks: {
    'astro:config:setup': ({ injectScript }) => {
      injectScript('head-inline', `
        try {
          const preview = location.pathname.split('/').some(part => ['landing', 'concepts', 'design'].includes(part));
          if (!preview && localStorage.getItem('${docsThemeKey}') === 'light') {
            document.documentElement.dataset.dreadnoughtSurface = 'light';
          }
        } catch {}
      `);
    },
  },
};
const discovery = {
  name: 'docs-discovery',
  hooks: {
    'astro:build:done': async ({ dir, pages }) => {
      let robots = 'User-agent: *\nAllow: /\n';
      if (site) {
        const urls = pages.map(({ pathname }) => {
          const href = new URL(pathname || '/', site).href.replaceAll('&', '&amp;');
          return '<url><loc>' + href + '</loc></url>';
        });
        await writeFile(new URL('sitemap.xml', dir),
          '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          urls.join('\n') + '\n</urlset>\n');
        robots += 'Sitemap: ' + new URL('/sitemap.xml', site).href + '\n';
      }
      await writeFile(new URL('robots.txt', dir), robots);
    },
  },
};

export default defineConfig({
  site,
  integrations: [react(), docsTheme, discovery],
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
