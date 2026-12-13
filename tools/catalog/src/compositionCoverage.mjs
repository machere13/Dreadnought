import path from 'node:path';
import ts from 'typescript';
import { getExport } from './compiler.mjs';

export function assertCompositionCoverage(context, components, entries) {
  const capabilities = new Map();
  const byName = new Map();
  for (const entry of entries) {
    if (entry.kind === 'component') {
      byName.set(entry.name, entry);
      continue;
    }
    for (const binding of entry.bindings) {
      const symbol = getExport(context, binding.importPath, binding.exportName);
      capabilities.set(symbol, entry.id);
    }
  }

  const directories = new Map();
  for (const { name, family, sources } of components) {
    const entry = byName.get(name);
    if (!entry) throw new Error(`Missing component metadata: ${name}`);
    for (const source of sources) {
      directories.set(path.resolve(context.root, source, family, name), entry);
    }
  }

  const missing = new Set();
  for (const file of context.program.getSourceFiles()) {
    if (file.isDeclarationFile) continue;
    let directory = path.dirname(path.resolve(file.fileName));
    while (!directories.has(directory) && directory !== path.dirname(directory)) {
      directory = path.dirname(directory);
    }
    const entry = directories.get(directory);
    if (!entry) continue;

    function visit(node) {
      if (ts.isCallExpression(node)) {
        const symbol = context.checker.getSymbolAtLocation(node.expression);
        const target = symbol && (symbol.flags & ts.SymbolFlags.Alias)
          ? context.checker.getAliasedSymbol(symbol) : symbol;
        const id = capabilities.get(target);
        if (id && !entry.composesWith?.includes(id)) {
          missing.add(`${entry.name} → ${id} (${path.relative(context.root, file.fileName)})`);
        }
      }
      ts.forEachChild(node, visit);
    }
    visit(file);
  }
  if (missing.size) {
    throw new Error(`Missing composesWith links:\n${[...missing].sort().join('\n')}`);
  }
}
