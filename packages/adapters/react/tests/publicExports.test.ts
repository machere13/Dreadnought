import { execFileSync } from 'node:child_process';
import { resolve as resolvePath } from 'node:path';
import { expect, it } from 'vitest';

function resolve(specifier: string) {
  return JSON.parse(
    execFileSync(
      process.execPath,
      [
        '--input-type=module',
        '-e',
        `import { existsSync } from 'node:fs';
     import { fileURLToPath } from 'node:url';
     try { const path = import.meta.resolve(process.argv[1]);
       console.log(JSON.stringify({ path, exists: existsSync(fileURLToPath(path)) })); }
     catch (error) { console.log(JSON.stringify({ code: error.code })); }`,
        specifier,
      ],
      { cwd: resolvePath('apps/docs'), encoding: 'utf8' },
    ),
  );
}

it.each([
  '@dreadnought/core',
  '@dreadnought/react',
  '@dreadnought/react/logic',
  '@dreadnought/react/unstyled',
  '@dreadnought/ui/react',
])('resolves the public package entrypoint %s', (specifier) => {
  const result = resolve(specifier);
  expect(result.path).toMatch(/\/dist\//);
  expect(result.exists).toBe(true);
});

it.each([
  '@dreadnought/react/src/shared/useAnchoredPopover',
  '@dreadnought/react/dist/shared/useAnchoredPopover.js',
  '@dreadnought/core/src/behaviors/getSelectionValue',
  '@dreadnought/ui/src/adapters/react/components/Fields/Input',
])('rejects private package path %s', (specifier) => {
  expect(resolve(specifier)).toEqual({ code: 'ERR_PACKAGE_PATH_NOT_EXPORTED' });
});
