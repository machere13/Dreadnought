import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { jobs, root } from './pilot.mjs';
import { dependent, filtered, control, participantRows } from './composition.mjs';
import { fingerprint } from './audit.mjs';

assert(dependent || filtered);
const { chromium } = createRequire(path.join(root, 'runtime/package.json'))('playwright');

async function cascade(page) {
  const field = (name) => page.getByTestId(name);
  await field('team').selectOption('dev');
  await field('project').selectOption('website');
  await field('code').fill('keep');
  await field('comment').fill('note');
  await field('url').fill('https://example.org');
  await field('consent').check();
  await field('team').selectOption('design');
  assert.equal(await field('project').inputValue(), '');
  await field('url').waitFor({ state: 'hidden' });
  await field('consent').waitFor({ state: 'hidden' });
  await field('team').selectOption('dev');
  await field('project').selectOption('website');
  assert.equal(await field('url').inputValue(), '');
  assert.equal(await field('consent').isChecked(), false);
  assert.equal(await field('code').inputValue(), 'keep');
  assert.equal(await field('comment').inputValue(), 'note');
}

async function choices(page) {
  const city = page.getByRole('combobox', { name: 'Город', exact: true });
  const options = async () => {
    if (await city.evaluate((el) => el.tagName === 'SELECT')) {
      return city.locator('option').allTextContents();
    }
    await city.click();
    const list = page.getByRole('option');
    await list.first().waitFor();
    const labels = await list.allTextContents();
    await page.keyboard.press('Escape');
    return labels;
  };
  const names = async () =>
    (await options())
      .map((text) => text.trim())
      .filter((text) => text && !/^Все( города)?$/i.test(text))
      .sort();
  await control(page, 'row-1').waitFor();
  await control(page, 'search').fill('Анна');
  await control(page, 'row-2').waitFor({ state: 'hidden' });
  assert.deepEqual(await names(), ['Казань', 'Москва']);
  await control(page, 'search').fill('');
  const row = participantRows(page).filter({ hasText: 'mark@example.com' });
  await row.getByRole('button', { name: /^Удалить/ }).click();
  await control(page, 'confirm').click();
  await row.waitFor({ state: 'hidden' });
  assert.deepEqual(await names(), ['Москва']);
}

const browser = await chromium.launch();
try {
  for (const job of jobs) {
    const dir = path.join(root, 'runs', job.id);
    const report = JSON.parse(fs.readFileSync(path.join(dir, 'checks.json'), 'utf8'));
    assert.equal(report.digest, fingerprint(dir));
    if (report.errors.length) continue;
    const result = { digest: report.digest, errors: [], screens: [] };
    for (const [width, height] of [
      [1920, 1080],
      [390, 844],
    ]) {
      const page = await browser.newPage({
        viewport: { width, height },
        offline: true,
        acceptDownloads: false,
      });
      page.setDefaultTimeout(3000);
      await page.route('**/*', (route) =>
        route
          .request()
          .url()
          .startsWith(pathToFileURL(dir).href + '/')
          ? route.continue()
          : route.abort(),
      );
      try {
        await page.goto(pathToFileURL(path.join(dir, 'index.html')).href, { timeout: 15000 });
        if (dependent) await cascade(page);
        else await choices(page);
        result.screens.push(width);
      } catch (error) {
        result.errors.push(width + ': ' + error.message.slice(0, 320));
      } finally {
        await page.close();
      }
    }
    fs.writeFileSync(path.join(dir, 'feature-checks.json'), JSON.stringify(result));
    console.log(job.id, result.screens, result.errors[0] ?? '');
  }
} finally {
  await browser.close();
}
