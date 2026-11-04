import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {tmpdir} from 'node:os';
import {runAppServerActor} from '../app-server-actor.mjs';

test('effective read-only policy rejects pilot before turn/start despite requested workspace-write',async t=>{
  const root=await fs.mkdtemp(path.join(tmpdir(),'p13-effective-policy-'));
  t.after(()=>fs.rm(root,{recursive:true,force:true}));
  const fake=path.join(root,'fake.mjs');
  await fs.writeFile(fake,`import readline from 'node:readline';readline.createInterface({input:process.stdin}).on('line',line=>{const m=JSON.parse(line);if(m.method==='initialize')console.log(JSON.stringify({id:m.id,result:{}}));if(m.method==='thread/start')console.log(JSON.stringify({id:m.id,result:{thread:{id:'fixture'},model:'fixture',reasoningEffort:'medium',sandbox:{type:'readOnly',networkAccess:false}}}));});`);
  const result=await runAppServerActor({executable:process.execPath,serverArgs:[fake],cwd:root,
    prompt:'must not dispatch',output:root,deadline:new Date(Date.now()+5000).toISOString(),
    interruptBeforeMs:1000,preflightOnly:true,requiredSandboxType:'workspaceWrite'});
  assert.match(result.errors.join(' '),/Effective sandbox.*readOnly/);
  assert.equal(result.sandbox.type,'readOnly');
  const events=(await fs.readFile(path.join(root,'events.jsonl'),'utf8')).trim().split('\n').map(JSON.parse);
  assert.equal(events.filter(e=>e.direction==='send'&&e.message.method==='turn/start').length,0);
});

test('missing CLI retains an explicit failure receipt instead of an unhandled spawn error',async t=>{
  const root=await fs.mkdtemp(path.join(tmpdir(),'p13-missing-cli-'));
  t.after(()=>fs.rm(root,{recursive:true,force:true}));
  const result=await runAppServerActor({executable:path.join(root,'missing-cli.exe'),cwd:root,
    prompt:'must not dispatch',output:root,deadline:new Date(Date.now()+5000).toISOString(),
    interruptBeforeMs:1000,preflightOnly:true,requiredSandboxType:'workspaceWrite'});
  assert.ok(result.errors.some(error=>error.includes('ENOENT')));
  assert.equal(result.usage,null);
});

test('native preflight rejects unannotated MCP tools before any model call',async t=>{
  const root=await fs.mkdtemp(path.join(tmpdir(),'p13-mcp-permissions-'));
  t.after(()=>fs.rm(root,{recursive:true,force:true}));
  const fake=path.join(root,'fake.mjs');
  await fs.writeFile(fake,`import readline from 'node:readline';const send=m=>console.log(JSON.stringify(m));readline.createInterface({input:process.stdin}).on('line',line=>{const m=JSON.parse(line);if(m.method==='initialize')send({id:m.id,result:{}});if(m.method==='thread/start')send({id:m.id,result:{thread:{id:'fixture'},sandbox:{type:'workspaceWrite'}}});if(m.method==='mcpServerStatus/list')send({id:m.id,result:{data:[{name:'dreadnought',tools:{context:{name:'dreadnought_context'}}}]}});});`);
  const result=await runAppServerActor({executable:process.execPath,serverArgs:[fake],cwd:root,
    prompt:'no model',output:root,deadline:new Date(Date.now()+5000).toISOString(),interruptBeforeMs:1000,
    preflightOnly:true,requiredSandboxType:'workspaceWrite',mcpProbe:{server:'dreadnought',tool:'dreadnought_context'}});
  assert.match(result.errors.join(' '),/read-only behavior/);
  const rows=(await fs.readFile(path.join(root,'events.jsonl'),'utf8')).trim().split('\n').map(JSON.parse);
  assert.equal(rows.filter(row=>row.direction==='send'&&['turn/start','mcpServer/tool/call'].includes(row.message.method)).length,0);
});
