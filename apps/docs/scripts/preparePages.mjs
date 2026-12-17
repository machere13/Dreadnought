import { cp, mkdir, readFile, readdir, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const origin = 'https://machere13.github.io';
const base = '/Dreadnought';
const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const output = process.argv[2];
if (!output) throw new Error('Provide a new output directory');
const landing = await readFile(join(dist, 'landing/index.html'), 'utf8');
if (!landing.includes(`rel="canonical" href="${origin}/landing/"`)) {
  throw new Error(`Build docs with SITE_URL=${origin} first`);
}

await mkdir(output);
await cp(dist, output, { recursive: true });
await mkdir(join(output, 'docs'));
await rename(join(output, 'index.html'), join(output, 'docs/index.html'));
await rename(join(output, 'landing/index.html'), join(output, 'index.html'));
await writeFile(join(output, '.nojekyll'), '');

const paths = /(["'`(]|&quot;)\/(?=(_astro|audio|brand|components|core|custom-components|demo|getting-started|screens|theming)\/|(?:catalog|knowledge-manifest|rag-index)\.json|markdown-upload-demo\.svg)/g;
for (const file of await readdir(output, { recursive: true })) {
  if (!/\.(html|css|js|xml|txt)$/.test(file) && file !== 'rag-index.json') continue;
  const path = join(output, file);
  const source = await readFile(path, 'utf8');
  const result = source
    .replace(/<loc>(.*?)<\/loc>/g, (_, url) => {
      const route = new URL(url).pathname;
      const target = route === '/' ? '/docs/' : route === '/landing/' ? '/' : route;
      return `<loc>${origin}${base}${target}</loc>`;
    })
    .replaceAll(origin + '/landing/', origin + base + '/')
    .replaceAll(origin + '/brand/', origin + base + '/brand/')
    .replaceAll(origin + '/sitemap.xml', origin + base + '/sitemap.xml')
    .replace(/(href[=:]["'`])\/(?=["'`])/g, `$1${base}/docs/`)
    .replace(/(["'`])\/landing\//g, `$1${base}/`)
    .replace(paths, `$1${base}/`);
  if (result !== source) await writeFile(path, result);
}
