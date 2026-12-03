import { link, lstat, mkdir, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod/v4';

const label = z.string().trim().min(1);
const dictionary = z.record(z.string(), z.string());
const directory = z.strictObject({
  rows: z.array(dictionary),
  columns: z.array(z.strictObject({ key: label, title: label })).min(1),
  rowKey: label,
  sortBy: label,
  labels: z.strictObject({ search: label, sort: label, reset: label, empty: label }),
});
const form = z.strictObject({
  groups: z.record(z.string(), z.array(z.string())),
  labels: z.strictObject({ group: label, choice: label, text: label, submit: label, reset: label, success: label }),
  placeholders: z.strictObject({ group: z.string(), choice: z.string(), disabledChoice: z.string() }).partial().optional(),
  errors: dictionary.optional(),
});
const activityLog = z.strictObject({
  rows: z.array(z.tuple([
    label,
    label,
    z.iso.datetime({ local: true, precision: -1 }).regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/),
    label,
  ])),
  categories: z.array(label),
  all: label,
  empty: label,
}).refine(({ rows, categories, all }) =>
  new Set([all, ...categories]).size === categories.length + 1 &&
  rows.every(([, category]) => categories.includes(category)),
{ message: 'Categories and the all label must be distinct and every row must use a listed category' });
const definitions = new Map([
  ['searchable-directory', { component: 'SearchableDirectory', schema: directory }],
  ['dependent-choice-form', { component: 'DependentChoiceForm', schema: form }],
  ['activity-log', { component: 'ActivityLog', schema: activityLog, files: ['FilterGroup', 'SectionList'] }],
]);

function sourceFor(component, spec) {
  const serialized = JSON.stringify(JSON.stringify(spec)).replaceAll('<', '\\u003c')
    .replaceAll('\u2028', '\\u2028').replaceAll('\u2029', '\\u2029');
  const body = component === 'DependentChoiceForm'
    ? `const { errors = {}, ...props } = screen.props;
const validateText = (value: string) => Object.hasOwn(errors, value) ? errors[value] : undefined;
const content = <DependentChoiceForm {...props} validateText={validateText} />;`
    : `const content = <${component} {...screen.props} />;`;
  return `import { createRoot } from 'react-dom/client';
import { ScreenPanel } from './ScreenPanel';
import { ${component} } from './recipe';
import './style.css';

const screen = JSON.parse(${serialized});
${body}
createRoot(document.getElementById('root')!).render(<ScreenPanel title={screen.title}>{content}</ScreenPanel>);
`;
}

export async function installRecipeScreen(specFile, directoryPath, overwrite = false) {
  const spec = z.strictObject({ recipe: label, title: label, props: z.unknown() })
    .parse(JSON.parse((await readFile(specFile, 'utf8')).replace(/^\uFEFF/, '')));
  const definition = definitions.get(spec.recipe);
  if (!definition) throw Error('Unknown screen recipe: ' + spec.recipe);
  const parsedProps = definition.schema.parse(spec.props);
  if (definition.schema === directory) {
    const { rows, columns, sortBy, rowKey } = spec.props;
    const keys = columns.map(column => column.key);
    if (new Set(keys).size !== keys.length) throw Error('Duplicate column key');
    if (rows.some(row => [...keys, sortBy, rowKey].some(key => !Object.hasOwn(row, key)))) {
      throw Error('Row missing a displayed, sort or identity property');
    }
    if (new Set(rows.map(row => row[rowKey])).size !== rows.length) throw Error('Duplicate row identity');
  }
  const sources = {
    'src.tsx': sourceFor(definition.component, definition.schema === activityLog
      ? { ...spec, props: parsedProps }
      : spec),
    'style.css': 'body { margin: 0; }\n',
    'ScreenPanel.tsx': await readFile(new URL('../recipes/ScreenPanel.tsx', import.meta.url), 'utf8'),
    'recipe.tsx': await readFile(new URL('../recipes/' + definition.component + '.tsx', import.meta.url), 'utf8'),
  };
  for (const name of definition.files ?? []) {
    sources[name + '.tsx'] = await readFile(new URL('../recipes/' + name + '.tsx', import.meta.url), 'utf8');
  }
  const out = path.resolve(directoryPath);
  await mkdir(out, { recursive: true });
  const pending = [];
  for (const [file, content] of Object.entries(sources)) {
    const dest = path.join(out, file);
    const stat = await lstat(dest).catch(error => {
      if (error.code !== 'ENOENT') throw error;
    });
    if (stat && !stat.isFile()) throw Error('Expected a regular file: ' + dest);
    if (stat && await readFile(dest, 'utf8') === content) continue;
    if (stat && !overwrite) throw Error('Existing file differs: ' + dest);
    pending.push({ file, content, dest, exists: Boolean(stat) });
  }
  if (!pending.length) return;
  const temp = await mkdtemp(path.join(out, '.install-screen-'));
  try {
    for (const { file, content } of pending) await writeFile(path.join(temp, file), content, { flag: 'wx' });
    for (const { file, exists, dest } of pending) {
      const staged = path.join(temp, file);
      if (exists && overwrite) await rename(staged, dest);
      else await link(staged, dest);
    }
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [file, destination, flag, ...rest] = process.argv.slice(2);
  if (!file || !destination || rest.length || (flag !== undefined && flag !== '--overwrite')) {
    throw Error('Usage: installRecipeScreen.mjs <spec.json> <directory> [--overwrite]');
  }
  await installRecipeScreen(file, destination, flag === '--overwrite');
}
