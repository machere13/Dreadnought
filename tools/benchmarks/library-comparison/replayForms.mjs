import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { createHash, randomUUID } from 'node:crypto';
import { inspect } from './check.mjs';
import { batches, verifyBatch, root } from './pilot.mjs';

const { chromium } = createRequire(path.join(root, 'runtime/package.json'))('playwright');
const css = fs.readFileSync(
  new URL('../../../packages/themes/src/default/buttons-on-light.css', import.meta.url),
  'utf8',
);
const output = path.resolve(process.argv[2]);
const review = path.join(output, 'review');
fs.mkdirSync(review, { recursive: true });
const browser = await chromium.launch();
const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
async function replay(run, job) {
  const parent = path.join(run, 'runs', job.id);
  verifyBatch(parent, job, read(path.join(parent, 'usage.json')));
  const dir = path.join(run, 'runs', job.items[1].id);
  const previous = read(path.join(dir, 'checks.json'));
  if (previous.errors.length || previous.screens.length !== 2) throw Error('Unverified original');
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  const file = pathToFileURL(dir).href + '/';
  const key = randomUUID();
  if (!html.includes('<div id="root"')) throw Error('Missing host root');
  const record = {
    run: path.basename(run),
    job: job.id,
    key,
    css: hash(css),
    bundle: hash(fs.readFileSync(path.join(dir, 'out.js'))),
    screens: [],
    errors: [],
  };
  const start = performance.now();
  for (const [width, height] of [
    [1920, 1080],
    [390, 844],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      offline: true,
      permissions: [],
      acceptDownloads: false,
    });
    try {
      const page = await context.newPage();
      page.on('pageerror', (e) => record.errors.push(String(e)));
      page.on('console', (m) => {
        if (m.type() === 'error') record.errors.push(m.text());
      });
      await context.route('**/*', (route) => {
        const url = route.request().url();
        if (url === file + 'index.html')
          return route.fulfill({
            contentType: 'text/html',
            body: html.replace(
              '<div id="root"',
              '<style>' + css + '</style><div data-dreadnought-buttons="light" id="root"',
            ),
          });
        return url.startsWith(file) ? route.continue() : route.abort();
      });
      await page.goto(file + 'index.html', { timeout: 15000 });
      await inspect(page, true, path.join(output, key + '-checks-' + width));
      await page.reload({ timeout: 15000 });
      const shot = async (label) => {
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(600);
        await page.screenshot({
          path: path.join(output, key + '-' + width + label + '.png'),
          animations: 'disabled',
        });
      };
      await shot('reset');
      await page.getByTestId('team').selectOption('dev');
      await page.getByTestId('project').selectOption('website');
      await page.getByTestId('code').fill('demo');
      await shot('website');
      record.screens.push(width);
    } catch (e) {
      record.errors.push(String(e).split('\n')[0]);
    } finally {
      await context.close();
    }
  }
  record.ms = performance.now() - start;
  if (!record.errors.length)
    for (const suffix of ['1920reset', '1920website', '390reset', '390website']) {
      const name = key + '-' + suffix + '.png';
      fs.copyFileSync(path.join(output, name), path.join(review, name));
    }
  console.log(record.run, job.id, record.errors);
  fs.writeFileSync(path.join(output, key + '.json'), JSON.stringify(record));
}
try {
  for (const run of process.argv.slice(3)) for (const job of batches()) await replay(run, job);
} finally {
  await browser.close();
}
