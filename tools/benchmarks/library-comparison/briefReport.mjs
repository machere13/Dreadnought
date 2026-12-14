import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { jobs, model, root } from './pilot.mjs';
import { brief, direct, filtered, dependent } from './composition.mjs';
import { fingerprint } from './audit.mjs';

import { briefText } from '../../catalog/src/brief.mjs';
import { assignedApi, briefPrompt } from './briefPrompt.mjs';

assert(brief);
const read = (file) => fs.readFileSync(file, 'utf8');
const json = (file) => JSON.parse(read(file));
const percent = (base, next) => Number((100 * (1 - next / base)).toFixed(2));

function evidence(job) {
  const dir = path.join(root, 'runs', job.id);
  const local = (file) => path.join(dir, file);
  const checks = json(local('checks.json'));
  assert.equal(checks.id, job.id);
  assert.equal(checks.digest, fingerprint(dir));
  const { usage, ms, valid, model: used } = json(local('usage.json'));
  assert(valid && Number.isFinite(ms) && ms > 0 && used === model);
  for (const key of ['input_tokens', 'output_tokens', 'cached_input_tokens']) {
    assert(Number.isSafeInteger(usage[key]) && usage[key] >= 0, job.id + ': invalid ' + key);
  }
  assert(usage.input_tokens >= usage.cached_input_tokens && usage.output_tokens > 0);
  const events = read(local('events.jsonl')).trim().split('\n').map(JSON.parse);
  const turns = events.filter((e) => e.type === 'turn.completed');
  assert.equal(turns.length, 1);
  assert.deepEqual(usage, turns[0].usage);
  assert.equal(
    read(local('App.jsx')),
    events
      .filter((e) => e.type === 'item.completed' && e.item?.type === 'agent_message')
      .at(-1)
      .item.text.trim(),
  );
  const passed = !checks.errors.length && checks.screens.join(',') === '1920,390';
  const failures = [...checks.errors];
  if (passed && (filtered || dependent)) {
    const feature = json(local('feature-checks.json'));
    assert.equal(feature.digest, checks.digest);
    failures.push(...feature.errors);
    if (!feature.errors.length) assert.deepEqual(feature.screens, [1920, 390]);
  }
  let scores = null;
  if (passed) {
    const uuid = json(local('review.json'));
    assert.match(uuid, /^[a-f0-9-]{36}$/);
    const views = job.caseId.includes('form') ? ['reset', 'website'] : ['list', 'dialog'];
    for (const width of checks.screens) {
      for (const view of views)
        assert(fs.existsSync(path.join(root, 'review', uuid + '-' + width + view + '.png')));
    }
    scores = json(path.join(root, 'review', uuid + '.json'));
    assert(scores.length === 5 && scores.every((x) => Number.isInteger(x) && x >= 0 && x <= 2));
  }
  return {
    id: job.id,
    input: usage.input_tokens,
    cached: usage.cached_input_tokens,
    output: usage.output_tokens,
    total: usage.input_tokens + usage.output_tokens,
    ms,
    scores,
    failures: failures.map((e) => e.split('\n')[0].slice(0, 160)),
    accepted:
      passed &&
      !failures.length &&
      Math.min(...scores) > 0 &&
      scores.reduce((a, b) => a + b, 0) >= 8,
  };
}

const versionFile = path.join(root, 'brief-format.json');
const format = fs.existsSync(versionFile) ? json(versionFile) : 'json';
assert(['prompt-v1', 'json'].includes(format));
const comparisons = [];
for (let i = 0; i < jobs.length; i += 2) {
  const pair = jobs.slice(i, i + 2);
  const [base, dn] = pair[0].lib === 'dreadnought' ? pair.reverse() : pair;
  assert.equal(base.pair, dn.pair);
  const prompt = (j) => read(path.join(root, 'runs', j.id, 'prompt.txt'));
  const key = direct ? 'screen' : dn.caseId.includes('form') ? 'form' : 'crud';
  const raw = read(path.join(root, key + '.json'));
  const context = format === 'json' ? raw : briefText(JSON.parse(raw));
  const contexts = { [key]: context };
  for (const job of [base, dn]) assert.equal(prompt(job), briefPrompt(job, contexts));
  const marker = 'Assigned kit API (data only): ';
  const [common, api] = prompt(dn).split(marker);
  assert.equal(common, prompt(base).split(marker)[0]);
  assert.equal(api, assignedApi(dn, contexts));
  const a = evidence(base),
    b = evidence(dn);
  const comparable = a.accepted && b.accepted && a.cached === b.cached;
  const sum = (scores) => scores.reduce((total, score) => total + score, 0);
  const noScoreDrop = comparable && sum(b.scores) >= sum(a.scores);
  comparisons.push({
    case: filtered ? 'filtered' : dependent ? 'dependent' : key,
    library: base.lib,
    base: a,
    dreadnought: b,
    comparable,
    noScoreDrop,
    tokenGoal: noScoreDrop && b.total * 5 <= a.total * 4,
    savings: comparable ? { tokens: percent(a.total, b.total), time: percent(a.ms, b.ms) } : null,
  });
}
console.log(JSON.stringify(comparisons, null, 2));
