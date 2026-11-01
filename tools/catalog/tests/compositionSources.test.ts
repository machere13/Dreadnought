// @vitest-environment node
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, it } from 'vitest';
import { components } from '../src/config.mjs';
import { readMetadata } from '../src/metadata.mjs';
import { catalogChunks, parsePage } from '../../../apps/docs/scripts/buildKnowledge.mjs';
import { addSourceExamples, compositionSources } from '../src/sourceExamples.mjs';
import { validateCatalog } from '../src/query/loadCatalog.mjs';
import { getContext } from '../src/query/getContext.mjs';
import { makeCatalog } from './queryFixtures';
import { searchKnowledge } from '../../../apps/docs/src/data/knowledge/search';

const root = process.cwd();

it('keeps skill routing and the published RAG index aligned with every source composition', () => {
  const entries = readMetadata(root, components);
  const skill = readFileSync(path.join(root, 'tools/skills/dreadnought/SKILL.md'), 'utf8');
  const knowledge = JSON.parse(
    readFileSync(path.join(root, 'apps/docs/dist/rag-index.json'), 'utf8'),
  );
  for (const recipe of compositionSources) {
    const entry = entries.find((item) => item.id === recipe.entry);
    const example = entry.bindings
      .find((item) => item.id === recipe.binding)
      .examples.find((item) => item.id === recipe.id);
    expect(skill).toContain(`| ${entry.name} | ${recipe.binding} | ${recipe.id} |`);
    const chunk = knowledge.entries.find(
      (item) => item.id === `catalog:${recipe.entry}:${recipe.binding}:example:${recipe.id}`,
    );
    expect(chunk.code).toEqual([example.code]);
    expect(chunk.url).toBe(example.docsUrl);
    expect(
      searchKnowledge(knowledge.entries, `${entry.name} ${recipe.id}`, 3).map((item) => item.id),
    ).toContain(chunk.id);
  }
});

it('keeps source links and required packages when a smaller example fits the context budget', () => {
  const catalog = makeCatalog();
  const fallback = {
    id: 'small',
    code: 'const value = 1;',
    docsUrl: '/components/button/#button-api',
    requiredPackages: ['@dreadnought/ui'],
  };
  catalog.entries[0].bindings[0].examples = [
    { id: 'usage', code: 'const value = 1;'.repeat(3000) },
    fallback,
  ];
  const result = getContext(catalog, { components: ['Button'], maxBytes: 2048 });
  expect(result.truncated).toBe(true);
  expect(result.items[0].example).toEqual(fallback);
});
const cases = [
  [
    'Popover',
    'react-ui',
    'portaled-combobox',
    'components/Overlays/Popover/PopoverComboboxDemo.tsx',
  ],
  ['Form', 'react-ui', 'dependent-form', 'components/Fields/Form/FormCompositionDemo.tsx'],
  [
    'Select',
    'react-ui',
    'select-composition',
    'components/Fields/Select/SelectCompositionDemo.tsx',
  ],
  [
    'Select',
    'react-ui',
    'virtual-select-composition',
    'components/Fields/Select/SelectVirtualCompositionDemo.tsx',
  ],
  ['useCollectionReorder', 'react-logic', 'collection-reorder', 'guides/CollectionReorderDemo.tsx'],
  [
    'Splitter',
    'react-ui',
    'splitter-composition',
    'components/Layout/Splitter/SplitterCompositionDemo.tsx',
  ],
  ['useInlineEdit', 'react-logic', 'inline-edit-text', 'guides/InlineEditTextDemo.tsx'],
  ['useInlineEdit', 'react-logic', 'inline-edit-select', 'guides/InlineEditSelectDemo.tsx'],
];

it('rejects a source outside public documentation, duplicate IDs and unknown bindings', () => {
  const recipe = compositionSources[0];
  const makeEntry = () => [{ id: recipe.entry, bindings: [{ id: recipe.binding, examples: [] }] }];
  expect(() =>
    addSourceExamples(root, makeEntry(), [{ ...recipe, source: 'package.json' }]),
  ).toThrow('public documentation TSX');
  expect(() => addSourceExamples(root, makeEntry(), [recipe, recipe])).toThrow(
    'Duplicate composition',
  );
  expect(() => addSourceExamples(root, makeEntry(), [{ ...recipe, binding: 'missing' }])).toThrow(
    'Unknown composition binding',
  );
});

it('validates example links and package declarations at the catalog boundary', () => {
  const catalog = makeCatalog();
  const example = {
    id: 'source',
    code: '<Button />',
    docsUrl: 'https://untrusted.example',
    requiredPackages: ['@dreadnought/ui'],
  };
  catalog.entries[0].bindings[0].examples = [example];
  expect(() => validateCatalog(catalog)).toThrow('Invalid example documentation URL');
  example.docsUrl = '/components/button/#button-api';
  expect(() => validateCatalog(catalog)).not.toThrow();
  example.requiredPackages = ['private-package'];
  expect(() => validateCatalog(catalog)).toThrow('Unknown example package');
});

it.each(cases)(
  'publishes %s/%s/%s from the exact verified docs source',
  (name, binding, id, source) => {
    const entries = readMetadata(root, components);
    const entry = entries.find((item) => item.name === name);
    const example = entry.bindings
      .find((item) => item.id === binding)
      .examples.find((item) => item.id === id);
    expect(example).toBeDefined();
    expect(example.code).toBe(
      readFileSync(path.join(root, 'apps/docs/src/content', source), 'utf8'),
    );
    expect(example.docsUrl).toMatch(/^\/.+\/#[-a-z0-9]+$/);
    expect(example.requiredPackages).toContain('@dreadnought/react');
    expect(example.code).not.toMatch(/from ['"](?:\.|.*\/src\/)/);
  },
);

it('RAG uses the example link, summary, responsibilities and identical code', () => {
  const docsUrl = '/custom-components/#inline-editing';
  const pages = new Map([
    ['/core/patterns/', parsePage('<h2 id="get-draft-transition">API</h2>')],
    ['/custom-components/', parsePage('<h2 id="inline-editing">Inline editing</h2>')],
  ]);
  const example = {
    id: 'composition',
    code: 'const value = 1;',
    docsUrl,
    summary: 'Редактирование ячейки',
    responsibilities: ['Обработайте отказ владельца.'],
  };
  const catalog = {
    entries: [
      {
        id: 'pattern:test',
        name: 'Editing',
        docsUrl: '/core/patterns/#get-draft-transition',
        bindings: [
          {
            id: 'react-logic',
            layer: 2,
            exportName: 'useInlineEdit',
            importPath: '@dreadnought/react/logic',
            examples: [example],
          },
        ],
      },
    ],
  };
  const chunk = catalogChunks(catalog, pages).find((item) =>
    item.id.endsWith(':example:composition'),
  );
  expect(chunk.url).toBe(docsUrl);
  expect(chunk.code).toEqual([example.code]);
  expect(chunk.text).toContain(example.summary);
  expect(chunk.text).toContain(example.responsibilities[0]);
  example.docsUrl = '/custom-components/#unpublished';
  expect(() => catalogChunks(catalog, pages)).toThrow('Unpublished documentation URL');
});
