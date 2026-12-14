import assert from 'node:assert/strict';
import path from 'node:path';
import fs from 'node:fs';
import { model, root } from './pilot.mjs';
import { filtered, dependent } from './composition.mjs';
import { fingerprint } from './audit.mjs';

const read = (file) => fs.readFileSync(file, 'utf8');
const json = (file) => JSON.parse(read(file));

export function generation(dir, job) {
  const local = (file) => path.join(dir, file);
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
  const messages = events.filter(
    (e) => e.item?.type === 'agent_message' && e.type === 'item.completed',
  );
  const response = messages.at(-1).item.text.trim();
  return {
    response,
    cost: {
      input: usage.input_tokens,
      cached: usage.cached_input_tokens,
      output: usage.output_tokens,
      total: usage.input_tokens + usage.output_tokens,
      ms,
    },
  };
}

export function quality(job) {
  const dir = path.join(root, 'runs', job.id);
  const local = (file) => path.join(dir, file);
  const checks = json(local('checks.json'));
  assert.equal(checks.id, job.id);
  assert.equal(checks.digest, fingerprint(dir));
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
    scores,
    failures: failures.map((e) => e.split('\n')[0].slice(0, 160)),
    accepted:
      passed &&
      !failures.length &&
      Math.min(...scores) > 0 &&
      scores.reduce((a, b) => a + b, 0) >= 8,
  };
}
