import { build, preview } from 'vite';
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || 'playwright');
import { instrument, verifyContract, charts, controls } from './adapterContracts.mjs';
const contracts = process.env.PARITY_CONTRACTS === '1';
const all = JSON.parse(readFileSync('tools/catalog/dist/catalog.json', 'utf8')).entries.filter(
  (e) => e.kind === 'component',
);
const entries = contracts
  ? [...controls, ...charts].map((name) => {
      const entry = all.find((e) => e.name === name);
      if (!entry) throw Error('Missing component ' + name);
      return entry;
    })
  : all;
if (!entries.length) throw Error('Empty component catalog');
for (const fw of process.argv.length > 2 ? process.argv.slice(2) : ['vue', 'angular']) {
  if (!['vue', 'angular'].includes(fw)) throw Error(fw);
  const vue = fw === 'vue',
    parent = resolve('examples', fw),
    root = mkdtempSync(join(parent, '.hydrate-'));
  let server, browser;
  try {
    const write = (name, text) => writeFileSync(join(root, name), text);
    let imports = vue
      ? "import {createSSRApp} from 'vue'\n"
      : "import '@angular/compiler';import {bootstrapApplication,provideClientHydration} from '@angular/platform-browser';import {provideZonelessChangeDetection} from '@angular/core';const providers=[provideZonelessChangeDetection(),provideClientHydration()]\n";
    for (const { name, bindings } of entries) {
      if (!/^[A-Za-z]+$/.test(name)) throw Error(name);
      const file = name + (vue ? '.vue' : '.ts');
      const source = bindings.find((x) => x.id === fw + '-ui').examples[0].code;
      write(file, contracts ? instrument(name, source, vue) : source);
      imports +=
        'import ' +
        (vue ? 'Case' + name : '{ExampleComponent as Case' + name + '}') +
        ' from "./' +
        file +
        '"\n';
    }
    imports += 'const cases={' + entries.map((e) => e.name + ':Case' + e.name).join(',') + '};\n';
    write(
      'server.ts',
      imports +
        (vue
          ? "import {renderToString} from 'vue/server-renderer';export const render=async name=>'<html><body><app-example>'+await renderToString(createSSRApp(cases[name]))+'</app-example></body></html>'"
          : "import {renderApplication,provideServerRendering} from '@angular/platform-server';export const render=name=>renderApplication(ctx=>bootstrapApplication(cases[name],{providers:[...providers,provideServerRendering()]},ctx),{document:'<html><body><app-example></app-example></body></html>',url:'http://localhost/',allowedHosts:['localhost']})"),
    );
    write(
      'client.ts',
      imports +
        'const C=cases[location.search.slice(1)];' +
        (vue
          ? `import {createApp,h,nextTick} from 'vue'
const hydrated = createSSRApp(C)
hydrated.mount('app-example')
window.remount = async () => {
  hydrated.unmount()
  const app = createApp({ render: () => [h(C),h(C)] })
  app.mount('app-example')
  await nextTick()
  return () => app.unmount()
}
window.ready = true`
          : `import {createApplication} from '@angular/platform-browser'
bootstrapApplication(C,{providers}).then(async ref=>{
  await ref.whenStable()
  window.remount = async () => {
    ref.destroy()
    const app = await createApplication({providers:[provideZonelessChangeDetection()]})
    const root = document.body.appendChild(document.createElement('app-example'))
    for(let i=0;i<2;i++){
      const child = document.createElement('app-example')
      root.append(child)
      app.bootstrap(C, child)
    }
    await app.whenStable()
    return () => app.destroy()
  }
  window.ready=true
})`),
    );
    write(
      'index.html',
      '<!doctype html><html><body><script type=module src="./client.ts"></script></body></html>',
    );
    const cfg = {
      define: { __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'true' },
      root,
      configFile: vue ? join(parent, 'vite.config.ts') : false,
      logLevel: 'error',
    };
    await build({
      ...cfg,
      build: {
        ssr: 'server.ts',
        outDir: 'ssr',
        rollupOptions: {
          external: ['@angular/platform-server'],
          output: {
            entryFileNames: 'server.mjs',
          },
        },
      },
    });
    const { render } = await import(pathToFileURL(join(root, 'ssr/server.mjs')));
    await build(cfg);
    server = await preview({ ...cfg, preview: { host: '127.0.0.1', port: 0 } });
    const url = 'http://127.0.0.1:' + server.httpServer.address().port + '/';
    const script = readFileSync(join(root, 'dist/index.html'), 'utf8').match(
      /<script[^>]+src="[^"]+"[^>]*><\/script>/,
    )[0];
    browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
    const page = await browser.newPage();
    await page.route('**/favicon.ico', (r) => r.fulfill({ status: 204 }));
    const results = {};
    let errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error' || /hydration .*mismatch|NG05\d+/i.test(m.text()))
        errors.push(m.text());
    });
    for (const { name } of entries) {
      errors = [];
      const row = (results[name] = { errors });
      try {
        const html = await render(name);
        await page.route(
          url + '?' + name,
          (r) =>
            r.fulfill({
              contentType: 'text/html; charset=utf-8',
              body: html.replace(
                '</body>',
                '<script>window.original=document.querySelector("app-example").firstElementChild</script>' +
                  script +
                  '</body>',
              ),
            }),
          { times: 1 },
        );
        await page.goto(url + '?' + name);
        await page.waitForFunction(() => window.ready, null, { timeout: 15000 });
        Object.assign(
          row,
          await page.evaluate(() => ({
            reused: window.original ? window.original.isConnected : null,
            visible: document.querySelector('app-example').childElementCount > 0,
          })),
        );
        if (contracts) await verifyContract(page, name, vue);
        else {
          row.lifecycle = await page.evaluate(async () => {
            const destroy = await window.remount();
            const root = document.querySelector('body > app-example:last-of-type');
            const ids = Array.from(root.querySelectorAll('[id]'), (el) => el.id).filter(Boolean);
            const double = root.childElementCount >= 2;
            const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
            destroy();
            return { double, duplicates, detached: !window.original.isConnected };
          });
          const { double, duplicates, detached } = row.lifecycle;
          if (!double || !detached || duplicates.length)
            errors.push('Remount failed ' + JSON.stringify(row.lifecycle));
        }
        if (!row.reused || !row.visible) errors.push('Lost server node or missing client content');
      } catch (e) {
        errors.push(e.message);
      }
      if (errors.length) {
        console.error(fw, name, errors[0].slice(0, 240));
        process.exitCode = 1;
      }
    }
    writeFileSync(
      'tools/catalog/dist/' + (contracts ? 'contracts-' : 'hydration-') + fw + '.json',
      JSON.stringify(results, null, 2),
    );
    console.log(
      fw,
      entries.length,
      'errors',
      Object.values(results).filter((r) => r.errors.length).length,
      'reused',
      Object.values(results).filter((r) => r.reused).length,
    );
  } finally {
    await browser?.close();
    await server?.close();
    rmSync(root, { recursive: true, force: true });
  }
}
