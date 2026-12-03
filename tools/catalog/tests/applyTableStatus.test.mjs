import assert from 'node:assert/strict';
import { test } from 'node:test';
import ts from 'typescript';
import { applyTableStatus } from '../src/applyTableStatus.mjs';

const source = `const entries = [];
function Stock() {
  const rows = ascending ? [...entries].sort(compare) : entries;
  return <main><h1>Stock</h1><div className="controls"><button>Sort</button></div>
    <table><thead><tr><th>SKU</th><th>Status</th></tr></thead>
      <tbody>{rows.map(item => <tr key={item.sku}><td>{item.sku}</td><td>{item.state}</td></tr>)}</tbody>
    </table></main>;
}`;

const bindings = {
  component: 'Stock', source: 'entries', rows: 'rows', key: 'sku', status: 'state',
  toolbarClass: 'controls', active: 'Present', done: 'Sold',
  labels: { filter: 'Status', all: 'All', action: 'Mark sold', empty: 'Nothing here', column: 'Action' },
};

test('preserves the sort expression and adds one status integration', () => {
  const output = applyTableStatus(source, bindings);
  assert.match(output, /ascending \? \[\.\.\.statusTools\.rows\]\.sort\(compare\) : statusTools\.rows/);
  assert.match(output, /<button>Sort<\/button>\{statusTools\.filter\}/);
  assert.match(output, /statusTools\.action\(item\)/);
  assert.match(output, /statusTools\.empty\(3\)/);
  const ast = ts.createSourceFile('Stock.tsx', output, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  assert.deepEqual(ast.parseDiagnostics, []);
  assert.throws(() => applyTableStatus(output, bindings), /Existing binding/);
});

test('rejects a screen with an ambiguous toolbar', () => {
  const ambiguous = source.replace('<table>', '<div className="controls" /><table>');
  const twoElements = ambiguous.replace('<div className="controls" />', '<div className="controls"></div>');
  assert.throws(() => applyTableStatus(twoElements, bindings), /exactly one toolbar/);
});

test('preserves client directives and rejects unsupported row sources and spans', () => {
  const output = applyTableStatus("'use client';\n" + source, bindings);
  assert.ok(output.startsWith("'use client';\nimport"));
  const mutating = source.replace('[...entries].sort(compare)', 'entries.sort(compare)');
  assert.throws(() => applyTableStatus(mutating, bindings), /sort its spread copy/);
  const spanning = source.replace('<th>SKU</th>', '<th colSpan={2}>SKU</th>');
  assert.throws(() => applyTableStatus(spanning, bindings), /without spans/);
});
