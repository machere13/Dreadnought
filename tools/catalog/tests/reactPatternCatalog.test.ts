import { expect, it } from 'vitest';
import { makeCatalog } from './queryFixtures.ts';
import { validateCatalog } from '../src/query/loadCatalog.mjs';
import { isCapabilityBinding } from '../src/config.mjs';

function pattern() {
  const catalog = makeCatalog();
  Object.assign(catalog.entries[0], {
    id: 'pattern:collection-reorder',
    kind: 'pattern',
    name: 'useCollectionReorder',
    family: 'Patterns',
  });
  Object.assign(catalog.entries[0].bindings[0], {
    id: 'react-logic',
    layer: 2,
    importPath: '@dreadnought/react/logic',
    exportName: 'useCollectionReorder',
  });
  return catalog;
}

it('accepts React patterns in the shared binding policy and MCP validation', () => {
  const catalog = pattern();
  expect(() => validateCatalog(catalog)).not.toThrow();
  expect(isCapabilityBinding('pattern', catalog.entries[0].bindings[0])).toBe(true);
});

it.each(['action', 'behavior', 'domain'])('keeps %s capabilities restricted to core', (kind) => {
  const catalog = pattern();
  catalog.entries[0].kind = kind;
  expect(() => validateCatalog(catalog)).toThrow();
  expect(isCapabilityBinding(kind, catalog.entries[0].bindings[0])).toBe(false);
});
