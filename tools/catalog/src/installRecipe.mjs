import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';

const recipes = new Map([
  ['screen-panel', 'ScreenPanel'],
  ['filter-group', 'FilterGroup'],
  ['section-list', 'SectionList'],
  ['table-status', 'useTableStatus'],
  ['searchable-directory', 'SearchableDirectory'],
  ['dependent-choice-form', 'DependentChoiceForm'],
]);

const [id, directory] = process.argv.slice(2);
const name = recipes.get(id);
if (!name || !directory || process.argv.length !== 4) {
  throw Error('Usage: installRecipe.mjs <' + [...recipes.keys()].join('|') + '> <destination directory>');
}
const file = name + '.tsx';
const source = new URL('../recipes/' + file, import.meta.url);
const destination = path.resolve(directory, file);
await mkdir(directory, { recursive: true });
try {
  await copyFile(source, destination, constants.COPYFILE_EXCL);
} catch (error) {
  if (error.code !== 'EEXIST') throw error;
  const [installed, original] = await Promise.all([readFile(destination), readFile(source)]);
  if (!installed.equals(original)) throw Error('Existing file differs: ' + destination);
}
console.log(destination);
