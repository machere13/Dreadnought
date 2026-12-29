import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const errors = [];
const b = await chromium.launch();
try {
  const p = await b.newPage({ viewport: { width: 1366, height: 850 } });
  p.setDefaultTimeout(7500);
  p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(new URL('/theming/builder/', process.argv[2] ?? 'http://127.0.0.1:4513').href, {
    timeout: 100000,
  });
  const ready = () =>
    p.waitForSelector('astro-island:not([ssr])', { timeout: 45000, state: 'attached' });
  await ready();
  const click = (name) => p.getByRole('button', { name, exact: true }).first().click();
  const accent = () => p.locator('input[type=color]').first().inputValue();
  const checkLayout = async (n) => {
    await p.waitForTimeout(300);
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), n);
    if (n === 'light' || n === 'dash') {
      const bars = p.locator('[data-ui=bar-item]');
      assert.equal(await bars.count(), 7);
      assert.equal(
        await bars
          .first()
          .evaluate((el) => getComputedStyle(el).getPropertyValue('--bar-series-color').trim()),
        await accent(),
      );
      assert.ok(
        await bars.last().evaluate((el) => {
          const box = el.closest('svg').parentElement;
          return box.scrollWidth <= box.clientWidth;
        }),
      );
    }
  };
  await checkLayout('start');
  const slider = p.locator('input[type=range]').first();
  const box = await slider.boundingBox();
  await p.mouse.move(box.x + box.width * 0.25, box.y + box.height / 2);
  await p.mouse.down();
  await p.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2, { steps: 10 });
  await p.mouse.up();
  assert.notEqual(await slider.inputValue(), '14');
  await click('Отменить');
  assert.equal(await slider.inputValue(), '14');
  await click('Ирис');
  assert.equal(await accent(), '#b8a6ff');
  await click('Отменить');
  assert.equal(await accent(), '#91e7c2');
  await click('Повторить');
  await click('Светлая');
  assert.equal(await accent(), '#14634d');
  await click('Янтарь');
  await checkLayout('light');
  await p.getByLabel('Название темы').fill('Test');
  await click('Сохранить');
  await p.waitForTimeout(400);
  await p.reload();
  await ready();
  await p.waitForTimeout(300);
  assert.equal(await accent(), '#934609');
  await click('Графит');
  await click('Test');
  assert.equal(await accent(), '#934609');
  await click('Тёмная');
  assert.equal(await accent(), '#b8a6ff');
  await click('Таблица');
  await checkLayout('table');
  await click('Форма');
  await checkLayout('form');
  await click('Навигация');
  await checkLayout('nav');
  await p.setViewportSize({ width: 375, height: 815 });
  await checkLayout('mobile');
  await click('Дашборд');
  await checkLayout('dash');
  await p.setViewportSize({ width: 1366, height: 850 });
  const importVariables = () =>
    p.locator('#theme-json').setInputFiles(
      process.argv[3] ?? {
        name: 'variables.json',
        mimeType: 'application/json',
        buffer: Buffer.from(
          JSON.stringify({
            format: 'dreadnought-variables-v1',
            variables: [
              {
                id: 'one',
                name: 'colors/color-action-primary',
                type: 'COLOR',
                value: { r: 1, g: 1, b: 1, a: 1 },
              },
            ],
          }),
        ),
      },
    );
  await importVariables();
  await click('Применить');
  assert.equal(await accent(), '#ffffff');
  await click('Светлая');
  assert.equal(await accent(), '#934609');
  await importVariables();
  await click('Применить');
  assert.equal(await accent(), '#ffffff');
  await click('Отменить');
  assert.equal(await accent(), '#934609');
  const get = async (kind) => {
    const d = p.waitForEvent('download');
    await click('Скачать ' + kind);
    return await (await d).path();
  };
  const css = readFileSync(await get('CSS'), 'utf8');
  assert.ok(css.includes('#934609') && css.includes('#ffffff'));
  const json = await get('JSON');
  await click('Графит');
  await p.locator('#theme-json').setInputFiles(json);
  await click('Применить');
  assert.equal(await accent(), '#934609');
  const foreign = async (names, red = 1) => {
    const variables = names.map((name, i) => ({
      name,
      id: 'foreign/' + i,
      type: 'COLOR',
      value: { r: red, g: 0, b: 0 },
    }));
    await p
      .locator('#theme-json')
      .setInputFiles({
        name: 'foreign.json',
        mimeType: 'application/json',
        buffer: Buffer.from(JSON.stringify({ format: 'dreadnought-variables-v1', variables })),
      });
  };
  await foreign(['Brand/Primary', 'Colors/Primary', 'Unmapped']);
  const review = p.getByRole('region', { name: 'Сопоставление переменных' });
  await review.waitFor();
  assert.equal(await review.getByText('Токен занят').count(), 2);
  await review.getByRole('button', { name: 'Выбрать', exact: true }).first().click();
  await review.getByLabel('Токен для Unmapped').fill('color-status-info');
  await p.setViewportSize({ width: 375, height: 815 });
  await checkLayout('mapping');
  await click('Проверить изменения');
  await click('Применить');
  assert.equal(await accent(), '#ff0000');
  await foreign(['Renamed', 'Colors/Primary', 'Renamed secondary'], 0);
  await review.waitFor();
  assert.equal(await review.getByText(/По ID/).count(), 2);
  await click('Проверить изменения');
  await click('Применить');
  assert.equal(await accent(), '#000000');
  assert.deepEqual(errors, []);
  console.log('Theme Builder PASS');
} finally {
  await b.close();
}
