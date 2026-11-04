import fs from 'node:fs/promises';
import {appendFileSync} from 'node:fs';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {createInterface} from 'node:readline';
import {fileURLToPath} from 'node:url';
import {parseAppServerUsage} from './app-server-usage.mjs';
import {shutdownActor} from './actor-shutdown.mjs';

const toolTypes=new Set(['commandExecution','mcpToolCall','dynamicToolCall','fileChange','collabToolCall']);
// Replay the same wire evidence used by the live driver. A turn ending or a
// successful terminate RPC never invents an item/completed notification.
export function analyzeActorProtocol(events,{threadId,turnId}) {
 const pending=new Map(),completed=new Map(),reads=new Map(),reconciled=[];let turnStatus;
 const terminal=item=>['completed','failed','declined'].includes(item?.status);
 if(threadId&&turnId)for(const row of events){
  const message=row.message??row,p=message.params??{};
  if(row.direction==='send'){
   if(message.method==='thread/items/list'&&p.threadId===threadId&&p.turnId===turnId)reads.set(message.id,true);
   continue;
  }
  if(message.id!==undefined&&reads.has(message.id)){
   reads.delete(message.id);
   if(!message.error&&Array.isArray(message.result?.data))for(const entry of message.result.data){
    const item=entry.item;
    if(entry.turnId!==turnId||item?.type!=='fileChange'||pending.get(item.id)?.type!=='fileChange'||!terminal(item))continue;
    pending.delete(item.id);completed.set(item.id,item);
    reconciled.push({itemId:item.id,status:item.status,source:'thread/items/list',requestId:message.id});
   }
   continue;
  }
  if(p.threadId!==threadId)continue;
  if(message.method==='turn/completed'&&p.turn?.id===turnId&&['completed','failed','interrupted'].includes(p.turn.status))turnStatus=p.turn.status;
  if(p.turnId!==turnId||!toolTypes.has(p.item?.type))continue;
  if(message.method==='item/started'&&!completed.has(p.item.id))pending.set(p.item.id,p.item);
  if(message.method==='item/completed'&&terminal(p.item)){
   completed.set(p.item.id,p.item);pending.delete(p.item.id);
  }
 }
 return {turnStatus,pendingTools:[...pending.values()],completedTools:[...completed.values()],reconciledFileChanges:reconciled,protocolCompletionPassed:!!turnStatus&&pending.size===0};
}

