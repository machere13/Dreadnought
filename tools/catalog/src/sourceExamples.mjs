import { readFileSync, realpathSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

export const compositionSources = JSON.parse(
  readFileSync(new URL('./compositionSources.json', import.meta.url), 'utf8'),
);

export function addSourceExamples(root, entries, sources = compositionSources) {
  for (const { entry: entryId, binding: bindingId, source, ...example } of sources) {
    const entry = entries.find((item) => item.id === entryId);
    if (!entry) continue;
    const binding = entry.bindings.find((item) => item.id === bindingId);
    if (!binding) throw new Error(`Unknown composition binding: ${entryId}/${bindingId}`);
    if (binding.examples?.some((item) => item.id === example.id))
      throw new Error(`Duplicate composition example: ${example.id}`);
    const directory = realpathSync(path.join(root, 'apps/docs/src/content'));
    const filename = realpathSync(path.resolve(root, source));
    const relative = path.relative(directory, filename);
    if (relative.startsWith('..') || path.isAbsolute(relative) || !filename.endsWith('.tsx')) {
      throw new Error(`Composition source must be a public documentation TSX file: ${source}`);
    }
    const code = readFileSync(filename, 'utf8');
    const parsed = ts.createSourceFile(
      filename,
      code,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );
    const requiredPackages = [
      ...new Set(
        parsed.statements.flatMap((node) => {
          if (!ts.isImportDeclaration(node) || !ts.isStringLiteral(node.moduleSpecifier)) return [];
          const name = /^(@dreadnought\/[^/]+)(?:\/|$)/.exec(node.moduleSpecifier.text)?.[1];
          return name ? [name] : [];
        }),
      ),
    ];
    binding.examples = [...(binding.examples ?? []), { ...example, requiredPackages, code }];
  }
  return entries;
}
