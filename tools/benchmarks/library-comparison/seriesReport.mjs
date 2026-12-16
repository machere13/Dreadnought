import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(process.env.P13_ROOT);
const file = (...parts) => readFileSync(path.join(root, ...parts));
const json = (...parts) => JSON.parse(file(...parts));
const hash = (data) => createHash('sha256').update(data).digest('hex');
const checksums = json('checksums.json');
const catalogRevision = json('series-1', 'crud.json').result.catalogRevision;
assert(catalogRevision);
const threads = new Set();
const series = [];
for (const name of [
  'audit.mjs',
  'check.mjs',
  'composition.mjs',
  'evaluate.mjs',
  'capture.mjs',
  'featureChecks.mjs',
  'brief.mjs',
  'briefPrompt.mjs',
  'pairedReport.mjs',
]) {
  assert.equal(hash(readFileSync(new URL(name, import.meta.url))), checksums[name], name);
}
for (const name of readdirSync(path.join(root, 'ui-build'))) {
  assert.equal(hash(file('ui-build', name)), checksums[name], name);
}
assert.equal(hash(file('project', '.dreadnought', 'catalog.json')), checksums['catalog.json']);
for (let index = 1; index <= 3; index++) {
  const folder = 'series-' + index;
  const sources = Object.fromEntries(
    file(folder, 'sources.log')
      .toString()
      .trim()
      .split(/\r?\n/)
      .map((line) => line.split(' ')),
  );
  assert.equal(Object.keys(sources).length, 4);
  const guide = json(folder, 'guide.json');
  assert(['form-view-mcp-v2', 'form-view-mcp-v3', 'form-view-mcp-v4'].includes(guide));
  assert.equal(guide, json('series-1', 'guide.json'));
  assert.deepEqual(json(folder, 'crud.json'), json('series-1', 'crud.json'));
  const pairs = JSON.parse(
    execFileSync(
      process.execPath,
      [fileURLToPath(new URL('./pairedReport.mjs', import.meta.url))],
      {
        env: { ...process.env, P13_ROOT: path.join(root, folder), P13_PROFILE: 'brief' },
        encoding: 'utf8',
      },
    ),
  );
  assert.equal(pairs.length, 4);
  for (const pair of pairs) {
    const kit = pair.library;
    const source = sources[kit];
    assert(source === 'batch' + index || source.startsWith('retry-' + index + '-' + kit + '-'));
    assert.deepEqual(json(source, 'crud.json'), json(folder, 'crud.json'));
    for (const arm of [kit, 'dreadnought']) {
      const dir = kit + '.crud.create.1-' + arm;
      for (const name of ['prompt.txt', 'response.txt', 'events.jsonl', 'usage.json']) {
        assert(file(source, 'runs', dir, name).equals(file(folder, 'runs', dir, name)));
      }
      const events = file(folder, 'runs', dir, 'events.jsonl')
        .toString()
        .trim()
        .split(/\r?\n/)
        .map(JSON.parse);
      const id = events.find((e) => e.type === 'thread.started').thread_id;
      assert(!threads.has(id));
      threads.add(id);
    }
  }
  series.push({ index, sources, pairs });
}
assert.equal(threads.size, 24);
const all = series.flatMap((run) => run.pairs);
function totals(rows) {
  function metric(key) {
    const sum = (arm) => rows.reduce((n, r) => n + r[arm][key], 0);
    const base = sum('base'),
      dreadnought = sum('dreadnought');
    return {
      base,
      dreadnought,
      savings: base ? Number((100 * (1 - dreadnought / base)).toFixed(2)) : null,
    };
  }
  return { count: rows.length, tokens: metric('total'), timeMs: metric('ms') };
}
function summary(rows) {
  return {
    raw: totals(rows),
    accepted: totals(rows.filter((p) => p.comparable)),
    noDrop: totals(rows.filter((p) => p.noScoreDrop)),
    goals: rows.filter((p) => p.tokenGoal).length,
  };
}
const libraries = Object.fromEntries(
  series[0].pairs.map(({ library }) => [
    library,
    summary(all.filter((p) => p.library === library)),
  ]),
);
console.log(
  JSON.stringify({ catalogRevision, checksums, series, libraries, summary: summary(all) }, null, 2),
);
