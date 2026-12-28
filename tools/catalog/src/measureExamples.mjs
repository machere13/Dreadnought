import { build, preview } from 'vite';
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdtempSync, rmSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import { prepare } from './prepareExamples.mjs';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || 'playwright');
const catalog = JSON.parse(readFileSync('tools/catalog/dist/catalog.json', 'utf8'));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
function size(dir) {
  const files = readdirSync(dir, { recursive: true })
    .filter((x) => x.endsWith('.js'))
    .map((x) => readFileSync(join(dir, x)));
  assert.ok(files.length);
  return files.reduce((acc, f) => acc + gzipSync(f).length, 0);
}
try {
  for (const fw of ['react', 'vue', 'angular']) {
    const parent = resolve('examples', fw);
    const metrics = { gzip: {}, samples: [] };
    for (const name of ['Button', 'LineChart']) {
      const root = mkdtempSync(join(parent, '.catalog-size-'));
      try {
        prepare(root, fw, [catalog.entries.find((e) => e.kind === 'component' && e.name === name)]);
        await build({
          root,
          logLevel: 'error',
          configFile: fw === 'vue' ? join(parent, 'vite.config.ts') : false,
        });
        metrics.gzip[name] = size(join(root, 'dist'));
      } finally {
        rmSync(root, { recursive: true, force: true });
      }
    }
    metrics.gzip.app = size(join(parent, 'dist'));
    const server = await preview({
      root: parent,
      configFile: false,
      preview: { host: '127.0.0.1', port: 0 },
    });
    try {
      for (let i = 0; i < 5; i++) {
        const p = await browser.newPage({
          viewport: { width: 360, height: 480 },
          reducedMotion: 'reduce',
        });
        try {
          await p.goto('http://127.0.0.1:' + server.httpServer.address().port + '/#board');
          await p.getByRole('button', { name: 'Добавить задачу', exact: true }).press('Enter');
          await p.getByRole('dialog').waitFor();
          const action = await p.evaluate(() => performance.now());
          await p.keyboard.press('Escape');
          await p.getByRole('dialog').waitFor({ state: 'hidden' });
          await p.evaluate(() => document.fonts.ready);
          const scroll = await p.evaluate(async () => {
            const max = document.documentElement.scrollHeight - innerHeight;
            if (max <= 0) throw Error('Board does not scroll');
            const ticks = [];
            for (let n = 0; n <= 40; n++) {
              scrollTo(0, Math.round((max * n) / 40));
              ticks.push(await new Promise(requestAnimationFrame));
            }
            if (scrollY < max - 2) throw Error('Board scroll interrupted');
            return ticks.slice(1).map((t, j) => t - ticks[j]);
          });
          metrics.samples.push({ action, scroll });
        } finally {
          await p.close();
        }
      }
    } finally {
      await server.close();
    }
    writeFileSync(
      'tools/catalog/dist/performance-' + fw + '.json',
      JSON.stringify(metrics, null, 2),
    );
    console.log(
      fw,
      metrics.gzip,
      metrics.samples.map((s) => Math.round(s.action)),
    );
  }
} finally {
  await browser.close();
}
