import { build, preview } from 'vite';
import { createRequire } from 'node:module';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { prepare } from './prepareExamples.mjs';
import { importVariables, themeCss } from '../../../packages/themes/src/generator.mjs';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || 'playwright');
const { theme, skipped } = importVariables(JSON.parse(readFileSync(process.argv[2], 'utf8')));
const css = themeCss(theme);
const entries = JSON.parse(readFileSync('tools/catalog/dist/catalog.json', 'utf8')).entries.filter(
  (e) => e.kind === 'component',
);
if (entries.length !== 70) throw Error('Refresh component catalog');
const requested = process.argv.slice(3);
const cases = requested.length ? entries.filter((e) => requested.includes(e.name)) : entries;
if (requested.length && cases.length !== requested.length)
  throw Error('Unknown or duplicate example');
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
console.log('Imported', Object.keys(theme.tokens).length, 'skipped', skipped.length);
try {
  await Promise.all(
    ['react', 'vue', 'angular'].map(async (fw) => {
      const parent = resolve('examples', fw);
      const dir = mkdtempSync(join(parent, '.catalog-theme-'));
      let server;
      try {
        prepare(dir, fw, cases);
        const config = {
          root: dir,
          logLevel: 'error',
          configFile: fw === 'vue' ? join(parent, 'vite.config.ts') : false,
          build: { minify: false },
        };
        await build(config);
        server = await preview({ ...config, preview: { host: '127.0.0.1', port: 0, open: false } });
        const url = 'http://127.0.0.1:' + server.httpServer.address().port + '/';
        const failures = [];
        const unchanged = [];
        const page = await browser.newPage({ reducedMotion: 'reduce' });
        page.on('pageerror', (e) => failures.push([page.url(), e.message]));
        for (const { name } of cases) {
          await page.goto(url + '?' + name);
          await page.waitForFunction(
            () =>
              document.querySelector('app-example').childElementCount ||
              document.querySelector('[role=dialog],[role=status],[role=alert]'),
            null,
            { timeout: 6000 },
          );
          if (['Drawer', 'Modal', 'CommandPalette'].includes(name)) {
            await page.locator('app-example button').first().click({ timeout: 6000 });
            await page.locator('[role=dialog],dialog[open]').first().waitFor({ timeout: 6000 });
          }
          const result = await page.evaluate(
            async ({ css, tokens }) => {
              const measure = () =>
                Array.from(document.body.querySelectorAll('*:not(app-example)'))
                  .filter((n) => n.getClientRects().length)
                  .map((n) => {
                    const s = getComputedStyle(n);
                    return [
                      s.backgroundColor,
                      s.color,
                      s.borderColor,
                      s.borderRadius,
                      s.padding,
                      s.font,
                      s.gap,
                      s.minHeight,
                      s.fill,
                      s.stroke,
                      s.boxShadow,
                      s.outline,
                      s.letterSpacing,
                      s.textDecoration,
                      s.backgroundImage,
                      s.width,
                      s.height,
                    ].join('|');
                  })
                  .join(';');
              await document.fonts.ready;
              const before = measure();
              const style = document.createElement('style');
              style.textContent = css;
              document.head.append(style);
              await new Promise((resolve) =>
                requestAnimationFrame(() => requestAnimationFrame(resolve)),
              );
              const root = getComputedStyle(document.documentElement);
              const missing = Object.keys(tokens).filter(
                (k) => !root.getPropertyValue('--dreadnought-' + k).trim(),
              );
              return {
                missing,
                changed: before !== measure(),
                overflow: document.documentElement.scrollWidth > innerWidth + 1,
              };
            },
            { css, tokens: theme.tokens },
          );
          if (!result.changed) unchanged.push(name);
          if (result.missing.length || result.overflow)
            failures.push([name, result.missing.slice(0, 4), result.overflow]);
        }
        await page.close();
        console.log(
          fw,
          cases.length,
          'rendered, changed styles',
          cases.length - unchanged.length,
          'unchanged',
          unchanged,
          'errors',
          failures.length,
          failures.slice(0, 5),
        );
        if (failures.length) process.exitCode = 1;
      } finally {
        await server?.close();
        rmSync(dir, { recursive: true, force: true });
      }
    }),
  );
} finally {
  await browser.close();
}
