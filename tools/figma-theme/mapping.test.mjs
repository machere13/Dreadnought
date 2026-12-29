import test from 'node:test';
import assert from 'node:assert/strict';
import { importVariables, reviewVariables } from '../../packages/themes/src/generator.mjs';
const color = { type: 'COLOR', value: { r: 1, g: 0, b: 0 } };
const variables = (...items) => ({
  format: 'dreadnought-variables-v1',
  variables: items.map((item, i) => ({ id: String(i), ...item })),
});

test('foreign semantic names, CSS syntax and typed values', () => {
  const data = variables(
    { ...color, name: 'Semantic/Colors/Brand/Primary' },
    { ...color, name: 'textPrimary' },
    { ...color, name: 'Swatch 33', web: 'var(--destructive)' },
    { name: 'Radius/MD', type: 'FLOAT', value: 8 },
    { name: 'Spacing.sm', type: 'FLOAT', value: 4 },
    { name: 'Typography/Font Family', type: 'STRING', value: 'Inter' },
    { ...color, name: 'blue/500' },
    { ...color, name: 'radius/lg' },
  );
  const { theme, skipped } = importVariables(data);
  assert.deepEqual(theme.tokens, {
    'color-action-primary': '#ff0000',
    'color-text-primary': '#ff0000',
    'color-status-error': '#ff0000',
    'border-radius-x1': '8px',
    'spacing-x2': '4px',
    'font-family-ui': 'Inter',
  });
  assert.deepEqual(skipped, ['blue/500', 'radius/lg']);
});

test('equal candidates remain unresolved until one is selected', () => {
  const data = variables({ ...color, name: 'primary' }, { ...color, name: 'brand/primary' });
  assert.deepEqual(
    reviewVariables(data).map((r) => r.issue),
    ['conflict', 'conflict'],
  );
  assert.throws(() => importVariables(data));
  const { theme } = importVariables(data, {}, { 1: 'color-action-primary' });
  assert.equal(theme.sources['color-action-primary'], '1');
  const exact = variables(...data.variables, { ...color, name: 'color-action-primary' });
  assert.equal(importVariables(exact).theme.sources['color-action-primary'], '2');
});

test('manual matches survive renaming and reordering and validate new values', () => {
  const data = variables({ ...color, name: 'swatch/a' }, { ...color, name: 'swatch/b' });
  const { theme } = importVariables(data, {}, { 1: 'color-text-primary' });
  data.variables.reverse();
  data.variables[0].name = 'other';
  assert.deepEqual(importVariables(data, theme.sources).theme, theme);
  assert.throws(() => importVariables(data, theme.sources, { 0: 'spacing-x1' }));
  assert.throws(() => importVariables(data, theme.sources, { 0: '' }));
});
