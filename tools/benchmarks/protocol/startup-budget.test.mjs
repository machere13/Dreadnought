import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {tmpdir} from 'node:os';
import {runAppServerActor} from '../app-server-actor.mjs';

test('sandbox startup uses the remaining preflight budget while child timeout stays fixed', {timeout:24000}, async t=>{
  const root=await fs.mkdtemp(path.join(tmpdir(),'p13-startup-budget-'));
  t.after(()=>fs.rm(root,{recursive:true,force:true}));
  const fake=path.join(root,'fake.mjs');
  await fs.writeFile(fake,`import readline from 'node:readline';const send=m=>console.log(JSON.stringify(m));readline.createInterface({input:process.stdin}).on('line',line=>{const m=JSON.parse(line);if(m.method==='initialize')send({id:m.id,result:{}});if(m.method==='command/exec'){if(m.params.timeoutMs!==5000)process.exit(2);setTimeout(()=>send({id:m.id,result:{exitCode:0,stdout:'FILE_STDIO_CHILD_OK',stderr:''}}),16000);}if(m.method==='thread/start')send({id:m.id,result:{thread:{id:'fixture'},model:'fixture',reasoningEffort:'medium',sandbox:{type:'workspaceWrite',networkAccess:false}}});});`);
  const started=Date.now();
  const result=await runAppServerActor({executable:process.execPath,serverArgs:[fake],cwd:root,
    prompt:'must not dispatch',output:root,deadline:new Date(started+22000).toISOString(),
    interruptBeforeMs:1000,preflightOnly:true,checkChildProcesses:true,requiredSandboxType:'workspaceWrite'});
  assert.deepEqual(result.errors,[]);
  assert.equal(result.turnStatus,'preflight');
  assert.ok(Date.now()-started<22000);
  const events=(await fs.readFile(path.join(root,'events.jsonl'),'utf8')).trim().split('\n').map(JSON.parse);
  assert.equal(events.filter(e=>e.direction==='send'&&e.message.method==='turn/start').length,0);
});

test('model interruption reserve does not truncate a no-model preflight', {timeout:7000}, async t=>{
  const root=await fs.mkdtemp(path.join(tmpdir(),'p13-preflight-reserve-'));
  t.after(()=>fs.rm(root,{recursive:true,force:true}));
  const fake=path.join(root,'fake.mjs');
  await fs.writeFile(fake,`import readline from 'node:readline';const send=m=>console.log(JSON.stringify(m));readline.createInterface({input:process.stdin}).on('line',line=>{const m=JSON.parse(line);if(m.method==='initialize')send({id:m.id,result:{}});if(m.method==='command/exec')setTimeout(()=>send({id:m.id,result:{exitCode:0,stdout:'FILE_STDIO_CHILD_OK',stderr:''}}),2200);if(m.method==='thread/start')send({id:m.id,result:{thread:{id:'fixture'},model:'fixture',reasoningEffort:'medium',sandbox:{type:'workspaceWrite',networkAccess:false}}});});`);
  const result=await runAppServerActor({executable:process.execPath,serverArgs:[fake],cwd:root,
    prompt:'no model',output:root,deadline:new Date(Date.now()+4500).toISOString(),
    interruptBeforeMs:2500,preflightOnly:true,checkChildProcesses:true,requiredSandboxType:'workspaceWrite'});
  assert.deepEqual(result.errors,[]);
  assert.equal(result.turnStatus,'preflight');
});
