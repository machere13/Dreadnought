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

test('preserves client directives and rejects unsupported row sources and invalid spans', () => {
  const output = applyTableStatus("'use client';\n" + source, bindings);
  assert.ok(output.startsWith("'use client';\nimport"));
  const mutating = source.replace('[...entries].sort(compare)', 'entries.sort(compare)');
  assert.throws(() => applyTableStatus(mutating, bindings), /sort its spread copy/);
  const invalid = source.replace('<th>SKU</th>', '<th rowSpan={2}>SKU</th>');
  assert.throws(() => applyTableStatus(invalid, bindings), /rowSpan exceeds/);
});

test('preserves a grouped header and spans the new action column over both rows', () => {
  const grouped = source.replace('<thead><tr><th>SKU</th><th>Status</th></tr></thead>',
    '<thead><tr><th colSpan={2}>Stock</th></tr><tr><th>SKU</th><th>Status</th></tr></thead>');
  const output = applyTableStatus(grouped, bindings);
  assert.match(output, /<th colSpan=\{2\}>Stock<\/th><th rowSpan=\{2\}>\{"Action"\}<\/th>/);
  assert.match(output, /rows\.length \? rows\.map.* : statusTools\.empty\(3\)/);
});

const extracted = source.replace('function Stock()', `function StockRow({ item }: { item: Entry }) {
  return <tr><td>{item.sku}</td><td>{item.state}</td></tr>;
}
function Stock()`).replace(
    '<tr key={item.sku}><td>{item.sku}</td><td>{item.state}</td></tr>',
    '<StockRow key={item.sku} item={item} />',
  );

test('passes the action into a separately typed local row', () => {
  const output = applyTableStatus(extracted, bindings);
  assert.match(output, /StockRow\(\{statusAction,  item \}: \{statusAction: import\('react'\).ReactNode;/);
  assert.match(output, /<StockRow key=\{item.sku\} item=\{item\} statusAction=\{statusTools.action\(item\)\}/);
  assert.match(output, /<td>\{statusAction\}<\/td><\/tr>/);
  const ast = ts.createSourceFile('Stock.tsx', output, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  assert.deepEqual(ast.parseDiagnostics, []);
});

test('rejects shared local rows and conditional early returns', () => {
  assert.throws(() => applyTableStatus(extracted + '\nconst OtherRow = StockRow;', bindings), /must be private/);
  assert.throws(() => applyTableStatus(extracted.replace('function StockRow', 'export function StockRow'), bindings),
    /must be private/);
  const early = extracted.replace('  return <tr>', '  if (!item) return <tr />;\n  return <tr>');
  assert.throws(() => applyTableStatus(early, bindings), /only one return/);
});
