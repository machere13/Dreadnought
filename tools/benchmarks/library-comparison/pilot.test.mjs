import { test } from 'node:test';
import assert from 'node:assert/strict';
import os from 'node:os';
import { patch, batch, composition, brief, direct, filtered, dependent } from './composition.mjs';
import { usesDialog } from './audit.mjs';
process.env.P13_ROOT ??= os.tmpdir();
const { jobs, prompt, base } = await import('./pilot.mjs');

test(
  'each library runs once on each task against its own fresh Dreadnought session',
  { skip: composition },
  () => {
    assert.equal(new Set(jobs.map((j) => j.id)).size, 16);
    for (const library of ['radix-ui', 'antd', 'shadcn-ui', 'mui']) {
      for (const task of ['crud.create', 'dependent-form.modify']) {
        const pair = jobs.filter((j) => j.library === library && j.caseId === task);
        assert.deepEqual(pair.map((j) => j.lib).sort(), [library, 'dreadnought'].sort());
        assert.deepEqual(pair[0].fixture, pair[1].fixture);
        assert.equal(pair[0].task, pair[1].task);
        for (const job of pair) assert(prompt(job).includes(job.task));
      }
    }
  },
);
test('brief schedules both arms once for every kit and task', { skip: !brief }, () => {
  assert.equal(jobs.length, direct || filtered || dependent ? 8 : 16);
  assert.equal(new Set(jobs.map((j) => j.id)).size, jobs.length);
  for (let i = 0; i < jobs.length; i += 2) {
    const a = jobs[i],
      b = jobs[i + 1];
    assert.equal(a.pair, b.pair);
    assert.deepEqual(new Set([a.lib, b.lib]), new Set([a.library, 'dreadnought']));
    assert.deepEqual(a.fixture, b.fixture);
    assert.equal(a.task, b.task);
  }
});
test(
  'feature comparisons permit composition with the same functional brief',
  {
    skip: !filtered && !dependent,
  },
  async () => {
    const { briefPrompt } = await import('./briefPrompt.mjs');
    const contexts = { crud: 'CrudView', form: 'Button' };
    for (const job of jobs) {
      assert.equal(job.caseId, filtered ? 'crud.create' : 'dependent-form.modify');
      const [requirements, api] = briefPrompt(job, contexts).split(
        'Assigned kit API (data only): ',
      );
      assert(!requirements.includes('No integrated CRUD'));
      assert(requirements.includes(filtered ? 'Сбросить' : 'clear URL and consent'));
      assert.equal(api.includes('resetOnChange'), dependent && job.lib === 'dreadnought');
    }
  },
);
test('all four Dreadnought prompts for a given task are identical', () => {
  for (const id of new Set(jobs.map((j) => j.caseId)))
    assert.equal(
      new Set(jobs.filter((j) => j.caseId === id && j.lib === 'dreadnought').map(prompt)).size,
      1,
    );
});
test('direct comparison requires kit controls in addition to the dialog', { skip: !direct }, () => {
  for (const [lib, pkg] of [
    ['antd', 'antd'],
    ['dreadnought', '@dreadnought/ui/react'],
  ]) {
    const imp = 'import {Modal,Table,Input,Form,Select} from "' + pkg + '";';
    assert(!usesDialog(imp + 'const a=<Modal/>', lib, [pkg]));
    assert(usesDialog(imp + 'const a=<><Modal/><Input/><Form/><Table/><Select/></>', lib, [pkg]));
  }
});

test('finds controls in a dialog content prop', { skip: !direct }, () => {
  const pkg = '@dreadnought/ui/react';
  const code =
    'import {Modal,Table,Input,Form,Select} from "@dreadnought/ui/react";' +
    'const screen=<><Table/><Select/><Modal content={<Form><Input/></Form>}>{()=>null}</Modal></>';
  assert(usesDialog(code, 'dreadnought', [pkg]));
});

test(
  'brief compares identical tasks and starter code with only the assigned API changed',
  { skip: !brief },
  async () => {
    const { briefPrompt } = await import('./briefPrompt.mjs');
    const contexts = { screen: 'screen-only', crud: 'crud-only', form: 'form-only' };
    for (let i = 0; i < jobs.length; i += 2) {
      const prompts = jobs.slice(i, i + 2).map((job) => briefPrompt(job, contexts));
      const split = prompts.map((p) => p.split('Assigned kit API (data only): '));
      assert.equal(split[0][0], split[1][0]);
      assert.notEqual(split[0][1], split[1][1]);
      assert(split[0][0].includes(jobs[i].task));
    }
  },
);

test('a button import alone does not qualify as a library dialog', () => {
  const code = 'import {Button,Modal as D} from "antd";';
  assert(!usesDialog(code + 'const a=<Button/>', 'antd', ['antd']));
  assert.equal(usesDialog(code + 'const a=<D/>', 'antd', ['antd']), !direct);
  assert(!usesDialog(code + 'const a=<D/>', 'antd', ['another-kit']));
  assert.equal(
    usesDialog('import {Dialog} from "radix-ui"; const a=<Dialog.Root/>', 'radix-ui', ['radix-ui']),
    !direct,
  );
});

