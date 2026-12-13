import { fingerprint } from './audit.mjs';
import fs from 'node:fs';
import path from 'node:path';

import { jobs, root } from './pilot.mjs';

const read = (file) =>
  fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '')) : null;
const blind = path.join(root, 'review');
fs.mkdirSync(blind, { recursive: true });
const pairs = new Map();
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
  if (!pairs.has(job.pair)) pairs.set(job.pair, {});
  pairs.get(job.pair)[job.lib === 'dreadnought' ? 'dn' : 'other'] = row;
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
