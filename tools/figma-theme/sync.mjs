import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseTheme, themeCss, importVariables } from '../../packages/themes/src/generator.mjs';
const [input, path, flag] = process.argv.slice(2);
if (!input || !path || !path.endsWith('.css') || (flag && flag !== '--apply'))
  throw Error('node tools/figma-theme/sync.mjs button.figma.json theme.css [--apply]');
const read = (file) => readFileSync(file, 'utf8');
const lock = path + '.json';
if (resolve(input).toLowerCase() === resolve(lock).toLowerCase())
  throw Error('Для входного JSON и файла сопоставлений нужны разные пути.');
const source = JSON.parse(read(input));
const previous = existsSync(lock) ? parseTheme(JSON.parse(read(lock))) : null;
const imported = source.format ? importVariables(source, previous?.sources) : null;
const next = imported?.theme ?? parseTheme(source);
for (const name of imported?.skipped ?? []) console.warn('Пропущено', name);
if (
  previous
    ? !existsSync(path) || read(path).replaceAll('\r\n', '\n') !== themeCss(previous)
    : existsSync(path)
)
  throw Error('Конфликт локальных изменений. Создайте CSS с другим именем и сравните файлы.');
for (const warning of source.warnings || []) console.warn(warning);
const merged = { version: 1, tokens: { ...previous?.tokens }, sources: { ...previous?.sources } };
for (const [key, value] of Object.entries(next.tokens)) {
  if (merged.sources[key] && merged.sources[key] !== next.sources[key])
    throw Error('Изменился источник ' + key + '. Проверьте соответствие узлов.');
  if (merged.tokens[key] !== value) console.log(key, merged.tokens[key] || '—', '→', value);
  merged.tokens[key] = value;
  if (next.sources[key]) merged.sources[key] = next.sources[key];
}
if (flag === '--apply') {
  if (!previous || themeCss(previous) !== themeCss(merged)) writeFileSync(path, themeCss(merged));
  if (!previous || JSON.stringify(previous) !== JSON.stringify(merged))
    writeFileSync(lock, JSON.stringify(merged, null, 2) + '\n');
} else console.log('Предпросмотр. Для записи добавьте --apply');
