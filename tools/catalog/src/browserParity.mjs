import { build, preview } from 'vite';
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { touchRoles } from './compareBrowserParity.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || 'playwright');
const output = join(root, 'tools/catalog/dist/parity');
mkdirSync(output, { recursive: true });

async function capture(page, options) {
  if (process.env.PARITY_SCREENSHOTS !== '0') await page.screenshot(options);
}
const entries = JSON.parse(
  readFileSync(join(root, 'tools/catalog/dist/catalog.json'), 'utf8'),
).entries.filter((e) => e.kind === 'component');
const write = (path, data) => writeFileSync(path, data, 'utf8');

function source(entry, fw) {
  const code = entry.bindings.find((b) => b.id === fw + '-ui')?.examples[0]?.code;
  if (!code) throw Error('Missing UI example ' + entry.name + ' ' + fw);
  if (fw !== 'react') return code;
  const fn = code.match(/export function (\w+)/)?.[1];
  const element = code.match(/const (\w+) =\s*</)?.[1];
  if (!fn && !element) throw Error('Missing React entry point for ' + entry.name);
  return code + '\nexport default ' + (fn ?? '()=>' + element);
}

function prepare(dir, fw) {
  const ext = { vue: 'vue', angular: 'ts', react: 'tsx' }[fw];
  const lines = [];
  if (fw === 'angular') lines.push("import '@angular/compiler'");
  lines.push("import '@dreadnought/ui/style.css'");
  if (fw !== 'vue') lines.push("import '@dreadnought/themes/default.css'");
  const cases = [];
  for (const entry of entries) {
    const name = entry.name;
    if (!/^[A-Za-z]+$/.test(name)) throw Error(name);
    const file = name + '.' + ext;
    write(join(dir, file), source(entry, fw));
    const id = 'Case' + name;
    const binding = fw === 'angular' ? '{ExampleComponent as ' + id + '}' : id;
    lines.push('import ' + binding + ' from "./' + file + '"');
    cases.push(name + ':' + id);
  }
  lines.push('const C=({' + cases.join(',') + '})[location.search.slice(1)]');
  lines.push(
    {
      react:
        "import {createRoot} from 'react-dom/client'; createRoot(document.querySelector('app-example')).render(<C/>)",
      vue: "import {createApp} from 'vue';createApp(C).mount('app-example')",
      angular:
        "import {bootstrapApplication} from '@angular/platform-browser';import {provideZonelessChangeDetection} from '@angular/core';bootstrapApplication(C,{providers:[provideZonelessChangeDetection()]})",
    }[fw],
  );
  const main = fw === 'react' ? 'main.tsx' : 'main.ts';
  write(join(dir, main), lines.join('\n'));
  write(
    join(dir, 'index.html'),
    '<!DOCTYPE html><html lang="ru"><link rel="icon" href="data:,"><body style="margin:0;background:var(--dreadnought-color-surface-canvas);color:var(--dreadnought-color-text-primary);font:16px/1.5 var(--dreadnought-font-family-ui)"><app-example style="display:block;padding:12px"></app-example><script type=module src="./' +
      main +
      '"></script></body></html>',
  );
}

async function snapshot(page) {
  return page.evaluate(() => {
    const active = document.activeElement;
    const visible = (selector) =>
      Array.from(document.querySelectorAll(selector)).filter((n) => n.getClientRects().length);
    return {
      focus: active.tagName,
      role: active.getAttribute('role') || active.type,
      expanded: visible('[aria-expanded=true]').length,
      dialogs: visible('[role=dialog],dialog[open]').length,
      checked: document.querySelectorAll(':checked,[aria-checked=true]').length,
      selected: visible('[aria-selected=true]')[0]?.textContent?.trim().slice(0, 40),
      textWidth: document.querySelector('textarea')?.getBoundingClientRect().width,
    };
  });
}

