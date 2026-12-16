import { test } from 'node:test';
import assert from 'node:assert/strict';
import os from 'node:os';
process.env.P13_ROOT ??= os.tmpdir();
process.env.P13_PROFILE = 'brief';
const { jobs, separator } = await import('./pilot.mjs');
const { pairedPrompt } = await import('./briefPrompt.mjs');
const { comparePacket } = await import('./pairedReport.mjs');

test('four pairs have identical requirements, fixtures and starter up to the kit guide', () => {
  const prompts = new Set();
  const libraries = new Set();
  for (const table of jobs.filter((j) => j.caseId === 'crud.create')) {
    const form = jobs.find(
      (j) =>
        j.caseId === 'dependent-form.modify' && j.lib === table.lib && j.library === table.library,
    );
    const input = pairedPrompt([table, form], { crud: 'CrudView' });
    const [common, api] = input.split('Assigned kit API (data only): ');
    assert(api);
    assert(common.includes(table.task) && common.includes(form.task));
    assert(common.includes('Сбросить') && common.includes('clear URL and consent'));
    assert.equal(common.split(separator).length, 2);
    const [viewCommon, viewApi] = pairedPrompt([table, form], { crud: 'CrudView' }, true).split(
      'Assigned kit API (data only): ',
    );
    assert.equal(viewCommon, common);
    assert.equal(viewApi.includes('FormView'), table.lib === 'dreadnought');
    if (table.lib === 'shadcn-ui') assert.match(viewApi, /"ui\/button"/);
    const crud = 'CrudView(fields) FormView(resetOnChange) Button()';
    const [mcpCommon, mcpApi] = pairedPrompt([table, form], { crud }, 'mcp').split(
      'Assigned kit API (data only): ',
    );
    assert.equal(mcpCommon, common);
    const [dialogCommon, dialogApi] = pairedPrompt([table, form], { crud }, 'mcp', true).split(
      'Assigned kit API (data only): ',
    );
    assert.equal(dialogApi, mcpApi);
    assert(dialogCommon.startsWith(common));
    assert.match(dialogCommon, /Discard edits on cancel/);
    assert.match(dialogCommon, /Keep floating labels fully visible/);
    const [refined, refinedApi] = pairedPrompt([table, form], { crud }, 'mcp', 'refined').split(
      'Assigned kit API (data only): ',
    );
    assert.equal(
      refined,
      dialogCommon + 'Mark required inputs visibly. Give hints and checkbox borders clear contrast. Keep secondary toolbar actions subordinate.\n',
    );
    if (table.lib === 'antd') assert.match(refinedApi, /fresh Modal per operation/);
    else if (table.lib === 'mui') assert.match(refinedApi, /built-in focus/);
    else assert.equal(refinedApi, mcpApi);
    assert.equal(mcpApi, table.lib === 'dreadnought' ? crud : viewApi);
    if (table.lib === 'dreadnought')
      assert.throws(() => pairedPrompt([table, form], { crud: 'CrudView()' }, 'mcp'), /Incomplete/);
    prompts.add(common);
    libraries.add(table.library);
  }
  assert.equal(libraries.size, 4);
  assert.equal(prompts.size, 1);
});

const screen = (score, accepted = true) => ({
  accepted,
  scores: score === 10 ? [2, 2, 2, 2, 2] : [2, 2, 2, 2, 1],
});
const base = { total: 1000, ms: 100, cached: 200, screens: [screen(10), screen(9)] };
const dn = { ...base, total: 800, ms: 80 };
test('one cost per packet, inclusive 20% threshold and matched cache', () => {
  const compare = (changes) => comparePacket('antd', base, { ...dn, ...changes });
  assert.equal(compare({}).tokenGoal, true);
  assert.deepEqual(compare({}).rawSavings, { tokens: 20, time: 20 });
  assert.equal(compare({ total: 801 }).tokenGoal, false);
  assert.equal(compare({ cached: 0 }).comparable, false);
  assert.equal(compare({ screens: [screen(10)] }).comparable, false);
  assert.equal(compare({ screens: [screen(10), screen(9, false)] }).comparable, false);
  assert.equal(compare({ screens: [screen(9), screen(10)] }).noScoreDrop, false);
});
