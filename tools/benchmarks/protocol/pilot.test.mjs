import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, readFile, writeFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {freeze, template} from './freeze.mjs';

test('pilot freeze needs only pilot inputs and can never schedule final cases', async t => {
  const dir = await mkdtemp(path.join(tmpdir(), 'p13-pilot-freeze-'));
  t.after(() => rm(dir, {recursive:true,force:true}));
  await writeFile(path.join(dir,'asset'), 'fixture');
  const config = {...template(),scope:'pilot',studyKind:'development',baselineSha:'a'.repeat(40),
    versions:{core:'0.1.0',react:'0.1.0',ui:'0.1.0',themes:'0.1.0'},
    model:{id:'test-model',effort:'medium',temperature:null,seed:null},
    runtime:{node:process.version,pnpm:'9.6.0',platform:process.platform,browser:'test',backend:'app-server-job'},
    budgets:{workerMs:60000,checkMs:60000},dependencyDifference:'B has pinned library',
    assets:Object.fromEntries(['packages','catalog','skill','mcp','runner','readiness','starter-a','starter-b','checks','reference'].map(id=>[id,'asset'])),
    inputs:{pilot:{starterA:'starter-a',starterB:'starter-b',checks:'checks',reference:'reference'}}};
  await writeFile(path.join(dir,'config.json'),JSON.stringify(config));
  const manifest = await freeze(path.join(dir,'config.json'),path.join(dir,'frozen'));
  assert.deepEqual(manifest.cases,[]);
  assert.deepEqual(manifest.schedule.map(s=>s.id),['pilot.r1.A','pilot.r1.B']);
  assert.equal(manifest.conditions.scope,'pilot');
  assert.equal(JSON.parse(await readFile(path.join(dir,'frozen/manifest.json'))).hash,manifest.hash);
});
