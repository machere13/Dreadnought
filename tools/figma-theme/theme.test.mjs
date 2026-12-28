import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { generateTheme, parseTheme, themeCss } from '../../packages/themes/src/generator.mjs';

const paint = { type: 'SOLID', color: { r: 1, g: 0, b: 0 } };
function exportSet(radius) {
  const figma = {
    showUI() {},
    on() {},
    ui: {
      postMessage(m) {
        this.result = m;
      },
    },
    currentPage: {
      selection: [
        {
          type: 'COMPONENT_SET',
          name: 'Button/primary',
          children: ['default', 'hover', 'disabled'].map((state) => ({
            type: 'COMPONENT',
            variantProperties: { state, size: 'default' },
            id: state,
            cornerRadius: radius,
            fills: [{ ...paint, opacity: state === 'hover' ? 0.5 : 1 }],
            strokes: [],
            findAll: () => [{ id: 'text', fills: [paint] }],
          })),
        },
      ],
    },
  };
  runInNewContext(readFileSync(new URL('main.js', import.meta.url), 'utf8'), {
    figma,
    __html__: '',
  });
  figma.ui.onmessage();
  return figma.ui.result;
}
test('Figma selection maps states, alpha and node IDs', () => {
  const raw = exportSet(12);
  const { tokens, sources } = parseTheme(raw);
  assert.equal(tokens['button-primary-bg-hover'], '#ff000080');
  assert.equal(tokens['button-radius'], '12px');
  assert.equal(sources['button-primary-fg'], 'local/text');
  assert.equal(raw.warnings.length, 1);
});
test('only allow literal values for contracted tokens', () => {
  for (const tokens of [
    { 'button-radius': '1px; color:red' },
    { 'button-radius': '101px' },
    { 'button-primary-bg': 'url(x)' },
    { unknown: '#ff0000' },
  ])
    assert.throws(() => parseTheme({ version: 1, tokens }));
  for (const [accent, fg] of [
    ['#eeeeee', '#000000'],
    ['#222222', '#ffffff'],
  ]) {
    const css = themeCss(generateTheme({ accent, radius: 8, padding: 12 }));
    assert.ok(css.includes('--dreadnought-button-primary-fg: ' + fg));
  }
});
test('sync previews, updates and refuses changed IDs or manual CSS', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'dn-theme-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const input = join(dir, 'in.json'),
    output = join(dir, 'theme.css');
  const run = (data, ...flags) => {
    writeFileSync(input, JSON.stringify(data));
    return spawnSync(
      process.execPath,
      [fileURLToPath(new URL('sync.mjs', import.meta.url)), input, output, ...flags],
      { encoding: 'utf8' },
    );
  };
  assert.equal(run(exportSet(10)).status, 0);
  assert.throws(() => readFileSync(output));
  for (const radius of [10, 14]) {
    assert.equal(run(exportSet(radius), '--apply').status, 0);
    assert.ok(readFileSync(output, 'utf8').includes('radius: ' + radius + 'px'));
  }
  const changed = exportSet(12);
  changed.sources['button-radius'] = 'different';
  assert.match(run(changed, '--apply').stderr, /источник/);
  writeFileSync(output, 'manual');
  assert.match(run(exportSet(18), '--apply').stderr, /Конфликт/);
  assert.equal(readFileSync(output, 'utf8'), 'manual');
});
import {
  density,
  typography,
  palette,
  rounding,
  themeStyle,
  importVariables,
} from '../../packages/themes/src/generator.mjs';
test('global settings rebind dependent component tokens inside a surface', () => {
  const settings = {
    version: 1,
    tokens: { ...palette('#332211'), ...density(1.2), ...typography(16), ...rounding(10) },
  };
  const style = themeStyle(settings);
  assert.equal(style['--dreadnought-input-radius'], 'var(--dreadnought-border-radius-x1)');
  assert.equal(style['--dreadnought-font-size-body-2'], '16px');
  assert.equal(style['--dreadnought-spacing-cell'], '14.4px');
  assert.equal(style['--dreadnought-button-primary-bg'], 'var(--dreadnought-color-action-primary)');
  assert.equal(style['--dreadnought-color-action-primary'], '#332211');
  assert.throws(() =>
    parseTheme({ version: 1, tokens: { 'font-family-ui': 'Arial; display:none' } }),
  );
});
test('variables import accepts only typed tokens and reports unmapped names', () => {
  const v = {
    format: 'dreadnought-variables-v1',
    variables: [
      {
        id: 'm/1',
        name: 'colors/color-action-primary',
        type: 'COLOR',
        value: { r: 1, g: 0, b: 0, a: 0.5 },
      },
      { id: 'm/2', name: 'sizing/border-radius-x1', type: 'FLOAT', value: 5 },
      { name: 'unknown', type: 'FLOAT', value: 3 },
    ],
  };
  const { theme, skipped } = importVariables(v);
  assert.equal(theme.tokens['color-action-primary'], '#ff000080');
  assert.equal(theme.tokens['border-radius-x1'], '5px');
  assert.deepEqual(skipped, ['unknown']);
  assert.throws(() => importVariables({ ...v, variables: v.variables.concat(v.variables) }));
});
test('Figma plugin resolves cross-collection aliases in the selected mode and stops cycles', async () => {
  const modes = [
    { modeId: 'a', name: 'Dark' },
    { modeId: 'b', name: 'Light' },
  ];
  const alias = (id) => ({ type: 'VARIABLE_ALIAS', id });
  const figma = {
    showUI() {},
    on() {},
    ui: {
      postMessage(m) {
        this.result = m;
      },
    },
    variables: {
      getLocalVariableCollectionsAsync: async () =>
        ['components', 'global'].map((id) => ({ id, name: id, defaultModeId: 'a', modes })),
      getLocalVariablesAsync: async () => [
        {
          id: '1',
          variableCollectionId: 'components',
          name: 'Button/button-radius',
          resolvedType: 'FLOAT',
          valuesByMode: { a: alias('2'), b: alias('2') },
        },
        {
          id: '2',
          variableCollectionId: 'global',
          name: 'base',
          resolvedType: 'FLOAT',
          valuesByMode: { a: 4, b: 9 },
        },
        {
          id: '3',
          variableCollectionId: 'components',
          name: 'cycle',
          resolvedType: 'FLOAT',
          valuesByMode: { b: alias('3') },
        },
      ],
    },
  };
  runInNewContext(readFileSync(new URL('main.js', import.meta.url), 'utf8'), {
    figma,
    __html__: '',
  });
  await figma.ui.onmessage({ source: 'variables', index: 1 });
  const result = importVariables(figma.ui.result);
  assert.equal(result.theme.tokens['button-radius'], '9px');
  assert.deepEqual(result.skipped, ['cycle']);
});
test('Figma Web code syntax maps custom design names',()=>{
 const {theme}=importVariables({format:'dreadnought-variables-v1',variables:[{id:'m/4',name:'Custom/Corner',web:'var(--dreadnought-border-radius-panel)',type:'FLOAT',value:13}]})
 assert.equal(theme.tokens['border-radius-panel'],'13px')
})
