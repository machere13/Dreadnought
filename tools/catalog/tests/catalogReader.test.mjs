import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { packages } from '../src/config.mjs';
import { createCatalogReader } from '../src/query/loadCatalog.mjs';

test('reuses unchanged catalogs and detects equal-size replacements and invalid files', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'dn-reader-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = join(dir, 'catalog.json');
  const data = (version) =>
    JSON.stringify({
      schemaVersion: 1,
      packageVersions: Object.fromEntries(packages.map((pkg) => [pkg.name, version])),
      entries: [],
    });
  const read = createCatalogReader();
  writeFileSync(file, data('1.0.0'));
  const first = read(file);
  assert.equal(read(file), first);
  writeFileSync(file + '.new', data('1.0.1'));
  renameSync(file + '.new', file);
  assert.deepEqual(read(file), JSON.parse(data('1.0.1')));
  writeFileSync(file, '{');
  assert.throws(() => read(file), { code: 'INVALID_JSON' });
  rmSync(file);
  assert.throws(() => read(file), { code: 'CATALOG_READ_FAILED' });
});
