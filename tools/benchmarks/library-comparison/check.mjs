import {
  control,
  composition,
  participantRows,
  direct,
  filtered,
  dependent,
} from './composition.mjs';
import assert from 'node:assert/strict';

export async function inspect(p, form, shot) {
  p.setDefaultTimeout(3000);
  const t = (id) => (form ? p.getByTestId(id) : control(p, id));
  const has = async (id) => t(id).waitFor({ state: 'visible' });
  const gone = async (id) => t(id).waitFor({ state: 'hidden', timeout: 1100 });
  async function key(id) {
    const el = t(id);
    await el.waitFor({ state: 'visible' });
    for (let n = 0; n < 45; n++) {
      if (await el.evaluate((node) => node === document.activeElement)) break;
      await p.keyboard.press('Tab');
    }
    assert(await el.evaluate((n) => n.matches(':focus')));
    await p.keyboard.press('Enter');
  }
  async function layout(name) {
    await p.screenshot({ path: shot + name + '.png' });
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    assert(
      await p.evaluate(() =>
        [...document.querySelectorAll('button,input,textarea,select')].every((e) => {
          if (!e.getClientRects().length) return true;
          if (e.tabIndex < 0 && e.getAttribute('aria-hidden') === 'true' &&
              getComputedStyle(e).visibility === 'hidden') return true;
          return !!(
            e.labels?.length ||
            e.innerText?.trim() ||
            e.getAttribute('aria-label') ||
            e.getAttribute('aria-labelledby') ||
            e.title ||
            e.placeholder
          );
        }),
      ),
    );
  }
  if (form) {
    const project = (v) => t('project').selectOption(v);
    const code = (v) => t('code').fill(v);
    const submit = () => key('submit');
    const delay = () => p.waitForTimeout(330);
    await t('team').selectOption('dev');
    await project('website');
    await code('demo');
    await t('comment').fill('note');
    await layout('website');
    await submit();
    await delay();
    await gone('result');
    await t('url').fill('bad');
    await t('consent').check();
    await submit();
    await delay();
    await gone('result');
    await t('url').fill('ftp://example.org');
    await submit();
    await delay();
    await gone('result');
    await t('url').fill('https://example.org');
    await t('consent').uncheck();
    await submit();
    await delay();
    await gone('result');
    await t('consent').check();
    await submit();
    await has('result');
    const result = async () => JSON.parse(await t('result').innerText());
    const sent = await result();
    assert.deepEqual(
      { ...sent, url: new URL(sent.url).href },
      {
        url: 'https://example.org/',
        consent: true,
        project: 'website',
        team: 'dev',
        code: 'demo',
        comment: 'note',
      },
    );
    assert.equal(sent.comment, 'note');
    await code('admin');
    await submit();
    await project('library');
    await delay();
    await gone('error');
    await gone('url');
    await gone('consent');
    if (dependent) {
      await project('website');
      assert.equal(await t('url').inputValue(), '');
      assert.equal(await t('consent').isChecked(), false);
      assert.equal(await t('comment').inputValue(), 'note');
      assert.equal(await t('code').inputValue(), 'admin');
      await project('library');
    }
    await code('offline');
    await submit();
    await has('error');
    await code('admin');
    await submit();
    await has('error');
    await code('valid');
    await submit();
    await has('result');
    assert.deepEqual(await result(), {
      team: 'dev',
      project: 'library',
      comment: 'note',
      code: 'valid',
    });
    await t('team').selectOption('design');
    assert.equal(await t('project').inputValue(), '');
    await project('docs');
    await submit();
    await key('reset');
    await delay();
    await gone('result');
    await gone('error');
    assert.equal(await t('code').inputValue(), '');
    await layout('reset');
    return;
  }
  const rows = () =>
    (composition ? participantRows(p) : p.locator('[data-testid^="row-"]')).allTextContents();
  const search = (v) => t('search').fill(v);
  await has('row-1');
  await layout('list');
  async function chooseCity(label) {
    const city = p.getByRole('combobox', { name: 'Город', exact: true });
    if (await city.evaluate((el) => el.tagName === 'SELECT')) {
      await city.selectOption({ label });
    } else {
      await city.click();
      await p.getByRole('option', { name: label, exact: true }).click();
    }
  }
  if (filtered) {
    await chooseCity('Казань');
    await has('row-2');
    assert.equal((await rows()).length, 1);
    await search('Анна');
    await has('empty');
    await p.getByRole('button', { name: 'Сбросить', exact: true }).click();
    await has('row-1');
    assert.equal((await rows()).length, 3);
    assert.equal(await t('search').inputValue(), '');
  }
  if (direct) {
    const city = p.getByRole('combobox', { name: 'Фильтр по городу' });
    async function choose(label) {
      if (await city.evaluate((el) => el.tagName === 'SELECT')) {
        await city.selectOption({ label });
      } else {
        await city.click();
        await p.getByRole('option', { name: label, exact: true }).click();
      }
    }
    await choose('Казань');
    await has('row-2');
    assert.equal((await rows()).length, 1);
    await choose('Все города');
    await has('row-1');
    assert.equal((await rows()).length, 3);
  }
  for (const [term, n] of [
    ['Марк', 1],
    ['anna@', 1],
    ['Москва', 2],
    ['xyz', 0],
  ]) {
    await search(term);
    await p.waitForTimeout(190);
    assert.equal((await rows()).length, n);
  }
  await has('empty');
  await search('');
  await key('sort');
  assert.match((await rows())[0], /Нина/);
  await t('select-1').press('Space');
  assert(await t('select-1').isChecked());
  await key('edit-1');
  await t('name').fill('Test');
  await key('cancel');
  await gone('name');
  await p.waitForTimeout(380);
  assert(
    await p.evaluate(() => document.activeElement !== document.body),
    'Lost focus after cancel',
  );
  assert.match(await t('row-1').innerText(), /Анна/);
  await key('add');
  await layout('dialog');
  await t('email').fill('test@example.org');
  await key('save');
  await has('name');
  await t('name').fill('offline');
  await t('city').fill('Пермь');
  await t('email').fill('bad');
  await key('save');
  await has('name');
  await t('email').fill('test@example.org');
  await key('save');
  await has('error');
  assert.equal(await t('name').inputValue(), 'offline');
  await t('name').fill('Иван');
  await key('save');
  await gone('name');
  assert.equal((await rows()).length, 4);
  if (filtered) {
    await chooseCity('Пермь');
    assert.equal((await rows()).length, 1);
    assert.match((await rows())[0], /Иван/);
    await p.getByRole('button', { name: 'Сбросить', exact: true }).click();
    await has('row-1');
  }
  await key('edit-1');
  await t('name').fill('Алла');
  await key('save');
  await gone('name');
  assert.match(await t('row-1').innerText(), /Алла/);
  await key('delete-1');
  await p.keyboard.press('Escape');
  await gone('confirm');
  await has('row-1');
  await p.waitForTimeout(380);
  assert(
    await p.evaluate(() => document.activeElement !== document.body),
    'Lost focus after Escape',
  );
  await key('delete-1');
  await key('confirm');
  await gone('row-1');
  await p.waitForTimeout(420);
  assert(
    await p.evaluate(
      () =>
        document.activeElement !== document.body &&
        document.activeElement.matches('input,button,[tabindex]'),
    ),
  );
  await key('simulate');
  await has('error');
  await key('retry');
  await has('loading');
  await has('row-2');
}
