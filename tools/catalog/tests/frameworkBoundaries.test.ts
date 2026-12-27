import { expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import ts from 'typescript';

function* sources(dir: string): Generator<string> {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!['node_modules', 'dist', 'tests'].includes(entry.name)) yield* sources(path);
    } else if (/\.[cm]?[jt]sx?$/.test(entry.name)) yield path;
  }
}

const areas = [
  ['core/src', 'shared'],
  ['adapters/dom', 'shared'],
  ['ui/src/presentation', 'shared'],
  ...['vue', 'angular', 'react'].flatMap((fw) => [
    ['adapters/' + fw + '/src', fw],
    ['ui/src/adapters/' + fw, fw],
  ]),
];
it.each(areas)('keeps %s isolated from other frameworks', (folder, owner) => {
  const violations: string[] = [];
  const check = (file: string, id: string) => {
    const name = id.startsWith('.')
      ? relative('packages', resolve(file, '..', id)).replaceAll('\\', '/')
      : id;
    const match =
      /^(?:@?(react|angular|vue)(?:-dom)?|(?:@dreadnought\/|(?:ui\/src\/)?adapters\/)(?:ui[-/]|adapter-)?(react|angular|vue))(?:\/|$)/.exec(
        name,
      );
    if (match && (match[1] ?? match[2]) !== owner) violations.push(file + ' imports ' + id);
  };
  const root = join('packages', folder);
  for (const file of sources(root)) {
    const imports = ts.preProcessFile(readFileSync(file, 'utf8'), true, true);
    for (const dep of imports.importedFiles) check(file, dep.fileName);
  }
  if (folder.startsWith('adapters/')) {
    const file = join(root, folder.endsWith('/src') ? '..' : '', 'package.json');
    const pkg = JSON.parse(readFileSync(file, 'utf8'));
    for (const dep of Object.keys({
      ...pkg.dependencies,
      ...pkg.peerDependencies,
      ...pkg.optionalDependencies,
    }))
      check(file, dep);
  }
  expect(violations).toEqual([]);
});
