import { test } from 'node:test';
import assert from 'node:assert/strict';
import os from 'node:os';
import { composition } from './composition.mjs';
import { usesDialog } from './audit.mjs';
process.env.P13_ROOT ??= os.tmpdir();
const { jobs, prompt } = await import('./pilot.mjs');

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
test('all four Dreadnought prompts for a given task are identical', () => {
  for (const id of new Set(jobs.map((j) => j.caseId)))
    assert.equal(
      new Set(jobs.filter((j) => j.caseId === id && j.lib === 'dreadnought').map(prompt)).size,
      1,
    );
});
test('a button import alone does not qualify as a library dialog', () => {
  const code = 'import {Button,Modal as D} from "antd";';
  assert(!usesDialog(code + 'const a=<Button/>', 'antd', ['antd']));
  assert(usesDialog(code + 'const a=<D/>', 'antd', ['antd']));
  assert(!usesDialog(code + 'const a=<D/>', 'antd', ['another-kit']));
  assert(
    usesDialog('import {Dialog} from "radix-ui"; const a=<Dialog.Root/>', 'radix-ui', ['radix-ui']),
  );
});

test(
  'composition pair gets identical requirements, fixtures and one assigned API',
  { skip: !composition },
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