async function keyboard(page, name, row) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.evaluate(() => {
    document.addEventListener('submit', (e) => e.preventDefault(), true);
    document.addEventListener(
      'click',
      (e) => {
        if (e.target.closest('a')) e.preventDefault();
      },
      true,
    );
  });
  if (await page.evaluate(() => document.activeElement === document.body))
    await page.keyboard.press('Tab');
  row.before = await snapshot(page);

  const target = await page.evaluateHandle(() => document.activeElement);
  const editable = ['Input', 'TextArea'].includes(name);
  const original = editable ? await target.evaluate((el) => el.value) : null;
  if (
    row.before.focus !== 'BODY' &&
    row.before.role !== 'file' &&
    !['Upload', 'CodeBlock'].includes(name)
  ) {
    const key = ['Checkbox', 'Radio', 'Switch'].includes(name)
      ? 'Space'
      : ['Tree', 'Slider', 'Tabs', 'Steps', 'Splitter', 'Toolbar'].includes(name)
        ? 'ArrowRight'
        : ['Input', 'TextArea', 'Form', 'FormView', 'FilterBar', 'DataGrid', 'CrudView'].includes(
              name,
            )
          ? 'x'
          : 'Enter';
    await page.keyboard.press(key);
    await page.waitForTimeout(150);
    row.key = key;
    row.after = await snapshot(page);
  }
  await page.keyboard.press('Escape');
  await page.waitForTimeout(250);
  row.end = await snapshot(page);

  row.returnedFocus = await target.evaluate((el) => el === document.activeElement);
  if (editable)
    row.edited = await target.evaluate(
      (el, initial) => el.value?.length === initial.length + 1 && el.value.includes('x'),
      original,
    );
  await target.dispose();
  if (['Checkbox', 'Switch'].includes(name)) {
    await page.keyboard.press('Space');
    await page.waitForTimeout(100);
    row.restored = (await snapshot(page)).checked === row.before.checked;
  }
  if (
    name === 'TextArea' &&
    (!(row.before.textWidth >= 100) || row.before.textWidth !== row.after?.textWidth)
  )
    row.errors.push('Text area collapsed or resized horizontally');
  if (['Checkbox', 'Switch', 'Tabs', 'Accordion'].includes(name) && !row.key)
    row.errors.push('No keyboard target');
  if (
    [
      'Dropdown',
      'Popover',
      'Popconfirm',
      'Cascader',
      'TreeSelect',
      'Modal',
      'Drawer',
      'CommandPalette',
    ].includes(name) &&
    (row.end.expanded || row.end.dialogs)
  )
    row.errors.push('Popup still open after Escape');
  if (['Checkbox', 'Switch'].includes(name) && row.before.checked === row.after?.checked)
    row.errors.push('Space did not change selection');
  if (name === 'Tabs' && row.before.selected === row.after?.selected)
    row.errors.push('ArrowRight did not change tabs');
  if (name === 'Accordion' && row.after?.expanded !== 1)
    row.errors.push('Accordion did not expand');
}

