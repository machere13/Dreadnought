import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { jobs, root } from './pilot.mjs';
import { brief, direct, filtered, dependent } from './composition.mjs';
import { generation, quality } from './briefEvidence.mjs';

import { briefText } from '../../catalog/src/brief.mjs';
import { assignedApi, briefPrompt } from './briefPrompt.mjs';

assert(brief);
const read = (file) => fs.readFileSync(file, 'utf8');
const json = (file) => JSON.parse(read(file));
const percent = (base, next) => Number((100 * (1 - next / base)).toFixed(2));

function evidence(job) {
  const dir = path.join(root, 'runs', job.id);
  const { response, cost } = generation(dir, job);
  assert.equal(read(path.join(dir, 'App.jsx')), response);
  const { id, ...review } = quality(job);
  return { id, ...cost, ...review };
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
