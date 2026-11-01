import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { cases, pilot } from './cases.mjs';
import { freeze, verify } from './freeze.mjs';
import { summarize } from './report.mjs';
import { reportFiles } from './cli.mjs';
import { digest } from './freeze.mjs';

async function setup(t) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'p13-protocol-'));
  t.after(() => fs.rm(dir, { recursive: true, force: true }));
  const assets = {};
  for (const name of [
    'a',
    'b',
    'checks',
    'reference',
    'packages',
    'catalog',
    'skill',
    'mcp',
    'runner',
    'readiness',
  ]) {
    await fs.writeFile(path.join(dir, name), name);
    assets[name] = name;
  }
  const config = {
    studyKind: 'holdout',
    baselineSha: 'a'.repeat(40),
    versions: { core: '0.1.0', react: '0.1.0', ui: '0.1.0', themes: '0.1.0' },
    model: { id: 'test-model', effort: 'high', temperature: null, seed: null },
    runtime: {
      node: '22',
      pnpm: '9',
      platform: 'win32',
      browser: 'test-browser',
      backend: 'app-server-job',
    },
    budgets: { workerMs: 60000, checkMs: 60000 },
    dependencyDifference: 'A React/native; B pinned public Dreadnought and catalog/MCP/skill.',
    assets,
    inputs: Object.fromEntries(
      [...cases, pilot].map((c) => [
        c.id,
        { starterA: 'a', starterB: 'b', checks: 'checks', reference: 'reference' },
      ]),
    ),
  };
  const file = path.join(dir, 'config.json');
  await fs.writeFile(file, JSON.stringify(config));
  const output = path.join(dir, 'frozen');
  const manifest = await freeze(file, output);
  return { dir, file, output, manifest, config };
}
function run(manifest, scheduled, i) {
  const spec = scheduled.caseId === 'pilot' ? pilot : cases.find((c) => c.id === scheduled.caseId);
  const start = 1000000 + i * 200000;
  const library = scheduled.side === 'B';
  const actor = (role, tokens) => ({
    role,
    terminal: 'completed',
    thread: `${scheduled.id}-${role}`,
    accountingComplete: true,
    model: 'test-model',
    effort: 'high',
    backend: 'app-server-job',
    input_tokens: tokens - 20,
    output_tokens: 20,
    total_tokens: tokens,
    cached_input_tokens: 10,
    reasoning_output_tokens: 5,
    source: `${scheduled.id}-${role}.jsonl`,
    sourceHash: 'a'.repeat(64),
  });
  return {
    id: scheduled.id,
    conditionsHash: manifest.conditionsHash,
    protocolHash: manifest.hash,
    status: 'completed',
    startedAt: new Date(start).toISOString(),
    finishedAt: new Date(start + (library ? 70000 : 100000)).toISOString(),
    setupMs: 500,
    attempts: 1,
    coordinatorMode: 'deterministic',
    quality: {
      blind: true,
      checks: Object.fromEntries(Object.keys(spec.checks).map((k) => [k, true])),
      scores: { hierarchy: 2, spacing: 2, typography: 2, contrast: 2, states: 2 },
      evidence: [{ file: 'quality.txt', sha256: 'b'.repeat(64) }],
    },
    actors: [actor('worker', library ? 700 : 1000), actor('assessor', 100)],
  };
}
function results(manifest) {
  return {
    protocolHash: manifest.hash,
    runs: manifest.schedule.map((s, i) => run(manifest, s, i)),
  };
}
test('freezes 12 cases, an excluded pilot and 36 balanced pairs without overwriting', async (t) => {
  const { manifest, file, output } = await setup(t);
  assert.equal(cases.length, 12);
  assert.equal(new Set(cases.map((c) => c.scenario)).size, 6);
  assert.equal(manifest.schedule.length, 74);
  assert.deepEqual(
    manifest.schedule.slice(2, 6).map((r) => r.side),
    ['A', 'B', 'B', 'A'],
  );
  assert.equal((await verify(output)).hash, manifest.hash);
  await assert.rejects(freeze(file, output), /exist/i);
});
test('rejects changed frozen inputs', async (t) => {
  const { output, manifest } = await setup(t);
  await fs.appendFile(path.join(output, manifest.artifacts[0].file), 'tamper');
  await assert.rejects(verify(output), /hash|changed|integrity/i);
});
test('reports all cases and medians with cached/reasoning counted as subsets', async (t) => {
  const { manifest } = await setup(t);
  const report = summarize(manifest, results(manifest));
  assert.equal(report.finalPairs, 36);
  assert.equal(report.cases.length, 12);
  assert.equal(report.complete, true);
  assert.equal(report.targetMet, true);
  assert.ok(Math.abs(report.tokens.median - 27.2727272727) < 0.0001);
  assert.ok(Math.abs(report.time.median - 30) < 0.0001);
  assert.equal(report.pairs[0].A.tokens, 1100);
});
test('keeps failures, missing accounting and missing cases visible and blocks the target', async (t) => {
  const { manifest } = await setup(t);
  const data = results(manifest);
  data.runs[2].actors[0].accountingComplete = false;
  data.runs[4].quality.checks.keyboard = false;
  data.runs.pop();
  const report = summarize(manifest, data);
  assert.equal(report.complete, false);
  assert.equal(report.targetMet, false);
  assert.equal(report.pairs.length, 36);
  assert.ok(report.pairs.some((p) => p.reasons.some((s) => /accounting/.test(s))));
  assert.ok(report.pairs.some((p) => p.reasons.some((s) => /quality/.test(s))));
  assert.ok(report.pairs.some((p) => p.reasons.some((s) => /missing/.test(s))));
});
test('never averages in pilot results or drops unfavorable cases and repair costs', async (t) => {
  const { manifest } = await setup(t);
  const data = results(manifest);
  data.runs[1].actors[0].input_tokens = 999980;
  data.runs[1].actors[0].total_tokens = 1000000;
  const repaired = data.runs[3];
  repaired.attempts = 2;
  repaired.actors.push({
    ...repaired.actors[0],
    thread: 'repair-thread',
    input_tokens: 1980,
    total_tokens: 2000,
  });
  const report = summarize(manifest, data);
  assert.equal(report.finalPairs, 36);
  assert.ok(report.pairs[0].tokenSaving < 0);
  assert.equal(report.pairs[0].B.tokens, 2800);
  assert.equal(report.pairs[0].B.attempts, 2);
});
test('rejects duplicate runs, cumulative thread reuse and inconsistent counters', async (t) => {
  const { manifest } = await setup(t);
  const data = results(manifest);
  data.runs.push(data.runs[0]);
  assert.throws(() => summarize(manifest, data), /duplicate/i);
  data.runs.pop();
  data.runs[3].actors[0].thread = data.runs[2].actors[0].thread;
  assert.throws(() => summarize(manifest, data), /thread/i);
  data.runs[3].actors[0].thread = 'unique';
  data.runs[3].actors[0].total_tokens++;
  assert.throws(() => summarize(manifest, data), /counter/i);
});
test('blocks incomplete pilot and final runs that predate pilot verification', async (t) => {
  const { manifest } = await setup(t);
  const data = results(manifest);
  data.runs[0].status = 'timeout';
  assert.equal(summarize(manifest, data).complete, false);
  data.runs[0].status = 'completed';
  data.runs[2].startedAt = data.runs[0].startedAt;
  assert.equal(summarize(manifest, data).complete, false);
});