async function inspect(page, fw, name, url, row) {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto(url + '?' + name);
  await page.waitForFunction(
    () =>
      document.querySelector('app-example').childElementCount > 0 ||
      document.querySelector('[role=dialog],[role=status],[role=alert]'),
    null,
    { timeout: 5000 },
  );
  await page.waitForTimeout(name === 'Loader' ? 300 : 80);
  if (fw !== 'react' && ['Tooltip', 'Popover', 'Popconfirm', 'Dropdown'].includes(name)) {
    const trigger = page.locator('app-example button').first();
    const text = (await trigger.textContent({ timeout: 2500 }))?.trim();
    if (!text || (await trigger.getAttribute('aria-label')) !== text)
      row.errors.push('Missing trigger label');
  }
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 700 });
    for (const theme of ['dark', 'light']) {
      const overflow = await page.evaluate(async (theme) => {
        document.body.dataset.dreadnoughtSurface = theme;
        await document.fonts.ready;
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        return document.documentElement.scrollWidth - innerWidth;
      }, theme);
      row.sizes.push({ width, theme, overflow });
      if (overflow > 0) row.errors.push('Overflow ' + width + ' ' + theme);
      if ((width === 320 && theme === 'dark') || (width === 1440 && theme === 'light'))
        await capture(page, {
          path: join(output, fw + name + width + '.png'),
          timeout: 6000,
          animations: 'disabled',
        });
    }
  }
  await page.setViewportSize({ width: 320, height: 700 });
  if (fw !== 'react' && name === 'Mark') {
    const label = await page
      .locator('mark')
      .first()
      .evaluate((mark) => mark.parentElement.textContent);
    if (label !== 'Задачи проекта') row.errors.push('Mark changed the text');
  }
  if (fw !== 'react' && name === 'Form') {
    const widths = await page
      .locator('label')
      .first()
      .evaluate((label) => [
        label.clientWidth,
        label.querySelector('[data-ui=input]')?.clientWidth ?? 0,
      ]);
    if (Math.abs(widths[0] - widths[1]) > 2) row.errors.push('Form field does not fill the label');
  }
  if (fw !== 'react' && name === 'Menu') {
    const branch = page.locator('[data-menu-key=files]');
    await branch.press('ArrowRight', { timeout: 3000 });
    await page.locator('[data-menu-key=edit]').waitFor({ timeout: 3000 });
    await branch.press('ArrowRight');
    if ((await page.locator(':focus').getAttribute('data-menu-key', { timeout: 2000 })) !== 'edit')
      row.errors.push('Menu child focus failed');
    await capture(page, { path: join(output, fw + 'MenuOpen320.png') });
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await page.locator('[data-menu-key=files][aria-expanded=false]').waitFor({ timeout: 2500 });
    await page.locator('[data-menu-key=edit]').waitFor({ state: 'detached', timeout: 2500 });
  }
  if (fw !== 'react' && name === 'Splitter') {
    await page.setViewportSize({ width: 768, height: 700 });
    const handle = page.getByRole('separator');
    const expectSize = async (value) =>
      page.waitForFunction(
        (px) =>
          document.querySelector('[role=separator]')?.getAttribute('aria-valuenow') === String(px),
        value,
        { timeout: 2500 },
      );
    await handle.press('Home');
    await expectSize(80);
    await handle.press('ArrowRight');
    await expectSize(90);
    const rect = await handle.boundingBox();
    await page.mouse.move(rect.x + 4, rect.y + 4);
    await page.mouse.down();
    await page.mouse.move(rect.x + 39, rect.y + 4);
    await expectSize(125);
    await page.keyboard.press('Escape');
    await page.mouse.up();
    await expectSize(90);
    await page.setViewportSize({ width: 320, height: 700 });
  }
  if (fw !== 'react' && ['TreeSelect', 'Cascader'].includes(name)) {
    const trigger = page.locator('[data-slot=trigger]').first();
    await trigger.press('ArrowDown');
    const popup = page.getByRole('dialog');
    await popup.waitFor({ state: 'visible', timeout: 2500 });
    await capture(page, {
      path: join(output, fw + name + 'Open320.png'),
      animations: 'disabled',
    });
    await page.keyboard.press('Escape');
    await popup.waitFor({ state: 'hidden', timeout: 2500 });
    if (!(await trigger.evaluate((n) => n.ownerDocument.activeElement === n)))
      row.errors.push('Picker lost focus on Escape');
  }
  if (fw !== 'react' && name === 'Select') {
    const field = page.getByRole('combobox');
    await field.fill('разр', { timeout: 3000 });
    const options = page.getByRole('option');
    if ((await options.count()) !== 1) row.errors.push('Select filtering failed');
    await field.press('Enter');
    await field.fill('');
    await page.keyboard.press('Escape');
    await field.click();
    if ((await page.locator('[role=option][aria-selected=true]').count()) !== 2)
      row.errors.push('Select ignored keyboard choice');
    await capture(page, { path: join(output, fw + 'SelectOpen320.png') });
    if (
      (await page.locator('[data-slot=remove] svg').count()) !== 2 ||
      (await page.locator('[data-slot=option-check] svg').count()) !== 2
    )
      row.errors.push('Select UI icons missing');
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Очистить' }).click({ timeout: 3000 });
    if (await page.locator('[data-slot=tag]').count()) row.errors.push('Selection not cleared');
    row.multiple = true;
  }
  if (fw !== 'react' && name === 'Pagination') {
    const jump = page.locator('input');
    await jump.fill('99', { timeout: 3000 });
    await jump.press('Enter');
    const expectPage = async (value) =>
      page.waitForFunction(
        (expected) =>
          document.querySelector('[aria-current=page]')?.textContent?.trim() === expected,
        value,
        { timeout: 2500 },
      );
    await expectPage('4');
    await page.locator('select').selectOption({ label: '20 / стр.' }, { timeout: 2000 });
    await expectPage('1');
    row.resized = true;
  }
  if (fw !== 'react' && (name === 'DatePicker' || name === 'TimePicker')) {
    const field = page.getByRole('textbox').first();
    await field.press('ArrowDown');
    const panel = page.getByRole('dialog');
    if (!(await panel.isVisible())) row.errors.push('Picker did not open');
    if (name === 'TimePicker') {
      const seconds = page.getByRole('listbox', { name: 'Секунды' });
      if ((await seconds.getByRole('option').count()) !== 4)
        row.errors.push('Incorrect second step');
      await seconds.getByRole('option', { name: '30', exact: true }).press('Enter');
    } else {
      await page.keyboard.press('ArrowRight');
      if ((await page.locator(':focus').getAttribute('aria-label')) !== '2028-03-01')
        row.errors.push('Incorrect calendar focus');
      await page.keyboard.press('Enter');
    }
    const expected = name === 'TimePicker' ? '09:30:30' : '2028-03-01';
    row.immediateValue = await field.inputValue();
    await page.waitForFunction(
      (value) => document.querySelector('app-example input')?.value === value,
      expected,
      { timeout: 2000 },
    );
    row.committedValue = await field.inputValue();
    if (row.committedValue !== expected) row.errors.push('Picker value changed after commit');
    if (await panel.isVisible()) row.errors.push('Picker did not close');
    await field.focus();
  }
  if (fw !== 'react' && name === 'Table') {
    const checkbox = page.getByRole('checkbox', { name: 'Выбрать Каталог' });
    if (!(await checkbox.isChecked())) row.errors.push('Missing default row selection');
    await checkbox.press('Space');
    if (await checkbox.isChecked()) row.errors.push('Could not uncheck row');
    const toggle = page.locator('tbody button[aria-expanded]');
    await toggle.press('Enter');
    const detail = page.locator('[data-slot=expanded-row]');
    if ((await detail.textContent()) !== 'Статус проекта — План')
      row.errors.push('Incorrect detail row');
    await capture(page, { path: join(output, fw + 'TableDetails320.png') });
    await toggle.press('Space');
    if (await detail.count()) row.errors.push('Detail row did not close');
    await checkbox.focus();
  }
  if (fw !== 'react' && name === 'DataGrid') {
    const radio = page.getByRole('radio');
    await radio.press('Space');
    if (!(await radio.isChecked())) row.errors.push('Radio selection failed');
    await page.locator('input').first().focus();
  }
  if (fw !== 'react' && name === 'CodeBlock') {
    await page.evaluate(() =>
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: async (code) => {
            window.saved = code;
          },
        },
        configurable: true,
      }),
    );
    const button = page.locator('[data-ui=code-block] button');
    await button.click({ timeout: 3000 });
    await page.getByText('Скопировано', { exact: true }).waitFor({ timeout: 3000 });
    if (await page.evaluate(() => window.saved !== document.querySelector('pre code').textContent))
      throw Error('wrong text');
    await page.evaluate(
      () =>
        (navigator.clipboard.writeText = async () => {
          throw Error('denied');
        }),
    );
    await button.click({ timeout: 3000 });
    await page.getByText('Не удалось скопировать', { exact: true }).waitFor({ timeout: 3000 });
  }
  if (fw !== 'react' && name === 'MarkdownEditor') {
    const command = async (key) =>
      page.locator('[data-command=' + key + ']').click({ timeout: 2500 });
    const area = page.locator('textarea'),
      preview = page.locator('[data-ui=markdown-editor-preview]');
    await command('live');
    await area.fill('**Проверка**');
    await preview.locator('strong').filter({ hasText: 'Проверка' }).waitFor({ timeout: 2500 });
    await capture(page, { path: join(output, fw + name + 'Live320.png') });
    await command('preview');
    if (await area.isVisible()) row.errors.push('Editor remains visible in preview');
    await command('edit');
    if ((await preview.isVisible()) || (await area.inputValue()) !== '**Проверка**')
      row.errors.push('Edit state was lost');
  }
  await keyboard(page, name, row);
  if (name === 'Tree') {
    const branch = page.getByRole('treeitem').first();
    await page.keyboard.press('Home');
    await page.keyboard.press('ArrowLeft');
    await page.locator('[role=treeitem][aria-expanded=false]').first().waitFor({ timeout: 2000 });
    row.collapsed = (await branch.getAttribute('aria-expanded')) === 'false';
    await page.keyboard.press('ArrowRight');
    await page.getByRole('treeitem').nth(1).waitFor({ timeout: 2000 });
    row.expanded = (await branch.getAttribute('aria-expanded')) === 'true';
    await page.keyboard.press('ArrowRight');
    row.childFocused = await page
      .getByRole('treeitem')
      .nth(1)
      .evaluate((node) => {
        const active = node.ownerDocument.activeElement;
        return (
          node === active || (!!node.id && active.getAttribute('aria-activedescendant') === node.id)
        );
      });
  }
  if (name === 'TreeSelect' || name === 'Select') {
    const trigger =
      name === 'TreeSelect' && fw !== 'react'
        ? page.locator('[data-slot=trigger]').first()
        : page.getByRole('combobox').first();
    await trigger.press('ArrowDown', { timeout: 2500 });
    const content = page.getByRole(name === 'TreeSelect' ? 'treeitem' : 'option').first();
    await content.waitFor({ state: 'visible', timeout: 2500 });
    row.openedByArrow = (await trigger.getAttribute('aria-expanded')) === 'true';
    await page.keyboard.press('Escape');
    await content.waitFor({ state: 'hidden', timeout: 2500 });
    row.closedByEscape = await trigger.evaluate(
      (node) =>
        node.getAttribute('aria-expanded') === 'false' && node === node.ownerDocument.activeElement,
    );
  }
  if (fw !== 'react' && name === 'Slider') {
    const thumb = page.getByRole('slider');
    for (const [key, expected] of [
      ['ArrowRight', '26'],
      ['End', '100'],
      ['Home', '0'],
    ]) {
      if (key !== 'ArrowRight') await thumb.press(key);
      row[key] = await thumb.getAttribute('aria-valuenow', { timeout: 2000 });
      await page.waitForFunction(
        (value) =>
          document.querySelector('[role="slider"]')?.getAttribute('aria-valuenow') === value,
        expected,
        { timeout: 2000 },
      );
    }
  }
  if (fw !== 'react' && name === 'BarChart') {
    const legend = page.locator('figure button[aria-pressed]').first();
    if ((await legend.getAttribute('aria-pressed')) !== 'false')
      row.errors.push('Enter did not hide the series');
    await legend.press('Enter');
    const marks = page.locator('[data-chart-index]');
    if ((await marks.count()) < 1) throw Error('Missing focusable data marks');
    await marks.first().focus();
    await page.keyboard.press('End');
    if (!(await marks.last().evaluate((el) => el === document.activeElement)))
      row.errors.push('Chart end key failed');
    await page.keyboard.press('Home');
    if (!(await marks.first().evaluate((el) => el === document.activeElement)))
      row.errors.push('Chart home key failed');
    await capture(page, { path: join(output, fw + 'BarChartFocus320.png') });
    await page.keyboard.press('Escape');
  }
}

