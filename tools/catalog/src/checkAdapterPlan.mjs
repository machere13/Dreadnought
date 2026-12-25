import { readFileSync } from 'node:fs';
import ts from 'typescript';

const read = (file) => readFileSync(new URL('../../../' + file, import.meta.url), 'utf8');
const errors = [];
function exportsOf(file) {
  const source = ts.createSourceFile(
    file,
    read('packages/ui/dist/' + file),
    ts.ScriptTarget.Latest,
  );
  const names = new Set();
  for (const statement of source.statements) {
    if (
      ts.isExportDeclaration(statement) &&
      !statement.isTypeOnly &&
      statement.exportClause &&
      ts.isNamedExports(statement.exportClause)
    ) {
      for (const spec of statement.exportClause.elements)
        if (!spec.isTypeOnly) names.add(spec.name.text);
    } else if (
      ts.isClassDeclaration(statement) &&
      statement.name &&
      statement.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)
    )
      names.add(statement.name.text);
  }
  if (!names.size) throw Error('Cannot read public exports from ' + file);
  return names;
}

const entries = new Map(
  JSON.parse(read('tools/catalog/dist/catalog.json'))
    .entries.filter((e) => e.kind === 'component')
    .map((e) => [e.name, e]),
);
const rows = new Map();
for (const line of read('docs/adapters/parity.md').split(/\r?\n/)) {
  if (!/^\| [A-Z]/.test(line)) continue;
  const fields = line
    .split('|')
    .slice(1, -1)
    .map((s) => s.trim());
  const [name, deps, vue, angular, check] = fields;
  if (fields.length !== 5 || !check) throw Error('Incomplete row: ' + line);
  if (rows.has(name) || !entries.has(name)) errors.push('Duplicate or unknown component ' + name);
  if (deps !== '—')
    for (const dep of deps.split(', '))
      if (!rows.has(dep)) errors.push(name + ' requires earlier row ' + dep);
  rows.set(name, { vue, angular });
}
const react = exportsOf('react.js');
const parts = { FormField: 'Form', ToastViewport: 'Toast' };
for (const name of react) {
  if (/^[A-Z]/.test(name) && !rows.has(parts[name] ?? name))
    errors.push('Unplanned public export ' + name);
}
for (const name of entries.keys()) {
  if (!rows.has(name) || !react.has(name)) errors.push('Missing row or React export ' + name);
}
const complete = process.argv.includes('--complete');
for (const [framework, file] of [
  ['vue', 'vue.js'],
  ['angular', 'angular/index.d.ts'],
]) {
  const api = exportsOf(file);
  let base = 0,
    ready = 0;
  for (const [name, entry] of entries) {
    const status = rows.get(name)?.[framework];
    const accepted = /^\[Готов\]\([^)]+\)$/.test(status);
    if (!accepted && !['База', 'План'].includes(status))
      errors.push(framework + ' invalid status ' + name);
    const shipped = api.has('Dn' + name);
    const bindings = entry.bindings.filter((b) => b.framework === framework);
    const root = bindings.find((b) => b.layer === 3 && b.exportName === 'Dn' + name);
    if (shipped !== Boolean(root) || shipped !== (status !== 'План'))
      errors.push(framework + ' inconsistent coverage ' + name);
    if (
      shipped &&
      entry.bindings.some((b) => b.framework === 'react' && b.layer === 2) &&
      !bindings.some((b) => b.layer === 2)
    )
      errors.push(framework + ' missing adapter ' + name);
    if (shipped) base++;
    if (accepted) {
      ready++;
      for (const [part, parent] of Object.entries(parts))
        if (name === parent && !api.has('Dn' + part)) errors.push(framework + ' missing ' + part);
    }
  }
  console.log(framework, {
    total: entries.size,
    available: base,
    remaining: entries.size - base,
    accepted: ready,
  });
  if (complete && ready !== entries.size) errors.push(framework + ' has unverified components');
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
}
