import { usesDialog, fingerprint } from './audit.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
import { jobs, root, base, mode } from './pilot.mjs';
import { dependent } from './composition.mjs';
import { inspect } from './check.mjs';
import { pathToFileURL } from 'node:url';
const profileFile = path.join(root, 'profile.json');
if (fs.existsSync(profileFile) && JSON.parse(fs.readFileSync(profileFile, 'utf8')) !== mode)
  throw Error('Profile mismatch');
const runtime = path.join(root, 'runtime');
const require = createRequire(path.join(runtime, 'package.json'));
const { chromium } = require('playwright');
const esbuild = require('esbuild');
const read = (f) => fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '');
const ui = path.join(runtime, 'ui');
fs.mkdirSync(ui, { recursive: true });
for (const k of ['button', 'dialog']) {
  const code = JSON.parse(read(path.join(root, k + '.json'))).files[0].content;
  fs.writeFileSync(
    path.join(ui, k + '.tsx'),
    code.replace('"cn"', '"./cn"').replace('"@/registry/new-york-v4/ui/button"', '"./button"'),
  );
}
fs.writeFileSync(
  path.join(ui, 'cn.js'),
  "import {clsx} from 'clsx'; import {twMerge} from 'tailwind-merge';export const cn=(...args)=>twMerge(clsx(args))",
);
const tw = require('tailwindcss')({
  content: [ui.replaceAll('\\', '/') + '/*.tsx'],
  theme: {
    extend: {
      colors: {
        background: '#fff',
        foreground: '#141e30',
        primary: { DEFAULT: '#2156dd', foreground: '#fff' },
        border: '#d4dbea',
        input: '#8292a5',
        muted: { DEFAULT: '#eee', foreground: '#475569' },
      },
    },
  },
});
const css = (
  await require('postcss')([tw]).process('@tailwind base;@tailwind utilities;', { from: undefined })
).css;
const allowed = {
  'radix-ui': ['radix-ui'],
  'shadcn-ui': ['ui/button', 'ui/dialog'],
  mui: ['@mui/material'],
  antd: ['antd'],
  dreadnought: ['@dreadnought/ui/react'],
};
const smoke = process.argv.includes('--starter');
const browser = await chromium.launch();
try {
  for (const j of jobs) {
    const dir = path.join(root, smoke ? 'validated-starters' : 'runs', j.id);
    if (smoke) {
      if (
        !j.caseId.includes('form') ||
        jobs.find((x) => x.caseId === j.caseId && x.lib === j.lib) !== j
      )
        continue;
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'App.jsx'), base(j.lib));
    }
    const file = path.join(dir, 'App.jsx');
    if (!fs.existsSync(file)) continue;
    const digest = smoke ? null : fingerprint(dir);
    const saved = path.join(dir, 'checks.json');
    if (fs.existsSync(saved)) {
      if (!smoke && JSON.parse(read(saved)).digest !== digest)
        throw Error('Stale checks for ' + j.id);
      continue;
    }
    const form = j.caseId.includes('form');
    const started = performance.now();
    const record = { digest, id: j.id, errors: [], screens: [] };
    try {
      const code = read(file);
      const deps =
        dependent && j.lib === 'dreadnought'
          ? [...allowed[j.lib], '@dreadnought/react/logic']
          : allowed[j.lib];
      let used = false;
      const imports = {
        name: 'kit',
        setup(build) {
          build.onResolve({ filter: /.*/ }, (args) => {
            if (args.importer === file) {
              if (deps.includes(args.path)) used = true;
              else if (!['react', 'react/jsx-runtime', 'react-dom'].includes(args.path))
                throw Error('Forbidden import ' + args.path);
            }
            if (/^react(-dom)?(\/|$)/.test(args.path)) return { path: require.resolve(args.path) };
          });
        },
      };
      const styles =
        j.lib === 'dreadnought'
          ? 'import "@dreadnought/themes/default.css";import "@dreadnought/ui/style.css";'
          : '';
      const result = await esbuild.build({
        stdin: {
          contents:
            styles +
            'import {createRoot} from "react-dom/client";import App from "./App.jsx"; createRoot(document.getElementById("root")).render(<App/>);',
          resolveDir: dir,
          loader: 'jsx',
        },
        nodePaths: [
          path.join(runtime, 'node_modules'),
          path.resolve('examples/react/node_modules'),
        ],
        alias: { ui },
        plugins: [imports],
        bundle: true,
        minify: true,
        jsx: 'automatic',
        outfile: path.join(dir, 'out.js'),
        loader: { '.woff2': 'dataurl' },
        logLevel: 'silent',
        define: { 'process.env.NODE_ENV': '"production"' },
      });
      assert(used, 'missing kit');
      if (!form && !usesDialog(code, j.lib, deps))
        record.errors.push('Missing assigned kit component in JSX');
      const pageFile = path.join(dir, 'index.html');
      const style = fs.existsSync(path.join(dir, 'out.css'))
        ? '<link rel="stylesheet" href="out.css">'
        : '';
      fs.writeFileSync(
        pageFile,
        '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
          style +
          '<style>body{margin:0}' +
          (j.lib === 'shadcn-ui' ? css : '') +
          '</style><div id="root"></div><script src="out.js"></script>',
      );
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
        const page = await context.newPage();
        page.on('pageerror', (e) => record.errors.push(String(e)));
        page.on('console', (m) => {
          if (m.type() === 'error') record.errors.push(m.text());
        });
        await context.route('**/*', (r) =>
          r
            .request()
            .url()
            .startsWith(pathToFileURL(dir).href + '/')
            ? r.continue()
            : r.abort(),
        );
        try {
          await page.goto(pathToFileURL(pageFile).href, { timeout: 15000 });
          if (smoke) {
            page.setDefaultTimeout(5000);
            await page.getByTestId('team').selectOption('dev');
            await page.getByTestId('project').selectOption('website');
            await page.getByTestId('code').fill('valid');
            await page.getByTestId('submit').click();
            await page.getByTestId('result').waitFor();
          } else await inspect(page, form, path.join(dir, String(width)));
          record.screens.push(width);
        } catch (e) {
          record.errors.push(width + ': ' + e.stack.slice(0, 470));
          await page.screenshot({ path: path.join(dir, width + 'error.png') }).catch(() => {});
        } finally {
          await context.close();
        }
      }
    } catch (e) {
      record.errors.push(e.message.slice(0, 450));
    }
    record.ms = performance.now() - started;
    fs.writeFileSync(path.join(dir, 'checks.json'), JSON.stringify(record));
    console.log(j.id, record.screens, record.errors[0]?.slice(0, 170));
  }
} finally {
  await browser.close();
}