async function touch(page, name, url, row) {
  const role = touchRoles[name];
  if (!role) return;
  await page.goto(url + '?' + name);
  const control = page.getByRole(role).first();
  await control.waitFor({ timeout: 5000 });
  const before = await snapshot(page);
  if (name === 'Tabs') {
    const next = page.getByRole('tab', { selected: false }).first();
    const label = (await next.innerText()).trim();
    await next.tap({ timeout: 3000 });
    row.touch = !!label && (await snapshot(page)).selected === label;
  } else if (name === 'Checkbox' || name === 'Switch') {
    await control.tap({ timeout: 3000 });
    const changed = (await snapshot(page)).checked !== before.checked;
    await control.tap({ timeout: 3000 });
    row.touch = changed && (await snapshot(page)).checked === before.checked;
  } else {
    await control.tap({ timeout: 3000 });
    const after = await snapshot(page);
    row.touch = after.expanded > before.expanded || after.dialogs > before.dialogs;
  }
  if (!row.touch) row.errors.push('Touch did not change the expected state');
}

async function check(fw) {
  const parent = join(root, 'examples', fw);
  const dir = mkdtempSync(join(parent, '.catalog-parity-'));
  let server, browser;
  try {
    prepare(dir, fw);
    const config = {
      root: dir,
      logLevel: 'error',
      configFile: fw === 'vue' ? join(parent, 'vite.config.ts') : false,
      build: { minify: false },
    };
    await build(config);
    server = await preview({ ...config, preview: { host: '127.0.0.1', port: 0, open: false } });
    const url = 'http://127.0.0.1:' + server.httpServer.address().port + '/';
    browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
    const page = await browser.newPage();
    const finger = await browser.newPage({ hasTouch: true, viewport: { width: 360, height: 740 } });
    const results = {};
    let row;
    for (const target of [page, finger]) {
      target.on('pageerror', (e) => row.errors.push(e.message));
      target.on('console', (m) => {
        if (m.type() === 'error') row.errors.push(m.text());
      });
    }
    for (const { name } of entries) {
      row = results[name] = { sizes: [], errors: [] };
      try {
        await inspect(page, fw, name, url, row);
        await touch(finger, name, url, row);
      } catch (error) {
        row.errors.push(error.message);
      }
      if (row.errors.length) {
        process.exitCode = 1;
        console.error(fw, name, row.errors);
      }
      write(join(output, fw + '.json'), JSON.stringify(results, null, 2));
    }
    console.log(
      fw,
      Object.keys(results).length,
      'examples',
      Object.values(results).filter((r) => r.errors.length).length,
      'with errors',
    );
  } finally {
    for (const context of browser?.contexts() ?? []) await context.close();
    await browser?.close();
    if (server) await server.close();
    if (dirname(dir) === parent) rmSync(dir, { recursive: true, force: true });
  }
}
if (!entries.length) throw Error('Empty component catalog');
const supported = ['react', 'vue', 'angular'];
const requested = process.argv.slice(2);
for (const fw of requested.length ? requested : supported) {
  if (!supported.includes(fw)) throw Error('Unsupported framework ' + fw);
  await check(fw);
}