export async function runAppServerActor({executable,serverArgs=['app-server','-c','mcp_servers={}','--disable','plugins','--disable','multi_agent'],cwd,prompt,output,deadline,interruptBeforeMs=6000,shutdownGraceMs=2000,probeFile,preflightOnly=false,checkChildProcesses=false,capabilityCommand,toolDiagnostic,requiredSandboxType,mcpProbe}) {
 const started=Date.now(),end=Date.parse(deadline),events=[],pending=new Map(),tools=new Map(),errors=[],terminalTerminations=[];
 if(!Number.isFinite(end)||end-started<=interruptBeforeMs)throw Error('Actor driver deadline reached');
 let sequence=0,threadId,turnId,threadInfo,turnStatus,interruptRequests=0,interruptTimer,probeTimer,capabilityResult,toolDiagnosticResult,shutdown,mcpProbeResult;
 const eventFile=path.join(output,'events.jsonl');await fs.writeFile(eventFile,'');
 const log=(direction,message)=>{const row={at:new Date().toISOString(),direction,message};events.push(row);appendFileSync(eventFile,JSON.stringify(row)+'\n');};
 const child=spawn(executable,serverArgs,{cwd,windowsHide:true,stdio:['pipe','pipe','pipe']});
 child.on('error',error=>errors.push('App-server process: '+error));
 child.once('exit',(code,signal)=>log('lifecycle',{event:'process-exit',pid:child.pid,code,signal}));
 child.once('close',(code,signal)=>log('lifecycle',{event:'stdio-close',pid:child.pid,code,signal}));
 child.stdin.on('error',error=>errors.push('App-server stdin: '+error));
 const stderr=path.join(output,'app-server.stderr.log');await fs.writeFile(stderr,'');
 child.stderr.on('data',data=>appendFileSync(stderr,data));
 const send=message=>{log('send',message);child.stdin.write(JSON.stringify(message)+'\n');};
 const request=(method,params,timeoutMs=15000)=>new Promise((resolve,reject)=>{
  const id=++sequence,timeout=setTimeout(()=>{pending.delete(id);reject(Error('RPC timeout: '+method));},Math.max(1,Math.min(timeoutMs,end-Date.now()-1000)));
  pending.set(id,{resolve:value=>{clearTimeout(timeout);resolve(value);},reject:error=>{clearTimeout(timeout);reject(error);}});
  send({id,method,params});
 });
 let resolveTurn;const finished=new Promise(resolve=>resolveTurn=resolve);
 const refreshProtocol=()=>{
  const state=analyzeActorProtocol(events,{threadId,turnId});
  tools.clear();for(const item of state.pendingTools)tools.set(item.id,item);
  if(state.turnStatus){turnStatus=state.turnStatus;resolveTurn();}
 };
 let resolveClose;const closed=new Promise(resolve=>resolveClose=resolve);
 child.once('error',error=>{errors.push(String(error));for(const p of pending.values())p.reject(error);pending.clear();resolveTurn();resolveClose();});
 child.once('close',(code,signal)=>{for(const p of pending.values())p.reject(Error('App server closed'));pending.clear();resolveTurn();resolveClose({code,signal});});
 const reader=createInterface({input:child.stdout,crlfDelay:Infinity});
 reader.on('line',line=>{
  let message;try{message=JSON.parse(line);}catch{errors.push('Invalid app-server JSON line');return;}
  log('recv',message);
  if(message.id!==undefined&&message.method){
   if(message.method==='item/commandExecution/requestApproval')send({id:message.id,result:{decision:'decline'}});
   else send({id:message.id,error:{code:-32601,message:'Unconfigured client operation; denied'}});
   return;
  }
  if(message.id!==undefined){const p=pending.get(message.id);if(p){pending.delete(message.id);message.error?p.reject(Error(JSON.stringify(message.error))):p.resolve(message.result);}refreshProtocol();return;}
  if(['item/started','item/completed','turn/completed'].includes(message.method))refreshProtocol();
 });
 const interrupt=async()=>{
  if(interruptRequests||turnStatus||!threadId||!turnId)return;
  interruptRequests++;
  try{await request('turn/interrupt',{threadId,turnId},1000);}catch(error){errors.push(String(error));}
 };
 try{
  if(errors.length)throw Error(errors.join('; '));
  await request('initialize',{clientInfo:{name:'dreadnought_benchmark',title:'Bounded actor',version:'1'},capabilities:{experimentalApi:true}});
  send({method:'initialized',params:{}});
  const sandboxPolicy={type:'workspaceWrite',writableRoots:[cwd]};
  if(toolDiagnostic){
   const processId='stand-diagnostic',command=request('command/exec',{command:toolDiagnostic.command,cwd,sandboxPolicy,processId,timeoutMs:5000});
   command.catch(()=>{});
   const ready=Date.now()+2500;let marker=false;
   while(Date.now()<ready){try{await fs.access(toolDiagnostic.marker);marker=true;break;}catch{await new Promise(r=>setTimeout(r,25));}}
   if(!marker)throw Error('Tool diagnostic did not reach readiness');
   try{
    await request('command/exec/terminate',{processId});
    toolDiagnosticResult={marker:true,terminationAcknowledged:true,result:await command};
   }catch(error){
    if(!/not supported for windows sandbox processes/.test(String(error)))throw error;
    toolDiagnosticResult={marker:true,terminationAcknowledged:false,fallback:'transport-close-and-job',protocolError:String(error)};
   }
   turnStatus='tool-diagnostic';
  }else{
  if(checkChildProcesses){
   const code="const fs=require('node:fs'),file='.child-capability-'+process.pid,fd=fs.openSync(file,'w');const r=require('node:child_process').spawnSync(process.execPath,['-e','console.log(123)'],{stdio:['ignore',fd,fd]});fs.closeSync(fd);const log=fs.readFileSync(file,'utf8');fs.unlinkSync(file);if(r.error){console.error(r.error.code);process.exit(74);}if(r.status!==0||!log.includes('123'))process.exit(75);console.log('FILE_STDIO_CHILD_OK');";
   const quote=s=>"'"+s.replaceAll("'","''")+"'";
   const command=capabilityCommand??["powershell.exe","-NoProfile","-NonInteractive","-Command",'& '+quote(process.execPath)+' -e '+quote(code)];
   capabilityResult=await request('command/exec',{command,cwd,sandboxPolicy,timeoutMs:5000},end-Date.now());
   if(capabilityResult.exitCode!==0)throw Error('Required shell → Node → child capability failed before model turn: '+capabilityResult.stderr);
  }
  threadInfo=await request('thread/start',{cwd,ephemeral:true,approvalPolicy:'never',sandbox:'workspace-write',serviceName:'dreadnought_benchmark'});
  threadId=threadInfo.thread.id;
  if(requiredSandboxType&&threadInfo.sandbox?.type!==requiredSandboxType)
    throw Error('Effective sandbox '+(threadInfo.sandbox?.type??'unknown')+' does not match '+requiredSandboxType+'; no model dispatch');
  if(preflightOnly&&mcpProbe) {
    let tool;
    while(Date.now()<end-1000&&!tool) {
      const inventory=await request('mcpServerStatus/list',{threadId,serverName:mcpProbe.server},end-Date.now());
      const server=inventory.data?.find(item=>item.name===mcpProbe.server);
      tool=Object.values(server?.tools??{}).find(item=>item.name===mcpProbe.tool);
      if(server?.status==='failed')throw Error('Required MCP server failed to start');
      if(!tool)await new Promise(resolve=>setTimeout(resolve,50));
    }
    if(tool?.annotations?.readOnlyHint!==true||tool.annotations.destructiveHint!==false||tool.annotations.openWorldHint!==false)
      throw Error('Required MCP tool must advertise actual local read-only behavior');
    mcpProbeResult=await request('mcpServer/tool/call',{threadId,...mcpProbe},end-Date.now());
    if(mcpProbeResult.isError||mcpProbeResult.structuredContent?.compatibility?.status!=='compatible')
      throw Error('Required MCP context failed in the native client');
  }
  if(preflightOnly){turnStatus='preflight';}
  else {
  if(end-Date.now()<=interruptBeforeMs)throw Error('Deadline reached before model turn');
  const turn=await request('turn/start',{threadId,input:[{type:'text',text:prompt,text_elements:[]}]});turnId=turn.turn.id;refreshProtocol();
  interruptTimer=setTimeout(()=>void interrupt(),Math.max(1,end-Date.now()-interruptBeforeMs));
  if(probeFile)probeTimer=setInterval(async()=>{try{await fs.access(probeFile);await interrupt();}catch{}},50);
  await Promise.race([finished,new Promise(resolve=>{const t=setTimeout(resolve,Math.max(1,end-Date.now()-1500));finished.then(()=>clearTimeout(t));})]);
  if(!turnStatus)await interrupt();
  const graceEnd=Date.now()+Math.min(shutdownGraceMs,Math.max(0,end-Date.now()-1000));
  // Interrupt cancels generation, not unified-exec background terminals. Keep
  // the transport alive while their exit watchers emit real terminal items.
  const processIds=new Set([...tools.values()].filter(item=>item.type==='commandExecution'&&item.processId).map(item=>item.processId));
  for(const processId of processIds){
   if(Date.now()>=graceEnd)break;
   try{
    const response=await request('thread/backgroundTerminals/terminate',{threadId,processId},graceEnd-Date.now());
    terminalTerminations.push({processId,response});
   }catch(error){terminalTerminations.push({processId,error:String(error)});errors.push(String(error));}
  }
  if([...tools.values()].some(item=>item.type==='fileChange')&&Date.now()<graceEnd){
   try{
    await request('thread/items/list',{threadId,turnId,sortDirection:'desc',limit:100},graceEnd-Date.now());
    refreshProtocol();
   }catch(error){errors.push('File change reconciliation: '+error);}
  }
  if(tools.size){
   while(tools.size&&Date.now()<graceEnd)await new Promise(resolve=>setTimeout(resolve,Math.min(20,Math.max(0,graceEnd-Date.now()))));
  }else await new Promise(resolve=>setTimeout(resolve,Math.min(300,Math.max(0,graceEnd-Date.now()))));
  }
  }
 }catch(error){errors.push(String(error));await interrupt();}
 finally{
  clearTimeout(interruptTimer);clearInterval(probeTimer);
  shutdown=await shutdownActor(child,{deadline:end});
  log('lifecycle',{event:'shutdown-result',...shutdown});
  if(!shutdown.processExited)errors.push('App-server process exit not acknowledged after termination');
  reader.close();
 }
 const usage=threadId&&turnId?parseAppServerUsage(events,{threadId,turnId}):null;
 const protocol=analyzeActorProtocol(events,{threadId,turnId});
 if(turnId&&!protocol.protocolCompletionPassed)errors.push('Incomplete actor protocol: '+(!protocol.turnStatus?'missing turn/completed; ':'')+protocol.pendingTools.length+' tool(s) without terminal item/completed');
 const result={backend:'app-server-job',threadId,turnId,model:threadInfo?.model,effort:threadInfo?.reasoningEffort??null,
  turnStatus:turnStatus??'unknown',interruptRequests,pendingTools:protocol.pendingTools,completedTools:protocol.completedTools,reconciledFileChanges:protocol.reconciledFileChanges,protocolCompletionPassed:protocol.protocolCompletionPassed,terminalTerminations,toolCleanupMode:tools.size?'transport-close-and-job-unacknowledged':protocol.reconciledFileChanges.length?'server-history-terminal-state':'terminal-events-observed',errors,usage,capabilityResult,toolDiagnosticResult,
  sandbox:threadInfo?.sandbox,activePermissionProfile:threadInfo?.activePermissionProfile,mcpProbeResult,
  shutdown,startedAt:new Date(started).toISOString(),finishedAt:new Date().toISOString(),eventFile};
 await fs.writeFile(path.join(output,'actor-result.json'),JSON.stringify(result,null,2));return result;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const config=JSON.parse(await fs.readFile(process.argv[2],'utf8'));
 config.prompt=await fs.readFile(config.promptFile,'utf8');
 const result=await runAppServerActor(config);console.log(JSON.stringify({turnStatus:result.turnStatus,interruptRequests:result.interruptRequests,pendingTools:result.pendingTools.length}));
 process.exitCode=result.errors.length?1:0;
}
