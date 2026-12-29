import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
import { importVariables, parseThemePair } from '../../packages/themes/src/generator.mjs';

const plugin = readFileSync(new URL('main.js', import.meta.url), 'utf8');
const pair = parseThemePair({
  format: 'dreadnought-themes-v1',
  dark: {
    version: 1,
    tokens: {
      'color-action-primary': '#ff000080',
      'spacing-cell': '12px',
      'font-family-ui': 'Inter',
    },
  },
  light: { version: 1, tokens: { 'spacing-cell': '5px' } },
});

export function fixture() {
  const collections = [],
    variables = [];
  function add(list, values) {
    const meta = {};
    const item = {
      ...values,
      getPluginData: (k) => meta[k],
      setPluginData: (k, v) => {
        meta[k] = v;
      },
      remove() {
        list.splice(list.indexOf(item), 1);
      },
    };
    list.push(item);
    return item;
  }
  const api = {
    createVariableAlias: (v) => ({ type: 'VARIABLE_ALIAS', id: v.id }),
    getLocalVariablesAsync: async () => variables,
    getLocalVariableCollectionsAsync: async () => collections,
    createVariableCollection: (name) =>
      add(collections, {
        id: 'c' + collections.length,
        name,
        defaultModeId: 'a',
        modes: [{ modeId: 'a', name: 'Default' }],
      }),
    createVariable: (name, c, type) =>
      add(variables, {
        name,
        id: 'v' + variables.length,
        variableCollectionId: c.id,
        resolvedType: type,
        valuesByMode: {},
        codeSyntax: {},
        setVariableCodeSyntax(k, v) {
          this.codeSyntax[k] = v;
        },
        setValueForMode(k, v) {
          if (this.name === api.fail) throw Error('write failed');
          this.valuesByMode[k] = v;
        },
      }),
  };
  let result;
  const figma = {
    variables: api,
    fileKey: 'file',
    on() {},
    showUI() {},
    commitUndo() {},
    ui: {
      postMessage(m) {
        result = m;
      },
    },
  };
  runInNewContext(plugin, { figma, __html__: '' });
  const send = async (message) => {
    result = undefined;
    await figma.ui.onmessage(message);
    return result;
  };
  return {
    collections,
    variables,
    api,
    send,
    preview: (data = pair, target = 'copy', mode = 'dark') =>
      send({ source: 'sync', action: 'preview', data, target, mode }),
    apply: (ticket) => send({ source: 'sync', action: 'apply', ticket }),
  };
}

test('copy is opt-in, idempotent and round trips through Figma export', async () => {
  const f = fixture();
  const p = await f.preview();
  assert.equal(p.lines.length, 3);
  assert.equal(f.variables.length, 0);
  assert.equal((await f.apply(p.ticket)).applied, 3);
  assert.ok((await f.apply(p.ticket)).error);
  assert.equal((await f.preview()).lines.length, 0);
  const exported = await f.send({ source: 'variables', index: 0 });
  assert.deepEqual(importVariables(exported).theme.tokens, pair.dark.tokens);
  await f.apply((await f.preview(pair, 'copy', 'light')).ticket);
  assert.equal(f.collections.length, 2);
  assert.equal(f.variables.length, 4);
});

test('linked writes preserve aliases, other modes and foreign sources', async () => {
  const f = fixture();
  const c = f.api.createVariableCollection('Project');
  c.modes.push({ modeId: 'b', name: 'Other' });
  const v = f.api.createVariable('Size', c, 'FLOAT');
  v.valuesByMode = { a: 1, b: 2 };
  const alias = f.api.createVariable('Alias', c, 'COLOR');
  alias.valuesByMode.a = { type: 'VARIABLE_ALIAS', id: 'other' };
  const data = structuredClone(pair);
  data.dark.sources = {
    'spacing-cell': 'file/v0/b',
    'color-action-primary': 'file/v1/a',
    'font-family-ui': 'other/v2/a',
  };
  const p = await f.preview(data, 'linked');
  assert.equal(p.skipped.length, 2);
  assert.equal(p.lines.length, 1);
  v.valuesByMode.b = 3;
  assert.ok((await f.apply(p.ticket)).error);
  assert.equal(v.valuesByMode.b, 3);
  const next = await f.preview(data, 'linked');
  assert.equal((await f.apply(next.ticket)).applied, 1);
  assert.deepEqual(v.valuesByMode, { a: 1, b: 12 });
  assert.equal(alias.valuesByMode.a.id, 'other');
});

test('dependent variables keep their references on copy and repeated import', async () => {
  const f = fixture();
  const data = structuredClone(pair);
  data.dark.tokens['button-primary-bg'] = 'var(--dreadnought-color-action-primary)';
  const p = await f.preview(data);
  assert.equal((await f.apply(p.ticket)).applied, 4);
  const exported = await f.send({ source: 'variables', index: 0 });
  assert.deepEqual(importVariables(exported).theme.tokens, data.dark.tokens);
  assert.equal((await f.preview(data)).lines.length, 0);
});

test('partial creation rolls back and unrelated collections are protected', async () => {
  const f = fixture();
  f.api.fail = 'spacing-cell';
  assert.ok((await f.apply((await f.preview()).ticket)).error);
  assert.equal(f.variables.length, 0);
  assert.equal(f.collections.length, 0);
  f.api.createVariableCollection('Dreadnought Theme / Dark');
  assert.ok((await f.preview()).error);
});
