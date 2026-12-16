import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { jobs, root, splitBatch } from './pilot.mjs';
import { briefText } from '../../catalog/src/brief.mjs';
import { pairedPrompt } from './briefPrompt.mjs';
import { generation, quality } from './briefEvidence.mjs';

const profiles = ['brief-filtered', 'brief-dependent'];
const read = (...parts) => fs.readFileSync(path.join(root, ...parts), 'utf8');

function getReviews(profile) {
  const env = { ...process.env, P13_PROFILE: profile, P13_ROOT: path.join(root, profile) };
  const result = execFileSync(process.execPath, [fileURLToPath(import.meta.url), '--screens'], {
    env,
    encoding: 'utf8',
  });
  return JSON.parse(result);
}

function report() {
  assert.equal(process.env.P13_PROFILE, 'brief');
  const reviews = profiles.flatMap(getReviews);
  assert.equal(reviews.length, 16);
  assert.equal(new Set(reviews.map((s) => s.id)).size, 16);
  const contexts = { crud: briefText(JSON.parse(read('crud.json'))) };
  const guide = fs.existsSync(path.join(root, 'guide.json')) ? JSON.parse(read('guide.json')) : null;
  assert([null, 'form-view-v1', 'form-view-mcp-v2', 'form-view-mcp-v3', 'form-view-mcp-v4'].includes(guide));
  const dialogs = guide === 'form-view-mcp-v4' ? 'refined' : guide === 'form-view-mcp-v3';
  const view = dialogs || guide === 'form-view-mcp-v2' ? 'mcp' : guide === 'form-view-v1';
  const sessions = new Set();
  function arm(table) {
    const form = jobs.find(
      (j) =>
        j.caseId === 'dependent-form.modify' && j.lib === table.lib && j.library === table.library,
    );
    const dir = path.join('runs', table.id);
    const prompt = read(dir, 'prompt.txt');
    assert.equal(prompt, pairedPrompt([table, form], contexts, view, dialogs));
    const { response, cost } = generation(path.join(root, dir), table);
    assert.equal(read(dir, 'response.txt'), response);
    const events = read(dir, 'events.jsonl').trim().split('\n').map(JSON.parse);
    assert(events.every((e) => !e.item || ['reasoning', 'agent_message'].includes(e.item.type)));
    const id = events.find((e) => e.type === 'thread.started')?.thread_id;
    assert(id && !sessions.has(id));
    sessions.add(id);
    assert.equal(
      events.filter((e) => e.type === 'item.completed' && e.item?.type === 'agent_message').length,
      1,
    );
    const modules = splitBatch(response);
    const screens = [table, form].map((job, i) => {
      const local = path.join(profiles[i], 'runs', job.id);
      for (const name of ['prompt.txt', 'usage.json'])
        assert.equal(read(dir, name), read(local, name));
      assert.equal(read(local, 'App.jsx'), modules[i]);
      const screen = reviews.find((r) => r.id === job.id);
      assert(screen);
      return screen;
    });
    return { ...cost, screens };
  }
  return jobs
    .filter((j) => j.caseId === 'crud.create' && j.lib !== 'dreadnought')
    .map((job) => {
      const dn = jobs.find((j) => j.pair === job.pair && j.lib === 'dreadnought');
      const beforeApi = (j) =>
        read('runs', j.id, 'prompt.txt').split('Assigned kit API (data only): ')[0];
      assert.equal(beforeApi(job), beforeApi(dn));
      return comparePacket(job.library, arm(job), arm(dn));
    });
}

export function comparePacket(library, base, dreadnought) {
  const comparable =
    base.cached === dreadnought.cached &&
    [base, dreadnought].every(
      (side) => side.screens.length === 2 && side.screens.every((s) => s.accepted),
    );
  const score = (s) => s.scores.reduce((a, b) => a + b, 0);
  const noScoreDrop =
    comparable && base.screens.every((s, i) => score(dreadnought.screens[i]) >= score(s));
  const delta = (key) => Number((100 * (1 - dreadnought[key] / base[key])).toFixed(2));
  return {
    library,
    base,
    dreadnought,
    comparable,
    noScoreDrop,
    tokenGoal: noScoreDrop && dreadnought.total * 5 <= base.total * 4,
    rawSavings: { tokens: delta('total'), time: delta('ms') },
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(
    JSON.stringify(process.argv[2] === '--screens' ? jobs.map(quality) : report(), null, 2),
  );
}
