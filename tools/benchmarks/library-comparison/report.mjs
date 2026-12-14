import { batch, patch } from './composition.mjs';
import { target, instructions } from './patch.mjs';
import { fingerprint } from './audit.mjs';
import fs from 'node:fs';
import path from 'node:path';

import { jobs, root, batches, verifyBatch, mode } from './pilot.mjs';

const read = (file) =>
  fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '')) : null;
const blind = path.join(root, 'review');
fs.mkdirSync(blind, { recursive: true });
const pairs = new Map();
const screens = new Map();
const profile = read(path.join(root, 'profile.json'));
if ((profile ?? 'pilot') !== mode) throw Error('P13_PROFILE does not match the recorded run');
if (patch && fs.readFileSync(path.join(root, 'instructions.txt'), 'utf8') !== instructions)
  throw Error('Unexpected generation instructions');
for (const job of jobs) {
  const dir = path.join(root, 'runs', job.id);
  const data = read(path.join(dir, 'usage.json'));
  const check = read(path.join(dir, 'checks.json'));
  if (!data) throw Error('No usage record: ' + job.id);
  if (check && check.digest !== fingerprint(dir)) throw Error('Stale checks: ' + job.id);
  const usage = data.usage;
  const auto = !!(data.valid && check?.screens.length === 2 && !check.errors.length);
  let design = null;
  if (auto) {
    const key = read(path.join(dir, 'review.json'));
    design = read(path.join(blind, key + '.json'));
    if (design && (design.length !== 5 || !design.every((x) => [0, 1, 2].includes(x))))
      throw Error('Invalid visual scores');
  }
  const passed =
    auto &&
    design !== null &&
    design.every((x) => x >= 1) &&
    design.reduce((a, b) => a + b, 0) >= 8;
  const row = {
    id: job.id,
    library: job.lib,
    input: usage?.input_tokens,
    cache: usage?.cached_input_tokens,
    output: usage?.output_tokens,
    tokens: usage ? usage.input_tokens + usage.output_tokens : null,
    generation: Math.round(data.ms) / 1000,
    checks: check ? Math.round(check.ms) / 1000 : null,
    seconds: check ? Math.round(data.ms + check.ms) / 1000 : null,
    auto,
    design,
    passed,
    errors: check?.errors.map((e) => e.split('\n')[0].slice(0, 170)),
  };
  if (batch) {
    if (data.parent !== 'batch-' + job.lib) throw Error('Wrong batch source');
    screens.set(job.id, {
      id: job.id,
      checks: row.checks,
      auto,
      design,
      passed,
      errors: row.errors,
    });
    continue;
  }
  if (!pairs.has(job.pair)) pairs.set(job.pair, {});
  pairs.get(job.pair)[job.lib === 'dreadnought' ? 'dn' : 'other'] = row;
}
if (batch) {
  const pair = {};
  for (const job of batches()) {
    const { id, items } = job;
    const data = read(path.join(root, 'runs', id, 'usage.json'));
    if (!data || data.id !== id) throw Error('Missing batch record: ' + id);
    verifyBatch(path.join(root, 'runs', id), job, data);
    const results = items.map((item) => screens.get(item.id));
    const usage = data.usage;
    const checks = results.every((x) => x.checks !== null)
      ? Math.round(results.reduce((sum, x) => sum + x.checks, 0) * 1000) / 1000
      : null;
    pair[items[0].lib === 'dreadnought' ? 'dn' : 'other'] = {
      id,
      ...(patch ? { promptHash: data.sha } : {}),
      library: items[0].lib,
      input: usage?.input_tokens,
      cache: usage?.cached_input_tokens,
      output: usage?.output_tokens,
      tokens: usage ? usage.input_tokens + usage.output_tokens : null,
      generation: Math.round(data.ms) / 1000,
      checks,
      seconds: checks === null ? null : Math.round(data.ms + checks * 1000) / 1000,
      passed: !!data.valid && results.every((x) => x.passed),
      screens: results,
    };
  }
  pairs.set('batch', pair);
}
function saving(a, b) {
  return a > 0 && b > 0 ? Math.round((1 - b / a) * 1000) / 10 : null;
}
const results = Array.from(pairs, ([pair, { dn, other }]) => {
  const matched = dn?.cache != null && dn.cache === other?.cache;
  const quality = !!(dn?.passed && other?.passed);
  const startup = (read(path.join(root, 'setup-overlap.json')) ?? []).includes(pair);
  const interrupted =
    fs.existsSync(path.join(root, 'interrupted')) &&
    fs.readdirSync(path.join(root, 'interrupted')).some((x) => x.startsWith(pair + '-'));
  const eligible = matched && quality && !startup && !interrupted;
  const excluded = [
    !matched && 'cache',
    !quality && 'quality',
    startup && 'setup',
    interrupted && 'interrupted',
  ].filter(Boolean);
  return {
    pair,
    other,
    dn,
    matched,
    quality,
    startup,
    eligible,
    excluded,
    ...(patch ? { mode, target: target(dn, other, eligible) } : {}),
    tokenSaving: eligible ? saving(other?.tokens, dn?.tokens) : null,
    timeSaving: eligible ? saving(other?.seconds, dn?.seconds) : null,
  };
});
fs.writeFileSync(path.join(root, 'summary.json'), JSON.stringify(results, null, 2));
console.table(
  results.map(
    ({ pair, other, dn, matched, quality, eligible, excluded, tokenSaving, timeSaving }) => ({
      pair,
      eligible,
      excluded: excluded.join(','),
      A: other?.tokens,
      B: dn?.tokens,
      matched,
      quality,
      tokenSaving,
      timeSaving,
    }),
  ),
);
