// Run after astro build. Playwright may be installed separately via NODE_PATH.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { access, readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = resolve(process.argv[2] ?? fileURLToPath(new URL('../dist', import.meta.url)));
const origin = 'http://127.0.0.1:4402';
const url = origin + '/landing/';
const html = await readFile(resolve(root, 'landing/index.html'), 'utf8');
assert.equal(html.match(/<h1\b/g)?.length, 1);
assert.match(html.replaceAll('&nbsp;', ' ').replaceAll('\u00a0', ' '),
  /<h1>Библиотека UI-компонентов для разработчиков и LLM<\/h1>/);
assert.ok(html.includes('<h3>Проекты</h3>'), 'Rebuild @dreadnought/react before building docs');
assert.match(html, /property="og:image"/);
assert.match(html, /name="twitter:card"/);
assert.match(html, /name="twitter:image:alt" content="[^"]+"/);
const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
assert.equal(schema.name, html.match(/<title>([^<]+)<\/title>/)[1]);
assert.equal(schema.mainEntity.name, 'Dreadnought');
await access(resolve(root, 'brand/landing-share.png'));
for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
  if (href.startsWith('#')) assert.ok(html.includes('id="' + href.slice(1) + '"'), href);
  if (href.startsWith('/')) await access(resolve(root, '.' + href + (href.endsWith('/') ? 'index.html' : '')));
}
assert.match(await readFile(resolve(root, 'index.html'), 'utf8'), /href="\/landing\/"/);
if (process.env.SITE_URL) {
  const canonical = new URL('/landing/', process.env.SITE_URL).href;
  assert.equal(schema.url, canonical);
  assert.equal(schema.image, new URL('/brand/landing-share.png', canonical).href);
  assert.ok(html.includes('property="og:url" content="' + canonical + '"'));
  assert.ok(html.includes('rel="canonical" href="' + canonical + '"'));
  assert.ok((await readFile(resolve(root, 'sitemap.xml'), 'utf8')).includes('<loc>' + canonical + '</loc>'));
  assert.ok((await readFile(resolve(root, 'robots.txt'), 'utf8')).includes(new URL('/sitemap.xml', canonical).href));
}
console.log('SEO passed');

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH, timeout: 90000, ignoreDefaultArgs: ['--hide-scrollbars'],
});
async function watchPageWidth(page) {
  await page.evaluate(() => {
    window.pageWidths = new Set([document.body.offsetWidth]);
    new ResizeObserver(() => window.pageWidths.add(document.body.offsetWidth)).observe(document.body);
  });
}
async function checkReload(page) {
  await page.reload();
  await page.waitForFunction(() => !document.querySelector('.intro') ||
    !document.querySelector('.intro-choice').hidden, null, { polling: 100 });
  assert.equal(await page.locator('.intro').count(), 0, 'Unexpected sound prompt');
  console.log('Intro dismissed at', await page.evaluate(() => Math.round(performance.now())));
}
try {
  for (const mobile of [false, true]) {
    const page = await browser.newPage({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      hasTouch: mobile,
      isMobile: mobile,
      reducedMotion: mobile ? 'reduce' : 'no-preference',
    });
    const errors = [];
    const requests = [];
    let breakGallery = false;
    page.on('pageerror', error => errors.push(error.stack ?? error.message));
    await page.route('**/*', route => {
      const target = new URL(route.request().url());
      const path = target.pathname;
      requests.push(path);
      if (breakGallery && path.includes('/ScreenGallery.') && path.endsWith('.js')) {
        return route.fulfill({ contentType: 'application/javascript', body: 'throw Error("offline gallery")' });
      }
      const file = resolve(root, '.' + path + (path.endsWith('/') ? 'index.html' : ''));
      if (target.origin !== origin || !file.startsWith(root + sep)) return route.abort();
      if (mobile && path === '/screens/files-mobile.webp') return route.abort();
      return route.fulfill({ path: file });
    });
    await page.goto(url, { timeout: 90000 });
    assert.deepEqual(await page.locator('main :is(h1,h2,h3,h4,h5,h6)').evaluateAll(headings =>
      headings.map(el => el.tagName)), ['H1', 'H2', 'H2', 'H3', 'H3', 'H3', 'H2', 'H3', 'H2', 'H3',
      'H2', 'H3', 'H3', 'H3', 'H3', 'H2']);
    assert.equal(await page.locator('#ai-title').textContent(), 'Документация для моделей');
    assert.deepEqual(await page.locator('main .chapter, main .benchmark').evaluateAll(sections =>
      sections.filter(section => !section.querySelector('h2[id], h3[id]')?.id ||
        section.getAttribute('aria-labelledby') !== section.querySelector('h2[id], h3[id]').id)
        .map(section => section.id || section.className)), []);
    assert.equal(await page.locator('header a[href="/"]').count(), 1);
    await page.locator('[data-mute]').waitFor();
    await watchPageWidth(page);
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).overflowY), 'hidden');
    assert.ok(await page.locator('#screens-title').evaluate(heading =>
      heading.getAnimations().some(animation => animation.animationName === 'silver-light')) === !mobile);
    assert.ok(!requests.includes('/demo/select.mp4'));
    assert.equal(requests.filter(path => path.endsWith('.webp')).length, 6);
    if (mobile) {
      await page.getByText('Превью недоступно').waitFor();
      assert.ok(Number(await page.locator('.intro').getAttribute('data-failures')) > 0);
    }
    if (!mobile) {
      await page.evaluate(() => {
        const intro = document.querySelector('.intro');
        const observer = new MutationObserver(() => {
          observer.disconnect();
          const loader = intro.querySelector('.iris').getBoundingClientRect();
          const horizon = document.querySelector('[data-horizon]');
          const surface = horizon.querySelector('[data-surface]').getBoundingClientRect();
          const aligned = ['left', 'top', 'width', 'height'].every(key =>
            Math.abs(loader[key] - surface[key]) < 1);
          window.horizonCheck = aligned && horizon.getAnimations().some(animation =>
            animation.effect.getKeyframes().every(frame => frame.transform && !frame.width && !frame.height));
        });
        observer.observe(intro, { attributes: true, attributeFilter: ['data-opening'] });
      });
    }
    await page.locator(mobile ? '[data-mute]' : '[data-enable]').click();
    await page.locator('.intro').waitFor({ state: 'detached' });
    await page.waitForFunction(() => getComputedStyle(document.documentElement).overflowY !== 'hidden');
    assert.deepEqual(await page.evaluate(() => [...window.pageWidths]), [page.viewportSize().width]);
    if (!mobile) assert.ok(await page.evaluate(() => window.horizonCheck));
    assert.equal(await page.evaluate(() => sessionStorage.getItem('dreadnought.landing.sound')), mobile ? 'off' : 'on');
    requests.length = 0;
    await checkReload(page);
    assert.equal(await page.locator('main').evaluate(el => el.inert), false);
    assert.equal(await page.locator('[data-sound-toggle]').getAttribute('aria-pressed'), String(!mobile));
    if (mobile) {
      assert.ok(!requests.includes('/audio/abyss-bed.mp3'));
      assert.equal(await page.locator('html.lenis, .page-scroll').count(), 0);
      const menu = page.getByRole('button', { name: 'Меню', exact: true });
      const links = page.locator('#mobile-links');
      await menu.tap();
      await links.waitFor();
      await menu.press('Tab');
      assert.ok(await links.locator('a').first().evaluate(el => el === document.activeElement));
      await page.keyboard.press('Escape');
      await links.waitFor({ state: 'hidden' });
      assert.ok(await menu.evaluate(el => el === document.activeElement));
      await menu.tap();
      await links.locator('a[href="#faq"]').tap();
      await links.waitFor({ state: 'hidden' });
      await page.waitForFunction(() => location.hash === '#faq' && document.querySelector('#faq').getBoundingClientRect().top < innerHeight);
    }
    if (!mobile) {
      for (const enabled of [false, true, false, true]) {
        await page.locator('[data-sound-toggle]').click();
        assert.equal(await page.evaluate(() => sessionStorage.getItem('dreadnought.landing.sound')), enabled ? 'on' : 'off');
        await checkReload(page);
        await page.locator('[data-sound-toggle]:enabled[aria-pressed="' + enabled + '"]').waitFor();
        console.log('Restored sound', enabled);
      }
    }
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.locator('#screen-list').scrollIntoViewIfNeeded();
    await page.locator('#screen-list').press('ArrowRight');
    await page.locator('figure[aria-current] img[alt*="Канбан"]').waitFor();
    await page.locator('#screen-list').press('Home');
    await page.locator('figure[aria-current] img[alt*="Файловый"]').waitFor();
    for (const id of ['layers', 'customization', 'ai']) {
      await page.locator('#' + id).evaluate(el => el.scrollIntoView({ block: 'center' }));
      if (id === 'customization') {
        const overflow = await page.locator('#customization [data-slot="scroll-container"]').evaluate(async el => {
          let vertical = 0;
          const start = performance.now();
          do {
            await new Promise(requestAnimationFrame);
            vertical = Math.max(vertical, el.scrollHeight - el.clientHeight);
          } while (performance.now() - start < 1200);
          return { vertical, horizontal: el.scrollWidth > el.clientWidth };
        });
        assert.deepEqual(overflow, { vertical: 0, horizontal: mobile });
        const projects = page.locator('#customization');
        const search = projects.getByPlaceholder('Поиск', { exact: true });
        const columns = () => projects.locator('thead th').evaluateAll(cells =>
          cells.map(cell => [cell.offsetLeft, cell.offsetWidth]));
        const initial = await columns();
        assert.equal(initial.length, 5);
        await search.fill('x');
        await projects.getByText('Нет записей').waitFor();
        assert.deepEqual(await columns(), initial);
        await search.fill('Редактор');
        await projects.getByText('Редактор тем', { exact: true }).waitFor();
        assert.deepEqual(await columns(), initial);
        await projects.getByRole('button', { name: 'Очистить поиск' }).click();
        assert.equal(await search.inputValue(), '');
        assert.ok(await search.evaluate(input => document.activeElement === input));
        await projects.locator('tbody tr').nth(4).waitFor();
        assert.deepEqual(await columns(), initial);
      }
      await page.locator('#' + id + ' astro-island:not([ssr])').waitFor({ state: 'attached' });
    }
    await page.getByRole('tab', { name: 'Уведомления' }).click();
    await page.locator('#ai [role="tab"][aria-selected="true"]').filter({ hasText: 'Уведомления' }).waitFor();
    await page.getByRole('button', { name: 'Студия', exact: true }).click();
    await page.locator('#customization [data-theme="studio"]').waitFor();
    await page.locator('#layers button').filter({ hasText: /^3$/ }).first().click();
    await page.locator('#layers output').filter({ hasText: '21–30' }).waitFor();
    const question = page.locator('#faq h3 button').first();
    await question.press('Enter');
    await page.locator('#faq .answer').first().waitFor();
    await question.press('Space');
    await page.locator('#faq .answer').first().waitFor({ state: 'hidden' });
    assert.equal(await page.locator('.start a').getAttribute('href'), '/getting-started/');
    const film = page.waitForRequest('**/demo/select.mp4');
    const watch = page.getByRole('button', { name: 'Демо 0:46', exact: true });
    const video = page.locator('video[poster="/demo/select-preview.webp"]');
    if (!mobile) {
      await watch.hover();
      await page.locator('[data-mode="preview"] video').waitFor();
      const box = await video.boundingBox();
      const button = await watch.boundingBox();
      assert.ok(box.width <= 321 && Math.abs(box.width / box.height - 16 / 9) < .01);
      assert.ok(Math.abs(box.x + box.width / 2 - button.x - button.width / 2) < 2);
      assert.ok(Math.abs(box.y + box.height / 2 - button.y - button.height / 2) < 2);
      assert.ok(!requests.includes('/demo/select.mp4'));
    }
    await watchPageWidth(page);
    await watch.click();
    await page.locator('[data-mode="open"] video').waitFor();
    await film;
    await page.waitForFunction(() => document.querySelector('video').getBoundingClientRect().width >= innerWidth - 1);
    assert.equal(await video.evaluate(v => v.controls), false);
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => document.activeElement.matches('.watch') && document.querySelector('video').paused);
    assert.equal(await page.locator('[data-mode="idle"] video').count(), 1);
    await page.waitForFunction(() => getComputedStyle(document.documentElement).overflowY !== 'hidden');
    assert.deepEqual(await page.evaluate(() => [...window.pageWidths]), [page.viewportSize().width]);
    assert.deepEqual(errors, []);
    if (mobile) {
      await page.goto(url + '#ai');
      await page.reload();
      await page.locator('.intro').waitFor({ state: 'detached' });
      await page.locator('#ai astro-island:not([ssr])').waitFor({ state: 'attached' });
      await page.waitForFunction(() => document.querySelector('#ai').getBoundingClientRect().top < innerHeight);
      assert.deepEqual(errors, []);
      // Simulate an island that never reports its first frame.
      breakGallery = true;
      const failedModule = page.waitForRequest('**/ScreenGallery.*.js');
      await page.goto(url + '?failed-gallery');
      await failedModule;
      await page.locator('.intro').waitFor({ state: 'detached', timeout: 12000 });
      assert.equal(await page.locator('#screen-list canvas[width]').count(), 0);
      assert.equal(await page.locator('main').evaluate(el => el.inert), false);
    }
    console.log(mobile ? 'Mobile, reduced motion and failed image passed' : 'Desktop and sound passed');
    await page.close();
  }
} finally {
  await browser.close();
}