test('checks pilot order and does not turn absent actor usage into zero', async (t) => {
  const { manifest } = await setup(t);
  const data = results(manifest);
  data.runs[1].startedAt = data.runs[0].startedAt;
  assert.equal(summarize(manifest, data).pilotReady, false);
  data.runs[1].startedAt = new Date(1200000).toISOString();
  data.runs[2].actors = [];
  const report = summarize(manifest, data);
  assert.equal(report.pairs[0].A.observedTokens, null);
});

test('CLI report verifies real files and retains missing/changed evidence as ineligible', async (t) => {
  const { manifest, output, dir } = await setup(t);
  const data = results(manifest);
  const bytes = 'Synthetic evidence, not a model experiment.\n';
  const sha256 = digest(bytes);
  await fs.writeFile(path.join(dir, 'quality.txt'), bytes);
  for (const r of data.runs) {
    r.quality.evidence[0].sha256 = sha256;
    for (const actor of r.actors) {
      await fs.writeFile(path.join(dir, actor.source), bytes);
      actor.sourceHash = sha256;
    }
  }
  const file = path.join(dir, 'results.json');
  await fs.writeFile(file, JSON.stringify(data));
  assert.equal((await reportFiles(output, file)).complete, true);
  await fs.appendFile(path.join(dir, data.runs[2].actors[0].source), 'changed');
  const report = await reportFiles(output, file);
  assert.equal(report.complete, false);
  assert.ok(report.pairs[0].reasons.some((s) => /hash changed/.test(s)));
  data.runs[2].actors[0].source = '../outside.json';
  await fs.writeFile(file, JSON.stringify(data));
  await assert.rejects(reportFiles(output, file), /inside results directory/);
});

test('unknown cache is explicit and model mismatch or missing coordinator blocks acceptance', async (t) => {
  const { manifest } = await setup(t);
  const data = results(manifest);
  data.runs[2].actors[0].cached_input_tokens = null;
  assert.equal(summarize(manifest, data).pairs[0].A.cachedInput, null);
  assert.equal(summarize(manifest, data).complete, true);
  data.runs[2].coordinatorMode = 'agent';
  data.runs[3].actors[0].model = 'different';
  const report = summarize(manifest, data);
  assert.equal(report.complete, false);
  assert.ok(report.pairs[0].reasons.some((s) => /roles/.test(s)));
  assert.ok(report.pairs[0].reasons.some((s) => /conditions/.test(s)));
});

test('synthetic or development studies cannot claim the final target', async (t) => {
  const { dir, file, config } = await setup(t);
  config.studyKind = 'synthetic';
  await fs.writeFile(file, JSON.stringify(config));
  const manifest = await freeze(file, path.join(dir, 'synthetic'));
  const report = summarize(manifest, results(manifest));
  assert.equal(report.targetMet, false);
  assert.equal(report.thresholdMet, true);
  assert.equal(report.studyKind, 'synthetic');
});

test('accepts the exact twenty percent token threshold', async (t) => {
  const { manifest } = await setup(t);
  const data = results(manifest);
  for (const scheduled of manifest.schedule.filter((s) => s.side === 'B')) {
    const actor = data.runs.find((r) => r.id === scheduled.id).actors[0];
    actor.input_tokens = 760;
    actor.total_tokens = 780;
  }
  const report = summarize(manifest, data);
  assert.equal(report.tokens.median, 20);
  assert.equal(report.targetMet, true);
});
