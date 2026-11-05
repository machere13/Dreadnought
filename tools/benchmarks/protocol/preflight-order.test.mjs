import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {tmpdir} from 'node:os';
import {runAppServerActor} from '../app-server-actor.mjs';

test('capability probe waits for session initialization and effective policy',async t=>{
  const root=await fs.mkdtemp(path.join(tmpdir(),'p13-session-probe-'));
  t.after(()=>fs.rm(root,{recursive:true,force:true}));
  const fake=path.join(root,'fake.mjs');
  await fs.writeFile(fake,`import readline from 'node:readline';let ready=false;const send=m=>console.log(JSON.stringify(m));readline.createInterface({input:process.stdin}).on('line',line=>{const m=JSON.parse(line);if(m.method==='initialize')send({id:m.id,result:{}});if(m.method==='thread/start'){ready=true;send({id:m.id,result:{thread:{id:'fixture'},model:'fixture',reasoningEffort:'medium',sandbox:{type:'workspaceWrite',networkAccess:false}}});}if(m.method==='command/exec'&&ready)send({id:m.id,result:{exitCode:0,stdout:'FILE_STDIO_CHILD_OK',stderr:''}});});`);
  const result=await runAppServerActor({executable:process.execPath,serverArgs:[fake],cwd:root,
    prompt:'no model',output:root,deadline:new Date(Date.now()+4000).toISOString(),
    interruptBeforeMs:1000,preflightOnly:true,checkChildProcesses:true,requiredSandboxType:'workspaceWrite'});
  assert.deepEqual(result.errors,[]);
  assert.equal(result.turnStatus,'preflight');
  const rows=(await fs.readFile(path.join(root,'events.jsonl'),'utf8')).trim().split('\n').map(JSON.parse);
  assert.deepEqual(rows.filter(row=>row.direction==='send'&&['thread/start','command/exec','turn/start'].includes(row.message.method)).map(row=>row.message.method),['thread/start','command/exec']);
});
