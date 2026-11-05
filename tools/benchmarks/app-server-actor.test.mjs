import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {runAppServerActor} from './app-server-actor.mjs';
test('late tool terminal events are drained after interrupted turn instead of being dropped',{timeout:10000},async()=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'app-drain-'));
 try{
  const fake=path.join(dir,'fake.mjs');
  await fs.writeFile(fake,`import readline from 'node:readline';const send=m=>console.log(JSON.stringify(m));readline.createInterface({input:process.stdin}).on('line',line=>{const m=JSON.parse(line);if(m.method==='initialize')send({id:m.id,result:{}});if(m.method==='thread/start')send({id:m.id,result:{thread:{id:'t'}}});if(m.method==='turn/start'){send({id:m.id,result:{turn:{id:'v'}}});send({method:'item/started',params:{threadId:'t',turnId:'v',item:{id:'cmd',type:'commandExecution',status:'inProgress'}}});}if(m.method==='turn/interrupt'){send({id:m.id,result:{}});send({method:'turn/completed',params:{threadId:'t',turn:{id:'v',status:'interrupted'}}});setTimeout(()=>send({method:'item/completed',params:{threadId:'t',turnId:'v',item:{id:'cmd',type:'commandExecution',status:'failed'}}}),1200);}});`);
  const r=await runAppServerActor({executable:process.execPath,serverArgs:[fake],cwd:dir,prompt:'fixture',output:dir,deadline:new Date(Date.now()+6000).toISOString(),interruptBeforeMs:5000});
  assert.equal(r.turnStatus,'interrupted');assert.equal(r.pendingTools.length,0);
 }finally{await fs.rm(dir,{recursive:true,force:true});}
});
test('one turn is interrupted once; terminal state and usage are retained without another model turn',{timeout:10000},async()=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'app-actor-'));
 try{
  const fake=path.join(dir,'fake.mjs');
  await fs.writeFile(fake,`import readline from 'node:readline';let interrupts=0;const send=m=>console.log(JSON.stringify(m));readline.createInterface({input:process.stdin}).on('line',line=>{const m=JSON.parse(line);if(m.method==='initialize')send({id:m.id,result:{}});if(m.method==='thread/start')send({id:m.id,result:{thread:{id:'t'},model:'fixture-model',reasoningEffort:'medium'}});if(m.method==='turn/start'){send({id:m.id,result:{turn:{id:'v'}}});send({method:'thread/tokenUsage/updated',params:{threadId:'t',turnId:'v',tokenUsage:{total:{inputTokens:100,cachedInputTokens:80,outputTokens:10,reasoningOutputTokens:2,totalTokens:110}}}});send({method:'item/started',params:{threadId:'t',turnId:'v',item:{id:'cmd',type:'commandExecution',status:'inProgress'}}});}if(m.method==='turn/interrupt'){interrupts++;send({id:m.id,result:{}});send({method:'item/completed',params:{threadId:'t',turnId:'v',item:{id:'cmd',type:'commandExecution',status:'failed'}}});send({method:'turn/completed',params:{threadId:'t',turn:{id:'v',status:'interrupted'}}});} });`);
  const result=await runAppServerActor({executable:process.execPath,serverArgs:[fake],cwd:dir,prompt:'fixture',output:dir,deadline:new Date(Date.now()+4000).toISOString(),interruptBeforeMs:3000,shutdownGraceMs:200});
  assert.equal(result.turnStatus,'interrupted');assert.equal(result.interruptRequests,1);assert.equal(result.pendingTools.length,0);assert.equal(result.usage.total_tokens,110);assert.equal(result.usage.accountingComplete,false);
  const events=(await fs.readFile(path.join(dir,'events.jsonl'),'utf8')).trim().split('\n').map(JSON.parse);
  assert.equal(events.filter(e=>e.direction==='send'&&e.message.method==='turn/start').length,1);
 }finally{await fs.rm(dir,{recursive:true,force:true});}
});
test('sandbox child capability failure stops dispatch before any model turn',{timeout:10000},async()=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'app-preflight-'));
 try{
  const fake=path.join(dir,'fake.mjs');await fs.writeFile(fake,`import readline from 'node:readline';readline.createInterface({input:process.stdin}).on('line',line=>{const m=JSON.parse(line);if(m.method==='initialize')console.log(JSON.stringify({id:m.id,result:{}}));if(m.method==='thread/start')console.log(JSON.stringify({id:m.id,result:{thread:{id:'fixture'},sandbox:{type:'workspaceWrite'}}}));if(m.method==='command/exec')console.log(JSON.stringify({id:m.id,result:{exitCode:74,stdout:'',stderr:'EPERM'}}));});`);
  const r=await runAppServerActor({executable:process.execPath,serverArgs:[fake],cwd:dir,prompt:'must not run',output:dir,deadline:new Date(Date.now()+5000).toISOString(),interruptBeforeMs:1000,checkChildProcesses:true});
  assert.match(r.errors.join(' '),/capability.*EPERM/);assert.equal(r.usage,null);
  const rows=(await fs.readFile(path.join(dir,'events.jsonl'),'utf8')).trim().split('\n').map(JSON.parse);
  assert.equal(rows.filter(e=>e.message.method==='turn/start').length,0);
 }finally{await fs.rm(dir,{recursive:true,force:true});}
});
test('unsupported Windows command cancellation is recorded and falls back to transport closure',{timeout:10000},async()=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'app-tool-cancel-'));
 try{
  const fake=path.join(dir,'fake.mjs'),marker=path.join(dir,'ready');
  await fs.writeFile(fake,`import fs from 'node:fs';import readline from 'node:readline';readline.createInterface({input:process.stdin}).on('line',line=>{const m=JSON.parse(line);if(m.method==='initialize')console.log(JSON.stringify({id:m.id,result:{}}));if(m.method==='command/exec')fs.writeFileSync(${JSON.stringify(marker)},'ready');if(m.method==='command/exec/terminate')console.log(JSON.stringify({id:m.id,error:{code:-32600,message:'not supported for windows sandbox processes'}}));});`);
  const r=await runAppServerActor({executable:process.execPath,serverArgs:[fake],cwd:dir,prompt:'no model',output:dir,deadline:new Date(Date.now()+5000).toISOString(),interruptBeforeMs:1000,toolDiagnostic:{command:['fixture'],marker}});
  assert.equal(r.toolDiagnosticResult.fallback,'transport-close-and-job');assert.match(r.toolDiagnosticResult.protocolError,/not supported/);assert.equal(r.errors.length,0);assert.equal(r.usage,null);
 }finally{await fs.rm(dir,{recursive:true,force:true});}
});
