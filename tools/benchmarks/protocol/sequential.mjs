import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {runSupervisedActor} from '../supervised-actor.mjs';
import {collectSupervisedUsage} from '../collect-supervised-usage.mjs';
import {verify} from './freeze.mjs';

const hash = value => createHash('sha256').update(value).digest('hex');
const json = async file => JSON.parse(await fs.readFile(file,'utf8'));
const save = (file,value) => fs.writeFile(file,JSON.stringify(value,null,2),{flag:'wx'});
const here = fileURLToPath(new URL('.',import.meta.url));
const runtimeFiles = ['sequential.mjs','pilot-actor.mjs'].map(f=>path.join(here,f))
  .concat(['supervised-actor.mjs','windows-actor-job.ps1','app-server-actor.mjs',
    'actor-shutdown.mjs','app-server-usage.mjs','collect-supervised-usage.mjs'].map(f=>path.resolve(here,'..',f)));

export async function fingerprint(config) {
  const files={};
  for(const file of [...runtimeFiles,...config.files].sort()) files[file]=hash(await fs.readFile(file));
  return hash(JSON.stringify({config,node:process.version,platform:process.platform,files}));
}

export async function assertReadiness(config,proof) {
  if(proof.signature!==await fingerprint(config)||proof.passed!==true||
    proof.modelRequests!==0||proof.output!==config.readinessOutput||
    proof.sides?.length!==2||['A','B'].some(side=>!proof.sides.some(s=>s.side===side&&s.passed===true)))
    throw Error('P13 readiness missing, failed or stale; no model dispatch');
  const required=['A','B'].flatMap(side=>[
    path.join(proof.output,side+'-checks','receipt.json'),
    path.join(proof.output,side+'-checks','stdout.jsonl'),
    path.join(proof.output,side+'-preflight','actor-result.json'),
    path.join(proof.output,side+'-preflight','events.jsonl'),
    path.join(proof.output,side+'-preflight','supervisor','receipt.json')]);
  if(proof.evidence?.length!==required.length||required.some(file=>!proof.evidence.some(e=>e.file===file)))
    throw Error('Complete native readiness evidence required');
  for(const evidence of proof.evidence) {
    if(hash(await fs.readFile(evidence.file))!==evidence.sha256) throw Error('Readiness evidence changed');
  }
  for(const side of ['A','B']) {
    for(const file of [path.join(proof.output,side+'-checks/receipt.json'),
      path.join(proof.output,side+'-preflight/supervisor/receipt.json')]) {
      const receipt=await json(file);
      if(receipt.status!=='completed'||receipt.exitCode!==0||receipt.activeProcesses!==0)
        throw Error('Native readiness process failed or cleanup unconfirmed');
    }
    const checked=JSON.parse((await fs.readFile(path.join(proof.output,side+'-checks/stdout.jsonl'),'utf8')).trim().split('\n').at(-1));
    if(checked.passed!==true||['build','counter','keyboard','public'].some(key=>checked.checks?.[key]!==true))
      throw Error('Native functional readiness checks incomplete');
    const preflight=await json(path.join(proof.output,side+'-preflight/actor-result.json'));
    const events=(await fs.readFile(path.join(proof.output,side+'-preflight/events.jsonl'),'utf8')).trim().split('\n').filter(Boolean).map(JSON.parse);
    if(preflight.turnStatus!=='preflight'||preflight.errors?.length!==0||preflight.pendingTools?.length!==0||
      preflight.model!==config.model||preflight.effort!==config.effort||preflight.capabilityResult?.exitCode!==0||
      preflight.sandbox?.type!=='workspaceWrite'||
      events.some(e=>e.direction==='send'&&e.message?.method==='turn/start'))
      throw Error('Preflight failed or dispatched a model');
  }
}

export async function runSequential(root,perform) {
  await fs.writeFile(path.join(root,'ATTEMPTED'),new Date().toISOString(),{flag:'wx'});
  const result={startedAt:new Date().toISOString(),passed:false,phases:[]};
  try {
    for(const side of ['A','B']) for(const phase of ['worker','check']) {
      const startedAt=new Date().toISOString();
      const value=await perform(side,phase);
      result.phases.push({side,phase,startedAt,finishedAt:new Date().toISOString(),...value});
      await save(path.join(root,side+'-'+phase+'.json'),result.phases.at(-1));
      if(value.passed!==true) throw Error(side+' '+phase+' failed');
    }
    result.passed=true;
  } catch(error) {result.error=String(error);}
  result.finishedAt=new Date().toISOString();
  await save(path.join(root,'completion.json'),result);
  return result;
}

async function supervised(config,output,cwd,executable,args,budgetMs) {
  const receipt=await runSupervisedActor({executable,args,cwd,output,budgetMs,
    deadline:new Date(Date.now()+budgetMs).toISOString(),cleanupReserveMs:2000});
  return {passed:receipt.status==='completed'&&receipt.exitCode===0&&receipt.activeProcesses===0,receipt};
}

