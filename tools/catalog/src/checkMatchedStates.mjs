import { build, preview } from 'vite';
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdtempSync, rmSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { prepare } from './prepareExamples.mjs';
import { matrix, renderStates } from './matchedStates.mjs';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || 'playwright');
const entries = JSON.parse(readFileSync('tools/catalog/dist/catalog.json', 'utf8')).entries;
const cases = Object.entries(matrix(entries)).map(([name, states]) => ({ name, states }));
const subset = process.env.PARITY_CASES?.split(',');
if (!subset) {
  const tested = new Set(cases.filter((c) => c.states.length > 0).map((c) => c.name));
  const missing = entries
    .filter((e) => e.kind === 'component' && !tested.has(e.name))
    .map((e) => e.name);
  assert.deepEqual(missing, [], 'Missing component samples: ' + missing.join(', '));
}
const browserDefaults = process.argv.includes('--browser-defaults');
const output = resolve('tools/catalog/dist/states', browserDefaults ? 'default-renderer' : '.');
mkdirSync(output, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: browserDefaults ? [] : ['--disable-gpu-rasterization', '--disable-partial-raster'],
});
function afterPaint(page) {
  return page.evaluate(
    () =>
      new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
  );
}
async function verify(page, name, states, fw) {
  const settle = () => afterPaint(page);
  async function tap(target) {
    await target.scrollIntoViewIfNeeded();
    const { x, y, width, height } = await target.boundingBox();
    const cdp = await page.context().newCDPSession(page);
    try {
      await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true });
      await target.evaluate((el) =>
        el.addEventListener('click', () => (el.dataset.tapped = 'true'), { once: true }),
      );
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchStart',
        touchPoints: [{ x: x + width / 2, y: y + height / 2 }],
      });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await page.waitForFunction(
        (el) => el.dataset.tapped === 'true',
        await target.elementHandle(),
        { timeout: 1500 },
      );
      await settle();
    } finally {
      await cdp.detach();
    }
  }
  const sections = page.locator('section[data-case]');
  if (name === 'Gauge') {
    for (const [index, state] of states.entries()) {
      const gauge = sections.nth(index);
      const pointer = gauge.locator('[data-ui=gauge-needle] line');
      assert.equal(await pointer.count(), state.value === null ? 0 : 1);
      const meter = gauge.getByRole('img').first();
      assert.equal(await meter.evaluate((el) => el.tabIndex), state.value === null ? -1 : 0);
      if (state.value === 0 || state.value === 100) {
        assert.equal(
          Math.sign(Number(await pointer.getAttribute('x2'))),
          state.value === 0 ? -1 : 1,
        );
        assert.match(
          await gauge.locator('[aria-current=true]').innerText(),
          state.value === 0 ? /Норма/ : /Пик/,
        );
      }
    }
  }
  if (name === 'Cascader') {
    const trigger = sections.first().locator('[data-slot=trigger]');
    const option = (name) => page.getByRole('option', { name, exact: true });
    await trigger.press('ArrowDown');
    await option('Россия').waitFor({ timeout: 2000 });
    assert.ok(await option('Недоступно').isDisabled());
    await option('Россия').press('ArrowRight');
    await option('Пермь').waitFor({ timeout: 2000 });
    assert.ok(await option('Москва').isDisabled());
    await option('Пермь').press('ArrowLeft');
    assert.ok(await option('Россия').evaluate((el) => el === document.activeElement));
    await option('Россия').press('ArrowDown');
    assert.ok(await option('Казахстан').evaluate((el) => el === document.activeElement));
    await page.keyboard.press('Enter');
    await option('Алматы').click();
    await page.getByRole('listbox').first().waitFor({ state: 'hidden', timeout: 2000 });
    assert.match(await trigger.innerText(), /Казахстан \/ Алматы/);
    await trigger.click();
    await option('Россия').click();
    await option('Пермь').press('Escape');
    await page.getByRole('listbox').first().waitFor({ state: 'hidden', timeout: 2000 });
    assert.match(await trigger.innerText(), /Казахстан \/ Алматы/);
    await sections.first().locator('[data-slot=clear]').click();
    assert.match(await trigger.innerText(), /Выберите значение/);
    await sections.last().locator('[data-slot=trigger]').click();
    await page.getByText('Нет вариантов', { exact: true }).waitFor({ timeout: 1800 });
    await page.keyboard.press('Escape');
  }
  if (name === 'CandlestickChart' || name === 'WaterfallChart') {
    const candle = name === 'CandlestickChart',
      sample = sections.nth(1);
    const marks = sample.locator(
      candle ? '[data-ui=candlestick-candle]' : '[data-ui=waterfall-step]',
    );
    const row = sample.locator('tbody tr');
    assert.equal(await marks.count(), 2);
    assert.equal(await row.count(), 2);
    if (candle) {
      assert.equal(await sample.locator('[data-ui=candlestick-doji]').count(), 1);
      assert.deepEqual(await row.last().locator('td').allTextContents(), [
        '99',
        '140',
        '80',
        '99',
        'Без изменений',
      ]);
    } else {
      assert.equal(await sample.locator('[data-ui=waterfall-connector]').count(), 1);
      assert.deepEqual(await row.last().locator('td').allTextContents(), [
        'Изменение',
        '−25',
        '100',
        '75',
      ]);
    }
    await marks.first().press('ArrowRight');
    assert.ok(await marks.last().evaluate((el) => el === document.activeElement));
    await marks.last().press('Home');
    assert.ok(await marks.first().evaluate((el) => el === document.activeElement));
    await page.keyboard.press('Escape');
    await sample.getByRole('button', { name: 'Следующая страница данных' }).click();
    assert.equal(await marks.count(), 1);
    assert.equal(await row.count(), 1);
    assert.equal(await row.first().locator('th').innerText(), candle ? 'Ср' : 'Итог');
    if (!candle) assert.equal(await row.first().locator('td').last().innerText(), '75');
    await sample.getByRole('button', { name: 'Предыдущая страница данных' }).click();
    assert.equal(await marks.count(), 2);
    assert.match(await sections.last().innerText(), /Нет данных/);
  }
  if (name === 'BoxPlot') {
    const sample = sections.nth(1);
    const marks = sample.locator('[data-ui=box-plot-group]');
    assert.equal(await marks.count(), 2);
    assert.equal(await sample.locator('tbody tr').count(), 3);
    assert.equal(await marks.first().locator('circle').count(), 1);
    assert.equal(await sample.locator('tbody tr').first().locator('td').last().innerText(), '30');
    assert.equal(await sample.locator('tbody tr').first().locator('td').nth(4).innerText(), '4.5');
    assert.equal(
      await sample.locator('tbody tr').last().locator('td').getAttribute('colspan'),
      '9',
    );
    await marks.first().press('ArrowDown');
    assert.ok(await marks.last().evaluate((el) => el === document.activeElement));
    await marks.last().press('ArrowUp');
    assert.ok(await marks.first().evaluate((el) => el === document.activeElement));
    await page.keyboard.press('Escape');
  }
  if (name === 'RadarChart') {
    const sample = sections.last(),
      buttons = sample.getByRole('button'),
      points = sample.locator('[data-ui=radar-point]');
    assert.equal(await points.count(), 6);
    assert.equal(await points.last().getAttribute('aria-label'), 'БД, Резерв: 90');
    await buttons.first().click();
    assert.equal(await points.count(), 3);
    assert.equal(await buttons.first().getAttribute('aria-pressed'), 'false');
    assert.equal(await sample.locator('tbody tr').count(), 3);
    await buttons.last().click();
    assert.equal(await points.count(), 0);
    await buttons.last().click();
    await buttons.first().click();
    await page.setViewportSize({ width: 320, height: 720 });
    await sample.locator('[data-ui=radar-axis-key]').waitFor({ timeout: 2000 });
    assert.equal(await sample.locator('li').count(), 3);
    const boxes = await sample
      .locator('[data-ui=radar-axis-label]')
      .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().toJSON()));
    assert.equal(boxes.length, 3);
    for (const [i, a] of boxes.entries())
      for (const b of boxes.slice(i + 1))
        assert.ok(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top);
    await page.setViewportSize({ width: 1440, height: 720 });
    await sample.locator('[data-ui=radar-axis-key]').waitFor({ state: 'hidden', timeout: 2000 });
  }
  if (name === 'Sankey') {
    const sample = sections.nth(1);
    const marks = sample.locator('[data-ui=sankey-item]');
    assert.equal(await marks.count(), 5);
    assert.equal(await marks.last().getAttribute('aria-label'), 'Сайт → Заказ: 21');
    const sizes = await marks.evaluateAll((els) =>
      els.map((el) => el.getBoundingClientRect().height),
    );
    assert.ok(sizes[0] > sizes[2] && sizes[2] > 0);
    assert.deepEqual(await sample.locator('tbody tr').last().locator('td').allTextContents(), [
      'Заказ',
      '21',
    ]);
    await marks.first().press('ArrowRight');
    assert.ok(await marks.nth(1).evaluate((el) => el === document.activeElement));
    await sample.locator('[data-connected=true]').first().waitFor({ timeout: 1800 });
    assert.equal(await sample.locator('[data-connected=true]').count(), 5);
    await page.keyboard.press('Escape');
    await sample
      .locator('[data-connected=true]')
      .first()
      .waitFor({ state: 'hidden', timeout: 1800 });
    assert.match(await sections.last().innerText(), /Нет данных/);
  }
  if (name === 'Treemap') {
    const sample = sections.first(),
      location = sample.locator('[data-ui=treemap-location]'),
      rows = sample.locator('table:has(caption) tbody tr'),
      group = sample.locator('[data-ui=treemap-plot] button[data-group=true]');
    assert.equal(await location.innerText(), 'Все файлы: 28');
    assert.equal(await rows.count(), 2);
    assert.equal(await rows.first().locator('td').nth(1).innerText(), '85.7%');
    await group.press('Enter');
    assert.equal(await location.innerText(), 'Медиа: 24');
    assert.equal(await rows.count(), 1);
    assert.equal(await rows.first().locator('th').innerText(), 'Музыка');
    assert.equal(await rows.first().locator('td').nth(1).innerText(), '100%');
    await sample.getByRole('button', { name: 'Все файлы' }).click();
    assert.ok(await group.evaluate((el) => el === document.activeElement));
    await rows.first().getByRole('button').click();
    assert.equal(await location.innerText(), 'Медиа: 24');
    assert.match(await sections.last().innerText(), /Нет положительных значений/);
  }
  if (name === 'FloatingPanel') {
    const panel = page.locator('[data-ui=floating-panel]'),
      toggle = page.getByRole('button', { name: 'Открыть' });
    assert.match(await panel.innerText(), /Уточнить сроки/);
    await panel.getByRole('button', { name: 'Закрыть' }).click();
    await settle();
    assert.ok(await panel.isHidden());
    await toggle.press('Enter');
    await settle();
    assert.ok(await panel.isVisible());
    await page.keyboard.press('Escape');
    await settle();
    assert.ok(await toggle.evaluate((el) => document.activeElement === el), 'focus return');
    await toggle.click();
    await settle();
    const handle = panel.locator('h2');
    if (fw !== 'react') {
      const orig = await panel.boundingBox();
      await handle.press('ArrowLeft');
      await settle();
      const moved = await panel.boundingBox();
      assert.ok(Math.abs(orig.x - moved.x - 12) < 1);
      await handle.press('Shift+ArrowLeft');
      assert.ok((await panel.boundingBox()).width < moved.width);
      const h = await handle.boundingBox();
      await page.mouse.move(h.x + 10, h.y + 10);
      await page.mouse.down();
      await page.mouse.move(0, 0, { steps: 5 });
      await page.mouse.up();
      await settle();
      const rect = await panel.boundingBox();
      assert.equal(rect.x, 0);
      assert.equal(rect.y, 0);
      assert.ok(await handle.evaluate((el) => !el.hasPointerCapture(1)));
    }
  }
  if (name === 'MarkdownEditor') {
    const sample = sections.first(),
      input = sample.getByRole('textbox');
    await input.selectText();
    await input.press('Control+b');
    assert.equal(await input.inputValue(), '**План**');
    await sample.getByRole('button', { name: 'Отменить', exact: true }).click();
    assert.equal(await input.inputValue(), 'План');
    await sample.getByRole('button', { name: 'Повторить', exact: true }).click();
    await sample.getByRole('button', { name: 'Предпросмотр', exact: true }).click();
    assert.equal(await sample.locator('strong').innerText(), 'План');
    assert.ok(await input.isHidden());
    assert.ok(await sections.nth(3).getByRole('textbox').isDisabled());
    assert.equal(await sections.nth(4).getByRole('toolbar').count(), 0);
    assert.ok(await sections.nth(5).getByRole('button', { name: 'Жирный' }).isDisabled());
  }
  if (name === 'Upload') {
    const sample = sections.first(),
      zone = sample.locator('[data-slot=dropzone]');
    const row = sample.locator('[data-slot=item]');
    const drop = async (name) =>
      zone.evaluate((element, name) => {
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(new File(['file'], name, { type: 'application/pdf' }));
        element.dispatchEvent(
          new DragEvent('dragenter', { dataTransfer, bubbles: true, cancelable: true }),
        );
        element.dispatchEvent(
          new DragEvent('drop', { dataTransfer, bubbles: true, cancelable: true }),
        );
      }, name);
    const step = async (kind) => sample.locator('[data-action=' + kind + '] button').click();
    const state = async (status) =>
      sample.locator('[data-state=' + status + ']').waitFor({ state: 'visible' });
    assert.ok(await sections.nth(1).getByRole('button').isDisabled());
    await drop('bad.txt');
    assert.equal(await row.count(), 0);
    assert.match(await sample.innerText(), /bad.txt/);
    await drop('report.pdf');
    await state('uploading');
    await step('cancel');
    await state('canceled');
    assert.equal(await page.locator('body').getAttribute('data-aborted'), '1');
    await step('retry');
    await state('error');
    await step('retry');
    await state('success');
    await step('remove');
    await settle();
    assert.equal(await row.count(), 0);
    const chooser = page.waitForEvent('filechooser', { timeout: 3500 });
    await sample.getByRole('button', { name: 'Выбрать файл' }).click();
    await (
      await chooser
    ).setFiles({ name: 'pick.pdf', mimeType: 'application/pdf', buffer: Buffer.from('test') });
    await state('uploading');
    await step('remove');
    await settle();
    assert.equal(await page.locator('body').getAttribute('data-aborted'), '4');
    assert.equal(await row.count(), 0);
  }
  if (name === 'DatePicker') {
    const field = sections.nth(1).getByRole('textbox');
    await field.press('Alt+ArrowDown');
    const calendar = page.getByRole('dialog');
    await calendar.waitFor({ state: 'visible' });
    await settle();
    await page.keyboard.press('ArrowRight');
    await settle();
    await page.keyboard.press('Enter');
    await settle();
    assert.equal(await field.inputValue(), '2024-02-29', 'leap day');
    await field.fill('2024-03-01');
    await field.press('Enter');
    await settle();
    assert.equal(await field.getAttribute('aria-invalid'), 'true');
    await field.press('Escape');
    assert.equal(await field.inputValue(), '2024-02-29');
    const range = sections.nth(2).getByRole('textbox');
    assert.equal(await range.nth(1).inputValue(), '2024-02-29');
    await range.first().fill('2024-02-12');
    await range.first().press('Enter');
    await range.last().fill('2024-02-16');
    await range.last().press('Enter');
    await range.last().press('Escape');
    assert.equal(await range.first().inputValue(), '2024-02-12');
    assert.equal(await range.last().inputValue(), '2024-02-16');
  }
  if (name === 'TimePicker') {
    const field = sections.first().getByRole('textbox');
    await field.fill('00:00');
    await field.press('Enter');
    await field.press('Alt+ArrowDown');
    const panel = page.getByRole('dialog');
    await panel.waitFor({ state: 'visible' });
    const cols = panel.getByRole('listbox'),
      hours = cols.first().getByRole('option');
    assert.equal(await cols.nth(1).getByRole('option').count(), 4);
    assert.ok(await hours.nth(2).isDisabled());
    await hours.nth(1).click();
    await cols.nth(1).getByRole('option').nth(2).click();
    assert.equal(await field.inputValue(), '01:30');
    await page.keyboard.press('Escape');
    await settle();
    assert.equal(await field.inputValue(), '00:00', 'cancel');
    await field.press('Alt+ArrowDown');
    await hours.nth(3).click();
    await cols.nth(1).getByRole('option').nth(1).click();
    await panel.getByRole('button', { name: /Confirm time|Подтвердить время/ }).click();
    assert.equal(await field.inputValue(), '03:15');
    await sections
      .first()
      .getByRole('button', { name: /Clear time|Очистить/ })
      .click();
    assert.equal(await field.inputValue(), '');
    assert.equal(await sections.nth(2).getByRole('textbox').inputValue(), '17:05:45');
  }
  if (name === 'TreeSelect') {
    const first = sections.first(),
      input = first.getByRole('combobox');
    await input.click();
    await input.fill('Пер');
    const result = page.getByRole('treeitem').filter({ hasText: 'Пермь' }).last();
    await result.click();
    await settle();
    assert.equal(await input.inputValue(), 'Пермь', 'search result');
    await first.getByRole('button', { name: 'Очистить выбор' }).click();
    assert.equal(await input.inputValue(), '');
    await input.click();
    const branch = page.getByRole('treeitem').first();
    await page
      .locator('[role=tree][tabindex="0"]:visible, [role=treeitem][tabindex="0"]:visible')
      .first()
      .focus();
    await page.keyboard.press('ArrowRight');
    await settle();
    assert.equal(await branch.getAttribute('aria-expanded'), 'true', 'expand');
    await page.keyboard.press('Escape');
    await input.click();
    await settle();
    assert.equal(await branch.getAttribute('aria-expanded'), 'true', 'preserve branch');
    await page.keyboard.press('Escape');
    const multiple = sections.nth(2);
    await multiple.getByRole('button', { name: 'Удалить Россия' }).click();
    await settle();
    assert.equal(await multiple.getByRole('button', { name: 'Удалить Россия' }).count(), 0);
    assert.equal(await multiple.getByRole('button', { name: 'Удалить Казахстан' }).count(), 1);
    assert.ok(await sections.nth(3).getByRole('combobox').isDisabled());
    assert.equal(await sections.nth(4).getByRole('combobox').getAttribute('aria-invalid'), 'true');
  }
  if (name === 'Select') {
    const box = (i) => sections.nth(i).getByRole('combobox');
    const active = (field) =>
      field.evaluate(
        (el) => document.getElementById(el.getAttribute('aria-activedescendant'))?.textContent,
      );
    const input = box(0);
    await input.press('ArrowDown');
    assert.match(await active(input), /Пермь/);
    await input.press('ArrowDown');
    assert.match(await active(input), /Омск/);
    await input.fill('Пер');
    assert.equal(await page.getByRole('option').count(), 1);
    await input.evaluate((el) =>
      el.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true }),
      ),
    );
    assert.equal(await input.getAttribute('aria-expanded'), 'true');
    await input.press('Enter');
    assert.equal(await input.inputValue(), 'Пермь');
    await sections.first().getByRole('button', { name: 'Очистить выбор' }).click();
    assert.equal(await input.inputValue(), '');
    await input.press('Escape');
    await sections.nth(1).getByRole('button', { name: 'Удалить Пермь' }).click();
    assert.match(await sections.nth(1).innerText(), /Омск/);
    await box(1).press('Backspace');
    assert.doesNotMatch(await sections.nth(1).innerText(), /Омск/);
    assert.ok(await box(2).isDisabled());
    for (const [i, text] of [
      [3, 'Нет вариантов'],
      [4, 'Загрузка…'],
    ]) {
      await box(i).press('ArrowDown');
      assert.equal(await page.getByRole('status').first().innerText(), text);
      await box(i).press('Escape');
    }
    await box(5).press('ArrowDown');
    await box(5).press('End');
    assert.match(await active(box(5)), /Город 79/);
    assert.ok((await page.getByRole('option').count()) < 80);
    await box(5).press('Enter');
    assert.equal(await box(5).inputValue(), 'Город 79');
  }
  if (name === 'Form' || name === 'FormView') {
    const sample = sections.first(),
      input = sample.locator('[name=name]'),
      submit = sample.locator('[type=submit]');
    const payload = () => page.evaluate(() => JSON.parse(document.body.dataset.values || 'null'));
    await submit.click();
    await settle();
    assert.equal(await payload(), null);
    if (name === 'Form') assert.ok(await input.evaluate((el) => document.activeElement === el));
    else assert.match(await sample.getByRole('alert').innerText(), /Имя/);
    await input.fill('Ира');
    if (name === 'FormView') {
      const type = sample.locator('select'),
        note = sample.locator('[name=note]');
      await type.selectOption('A');
      await note.fill('Первая');
      await type.selectOption('B');
      assert.ok(await note.isHidden());
      await type.selectOption('A');
      assert.equal(await note.inputValue(), '');
      await type.selectOption('B');
    }
    await submit.click();
    await settle();
    assert.deepEqual(
      await payload(),
      name === 'Form' ? { name: 'Ира' } : { name: 'Ира', kind: 'B' },
    );
    await sample.getByText('Сбросить').click();
    await settle();
    assert.equal(await input.inputValue(), '');
    await input.fill('Марк');
    await submit.click();
    await settle();
    assert.equal((await payload()).name, 'Марк');
    if (name === 'FormView') {
      const second = sections.last();
      await second.locator('textarea').fill('Тест');
      await second.getByRole('checkbox').check();
      await second.locator('[type=submit]').click();
      await settle();
      assert.deepEqual(await payload(), { text: 'Тест', accept: true });
    }
  }
  if (name === 'FilterBar') {
    const first = sections.first(),
      search = first.getByRole('searchbox'),
      combo = first.getByRole('combobox'),
      reset = first.getByRole('button', { name: 'Сбросить' });
    assert.ok(await reset.isDisabled());
    await search.fill('Ира');
    await combo.press('ArrowDown');
    await combo.press('Enter');
    await settle();
    const chip = first.getByRole('button', { name: /Снять: Тип:/ });
    await chip.click();
    assert.equal(await search.inputValue(), 'Ира');
    await first.getByRole('button', { name: 'Очистить поиск' }).click();
    await settle();
    assert.ok(await reset.isDisabled());
    await sections.nth(1).getByText('Сбросить').click();
    await settle();
    assert.equal(await sections.nth(1).getByRole('searchbox').inputValue(), '');
    assert.ok(await sections.last().getByRole('searchbox').isDisabled());
  }
  if (name === 'DataGrid') {
    const sample = sections.first(),
      rows = sample.locator('tbody tr'),
      search = sample.getByRole('searchbox');
    assert.equal(await rows.count(), 2);
    await sample.getByRole('button', { name: 'Следующая страница' }).click();
    await settle();
    assert.match(await rows.first().innerText(), /Казань/);
    await search.fill('Москва');
    await settle();
    assert.match(await rows.first().innerText(), /Москва/);
    await search.fill('');
    await sample.getByRole('button', { name: 'Сортировать Город' }).click();
    await settle();
    assert.match(await rows.first().innerText(), /Казань/);
    const combo = sample.getByRole('combobox');
    await combo.press('ArrowDown');
    await combo.press('Enter');
    await settle();
    assert.equal(await rows.count(), 2);
    assert.doesNotMatch(await sample.locator('tbody').innerText(), /Москва/);
    await sample.getByText('Сбросить').click();
    await settle();
    assert.match(await rows.first().innerText(), /Казань/);
  }
  if (name === 'CrudView') {
    const sample = sections.first(),
      dialog = page.getByRole('dialog'),
      add = sample.getByRole('button', { name: 'Добавить' });
    const submit = dialog.locator('[type=submit]'),
      field = dialog.locator('[name=name]');
    await add.click();
    await field.fill('Ошибка');
    await submit.click();
    await settle();
    assert.match(await dialog.getByRole('alert').innerText(), /Не удалось сохранить/);
    await field.fill('Казань');
    await dialog.locator('[name=kind]').fill('A');
    await submit.click();
    await settle();
    await sample.getByRole('button', { name: 'Следующая страница' }).click();
    await settle();
    const edit = sample.getByRole('button', { name: 'Изменить Казань' });
    await edit.click();
    await field.fill('Черновик');
    await dialog.getByText('Отмена').click();
    await settle();
    await edit.click();
    assert.equal(await field.inputValue(), 'Казань');
    await field.fill('Уфа');
    await submit.click();
    await settle();
    const trigger = sample.getByRole('button', { name: 'Действия: Уфа' });
    await trigger.click();
    await page.getByRole('menuitem', { name: 'Удалить' }).click();
    await submit.click();
    await settle();
    assert.equal(await sample.locator('tbody tr').count(), 2);
    assert.ok(await trigger.isHidden());
    assert.match(await sample.locator('tbody').innerText(), /Пермь/);
  }
  if (name === 'Table') {
    const sample = sections.first(),
      rows = sample.locator('tbody tr');
    const sort = sample.getByRole('button', { name: 'Сортировать Город' });
    assert.equal(await rows.first().locator('td').first().innerText(), 'Пермь');
    await sort.click();
    assert.equal(await rows.first().locator('td').first().innerText(), 'Москва');
    await sort.click();
    assert.equal(await rows.first().locator('td').first().innerText(), 'Пермь');
    assert.equal(await sections.nth(1).locator('tbody').innerText(), 'Нет данных');
    const boxes = sections.nth(2).getByRole('checkbox');
    assert.equal(await boxes.count(), 3);
    assert.ok(await boxes.first().evaluate((input) => input.indeterminate));
    await boxes.first().press('Space');
    assert.ok(await boxes.nth(1).isChecked());
    assert.ok(await boxes.last().isChecked());
    const radios = sections.last().getByRole('radio');
    await radios.first().press('Space');
    await radios.last().press('Space');
    assert.ok(!(await radios.first().isChecked()) && (await radios.last().isChecked()));
    await page.setViewportSize({ width: 320, height: 720 });
    const starts = await sections.evaluateAll((nodes) =>
      nodes
        .slice(0, 2)
        .map((node) =>
          Array.from(node.querySelectorAll('thead th'), (cell) => cell.getBoundingClientRect().x),
        ),
    );
    assert.deepEqual(starts[0], starts[1]);
    const scroller = sample.locator('[data-slot=scroll-container]');
    assert.ok(
      await scroller.evaluate((el) => {
        el.scrollLeft = 80;
        return el.scrollLeft > 0;
      }),
    );
    await page.setViewportSize({ width: 1440, height: 720 });
  }
  if (name === 'Heatmap') {
    const grid = sections.nth(1),
      marks = grid.locator('[data-ui=heatmap-cell]');
    assert.equal(await marks.count(), 4);
    assert.equal(await marks.first().innerText(), '0');
    assert.equal(await marks.nth(2).getAttribute('aria-label'), 'БД, Пн: Пропуск');
    assert.equal(await marks.nth(2).innerText(), '—');
    assert.equal(await grid.locator('tbody tr').count(), 4);
    assert.equal(await grid.locator('tbody tr').nth(2).locator('td').last().innerText(), 'Пропуск');
    assert.equal(await sections.last().locator('[data-constant=true]').count(), 1);
    assert.equal(await sections.last().locator('[data-ui=heatmap-cell]').first().innerText(), '');
    assert.match(await sections.nth(2).innerText(), /Нет значений для отображения/);
    await marks.first().focus();
    for (const [key, index] of [
      ['ArrowDown', 2],
      ['ArrowLeft', 2],
      ['End', 3],
      ['ArrowUp', 1],
      ['ArrowRight', 1],
      ['Home', 0],
    ]) {
      await page.keyboard.press(key);
      assert.ok(await marks.nth(index).evaluate((el) => el === document.activeElement), key);
    }
    await page.keyboard.press('Escape');
  }
  if (name === 'PieChart') {
    const chart = sections.first(),
      buttons = chart.locator('[aria-pressed]'),
      marks = chart.locator('svg path');
    assert.equal(await marks.count(), 2);
    assert.equal(await sections.nth(1).locator('svg').count(), 0);
    assert.equal(await sections.last().locator('svg path').count(), 2);
    await marks.first().press('ArrowRight');
    assert.ok(await marks.last().evaluate((el) => el === document.activeElement));
    await marks.last().press('ArrowRight');
    assert.ok(await marks.first().evaluate((el) => el === document.activeElement));
    await buttons.first().click();
    assert.equal(await marks.count(), 1);
    assert.match(await buttons.last().innerText(), /100%/);
    await buttons.last().click();
    assert.equal(await marks.count(), 0);
    assert.equal(await chart.locator('tbody tr').count(), 2);
    await buttons.first().click();
    assert.equal(await marks.count(), 1);
  }
  if (name === 'ScatterChart') {
    const chart = sections.first(),
      rows = chart.locator('tbody tr');
    const before = await rows.allTextContents();
    assert.equal(before.length, 2);
    const legend = chart.getByRole('button', { name: 'Реклама' });
    await legend.press('Enter');
    await settle();
    assert.equal(await legend.getAttribute('aria-pressed'), 'false');
    assert.equal(await chart.locator('svg circle').count(), 0);
    assert.deepEqual(await rows.allTextContents(), before);
    await legend.press('Enter');
    await settle();
    assert.equal(await legend.getAttribute('aria-pressed'), 'true');
    assert.ok((await chart.locator('svg circle').count()) >= 2);
  }
  if (name === 'LineChart') {
    const chart = sections.first();
    const start = chart.getByRole('slider', { name: 'Начало диапазона' });
    const end = chart.getByRole('slider', { name: 'Конец диапазона' });
    const legend = chart.getByRole('button', { name: 'API' });
    const rows = chart.locator('tbody tr');
    const before = await rows.allTextContents();
    assert.equal(before.length, 3);
    await start.press('ArrowRight');
    await settle();
    assert.equal(await start.inputValue(), '1');
    assert.equal(await end.inputValue(), '2');
    assert.deepEqual(await rows.allTextContents(), before);
    await legend.press('Enter');
    await settle();
    assert.equal(await legend.getAttribute('aria-pressed'), 'false');
    assert.equal(await chart.locator('polyline').count(), 0);
    assert.deepEqual(await rows.allTextContents(), before);
    await legend.press('Enter');
    await settle();
    assert.equal(await chart.locator('polyline').count(), 1);
    await start.press('Home');
    await settle();
    assert.equal(await start.inputValue(), '0');
  }
  if (name === 'Mark') {
    const data = await sections.evaluateAll((rows) =>
      rows.map((row) => {
        const el = row.querySelector('[data-ui=mark]');
        return [
          el.dataset.shape,
          el.getAttribute('aria-hidden'),
          getComputedStyle(el).backgroundColor,
        ];
      }),
    );
    for (const [i, [shape, hidden, color]] of data.entries()) {
      assert.equal(shape, states[i].shape);
      assert.equal(hidden, 'true');
      if (states[i].color) assert.equal(color, 'rgb(208, 71, 54)');
    }
  }
  if (name === 'Icon') {
    const icons = await sections.evaluateAll((rows) =>
      rows.map((row) => {
        const svg = row.querySelector('svg');
        return [
          !!svg?.querySelector('path'),
          svg?.getAttribute('fill'),
          !!svg?.closest('[aria-hidden=true]'),
          svg?.getBoundingClientRect().width,
        ];
      }),
    );
    assert.ok(
      icons.every(([path, fill, , width]) => path && fill === 'currentColor' && width > 0),
      JSON.stringify(icons[0]),
    );
    assert.ok(icons.slice(0, -1).every((row) => row[2]));
    assert.equal(await page.getByRole('img', { name: 'Готово' }).count(), 1);
  }
  if (name === 'Button') {
    await page.evaluate(() => {
      window.clicks = [];
      document.addEventListener('click', (e) => {
        const el = e.target.closest('button,a');
        if (el) {
          e.preventDefault();
          window.clicks.push(+el.closest('section').dataset.case);
        }
      });
    });
    for (let i = 0; i < states.length; i++) {
      const item = sections.nth(i).locator('button,a');
      const props = states[i];
      if (props.href) assert.equal(await item.getAttribute('href'), props.href);
      if (props.type) assert.equal(await item.getAttribute('type'), props.type);
      if (props.disabled || props.loading) {
        assert.equal(await item.isDisabled(), true);
        await item.evaluate((el) => el.click());
      } else await item.press('Enter');
    }
    assert.deepEqual(
      await page.evaluate(() => window.clicks),
      states.flatMap((p, i) => (p.disabled || p.loading ? [] : [i])),
    );
    const button = sections.first().getByRole('button');
    await button.click();
    await tap(button);
    assert.deepEqual(await page.evaluate(() => window.clicks.slice(-2)), [0, 0]);
  }
  if (name === 'Progress') {
    const bars = page.getByRole('progressbar', { name: 'Импорт' });
    assert.equal(await bars.count(), states.length);
    for (const [i, p] of states.entries()) {
      const max = p.max ?? 100,
        el = bars.nth(i);
      assert.equal(
        await el.getAttribute('aria-valuenow'),
        String(Math.min(max, Math.max(0, p.value))),
      );
      assert.equal(await el.getAttribute('aria-valuemin'), '0');
      assert.equal(await el.getAttribute('aria-valuemax'), String(max));
      if (p.showPercent === false) assert.equal(await el.locator('[data-slot=label]').count(), 0);
      if (max === 1000) assert.equal(await el.innerText(), p.value === 1 ? '<1%' : '>99%');
    }
  }

  if (name === 'Tabs') {
    const tabs = sections.first().getByRole('tab');
    await tabs.first().press('ArrowRight');
    await settle();
    assert.ok(await tabs.last().evaluate((el) => el === document.activeElement));
    assert.equal(await tabs.last().getAttribute('aria-selected'), 'true');
    assert.equal(await sections.first().getByRole('tabpanel').innerText(), 'Материалы проекта');
    await tabs.last().press('Home');
    await settle();
    assert.equal(await tabs.first().getAttribute('aria-selected'), 'true');
  }
  if (name === 'Accordion') {
    const buttons = sections.first().getByRole('button');
    assert.equal(await buttons.nth(1).isDisabled(), true);
    await buttons.first().press('Enter');
    await sections
      .first()
      .locator('[aria-expanded=true]')
      .filter({ hasText: 'Обзор' })
      .waitFor({ timeout: 1800 });
    assert.equal(await buttons.first().getAttribute('aria-expanded'), 'true');
    assert.equal(
      await buttons
        .first()
        .evaluate((el) =>
          document.getElementById(el.getAttribute('aria-controls'))?.innerText.trim(),
        ),
      'Данные проекта',
    );
    await buttons.last().press('Space');
    await sections
      .first()
      .locator('[aria-expanded=true]')
      .filter({ hasText: 'Файлы' })
      .waitFor({ timeout: 1800 });
    await settle();
    assert.equal(await buttons.first().getAttribute('aria-expanded'), 'false');
    assert.equal(await buttons.last().getAttribute('aria-expanded'), 'true');
    assert.equal(await sections.last().locator('[aria-expanded=true]').count(), 2);
  }
  if (name === 'Pagination') {
    const jump = sections.nth(states.findIndex((s) => s.showQuickJumper));
    const input = jump.locator('input');
    await input.fill('4');
    await input.press('Enter');
    await jump.locator('[aria-current=page]').filter({ hasText: /^4$/ }).waitFor({ timeout: 1800 });
    assert.equal(await jump.locator('[aria-current=page]').textContent(), '4');
    const size = sections.nth(states.findIndex((s) => s.showSizeChanger));
    const combo = size.getByRole('combobox');
    await combo.press('Enter');
    await page.getByRole('option', { name: /^20/ }).click({ timeout: 2000 });
    await size.locator('[aria-current=page][data-page-count="2"]').waitFor({ timeout: 1800 });
    assert.equal(await size.locator('[aria-current=page]').textContent(), '1');
    assert.equal(await size.locator('[aria-current=page]').getAttribute('data-page-count'), '2');
  }
  if (name === 'Menu') {
    const items = sections.first().getByRole('menuitem');
    await items.first().press('ArrowDown');
    await settle();
    assert.ok(await items.last().evaluate((el) => el === document.activeElement));
    await items.last().press('Home');
    await settle();
    assert.ok(await items.first().evaluate((el) => el === document.activeElement));
    await items.first().dispatchEvent('keydown', { key: 'ф', bubbles: true });
    await settle();
    assert.ok(await items.last().evaluate((el) => el === document.activeElement));
  }
  if (name === 'Modal' || name === 'Drawer') {
    const panel = page.getByRole('dialog');
    await panel.waitFor({ state: 'visible', timeout: 2000 });
    await page.keyboard.press('Escape');
    await panel.waitFor({ state: 'hidden', timeout: 2000 });
    if (name === 'Modal') {
      const first = sections.first().locator('dialog[open]');
      const second = sections.last().locator('dialog[open]');
      await sections.first().getByRole('button', { name: 'Открыть 1' }).click();
      await first.waitFor({ state: 'visible' });
      await first.getByRole('textbox').fill('Новый проект');
      await sections
        .last()
        .locator('button')
        .first()
        .evaluate((button) => button.click());
      await second.waitFor({ state: 'visible' });
      assert.equal(await page.locator('dialog[open]').count(), 2);
      await page.keyboard.press('Escape');
      await second.waitFor({ state: 'hidden' });
      assert.equal(await first.getByRole('textbox').inputValue(), 'Новый проект');
      const save = first.getByRole('button', { name: 'Сохранить' });
      await save.evaluate((button) => {
        button.addEventListener(
          'click',
          async () => {
            button.disabled = true;
            const root = button.closest('dialog');
            root.setAttribute('aria-busy', 'true');
            try {
              await new Promise((_, reject) => {
                window.rejectSave = reject;
              });
            } catch {
              const error = document.createElement('p');
              error.role = 'alert';
              error.textContent = 'Не удалось сохранить';
              button.after(error);
            } finally {
              root.removeAttribute('aria-busy');
              button.disabled = false;
            }
          },
          { once: true },
        );
      });
      await save.click();
      assert.equal(await first.getAttribute('aria-busy'), 'true');
      assert.ok(await save.isDisabled());
      await page.evaluate(() => window.rejectSave(new Error('save')));
      await first.getByRole('alert').waitFor({ state: 'visible' });
      assert.equal(await first.getByRole('textbox').inputValue(), 'Новый проект');
      assert.ok(await save.isEnabled());
      await page.keyboard.press('Escape');
      await first.waitFor({ state: 'hidden' });
    }
    for (const [index, state] of states.entries()) {
      const trigger = sections.nth(index).getByRole('button', { name: 'Открыть ' + (index + 1) });
      await trigger.click();
      await panel.waitFor({ state: 'visible', timeout: 2000 });
      const close = panel.getByRole('button', { name: 'Закрыть' });
      const save = panel.getByRole('button', { name: 'Сохранить' });
      await save.press('Tab');
      assert.ok(await close.evaluate((el) => document.activeElement === el), 'Tab wrap');
      await close.press('Shift+Tab');
      assert.ok(await save.evaluate((el) => document.activeElement === el), 'Shift+Tab wrap');
      if (name === 'Drawer') {
        const box = await panel.boundingBox();
        const { width, height } = page.viewportSize();
        const gap = {
          left: box.x,
          right: width - box.x - box.width,
          top: box.y,
          bottom: height - box.y - box.height,
        };
        assert.ok(Math.abs(gap[state.placement]) < 1);
        assert.equal(['top', 'bottom'].includes(state.placement) ? box.height : box.width, 260);
        const body = panel.locator('[data-slot=drawer-body]');
        assert.ok(
          await body.evaluate((el) => {
            const block = document.createElement('div');
            block.style.height = '1500px';
            el.append(block);
            el.scrollTop = 100;
            return el.scrollTop === 100;
          }),
        );
      }
      if (index % 2) await page.keyboard.press('Escape');
      else await close.click();
      await panel.waitFor({ state: 'hidden', timeout: 2000 });
      assert.ok(
        await trigger.evaluate((el) => document.activeElement === el),
        'restore trigger focus',
      );
    }
  }
  if (name === 'MarkdownPreview') {
    const first = sections.first(),
      tasks = sections.nth(1),
      html = sections.nth(2);
    assert.equal(await first.locator('h1').innerText(), 'План');
    assert.equal(await first.locator('ol a').getAttribute('href'), 'https://example.org');
    assert.equal(await first.locator('pre code.language-js').textContent(), 'const n = 1;\n');
    assert.equal(await tasks.locator('input[disabled]').count(), 2);
    assert.ok(await tasks.locator('input').first().isChecked());
    assert.equal(await tasks.locator('del').textContent(), 'Убрать');
    assert.equal(
      await tasks.locator('[data-ui=markdown-preview-table] tbody td').last().innerText(),
      '12',
    );
    assert.equal(await html.locator('a[href],script,b').count(), 0);
    assert.doesNotMatch(await html.textContent(), /alert|<b>/);
    assert.equal(await sections.last().innerText(), '');
  }
  if (name === 'Transfer') {
    await settle();
    const panels = sections.first().locator('[data-slot=panel]');
    const left = panels.first(),
      right = panels.last();
    const search = left.getByRole('searchbox');
    assert.equal(await panels.count(), 2);
    assert.ok(await right.getByRole('checkbox').isDisabled());
    await search.fill('Никто');
    await settle();
    assert.equal(await left.locator('[data-slot=empty]').innerText(), 'Ничего не найдено');
    await search.fill('Анна');
    await settle();
    assert.equal(await left.getByRole('status').innerText(), 'Отмечено 0, показано 1 из 2');
    await left.getByRole('checkbox').press('Space');
    await left.getByRole('button').click();
    await settle();
    assert.ok(await search.evaluate((el) => el === document.activeElement));
    assert.equal(await right.getByRole('checkbox').count(), 2);
    await right.getByRole('checkbox', { name: /Анна/ }).press('Space');
    await right.getByRole('button').click();
    await settle();
    await search.fill('');
    await settle();
    assert.equal(await left.getByRole('checkbox').count(), 2);
    assert.ok(await left.getByRole('checkbox', { name: 'Марк' }).isDisabled());
    assert.ok(await right.getByRole('checkbox', { name: 'Саша' }).isDisabled());
    assert.equal(await sections.last().locator('[data-slot=empty]').count(), 2);
  }
  if (name === 'CommandPalette') {
    const search = page.getByRole('combobox'),
      list = page.getByRole('listbox'),
      options = list.getByRole('option');
    const active = async () =>
      search.evaluate(
        (el) =>
          el.ownerDocument
            .getElementById(el.getAttribute('aria-activedescendant'))
            ?.querySelector('[data-slot=label]')?.textContent,
      );
    assert.ok(await search.evaluate((el) => el === document.activeElement));
    assert.equal(await list.getAttribute('id'), await search.getAttribute('aria-controls'));
    assert.equal(await list.getByRole('group').count(), 2);
    assert.equal(await options.count(), 3);
    assert.equal(await active(), 'Создать');
    await search.press('ArrowDown');
    assert.equal(await active(), 'Команда');
    await search.fill('нет совпадений');
    await page.getByText('Ничего не найдено').waitFor({ timeout: 1800 });
    assert.equal(await search.getAttribute('aria-expanded'), 'false');
    await search.fill('люди');
    assert.equal(await options.count(), 1);
    await search.press('Escape');
    await search.waitFor({ state: 'hidden', timeout: 1800 });
    const trigger = sections.first().getByRole('button', { name: 'Открыть 1' });
    await trigger.focus();
    await page.keyboard.press('Control+k');
    await search.waitFor({ state: 'visible', timeout: 1800 });
    await search.fill('люди');
    await search.press('Enter');
    await search.waitFor({ state: 'hidden', timeout: 1800 });
    assert.equal(await page.evaluate(() => document.body.dataset.command), 'team');
    assert.ok(await trigger.evaluate((el) => el === document.activeElement));
  }
  if (name === 'Dropdown') {
    const button = sections.first().getByRole('button', { name: 'Действия' });
    const menu = page.getByRole('menu');
    await menu.waitFor({ state: 'visible', timeout: 1800 });
    await page.keyboard.press('Escape');
    await menu.waitFor({ state: 'hidden', timeout: 1800 });
    await button.press('ArrowUp');
    await menu.waitFor({ state: 'visible', timeout: 1800 });
    assert.equal(await button.getAttribute('aria-controls'), await menu.getAttribute('id'));
    assert.equal(
      await page.evaluate(() => document.activeElement.textContent.trim()),
      'Копировать',
    );
    await page.keyboard.press('ArrowUp');
    assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), 'Изменить');
    await page.keyboard.press('Enter');
    await menu.waitFor({ state: 'hidden', timeout: 1800 });
    assert.ok(await button.evaluate((el) => document.activeElement === el));
    await button.click();
    await menu.waitFor({ state: 'visible', timeout: 1800 });
    await page.keyboard.press('Escape');
    await menu.waitFor({ state: 'hidden', timeout: 1800 });
  }
  if (name === 'Popconfirm') {
    const trigger = sections.first().getByRole('button', { name: 'Удалить', exact: true });
    const rows = sections.first().locator('tbody tr');
    assert.equal(await rows.count(), 2);
    const dialog = page.getByRole('dialog', { name: 'Удалить запись?' });
    await trigger.click();
    await dialog.getByRole('button', { name: 'Отмена' }).click();
    await dialog.waitFor({ state: 'hidden', timeout: 1800 });
    assert.equal(await page.evaluate(() => document.body.dataset.calls), undefined);
    await trigger.press('Enter');
    const confirm = dialog.getByRole('button', { name: 'Подтвердить' });
    await confirm.click();
    await dialog.getByRole('alert').waitFor({ state: 'visible', timeout: 1800 });
    assert.equal(await dialog.getByRole('alert').innerText(), 'Попробуйте ещё раз');
    assert.equal(await page.evaluate(() => document.body.dataset.calls), '1');
    assert.equal(await rows.count(), 2);
    await confirm.click();
    await dialog.waitFor({ state: 'hidden', timeout: 1800 });
    assert.equal(await page.evaluate(() => document.body.dataset.calls), '2');
    assert.equal(await rows.count(), 1);
    assert.match(await rows.innerText(), /Макеты/);
    assert.ok(await trigger.evaluate((el) => document.activeElement === el));
  }
  if (name === 'Popover' || name === 'Tooltip') {
    const tooltip = name === 'Tooltip';
    const panel = page.getByRole(tooltip ? 'tooltip' : 'dialog');
    const trigger = sections.first().getByRole('button', { name: states[0].label });
    const second = sections.nth(1).getByRole('button', { name: states[1].label });
    assert.ok(await sections.last().getByRole('button').isDisabled());
    await panel.waitFor({ state: 'visible', timeout: 1800 });
    await second.focus();
    await page.keyboard.press('Escape');
    await panel.waitFor({ state: 'hidden', timeout: 1800 });
    if (tooltip) {
      await trigger.hover();
      await panel.waitFor({ state: 'visible', timeout: 1800 });
      assert.equal(await panel.innerText(), 'До пятницы');
      assert.ok(
        (await trigger.getAttribute('aria-describedby'))
          ?.split(' ')
          .includes(await panel.getAttribute('id')),
      );
      const box = await panel.boundingBox();
      assert.ok(box.x >= 0 && box.y >= 0 && box.x + box.width <= page.viewportSize().width);
      await page.mouse.move(1, 1);
      await panel.waitFor({ state: 'hidden', timeout: 1800 });
      await trigger.focus();
    } else {
      await trigger.click();
      const origin = await panel.boundingBox();
      await trigger.evaluate((el) => {
        el.style.translate = '0 40px';
        window.dispatchEvent(new Event('resize'));
      });
      await page.waitForFunction(
        ({ y }) => {
          const moved = document.querySelector('[role=dialog]')?.getBoundingClientRect();
          return moved && Math.abs(moved.y - y - 40) <= 1;
        },
        { y: origin.y },
        { timeout: 1800 },
      );
      await panel.getByRole('button', { name: 'Сохранить' }).click();
      assert.ok(await panel.isVisible());
      await page.mouse.click(1, 1);
      await panel.waitFor({ state: 'hidden', timeout: 1800 });
      await trigger.press('Enter');
    }
    await panel.waitFor({ state: 'visible', timeout: 1800 });
    await page.keyboard.press('Escape');
    await panel.waitFor({ state: 'hidden', timeout: 1800 });
    assert.ok(await trigger.evaluate((el) => document.activeElement === el));
  }
  if (name === 'List') {
    assert.equal(await sections.nth(2).getByRole('status').innerText(), 'Нет элементов');
    assert.equal(await sections.nth(3).getByRole('status').innerText(), 'Загрузка…');
    const pending = sections.nth(4).getByRole('list', { name: 'Задачи' });
    assert.equal(await pending.getAttribute('aria-busy'), 'true');
    assert.equal(await pending.getByRole('listitem').count(), 2);
    const action = sections.last().getByRole('button', { name: 'Сверить изменения' });
    await action.evaluate((el) =>
      el.addEventListener('click', () => (el.dataset.done = 'yes'), { once: true }),
    );
    await action.press('Enter');
    assert.equal(await action.getAttribute('data-done'), 'yes');
  }
  if (name === 'Toolbar') {
    for (const [index, s] of states.entries()) {
      const buttons = sections.nth(index).getByRole('button');
      assert.ok(await buttons.nth(1).isDisabled());
      await buttons.first().press(s.orientation === 'vertical' ? 'ArrowDown' : 'ArrowRight');
      await settle();
      assert.ok(await buttons.last().evaluate((el) => el === document.activeElement));
      await buttons.last().press('Home');
      await settle();
      assert.ok(await buttons.first().evaluate((el) => el === document.activeElement));
    }
  }
  if (name === 'Layout') {
    const button = sections.first().getByRole('button');
    for (const value of ['false', 'true']) {
      await button.press('Enter');
      await sections
        .first()
        .locator('[aria-expanded=' + value + ']')
        .waitFor({ timeout: 1800 });
      assert.equal(
        await button.evaluate(
          (el) => document.getElementById(el.getAttribute('aria-controls'))?.hidden,
        ),
        value === 'false',
      );
    }
  }
  if (name === 'Splitter') {
    const bar = sections.first().getByRole('separator');
    const value = async () => Number(await bar.getAttribute('aria-valuenow'));
    const waitSize = async (expected) => {
      await sections
        .first()
        .locator('[role=separator][aria-valuenow="' + expected + '"]')
        .waitFor({ timeout: 1800 });
      assert.equal(await value(), expected);
    };
    const before = await value();
    await bar.press('ArrowRight');
    await waitSize(before + 10);
    await bar.press('Home');
    await waitSize(80);
    const box = await bar.boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2 + 40, box.y + box.height / 2, { steps: 5 });
    await page.mouse.up();
    await waitSize(120);
    await bar.press('End');
    await waitSize(Number(await bar.getAttribute('aria-valuemax')));
    await page.setViewportSize({ width: 320, height: 720 });
    await page.waitForFunction(
      () => Number(document.querySelector('[role=separator]').getAttribute('aria-valuenow')) <= 220,
      null,
      { timeout: 1800 },
    );
    assert.ok((await value()) <= 220);
    assert.equal(
      await sections.last().getByRole('separator').getAttribute('aria-disabled'),
      'true',
    );
  }
  if (name === 'Breadcrumb') {
    assert.equal(await sections.first().getByRole('navigation').count(), 0);
    const path = sections.nth(1);
    const links = path.getByRole('link');
    assert.equal(await links.count(), 3);
    await links.first().focus();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    assert.ok(await links.last().evaluate((el) => el === document.activeElement));
    assert.equal(await links.last().getAttribute('aria-current'), 'page');
    assert.equal(await links.last().getAttribute('href'), '#current');
    assert.equal(await sections.nth(2).locator('strong').count(), 2);
    assert.equal(await sections.last().locator('span[aria-current=page]').innerText(), 'Файлы');
  }
  if (name === 'FunnelChart') {
    const funnel = sections.last(),
      stages = funnel.locator('[data-ui=funnel-stage]');
    assert.equal(await stages.count(), 3);
    assert.equal(await funnel.locator('polygon').count(), 1);
    assert.deepEqual(await funnel.locator('tbody th').allTextContents(), [
      'Просмотры',
      'Заявки',
      'Оплаты',
    ]);
    assert.equal(await funnel.locator('tbody tr').last().locator('td').nth(2).innerText(), '—');
    await stages.first().press('ArrowDown');
    assert.ok(await stages.nth(1).evaluate((el) => el === document.activeElement));
    await stages.nth(1).press('End');
    assert.ok(await stages.last().evaluate((el) => el === document.activeElement));
    await stages.last().press('Escape');
  }
  if (name === 'BarChart') {
    const chart = sections.last(),
      rows = chart.locator('tbody tr');
    assert.equal(await rows.count(), 1);
    assert.match(await rows.innerText(), /Май/);
    await chart.getByRole('button', { name: /Следующая страница данных|Далее/ }).click();
    await settle();
    assert.match(await rows.innerText(), /Июнь/);
    const legend = chart.locator('[aria-pressed]').first();
    for (const state of ['false', 'true']) {
      await legend.press('Enter');
      await settle();
      assert.equal(await legend.getAttribute('aria-pressed'), state);
    }
  }
  if (name === 'Steps') {
    const first = sections.first();
    assert.equal(await first.locator('[aria-current=step]').count(), 1);
    assert.equal(await first.getByRole('button').count(), 1);
    await first.getByRole('button').press('Enter');
    await settle();
    assert.equal(await page.evaluate(() => document.body.dataset.step), '3');
    assert.equal(await sections.last().locator('[data-slot=complete-indicator] svg').count(), 1);
  }
  if (name === 'Slider') {
    const handle = sections.first().getByRole('slider');
    for (const [key, value] of [
      ['ArrowRight', 30],
      ['End', 100],
      ['Home', 0],
    ]) {
      await handle.press(key);
      await settle();
      assert.equal(await handle.getAttribute('aria-valuenow'), String(value));
    }
    const box = await sections.first().locator('[data-slot=rail]').first().boundingBox();
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await settle();
    assert.equal(await handle.getAttribute('aria-valuenow'), '50');
  }
  if (name === 'Tree') {
    const root = sections.first().getByRole('tree');
    const branch = root.getByRole('treeitem').first();
    async function waitForBranch(attr, value) {
      await page.waitForFunction(
        ([el, attr, value]) => el.getAttribute(attr) === value,
        [await branch.elementHandle(), attr, value],
        { timeout: 1500 },
      );
    }
    assert.equal(await branch.getAttribute('aria-checked'), 'mixed');
    await page.keyboard.press('Tab');
    assert.ok(await root.evaluate((el) => el.contains(document.activeElement)));
    await page.keyboard.press('Home');
    await settle();
    await page.keyboard.press('ArrowLeft');
    await settle();
    await waitForBranch('aria-expanded', 'false');
    await page.keyboard.press('ArrowRight');
    await settle();
    await waitForBranch('aria-expanded', 'true');
    await page.keyboard.press('End');
    await settle();
    await page.keyboard.press('Enter');
    await settle();
    await root.locator('[role=treeitem][aria-selected=true]').waitFor({ timeout: 1800 });
    assert.equal(await root.getByRole('treeitem').last().getAttribute('aria-selected'), 'true');
    await page.keyboard.press('Home');
    await settle();
    await tap(branch.locator('[data-slot=tree-checkbox]').first());
    await settle();
    await waitForBranch('aria-checked', 'true');
    const plain = sections.last().getByRole('tree');
    const folder = plain.getByRole('treeitem').first();
    assert.equal(await plain.getAttribute('aria-multiselectable'), null);
    assert.equal(await folder.getAttribute('aria-selected'), null);
    await folder.getByText('Папка').click();
    await settle();
    await plain.getByRole('treeitem').nth(1).waitFor({ state: 'visible', timeout: 1800 });
    assert.equal(await folder.getAttribute('aria-expanded'), 'true');
  }
  if (name === 'CheckboxGroup' || name === 'RadioGroup') {
    const radio = name === 'RadioGroup';
    const controls = sections.first().locator('input');
    const other = sections.nth(1).locator('input');
    assert.ok(await controls.nth(1).isDisabled());
    assert.equal(await sections.last().locator('input:enabled').count(), 0);
    await page.keyboard.press('Tab');
    assert.ok(await controls.first().evaluate((el) => document.activeElement === el));
    if (radio) {
      await page.keyboard.press('ArrowRight');
      await settle();
      assert.ok(await controls.last().isChecked());
      assert.ok(!(await controls.first().isChecked()));
      assert.ok(await other.last().isChecked());
      await page.keyboard.press('Tab');
      assert.ok(await other.last().evaluate((el) => document.activeElement === el));
      await page.keyboard.press('ArrowLeft');
      assert.ok(await other.first().isChecked());
      assert.ok(await controls.last().isChecked());
    } else {
      await page.keyboard.press('Space');
      await page.keyboard.press('Tab');
      await page.keyboard.press('Space');
      await settle();
      assert.deepEqual(await controls.evaluateAll((els) => els.map((el) => el.checked)), [
        true,
        false,
        true,
      ]);
    }
  }
  if (name === 'Toast') {
    const notices = page.locator('[data-ui=toast]');
    assert.equal(await notices.count(), 5);
    assert.equal(await notices.first().getAttribute('role'), 'status');
    assert.equal(await notices.nth(1).getAttribute('role'), 'alert');
    assert.equal(await notices.last().getByRole('button').count(), 0);
    const first = sections.first();
    await first.getByRole('button', { name: 'Повторить' }).press('Escape');
    await first.locator('[data-ui=toast]').waitFor({ state: 'hidden', timeout: 1800 });
    await sections.nth(1).getByRole('button').last().click();
    await sections.nth(1).locator('[data-ui=toast]').waitFor({ state: 'hidden', timeout: 1800 });
    assert.equal(await notices.count(), 3);
  }
  if (name === 'Empty' || name === 'Alert') {
    const sample = name === 'Empty' ? sections.last() : sections.first();
    assert.equal(await sample.getByRole('button', { name: 'Повторить' }).count(), 1);
    if (name === 'Alert') {
      assert.equal(await sample.getByRole('alert').count(), 1);
      const close = sample.getByRole('button').filter({ hasNotText: 'Повторить' });
      await close.press('Enter', { timeout: 1800 });
      await sample.getByRole('alert').waitFor({ state: 'hidden', timeout: 1800 });
    } else assert.equal(await sample.getByRole('status').count(), 1);
  }
  if (name === 'CodeBlock') {
    const sample = sections.first();
    assert.equal(await sample.locator('code').textContent(), states[0].code);
    assert.equal(await sample.locator('[data-token=keyword]').textContent(), 'const');
    assert.equal(await sections.last().locator('button').count(), 0);
    const copy = sample.getByRole('button');
    await page.evaluate(() => {
      window.writes = [];
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (text) => {
            window.writes.push(text);
            if (window.writes.length > 1) throw new Error('denied');
          },
        },
      });
    });
    for (const label of ['Copy', 'Copied', 'Copy failed']) {
      if (label !== 'Copy') await copy.press('Enter');
      await sample.getByRole('button', { name: label, exact: true }).waitFor({ timeout: 2000 });
      assert.equal(await copy.locator('svg').count(), 1);
    }
    assert.deepEqual(await page.evaluate(() => window.writes), [states[0].code, states[0].code]);
  }
  if (name === 'Timeline') {
    for (let i = 0; i < states.length; i++) {
      const row = sections.nth(i);
      assert.deepEqual(
        await row.locator('[data-slot=title]').allTextContents(),
        states[i].reverse ? ['Принято', 'Создано'] : ['Создано', 'Принято'],
      );
      assert.equal(
        (await row.locator('[data-slot=marker]').allTextContents()).join('').trim(),
        '1',
      );
      assert.equal(await row.locator('time').getAttribute('datetime'), '2026-01-01');
    }
  }
  if (name === 'Descriptions') {
    for (let i = 0; i < states.length; i++) {
      const row = sections.nth(i);
      assert.equal(await row.locator('dd').first().textContent(), '0');
      assert.equal(
        await row.locator('[data-span=full] dd').textContent(),
        states[i].items[2].value,
      );
    }
  }
  if (name === 'Avatar') {
    assert.equal(await sections.first().innerText(), 'АО');
  }
  if (name === 'AvatarGroup') {
    const toggle = sections.first().getByRole('button');
    await toggle.press('Enter');
    const panel = page.getByRole('dialog', { name: 'Участники' });
    await panel.waitFor({ state: 'visible', timeout: 1800 });
    assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
    assert.match(await panel.innerText(), /Дарья Васина/);
    await page.keyboard.press('Escape');
    await panel.waitFor({ state: 'hidden', timeout: 1800 });
    assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
    assert.ok(await toggle.evaluate((el) => document.activeElement === el));
  }
  if (name === 'Badge') {
    for (const [i, s] of states.entries()) {
      const section = sections.nth(i);
      if (!s.overlay) assert.match(await section.innerText(), /Статус/);
      else {
        const value =
          s.count === 0 && !s.showZero
            ? ''
            : s.count > (s.max ?? 99)
              ? (s.max ?? 99) + '+'
              : String(s.count);
        assert.equal(await section.textContent(), 'Статус' + value);
      }
    }
  }
  if (name === 'Input' || name === 'TextArea') {
    const field = sections.first().locator('input,textarea');
    await field.fill('ab');
    await field.press('ArrowLeft');
    const session = await page.context().newCDPSession(page);
    try {
      await session.send('Input.imeSetComposition', {
        text: 'に',
        selectionStart: 1,
        selectionEnd: 1,
      });
      assert.equal(await field.inputValue(), 'aにb');
      await session.send('Input.insertText', { text: '日' });
      assert.equal(await field.inputValue(), 'a日b');
      assert.deepEqual(await field.evaluate((el) => [el.selectionStart, el.selectionEnd]), [2, 2]);
    } finally {
      await session.detach();
    }
    const clearable = sections.nth(states.findIndex((s) => s.allowClear));
    const input = clearable.locator('input,textarea');
    const clear = clearable.locator('[data-slot=clear]');
    assert.equal(await clear.locator('svg').count(), 1);
    assert.match(await clearable.innerText(), /5\s*\/\s*12/);
    await clear.click();
    assert.equal(await input.inputValue(), '');
    assert.ok(await input.evaluate((el) => document.activeElement === el));
    if (name === 'Input') {
      const password = sections.nth(states.findIndex((s) => s.type === 'password'));
      const toggle = password.locator('[data-slot=visibility-toggle]');
      await toggle.click();
      await password.locator('input[type=text]').waitFor({ state: 'visible' });
      await toggle.click();
      await password.locator('input[type=password]').waitFor({ state: 'visible' });
      const number = sections.nth(states.findIndex((s) => s.type === 'number'));
      await number.locator('input').fill('2');
      await number.locator('[data-slot=step-increase]').click();
      assert.equal(await number.locator('input').inputValue(), '3');
    } else {
      const area = sections.nth(states.findIndex((s) => s.autoSize)).locator('textarea');
      const measure = () =>
        area.evaluate(async (el) => {
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          return el.offsetHeight;
        });
      const initial = await measure();
      await area.fill('1\n2\n3');
      const middle = await measure();
      await area.fill('1\n2\n3\n4\n5');
      const full = await measure();
      await area.fill('1\n2\n3\n4\n5\n6');
      assert.ok(initial < middle && middle < full, JSON.stringify({ initial, middle, full }));
      assert.equal(await measure(), full);
      await area.fill('');
      assert.equal(await measure(), initial);
      await area.evaluate((el) => {
        const host = el.closest('[data-ui="textarea"]') ?? el.parentElement;
        host.style.width = '100%';
        el.style.width = '100%';
      });
      const note = 'Новая заметка '.repeat(6);
      await area.focus();
      await page.keyboard.insertText(note);
      await page.waitForFunction((text) => document.activeElement?.value === text, note, {
        timeout: 2000,
      });
      const wide = await measure();
      await page.setViewportSize({ width: 320, height: 720 });
      const narrow = await measure();
      assert.ok(narrow > wide && narrow <= full, JSON.stringify({ wide, narrow, full }));
      await page.setViewportSize({ width: 1440, height: 720 });
      assert.equal(await measure(), wide);
    }
  }
  if (name === 'Skeleton')
    assert.equal(await page.locator('section :is(button,input,a[href],[tabindex="0"])').count(), 0);
  if (name === 'Checkbox' || name === 'Switch' || name === 'Radio') {
    const role = name.toLowerCase();
    for (let i = 0; i < states.length; i++) {
      const control = sections.nth(i).getByRole(role);
      const p = states[i];
      if (p.loading || p.disabled) {
        assert.ok(await control.isDisabled());
        continue;
      }
      if (p.indeterminate) {
        assert.ok(
          await control.evaluate(
            (el) => el.indeterminate || el.getAttribute('aria-checked') === 'mixed',
          ),
        );
        continue;
      }
      const before = await control.isChecked();
      if (name === 'Switch') {
        const submitted = () =>
          sections
            .nth(i)
            .locator('form')
            .evaluate((el) => new FormData(el).get('alerts'));
        assert.equal(await submitted(), before ? 'enabled' : null);
        await control.press('Space');
        assert.equal(await submitted(), before ? null : 'enabled');
        await control.press('Space');
        assert.equal(await control.isChecked(), before);
      }
      await control.press('Space');
      assert.notEqual(await control.isChecked(), before);
    }
  }
}
const errors = [];
const references = new Map();
try {
  for (const fw of ['react', 'vue', 'angular']) {
    const parent = resolve('examples', fw);
    const root = mkdtempSync(join(parent, '.catalog-state-'));
    let server;
    try {
      const selected = subset
        ? subset.map((name) => {
            const c = cases.find((x) => x.name === name);
            assert.ok(c, name);
            return c;
          })
        : cases;
      prepare(root, fw, selected, renderStates);
      const html = join(root, 'index.html');
      writeFileSync(
        html,
        readFileSync(html, 'utf8').replace(
          '<body',
          '<style>section[data-case] [data-ui=splitter]{height:240px}</style><body',
        ),
      );
      const config = {
        root,
        configFile: fw === 'vue' ? join(parent, 'vite.config.ts') : false,
        logLevel: 'error',
        build: { minify: false },
      };
      await build(config);
      server = await preview({ ...config, preview: { host: '127.0.0.1', port: 0 } });
      const page = await browser.newPage({ reducedMotion: 'reduce' });
      page.setDefaultTimeout(5000);
      page.setDefaultNavigationTimeout(30000);
      const results = {};
      let current;
      page.on('pageerror', (e) => errors.push([fw, current, e.message]));
      page.on('console', (m) => {
        if (m.type() === 'error') errors.push([fw, current, m.text()]);
      });
      for (const { name, states } of selected) {
        current = name;
        try {
          await page.goto('http://127.0.0.1:' + server.httpServer.address().port + '/?' + name);
          await page
            .locator('section[data-case]')
            .last()
            .waitFor({ state: 'attached', timeout: 4500 });
          if (name === 'Loader') {
            let previous;
            for (const motion of ['no-preference', 'reduce']) {
              await page.emulateMedia({ reducedMotion: motion });
              const boxes = await page
                .locator('[data-ui=loader]')
                .evaluateAll((nodes) =>
                  nodes.map((el) => [
                    el.offsetWidth,
                    el.offsetHeight,
                    el.querySelector('[data-slot=label]').innerText,
                  ]),
                );
              assert.equal(boxes.length, states.length);
              assert.ok(boxes.every(([w, h, label]) => w > 0 && h > 0 && label === 'Ожидание'));
              if (previous) assert.deepEqual(boxes, previous);
              previous = boxes;
              const active = await page.locator('section[data-case]').evaluateAll(async (rows) => {
                await new Promise((resolve) =>
                  requestAnimationFrame(() => requestAnimationFrame(resolve)),
                );
                return rows.map((el) =>
                  el.getAnimations({ subtree: true }).some((a) => a.playState === 'running'),
                );
              });
              assert.ok(
                active.every((a) => a === (motion === 'no-preference')),
                JSON.stringify(active),
              );
            }
          }
          if (name === 'Skeleton') {
            for (const motion of ['no-preference', 'reduce']) {
              await page.emulateMedia({ reducedMotion: motion });
              const measurements = await page
                .locator('section[data-case]')
                .evaluateAll(async (rows) => {
                  await new Promise((resolve) =>
                    requestAnimationFrame(() => requestAnimationFrame(resolve)),
                  );
                  return rows.map((el) => {
                    const shapes = el.querySelectorAll('[data-slot=shape]');
                    const first = shapes[0];
                    return {
                      count: shapes.length,
                      hidden: Array.from(shapes).every(
                        (s) => s.getAttribute('aria-hidden') === 'true',
                      ),
                      width: first.offsetWidth,
                      height: first.offsetHeight,
                      animated: first.getAnimations().length > 0,
                      labels: el.querySelectorAll('[role=status]').length,
                    };
                  });
                });
              for (const [i, m] of measurements.entries()) {
                const props = states[i];
                assert.equal(m.count, Math.max(1, props.count ?? 1));
                assert.equal(m.hidden, true);
                assert.equal(m.labels, props.label ? 1 : 0);
                assert.equal(m.animated, motion === 'no-preference');
                if (typeof props.width === 'number') assert.equal(m.width, props.width);
                if (typeof props.height === 'number') assert.equal(m.height, props.height);
              }
            }
          }
          if (['Icon', 'Mark', 'Statistic'].includes(name)) {
            for (const motion of ['no-preference', 'reduce']) {
              await page.emulateMedia({ reducedMotion: motion });
              await page.evaluate(() => document.fonts.ready);
              const nodes = page.locator('section[data-case]');
              assert.equal(await nodes.count(), states.length);
              assert.equal(await nodes.locator('a,button,input,[tabindex="0"]').count(), 0);
              if (name === 'Icon') {
                for (const size of [14, 24, 32]) {
                  const sizes = await nodes.evaluateAll(
                    (els, size) =>
                      els.map((el) => {
                        el.style.setProperty('--dreadnought-icon-size', size + 'px');
                        return el.querySelector('svg').getBoundingClientRect().width;
                      }),
                    size,
                  );
                  assert.ok(
                    sizes.every((width) => width === size),
                    JSON.stringify(sizes),
                  );
                }
                await nodes.evaluateAll((els) =>
                  els.forEach((el) => el.style.removeProperty('--dreadnought-icon-size')),
                );
              }
            }
          }
          await page.addStyleTag({
            content:
              'section[data-case]{padding:6px;min-height:36px} *{animation:none!important;transition:none!important}',
          });
          await page.evaluate(() => document.fonts.ready);
          const rows = (results[name] = []);
          for (const width of [320, 768, 1440]) {
            await page.setViewportSize({ width, height: 720 });
            await afterPaint(page);
            for (const theme of ['dark', 'light']) {
              const measurements = await page.evaluate(async (theme) => {
                document.body.dataset.dreadnoughtSurface = theme;
                await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                return Array.from(document.querySelectorAll('section[data-case]'), (el) => {
                  const node = el.querySelector('[data-ui]') ?? el.firstElementChild;
                  return {
                    height: el.offsetHeight,
                    overflow: Math.max(0, el.scrollWidth - el.clientWidth),
                    control: node?.getAttribute('data-ui'),
                    text: el.innerText.trim(),
                    focusable: el.querySelectorAll(
                      'button:not(:disabled),a[href],input:not(:disabled),textarea:not(:disabled),[tabindex="0"]',
                    ).length,
                  };
                });
              }, theme);
              assert.equal(measurements.length, states.length);
              assert.ok(
                measurements.every((m) => !m.overflow),
                'overflow at ' + width,
              );
              const file = name + '-' + width + '-' + theme + '.png';
              const shot = await page.screenshot({
                fullPage: true,
                timeout: 15000,
                path: join(output, fw + '-' + file),
                animations: 'disabled',
              });
              if (name === 'Button' || name === 'Loader') {
                const contrast = await page.evaluate(async (src) => {
                  const image = new Image();
                  image.src = 'data:image/png;base64,' + src;
                  await image.decode();
                  const canvas = document.createElement('canvas');
                  canvas.width = image.width;
                  canvas.height = image.height;
                  const ctx = canvas.getContext('2d', { willReadFrequently: true });
                  ctx.drawImage(image, 0, 0);
                  return Array.from(
                    document.querySelectorAll(
                      'button[data-loading],[data-ui=loader] [data-slot=graphic]',
                    ),
                    (el) => {
                      const rect = el.getBoundingClientRect();
                      const button = el.tagName === 'BUTTON';
                      const style = getComputedStyle(el);
                      const width = button
                        ? parseFloat(getComputedStyle(el, '::before').width)
                        : rect.width;
                      const x =
                        rect.left +
                        scrollX +
                        (button ? parseFloat(style.paddingLeft) + el.clientLeft : 0);
                      const y = rect.top + scrollY + (rect.height - width) / 2;
                      const data = ctx.getImageData(
                        Math.round(x),
                        Math.round(y),
                        Math.round(width),
                        Math.round(width),
                      ).data;
                      const channel = (c) =>
                        c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
                      let min = 1,
                        max = 0;
                      for (let i = 0; i < data.length; i += 4) {
                        const l =
                          0.2126 * channel(data[i] / 255) +
                          0.7152 * channel(data[i + 1] / 255) +
                          0.0722 * channel(data[i + 2] / 255);
                        min = Math.min(l, min);
                        max = Math.max(l, max);
                      }
                      return (max + 0.05) / (min + 0.05);
                    },
                  );
                }, shot.toString('base64'));
                assert.equal(contrast.length, name === 'Button' ? 1 : states.length);
                assert.ok(
                  contrast.every((x) => x >= 3),
                  theme + ' spinner contrast ' + contrast.join(', '),
                );
              }
              let pixels = 0;
              if (fw === 'react') references.set(file, shot);
              else {
                assert.ok(references.has(file), 'Missing current React reference ' + file);
                pixels = await page.evaluate(
                  async (images) => {
                    const pair = await Promise.all(
                      images.map(async (src) => {
                        const img = new Image();
                        img.src = 'data:image/png;base64,' + src;
                        await img.decode();
                        return img;
                      }),
                    );
                    const canvas = document.createElement('canvas');
                    canvas.width = pair[0].width;
                    canvas.height = Math.max(...pair.map((img) => img.height));
                    const c = canvas.getContext('2d', { willReadFrequently: true });
                    const [a, b] = pair.map((img) => {
                      c.clearRect(0, 0, canvas.width, canvas.height);
                      c.drawImage(img, 0, 0);
                      return c.getImageData(0, 0, canvas.width, canvas.height).data;
                    });
                    let diff = 0;
                    for (let i = 0; i < a.length; i += 4)
                      if (
                        Math.max(
                          Math.abs(a[i] - b[i]),
                          Math.abs(a[i + 1] - b[i + 1]),
                          Math.abs(a[i + 2] - b[i + 2]),
                          Math.abs(a[i + 3] - b[i + 3]),
                        ) > 8
                      )
                        diff++;
                    return diff;
                  },
                  [references.get(file).toString('base64'), shot.toString('base64')],
                );
              }
              rows.push({ width, theme, measurements, pixels });
            }
          }
          await verify(page, name, states, fw);
          for (const row of rows)
            assert.equal(
              row.pixels,
              0,
              name +
                ' ' +
                row.width +
                ' ' +
                row.theme +
                ' differs from React by ' +
                row.pixels +
                ' pixels',
            );
          console.log(fw, name, states.length, Math.max(...rows.map((r) => r.pixels)));
        } catch (e) {
          console.error(fw, name, e.message.slice(0, 320));
          errors.push([fw, name, e.message.slice(0, 320)]);
        }
      }
      await page.close();
      writeFileSync(
        join(output, fw + (subset ? '-subset' : '') + '.json'),
        JSON.stringify(results, null, 2),
      );
    } finally {
      await server?.close();
      rmSync(root, { recursive: true, force: true });
    }
  }
} finally {
  await browser.close();
}
if (errors.length) {
  console.error(errors);
  process.exitCode = 1;
}
