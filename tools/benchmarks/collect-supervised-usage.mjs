import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {parseAppServerUsage} from './app-server-usage.mjs';
const hash=raw=>crypto.createHash('sha256').update(raw).digest('hex');
export async function collectSupervisedUsage({actors,output}){
 const results=[];
 for(const a of actors){
  const raw=await fs.readFile(a.source,'utf8'),resultRaw=await fs.readFile(a.actorResult,'utf8'),receiptRaw=await fs.readFile(a.supervisorReceipt,'utf8');
  const actor=JSON.parse(resultRaw),supervisor=JSON.parse(receiptRaw);
  if(supervisor.activeProcesses!==0)throw Error('Actor cleanup not confirmed: '+a.name);
  const events=raw.trim().split('\n').filter(Boolean).map(JSON.parse);
  const usage=parseAppServerUsage(events,{threadId:actor.threadId,turnId:actor.turnId});
  const complete=usage.accountingComplete&&actor.turnStatus==='completed'&&supervisor.status==='completed'&&!actor.errors.length&&!actor.pendingTools.length;
  const metrics={agent:a.agent,name:a.name,backend:a.backend,source:a.source,sourceHash:hash(raw),actorResult:a.actorResult,actorResultHash:hash(resultRaw),supervisorReceipt:a.supervisorReceipt,supervisorHash:hash(receiptRaw),
   completed:true,accountingComplete:complete,model:actor.model,effort:actor.effort,models:actor.model?[actor.model]:[],efforts:actor.effort?[actor.effort]:[],
   activeSeconds:supervisor.elapsedMs/1000,start:actor.startedAt,end:actor.finishedAt,turnStatus:actor.turnStatus,supervisorStatus:supervisor.status,pendingTools:actor.pendingTools,
   ...usage,accountingComplete:complete};
  results.push(metrics);
 }
 const result={at:new Date().toISOString(),backend:'app-server-job',actors:results,accountingComplete:results.every(a=>a.accountingComplete),
  total:results.every(a=>a.total_tokens!==null)?results.reduce((s,a)=>s+a.total_tokens,0):null,
  fresh:results.every(a=>a.fresh!==null)?results.reduce((s,a)=>s+a.fresh,0):null};
 try{
  const saved=await fs.readFile(output,'utf8'),old=JSON.parse(saved);
  if(hash(saved)===(await fs.readFile(output+'.sha256','utf8')).trim()&&old.backend===result.backend&&old.actors?.length===results.length&&results.every(a=>old.actors.some(p=>p.agent===a.agent&&p.sourceHash===a.sourceHash&&p.actorResultHash===a.actorResultHash&&p.supervisorHash===a.supervisorHash)))return {...old,reused:true};
 }catch(e){if(e.code!=='ENOENT')throw e;}
 const rawDir=path.join(path.dirname(output),'raw');await fs.mkdir(rawDir,{recursive:true});
 for(const r of results){if(!/^[A-Za-z0-9_-]+$/.test(r.name))throw Error('Safe actor name required');await fs.writeFile(path.join(rawDir,r.name+'.metrics.json'),JSON.stringify(r,null,2));}
 const saved=JSON.stringify(result,null,2);await fs.writeFile(output,saved);await fs.writeFile(output+'.sha256',hash(saved));return result;
}
