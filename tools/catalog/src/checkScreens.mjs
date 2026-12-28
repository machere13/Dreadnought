import { preview } from 'vite';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || 'playwright');
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
async function exercise(page, fw, name) {
  const react = fw === 'react';
  const button = (text) => page.getByRole('button', { name: text, exact: true }).first();
  const see = (text) =>
    page.getByText(text, { exact: false }).first().waitFor({ state: 'visible' });
  const choose = async (index, text) => {
    if (react) {
      await page.getByRole('combobox').nth(index).click();
      await page.getByRole('option', { name: text, exact: true }).click();
    } else await page.locator('select').nth(index).selectOption({ label: text });
  };
  switch (name) {
    case 'files': {
      await button(react ? 'Открыть Документы' : 'Документы').click();
      await see('План релиза.md');
      await button(react ? 'Открыть План релиза.md' : 'План релиза.md').click();
      await see('завершить документацию');
      if (react) {
        await button('Действия План релиза.md').click();
        await page.getByText('Создать копию', { exact: true }).first().click();
      } else await button('Создать копию').click();
      await see('План релиза — копия.md');
      break;
    }
    case 'board': {
      if (react) await button('Действия: План релиза').click();
      else await page.locator('summary').first().press('Enter');
      await page.getByText('В колонку «Готово»', { exact: true }).first().click();
      await page
        .locator(react ? '[aria-label="Задачи: Готово"]' : '.columns > section:last-child')
        .getByText('План релиза', { exact: true })
        .waitFor();
      await button('Добавить задачу').press('Enter');
      const editor = page.getByRole('dialog');
      await editor.getByLabel(/Название/).fill('Проверить сборку');
      await editor.getByRole('button', { name: 'Сохранить' }).click();
      await editor.waitFor({ state: 'hidden' });
      await see('Проверить сборку');
      if (react) await button('Действия: Проверить сборку').click();
      else
        await page
          .locator('.task')
          .filter({ hasText: 'Проверить сборку' })
          .locator('summary')
          .press('Enter');
      await page.getByText('В архив', { exact: true }).filter({ visible: true }).first().click();
      await page.getByText('Архив (1)', { exact: true }).click();
      await page
        .getByText('Проверить сборку', { exact: true })
        .filter({ visible: true })
        .first()
        .click();
      await page
        .locator(react ? '[aria-label="Задачи: Запланировано"]' : '.columns > section:first-child')
        .getByText('Проверить сборку', { exact: true })
        .waitFor();
      break;
    }
    case 'analytics': {
      await choose(0, 'Сайт');
      await choose(1, '1000 дней');
      await page
        .locator('svg')
        .filter({ has: page.locator('path,polyline') })
        .first()
        .waitFor();
      await page.getByText('Количество', { exact: true }).first().waitFor({ state: 'attached' });
      await choose(2, 'Пусто');
      await see('За этот период данных нет');
      await choose(2, 'Ошибка');
      await button('Повторить загрузку').click();
      await see('Запросы и ошибки');
      break;
    }
    case 'dependent-form': {
      await choose(0, 'Разработка');
      await choose(1, 'Библиотека');
      const code = page.getByLabel(/Код заявки/).first();
      await code.fill('admin');
      await button('Отправить заявку').click();
      await see('Этот код занят');
      await code.fill('offline');
      await button('Отправить заявку').press('Enter');
      await see('Не удалось отправить заявку');
      await code.fill('test-42');
      await button('Отправить заявку').click();
      await see('Заявка отправлена');
      break;
    }
    case 'crud': {
      await see('Анна Смирнова');
      const q = page.getByPlaceholder(react ? 'Имя, email или город' : 'Поиск');
      await q.fill('Марк');
      await page.getByText('Анна Смирнова', { exact: true }).first().waitFor({ state: 'hidden' });
      await see('Марк Петров');
      await q.clear();
      await see('Анна Смирнова');
      await button(react ? 'Изменить Анна Смирнова' : 'Изменить').click();
      const form = page.getByRole('dialog');
      await form.locator('input').first().fill('Анна Иванова');
      await form
        .getByRole('button', { name: /Сохранить/ })
        .first()
        .click();
      await see('Анна Иванова');
      if (react) await choose(1, 'Ошибка загрузки');
      else await button('Ошибка загрузки').press('Enter');
      await see('Не удалось загрузить участников');
      await button('Повторить загрузку').click();
      await see('Анна Смирнова');
      break;
    }
    case 'chat': {
      const field = page.getByPlaceholder('Как устроена библиотека?');
      await field.fill('Какие слои есть?');
      await button('Отправить').click();
      await button('Остановить').click();
      await see('Ответ остановлен');
      await button('Повторить ответ').click();
      await see('Ответ готов');
      await button(react ? 'Источник: Архитектура' : 'Архитектура').click();
      const dialog = page.getByRole('dialog');
      await dialog.waitFor();
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });
      assert.ok(
        await button(react ? 'Источник: Архитектура' : 'Архитектура').evaluate(
          (el) => el === document.activeElement,
        ),
      );
      await button('Показать длинную историю').press('Enter');
      await see('Вопрос 20:');
      await button('К последнему сообщению').press('Enter');
      assert.ok(
        await page
          .getByRole('log')
          .evaluate(
            (el) =>
              el === document.activeElement &&
              el.scrollTop > 0 &&
              el.scrollHeight - el.scrollTop - el.clientHeight <= 2,
          ),
      );
      await button('Очистить чат').click();
      const failure = page.getByRole('checkbox', { name: 'Ошибка следующего ответа' });
      await failure.press('Space');
      assert.equal(await failure.isChecked(), true);
      await field.fill('Проверка повтора');
      await button('Отправить').click();
      await see('Ошибка ответа');
      await button('Повторить ответ').click();
      await see('Ответ готов');
      await page.getByText('Вопрос 20:').first().waitFor({ state: 'hidden' });
      break;
    }
  }
}
try {
  for (const fw of process.argv.length > 2 ? process.argv.slice(2) : ['react', 'vue', 'angular']) {
    assert.ok(['react', 'vue', 'angular'].includes(fw));
    const server = await preview({
      root: resolve('examples', fw),
      configFile: false,
      preview: { host: '127.0.0.1', port: 0 },
    });
    try {
      for (const name of ['files', 'board', 'analytics', 'dependent-form', 'crud', 'chat']) {
        const page = await browser.newPage({ viewport: { width: 360, height: 800 } });
        page.setDefaultTimeout(10000);
        page.setDefaultNavigationTimeout(30000);
        const errors = [];
        page.on('pageerror', (e) => errors.push(e.message));
        page.on('console', (m) => {
          if (m.type() === 'error') errors.push(m.text());
        });
        try {
          await page.route('**/favicon*', (r) => r.fulfill({ status: 204 }));
          await page.goto('http://127.0.0.1:' + server.httpServer.address().port + '/#' + name);
          await page.locator('button').first().waitFor();
          for (const width of [360, 1280]) {
            await page.setViewportSize({ width, height: 800 });
            for (const theme of ['dark', 'light']) {
              const gap = await page.evaluate(async (t) => {
                document.body.dataset.dreadnoughtSurface = t;
                await document.fonts.ready;
                await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                return document.documentElement.scrollWidth - innerWidth;
              }, theme);
              if (gap > 0) errors.push(width + ' ' + theme + ' overflow ' + gap);
            }
          }
          await page.setViewportSize({ width: 360, height: 800 });
          await exercise(page, fw, name);
        } catch (e) {
          errors.push(e.message.slice(0, 1300));
        } finally {
          await page.close();
        }
        if (errors.length) {
          console.error(fw, name, errors.slice(0, 4));
          process.exitCode = 1;
        } else console.log(fw, name, 'ok');
      }
    } finally {
      await server.close();
    }
  }
} finally {
  await browser.close();
}