async function actor(config,side,output,preflightOnly) {
  await fs.mkdir(output);
  const arm=config.sides[side];
  const budgetMs=preflightOnly?config.preflightMs:config.workerMs;
  const driver={executable:config.executable,cwd:arm.cwd,codexHome:arm.codexHome,
    serverArgs:arm.serverArgs,promptFile:arm.promptFile,output,preflightOnly,
    checkChildProcesses:true,deadline:new Date(Date.now()+budgetMs-2000).toISOString(),interruptBeforeMs:6000};
  await save(path.join(output,'driver.json'),driver);
  const supervision=await supervised(config,path.join(output,'supervisor'),arm.cwd,process.execPath,
    [path.join(here,'pilot-actor.mjs'),path.join(output,'driver.json')],budgetMs);
  const result=await json(path.join(output,'actor-result.json'));
  const passed=supervision.passed&&result.errors.length===0&&result.pendingTools.length===0&&
    result.model===config.model&&result.effort===config.effort&&
    result.turnStatus===(preflightOnly?'preflight':'completed')&&
    (preflightOnly||result.usage?.accountingComplete===true);
  return {passed,result,registry:{name:side,agent:side,backend:'app-server-job',
    source:path.join(output,'events.jsonl'),actorResult:path.join(output,'actor-result.json'),
    supervisorReceipt:path.join(output,'supervisor/receipt.json')}};
}

async function check(config,side,root,ready) {
  const arm=config.sides[side];
  const workspace=ready?arm.readyCwd:arm.cwd;
  return supervised(config,path.join(root,side+'-checks'),workspace,process.execPath,
    [config.checkScript,workspace,side],config.checkMs);
}

export async function validateNative(config,output) {
  if(output!==config.readinessOutput) throw Error('Use the configured immutable readiness output');
  await fs.mkdir(output);
  const signature=await fingerprint(config),sides=[],evidence=[];
  for(const side of ['A','B']) {
    const checked=await check(config,side,output,true);
    const preflight=checked.passed?await actor(config,side,path.join(output,side+'-preflight'),true):null;
    sides.push({side,passed:checked.passed&&preflight?.passed===true,checked,preflight});
  }
  for(const side of sides) for(const file of [path.join(output,side.side+'-checks/receipt.json'),side.checked.receipt.stdoutFile,
    side.preflight&&side.preflight.registry.actorResult,side.preflight&&side.preflight.registry.source,
    side.preflight&&side.preflight.registry.supervisorReceipt].filter(Boolean))
    evidence.push({file,sha256:hash(await fs.readFile(file))});
  const proof={signature,output,scope:'native-transport-and-functional-only',modelRequests:0,
    passed:sides.every(s=>s.passed),sides,evidence,at:new Date().toISOString()};
  if(signature!==await fingerprint(config)) proof.passed=false;
  await save(path.join(output,'readiness.json'),proof);
  return proof;
}

export async function dispatch(config,proof,output) {
  await assertReadiness(config,proof);
  const manifest=await verify(config.frozenDirectory);
  if(manifest.conditions.scope!=='pilot'||manifest.conditions.model.id!==config.model||
    manifest.conditions.model.effort!==config.effort||manifest.conditions.budgets.workerMs!==config.workerMs||
    manifest.conditions.budgets.checkMs!==config.checkMs) throw Error('Frozen pilot conditions mismatch');
  await fs.writeFile(path.join(proof.output,'DISPATCH-ATTEMPTED'),JSON.stringify({output,at:new Date().toISOString()}),{flag:'wx'});
  await fs.mkdir(output);
  const registries=[];
  const result=await runSequential(output,async(side,phase)=>{
    if(phase==='check') return check(config,side,output,false);
    await assertReadiness(config,proof);
    const actorOutput=path.join(output,side+'-actor');
    registries.push({name:side,agent:side,backend:'app-server-job',source:path.join(actorOutput,'events.jsonl'),
      actorResult:path.join(actorOutput,'actor-result.json'),supervisorReceipt:path.join(actorOutput,'supervisor/receipt.json')});
    await save(path.join(output,'actor-attempts-'+side+'.json'),registries.at(-1));
    const value=await actor(config,side,actorOutput,false);
    return value;
  });
  const usage=await collectPilotUsage(registries,path.join(output,'usage.json'));
  await save(path.join(output,'pilot-summary.json'),{result,usage,
    qualityAccepted:false,accountingScope:'workers only; assessment/coordinator and visual acceptance not yet included',
    targetMet:false});
  return {passed:result.passed,usage,qualityAccepted:false};
}

export async function collectPilotUsage(registries,output) {
  if(!registries.length) return {actors:[],accountingComplete:false,total:null};
  try {return await collectSupervisedUsage({actors:registries,output});}
  catch(error) {
    const incomplete={accountingComplete:false,total:null,error:String(error),attempts:registries};
    await save(output+'.incomplete.json',incomplete);
    return incomplete;
  }
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const [mode,configFile,output,proofFile]=process.argv.slice(2);
  const config=await json(configFile);
  if(!['ready','run'].includes(mode)) throw Error('Use ready <config> <new-output> or run <config> <new-output> <proof>');
  const result=mode==='ready'?await validateNative(config,path.resolve(output)):
    await dispatch(config,await json(proofFile),path.resolve(output));
  console.log(JSON.stringify({passed:result.passed,modelRequests:result.modelRequests,qualityAccepted:result.qualityAccepted}));
  process.exitCode=result.passed?0:1;
}