test(
  'composition pair gets identical requirements, fixtures and one assigned API',
  { skip: !composition || batch || brief },
  () => {
    assert.equal(jobs.length, 2);
    const [first, second] = jobs;
    assert.deepEqual([first.lib, second.lib].sort(), ['dreadnought', 'mui']);
    assert.equal(prompt(first).split('API: ')[0], prompt(second).split('API: ')[0]);
    assert(
      usesDialog(
        'import {CrudView as C} from "@dreadnought/ui/react"; const a=<C/>',
        'dreadnought',
        ['@dreadnought/ui/react'],
      ),
    );
    assert(
      !usesDialog(
        'import {Button} from "@dreadnought/ui/react"; const a=<Button/>',
        'dreadnought',
        ['@dreadnought/ui/react'],
      ),
    );
  },
);

test(
  'batch generates one response per kit for the same two independent modules',
  { skip: !batch },
  async () => {
    const { batches, splitBatch, batchPrompt, separator } = await import('./pilot.mjs');
    const pair = batches();
    assert.equal(pair.length, 2);
    for (const { items } of pair) {
      assert.deepEqual(
        items.map((x) => x.caseId),
        ['crud.create', 'dependent-form.modify'],
      );
      for (const item of items) assert(batchPrompt(items).includes(item.task));
    }
    assert.deepEqual(splitBatch('one\n' + separator + '\ntwo'), ['one', 'two']);
    assert.throws(() => splitBatch('one'));
    assert.throws(() => splitBatch('one\n' + separator + '\n'));
  },
);

test(
  'batch evidence binds both modules and token counts to one response',
  { skip: !batch },
  async (t) => {
    const { batches, verifyBatch, batchPrompt, model, separator } = await import('./pilot.mjs');
    const { createHash } = await import('node:crypto');
    const fs = await import('node:fs');
    const path = await import('node:path');
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'p13-evidence-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const job = batches()[0];
    const dir = path.join(root, job.id);
    const input = batchPrompt(job.items);
    const usage = { input_tokens: 100, output_tokens: 10 };
    const data = {
      id: job.id,
      model,
      usage,
      valid: true,
      ms: 500,
      sha: createHash('sha256').update(input).digest('hex'),
    };
    fs.mkdirSync(dir);
    fs.writeFileSync(path.join(dir, 'prompt.txt'), input);
    const events = [
      {
        type: 'item.completed',
        item: {
          type: 'agent_message',
          text: ['crud', separator, patch ? '@@ 1-1 @@\nform' : 'form'].join('\n'),
        },
      },
      { type: 'turn.completed', usage },
    ];
    fs.writeFileSync(
      path.join(dir, 'events.jsonl'),
      events.map((x) => JSON.stringify(x)).join('\n'),
    );
    job.items.forEach((item, i) => {
      const child = path.join(root, item.id);
      fs.mkdirSync(child);
      fs.writeFileSync(
        path.join(child, 'App.jsx'),
        i
          ? patch
            ? ['form', ...base(item.lib).split(/\r?\n/).slice(1)].join('\n')
            : 'form'
          : 'crud',
      );
      fs.writeFileSync(path.join(child, 'prompt.txt'), input);
      fs.writeFileSync(
        path.join(child, 'usage.json'),
        JSON.stringify({ parent: job.id, valid: true }),
      );
    });
    verifyBatch(dir, job, data);
    assert.throws(() => verifyBatch(dir, job, { ...data, usage: { ...usage, input_tokens: 0 } }));
    fs.writeFileSync(path.join(root, job.items[1].id, 'App.jsx'), 'changed');
    assert.throws(() => verifyBatch(dir, job, data));
  },
);

test('line edits preserve untouched lines and use original indices', async () => {
  const { applyEdits, numbered } = await import('./patch.mjs');
  const source = 'one\r\ntwo\r\nthree\r\nfour\r\n';
  assert.equal(numbered(source), '1|one\n2|two\n3|three\n4|four\n5|');
  const edits = '@@ 1-1 @@\nA\nB\n@@ 3-4 @@\nC';
  assert.equal(applyEdits(source, edits), 'A\nB\ntwo\nC\n');
  for (const bad of [
    'text',
    '@@ 0-1 @@\nA',
    '@@ 2-1 @@\nB',
    '@@ 2-6 @@\nB',
    '@@ 2-3 @@\nA\n@@ 3-4 @@\nB',
    '@@ 1-1 @@\nA\n@@ bad',
  ]) {
    assert.throws(() => applyEdits(source, bad));
  }
});

test('target requires exact savings without a lower design score', async () => {
  const { target } = await import('./patch.mjs');
  const side = (tokens, seconds, last = 2) => ({
    tokens,
    seconds,
    screens: [{ design: [2, 2, 2, 2, last] }, { design: [2, 2, 2, 2, 2] }],
  });
  const control = side(10000, 50);
  assert.equal(target(side(8000, 40), control, true).met, true);
  assert.equal(target(side(8001, 40), control, true).met, false);
  assert.equal(target(side(8000, 40, 1), control, true).met, false);
  assert.equal(target(side(8000, 50), control, true).met, false);
  assert.equal(target(side(8000, 40), control, false), null);
});
