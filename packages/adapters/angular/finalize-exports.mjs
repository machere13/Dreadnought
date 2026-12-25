import { readFileSync, rmSync } from 'node:fs';

const dist = new URL('./dist/', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('package.json', dist), 'utf8'));

for (const path of ['logic', 'unstyled', 'forms']) {
  const entry = manifest.exports[`./${path}`];
  if (entry.types !== `./${path}/index.d.ts` || !entry.default.startsWith('./fesm2022/')) {
    throw new Error(`Invalid export paths for @dreadnought/angular/${path}`);
  }
  rmSync(new URL(`${path}/package.json`, dist), { force: true });
}
