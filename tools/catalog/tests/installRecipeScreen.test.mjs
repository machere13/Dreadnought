import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { installRecipeScreen } from '../src/installRecipeScreen.mjs';

const require = createRequire(import.meta.url);
const { build } = createRequire(require.resolve('vite'))('esbuild');
const title = 'Quoted "text" </script> and `interpolation`';
const fixtures = [
  { recipe: 'searchable-directory', title, props: {
    rows: [{ id: 'key', text: title }], columns: [{ key: 'text', title }], rowKey: 'id', sortBy: 'text',
    labels: { search: 'Search', reset: 'Reset', sort: 'Sort', empty: 'Empty' },
  } },
  { recipe: 'dependent-choice-form', title, props: {
    groups: { Team: ['Project'] }, errors: { reserved: 'Unavailable' },
    labels: { group: 'Group', choice: 'Choice', text: 'Code', submit: 'Save', reset: 'Reset', success: 'Saved' },
  } },
];

test('reads UTF-8 BOM and accepts a single localized placeholder', async () => {
  const temp = await mkdtemp(path.join(tmpdir(), 'screen-localized-'));
  try {
    const file = path.join(temp, 'form.json');
    const spec = { ...fixtures[1], props: { ...fixtures[1].props, placeholders: { disabledChoice: 'Choose a group first' } } };
    await writeFile(file, '\uFEFF' + JSON.stringify(spec));
    await installRecipeScreen(file, temp);
    assert.match(await readFile(path.join(temp, 'src.tsx'), 'utf8'), /Choose a group first/);
  } finally { await rm(temp, { recursive: true, force: true }); }
});

for (const spec of fixtures) test('installs, compiles and preserves edits: ' + spec.recipe, async () => {
  const temp = await mkdtemp(path.join(tmpdir(), 'screen-install-check-'));
  try {
    const file = path.join(temp, 'spec.json'), out = path.join(temp, 'screen');
    await writeFile(file, JSON.stringify(spec)); await installRecipeScreen(file, out);
    assert.deepEqual((await readdir(out)).sort(), ['ScreenPanel.tsx', 'recipe.tsx', 'src.tsx', 'style.css']);
    const entry = path.join(out, 'src.tsx');
    const src = await readFile(entry, 'utf8');
    assert.ok(!src.includes('</script>'));
    const literal = src.match(/^const screen = JSON.parse\((.*)\);$/m)[1];
    assert.deepEqual(JSON.parse(JSON.parse(literal)), spec);
    await build({ entryPoints: [entry], write: false, bundle: true, outdir: out, jsx: 'automatic', packages: 'external' });
    await installRecipeScreen(file, out);
    await writeFile(entry, 'local edit');
    await assert.rejects(installRecipeScreen(file, out), /Existing file differs/);
    assert.equal(await readFile(entry, 'utf8'), 'local edit');
    await installRecipeScreen(file, out, true);
    assert.equal(await readFile(entry, 'utf8'), src);
  } finally { await rm(temp, { recursive: true, force: true }); }
});
