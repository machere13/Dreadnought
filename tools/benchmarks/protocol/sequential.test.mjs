import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,writeFile,readFile,rm} from 'node:fs/promises';
import path from 'node:path';
import {tmpdir} from 'node:os';
import {fingerprint,assertReadiness,runSequential,collectPilotUsage} from './sequential.mjs';

test('changed inputs invalidate readiness before dispatch',async t=>{
  const root=await mkdtemp(path.join(tmpdir(),'p13-readiness-'));
  t.after(()=>rm(root,{recursive:true,force:true}));
  const file=path.join(root,'runner');await writeFile(file,'original');
  const config={files:[file],model:'fixture',effort:'medium'};
  const proof={signature:await fingerprint(config),passed:true,sides:[{side:'A',passed:true},{side:'B',passed:true}]};
  await assert.rejects(()=>assertReadiness(config,proof),/missing|evidence/);
  await writeFile(file,'changed');
  await assert.rejects(()=>assertReadiness(config,proof),/stale/);
});

test('a crashed actor cannot disappear from pilot accounting',async t=>{
  const root=await mkdtemp(path.join(tmpdir(),'p13-accounting-'));
  t.after(()=>rm(root,{recursive:true,force:true}));
  const attempts=[{name:'A',source:path.join(root,'missing-events'),actorResult:path.join(root,'missing-result'),supervisorReceipt:path.join(root,'missing-supervisor')}];
  const usage=await collectPilotUsage(attempts,path.join(root,'usage.json'));
  assert.equal(usage.accountingComplete,false);
  assert.equal(usage.total,null);
  assert.deepEqual(usage.attempts,attempts);
});

test('sequential run finishes checks before next worker and cannot repeat',async t=>{
  const root=await mkdtemp(path.join(tmpdir(),'p13-order-'));
  t.after(()=>rm(root,{recursive:true,force:true}));
  const order=[];
  const perform=async(side,phase)=>{order.push(side+phase);return {passed:true};};
  await runSequential(root,perform);
  assert.deepEqual(order,['Aworker','Acheck','Bworker','Bcheck']);
  await assert.rejects(()=>runSequential(root,perform),/EEXIST/);
  assert.equal(JSON.parse(await readFile(path.join(root,'completion.json'))).passed,true);
});

test('failure stops the pair and preserves a single-use attempt',async t=>{
  const root=await mkdtemp(path.join(tmpdir(),'p13-failed-'));
  t.after(()=>rm(root,{recursive:true,force:true}));
  const order=[];
  const result=await runSequential(root,async(side,phase)=>{
    order.push(side+phase);return {passed:phase!=='check'};
  });
  assert.equal(result.passed,false);
  assert.deepEqual(order,['Aworker','Acheck']);
  await assert.rejects(()=>runSequential(root,async()=>({passed:true})),/EEXIST/);
});
