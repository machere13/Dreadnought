import { composition } from './composition.mjs';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import ts from 'typescript';

export function fingerprint(dir) {
  const hash = createHash('sha256');
  for (const name of ['evaluate.mjs', 'check.mjs', 'audit.mjs', 'composition.mjs']) {
    hash.update(fs.readFileSync(new URL(name, import.meta.url)));
  }
  for (const name of ['App.jsx', 'prompt.txt', 'usage.json']) {
    hash.update(fs.readFileSync(path.join(dir, name)));
  }
  return hash.digest('hex');
}
export function usesDialog(code, lib, allowed) {
  const source = ts.createSourceFile(
    'App.jsx',
    code,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.JSX,
  );
  const expected = {
    antd: 'Modal',
    dreadnought: composition ? 'CrudView' : 'Modal',
    mui: 'Dialog',
    'radix-ui': 'Dialog.Root',
    'shadcn-ui': 'Dialog',
  }[lib];
  const names = new Set();
  for (const statement of source.statements) {
    if (!ts.isImportDeclaration(statement) || !allowed.includes(statement.moduleSpecifier.text))
      continue;
    const bindings = statement.importClause?.namedBindings;
    if (!bindings) continue;
    if (ts.isNamespaceImport(bindings)) names.add(bindings.name.text + '.' + expected);
    else
      for (const spec of bindings.elements) {
        if ((spec.propertyName ?? spec.name).text === expected.split('.')[0]) {
          names.add(spec.name.text + expected.slice(expected.split('.')[0].length));
        }
      }
  }
  function contains(n) {
    if (ts.isJsxOpeningElement(n) || ts.isJsxSelfClosingElement(n))
      return names.has(n.tagName.getText(source));
    return ts.forEachChild(n, contains) || undefined;
  }
  return !!contains(source);
}
