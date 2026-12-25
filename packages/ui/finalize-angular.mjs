import { readFileSync, rmSync, writeFileSync } from 'node:fs';

const dir = new URL('./dist/angular/', import.meta.url);
const entry = new URL('fesm2022/dreadnought-ui-angular.mjs', dir);
const code = readFileSync(entry, 'utf8');
const linked = code.replaceAll("from '@dreadnought/ui'", "from '../../index.js'");
if (linked === code) throw new Error('Angular facade must use the shared UI presentation');
writeFileSync(entry, linked);
rmSync(new URL('package.json', dir));
