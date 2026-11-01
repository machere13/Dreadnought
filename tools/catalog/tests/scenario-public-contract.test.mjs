import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { invokeCatalog } from '../src/mcp/invoke.mjs';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const catalogPath = path.join(root, 'tools/catalog/dist/catalog.json');
const catalog = JSON.parse(readFileSync(catalogPath, 'utf8'));
const directory = path.join(root, 'examples/react/src/scenarios');
const imports = [];
for (const name of readdirSync(directory).filter((name) => /\.tsx?$/.test(name))) {
  const source = ts.createSourceFile(
    name,
    readFileSync(path.join(directory, name), 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  for (const statement of source.statements.filter(ts.isImportDeclaration)) {
    const specifier = statement.moduleSpecifier.text;
    if (specifier.startsWith('.')) {
      const relative = path.relative(
        path.join(root, 'examples/react'),
        path.resolve(directory, specifier),
      );
      assert.ok(
        !relative.startsWith('..') && !path.isAbsolute(relative),
        `Scenario escaped its public boundary: ${specifier}`,
      );
    }
    if (!specifier.startsWith('@dreadnought/')) continue;
    assert.ok(
      [
        '@dreadnought/ui/react',
        '@dreadnought/react/logic',
        '@dreadnought/react/unstyled',
        '@dreadnought/core',
      ].includes(specifier),
      `Private import in ${name}: ${specifier}`,
    );
    assert.ok(
      statement.importClause?.namedBindings &&
        ts.isNamedImports(statement.importClause.namedBindings),
    );
    for (const item of statement.importClause.namedBindings.elements)
      imports.push({ file: name, specifier, name: (item.propertyName ?? item.name).text });
  }
}
const bindings = imports.map((item) => {
  const entry = catalog.entries.find((entry) =>
    entry.bindings.some(
      (binding) =>
        binding.importPath === item.specifier &&
        binding.exportName === item.name &&
        !binding.propertyPath,
    ),
  );
  assert.ok(entry, `Missing catalog binding: ${item.name} (${item.file})`);
  return { ...item, entry };
});

test('every library import used by the six screens has a public catalog binding', () => {
  assert.ok(bindings.length > 0);
  for (const name of [
    'useForm',
    'useCollectionReorder',
    'Splitter',
    'LineChart',
    'Select',
    'Table',
    'Modal',
  ])
    assert.ok(bindings.some((item) => item.name === name));
});

test('local MCP exposes chart parts and behavioral hooks used by composed screens', () => {
  const config = { catalogPath, projectPath: path.join(root, 'examples/react') };
  const chart = invokeCatalog(
    'get',
    { component: 'LineChart', binding: 'react-ui', section: 'api' },
    config,
  );
  assert.equal(chart.isError, undefined, JSON.stringify(chart.structuredContent));
  const entry = catalog.entries.find((entry) => entry.name === 'LineChart');
  const rootBinding = entry.bindings.find((binding) => binding.id === 'react-ui');
  const children = rootBinding.contracts
    .flatMap((contract) => contract.variants.flatMap((variant) => variant.properties))
    .filter((property) => property.name === 'children');
  assert.ok(children.some((property) => property.type !== 'undefined'));
  for (const name of ['Plot', 'Legend', 'Table', 'Pagination', 'RangeControls'])
    assert.ok(
      entry.bindings.some((binding) => binding.layer === 3 && binding.propertyPath?.[0] === name),
    );
  for (const name of ['useForm', 'useCollectionReorder']) {
    const item = bindings.find((item) => item.name === name);
    const binding = item.entry.bindings.find((binding) => binding.exportName === name);
    const result = invokeCatalog(
      'get',
      { component: item.entry.name, binding: binding.id, section: 'api' },
      config,
    );
    assert.equal(result.isError, undefined, JSON.stringify(result.structuredContent));
    assert.equal(result.structuredContent.compatibility.status, 'compatible');
  }
});

test('all screen bindings link to published documentation anchors', () => {
  const urls = new Set(bindings.map((item) => item.entry.docsUrl));
  for (const url of urls) {
    const [route, anchor] = url.split('#');
    const html = readFileSync(path.join(root, 'apps/docs/dist', route, 'index.html'), 'utf8');
    assert.ok(html.includes(`id="${anchor}"`), `Missing published docs anchor ${url}`);
  }
});

test('published RAG includes the same catalog snapshot and public bindings', () => {
  const published = JSON.parse(
    readFileSync(path.join(root, 'apps/docs/dist/catalog.json'), 'utf8'),
  );
  const rag = JSON.parse(readFileSync(path.join(root, 'apps/docs/dist/rag-index.json'), 'utf8'));
  assert.deepEqual(published, catalog);
  assert.deepEqual(rag.packageVersions, catalog.packageVersions);
  for (const { name, specifier, entry } of bindings) {
    const fragments = rag.entries.filter((fragment) => fragment.sourceId === `catalog:${entry.id}`);
    assert.ok(fragments.length, `Missing RAG entry: ${entry.id}`);
    const content = JSON.stringify(fragments);
    assert.ok(
      content.includes(name) && content.includes(specifier),
      `Missing RAG binding: ${name}`,
    );
  }
});
