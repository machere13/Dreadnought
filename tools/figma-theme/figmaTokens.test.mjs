import test from 'node:test';
import assert from 'node:assert/strict';
import { figmaTokens, importVariables, parseTheme } from '../../packages/themes/src/generator.mjs';

test('native export keeps Float32 precision and non-CSS aliases after saving the theme', () => {
  const web = 'var(--dreadnought-color-action-primary)';
  const value = { r: 0.1, g: 0.2, b: 0.3, a: 0.4567 };
  const { theme } = importVariables({
    format: 'dreadnought-variables-v1',
    variables: [
      { id: '1', name: 'colors/color-action-primary', web, type: 'COLOR', value },
      { id: '2', name: 'color-text-primary', alias: web, type: 'COLOR', value },
      { id: '3', name: 'spacing-x4', type: 'FLOAT', value: 15.123456 },
    ],
  });
  const saved = parseTheme(JSON.parse(JSON.stringify(theme)));
  const out = figmaTokens(saved);
  saved.tokens['spacing-tight'] = '5px';
  assert.deepEqual(figmaTokens(saved, { linkedOnly: true }), out);
  assert.equal(figmaTokens(saved)['spacing-tight'].$value, 5);
  assert.deepEqual(
    out.colors['color-action-primary'].$value.components,
    [0.1, 0.2, 0.3].map(Math.fround),
  );
  assert.equal(out.colors['color-action-primary'].$value.alpha, Math.fround(value.a));
  assert.equal(out['spacing-x4'].$value, Math.fround(15.123456));
  assert.deepEqual(out['color-text-primary'], {
    $type: 'color',
    $value: '{colors.color-action-primary}',
  });
  saved.tokens['color-text-primary'] = '#abcdef';
  assert.equal(figmaTokens(saved)['color-text-primary'].$value.hex, '#ABCDEF');
  saved.figma['color-action-primary'].ref = 'color-action-primary';
  assert.throws(() => figmaTokens(saved), /Циклическая/);
});
