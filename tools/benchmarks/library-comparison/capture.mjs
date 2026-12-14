import { control } from './composition.mjs';
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { jobs, root } from './pilot.mjs';
import { randomUUID } from 'node:crypto';
const require = createRequire(path.join(root, 'runtime/package.json'));
const { chromium } = require('playwright');
const browser = await chromium.launch();
const review = path.join(root, 'review');
fs.mkdirSync(review, { recursive: true });
try {
  for (const job of jobs) {
    const dir = path.join(root, 'runs', job.id);
    if (!fs.existsSync(path.join(dir, 'checks.json'))) continue;
    const checks = JSON.parse(fs.readFileSync(path.join(dir, 'checks.json')));
    if (checks.errors.length || checks.screens.length !== 2) continue;
    const keyfile = path.join(dir, 'review.json');
    if (fs.existsSync(keyfile)) continue;
    const key = randomUUID();
    const form = job.caseId.includes('form');
    for (const [width, height] of [
      [1920, 1080],
      [390, 844],
    ]) {
      const p = await browser.newPage({
        viewport: { width, height },
        offline: true,
        acceptDownloads: false,
      });
      await p.route('**/*', (r) =>
        r
          .request()
          .url()
          .startsWith(pathToFileURL(dir).href + '/')
          ? r.continue()
          : r.abort(),
      );
      const shot = async (label) => {
        await p.evaluate(() => document.fonts.ready);
        await p.waitForTimeout(600);
        await p.screenshot({
          path: path.join(review, key + '-' + width + label + '.png'),
          animations: 'disabled',
        });
      };
      await p.goto(pathToFileURL(path.join(dir, 'index.html')).href);
      const id = (name) => (form ? p.getByTestId(name) : control(p, name));
      if (form) {
        await shot('reset');
        await id('team').selectOption('dev');
        await id('project').selectOption('website');
        await id('code').fill('demo');
        await shot('website');
      } else {
        await id('row-1').waitFor();
        await shot('list');
        await id('add').click();
        await id('name').waitFor();
        await shot('dialog');
      }
      await p.close();
    }
    fs.writeFileSync(keyfile, JSON.stringify(key));
    console.log(key);
  }
} finally {
  await browser.close();
}
