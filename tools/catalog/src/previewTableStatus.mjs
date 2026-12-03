import { readFile } from 'node:fs/promises';
import { applyTableStatus } from './applyTableStatus.mjs';

const [file, bindings] = process.argv.slice(2);
if (!file || !bindings || process.argv.length !== 4) {
  throw Error('Usage: previewTableStatus.mjs <screen.tsx> <bindings.json>');
}
const [source, config] = await Promise.all([readFile(file, 'utf8'), readFile(bindings, 'utf8')]);
process.stdout.write(applyTableStatus(source, JSON.parse(config.replace(/^\uFEFF/, ''))));
