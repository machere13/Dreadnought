// @vitest-environment node
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { makeCatalog } from './queryFixtures';

const cliPath = fileURLToPath(new URL('../src/query.mjs', import.meta.url));
let root: string;
let catalogPath: string;
function run(...args: string[]) {
  const child = spawnSync(process.execPath, [cliPath, ...args], {cwd: root, encoding: 'utf8'});
  expect(child.error).toBeUndefined();
  return {status: child.status, payload: JSON.parse(child.stdout), lines: child.stdout.trim().split(/\r?\n/)};
}
beforeAll(() => {
  root = mkdtempSync(path.join(tmpdir(), 'dreadnought cli space '));
  catalogPath = path.join(root, 'catalog with spaces.json');
  writeFileSync(catalogPath, JSON.stringify(makeCatalog()));
  writeFileSync(path.join(root, 'package.json'), JSON.stringify({name: 'consumer'}));
  const pkg = path.join(root, 'node_modules', '@dreadnought', 'ui');
  mkdirSync(pkg, {recursive: true});
  writeFileSync(path.join(pkg, 'package.json'), JSON.stringify({name: '@dreadnought/ui', version: '0.1.0'}));
});
afterAll(() => rmSync(root, {recursive: true, force: true}));

describe('JSON catalog CLI', () => {
  it('selects one composition recipe alongside API through the CLI',()=>{
    const catalog=makeCatalog();
    catalog.entries[0].bindings[0].examples.push({id:'dialog-trigger',code:'<Button />',summary:'Retained trigger'} as any);
    writeFileSync(catalogPath,JSON.stringify(catalog));
    try {
      const result=run('context','--components','Button','--recipe','dialog-trigger','--catalog',catalogPath,'--project',root);
      expect(result.status).toBe(0);
      expect(result.payload.result.items[0].example.id).toBe('dialog-trigger');
      expect(result.payload.result.items[0].api.overloads).toHaveLength(1);
      expect(run('context','--components','Button','--recipe','missing','--catalog',catalogPath).payload.error.code).toBe('UNKNOWN_EXAMPLE');
    } finally {writeFileSync(catalogPath,JSON.stringify(makeCatalog()));}
  });
  it('returns one JSON result from an external working directory and a path with spaces', () => {
    const result = run('list', '--catalog', catalogPath, '--limit', '1');
    expect(result).toMatchObject({status: 0, payload: {responseVersion: 1, operation: 'list',
      compatibility: {status: 'unchecked'}, result: {limit: 1, total: 1}}});
    expect(result.lines).toHaveLength(1);
    expect(run('search', 'missing', '--catalog', catalogPath).payload.result.total).toBe(0);
  });

  it('supports get and checked project reports', () => {
    expect(run('get', 'Button', '--catalog', catalogPath, '--binding', 'react-ui', '--section', 'api', '--project', root).payload.result.binding.importPath)
      .toBe('@dreadnought/ui/react');
    expect(run('check', '--catalog', catalogPath, '--project', root).payload.compatibility.status).toBe('compatible');
  });

  it('supports compact context and inherited property queries with relative paths', () => {
    const catalog = makeCatalog();
    catalog.entries[0].bindings[0].contracts[0].variants[0].properties = [
      {name: 'formAction', type: 'string', optional: true, origin: 'dependency'},
    ] as any;
    const relative = 'inherited.json';
    writeFileSync(path.join(root, relative), JSON.stringify(catalog));
    const context = run('context', '--catalog', relative, '--project', '.', '--components', 'Button');
    expect(context).toMatchObject({status: 0, payload: {compatibility: {status: 'compatible'}, result: {format: 'usage'}}});
    const args = ['get', 'Button', '--catalog', relative, '--project', '.', '--binding', 'react-ui', '--section', 'api', '--property', 'formAction'];
    expect(run(...args).payload.error.code).toBe('PROPERTY_FILTERED');
    const result = run(...args, '--include-inherited');
    expect(result.status).toBe(0);
    expect(result.payload.result.contracts[0].variants[0].properties[0].name).toBe('formAction');
  });

  it('returns a bounded context reply with one public binding', () => {
    const result = run('context', '--catalog', catalogPath, '--project', root,
      '--components', 'Button', '--max-bytes', '2048');
    expect(result.status).toBe(0);
    expect(result.payload.result.items[0].binding.importPath).toBe('@dreadnought/ui/react');
    expect(Buffer.byteLength(JSON.stringify(result.payload), 'utf8')).toBeLessThanOrEqual(2048);
  });

  it('selects usage or contract output through the public CLI', () => {
    for (const format of ['usage', 'contract']) {
      const reply = run('context', '--catalog', catalogPath, '--project', root, '--components', 'Button', '--format', format);
      expect(reply.status).toBe(0);
      expect(reply.payload.result.format).toBe(format);
    }
    expect(run('context', '--catalog', catalogPath, '--components', 'Button', '--format', 'typo').payload.error.code)
      .toBe('INVALID_ARGUMENTS');
  });

  it.each([
    ['--limit', '0'], ['--limit', '1.5'], ['--offset', '-1'], ['--unknown', 'x'],
  ])('rejects invalid %s %s', (flag, value) => {
    const result = run('list', '--catalog', catalogPath, flag, value);
    expect(result.status).toBe(1);
    expect(result.payload.error.code).toBe('INVALID_ARGUMENTS');
    expect(result.lines).toHaveLength(1);
  });

  it('rejects duplicate flags, missing values and unexpected positional arguments', () => {
    for (const args of [
      ['list', '--catalog', catalogPath, '--limit', '1', '--limit', '2'],
      ['list', '--catalog'],
      ['list', '--catalog', catalogPath, 'extra'],
    ]) {
      expect(run(...args).payload.error.code).toBe('INVALID_ARGUMENTS');
    }
  });

  it('returns an incompatible check report with nonzero exit', () => {
    const pkg = path.join(root, 'node_modules', '@dreadnought', 'ui', 'package.json');
    writeFileSync(pkg, JSON.stringify({name: '@dreadnought/ui', version: '0.2.0'}));
    const result = run('check', '--catalog', catalogPath, '--project', root);
    expect(result.status).toBe(1);
    expect(result.payload.compatibility.mismatches).toEqual([{name: '@dreadnought/ui', expected: '0.1.0', actual: '0.2.0'}]);
    writeFileSync(pkg, JSON.stringify({name: '@dreadnought/ui', version: '0.1.0'}));
  });

  it('classifies malformed catalog entries without exposing an internal error', () => {
    const badPath = path.join(root, 'malformed.json');
    const bad = makeCatalog();
    (bad.entries as any)[0] = null;
    writeFileSync(badPath, JSON.stringify(bad));
    const result = run('list', '--catalog', badPath);
    expect(result.status).toBe(1);
    expect(result.payload.error.code).toBe('INVALID_CATALOG');
    expect(result.lines).toHaveLength(1);
  });
});
