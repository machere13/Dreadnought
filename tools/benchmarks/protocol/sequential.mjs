import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {runSupervisedActor} from '../supervised-actor.mjs';
import {collectSupervisedUsage} from '../collect-supervised-usage.mjs';
import {verify} from './freeze.mjs';
import {acceptVerdict,inspectDiscovery,publishPilotResults} from './pilot-results.mjs';

const hash = value => createHash('sha256').update(value).digest('hex');
const json = async file => JSON.parse(await fs.readFile(file,'utf8'));
const save = (file,value) => fs.writeFile(file,JSON.stringify(value,null,2),{flag:'wx'});
const here = fileURLToPath(new URL('.',import.meta.url));
const runtimeFiles = ['sequential.mjs','pilot-actor.mjs','capture-server.mjs','capture-browser.mjs','pilot-results.mjs'].map(f=>path.join(here,f))
  .concat(['supervised-actor.mjs','windows-actor-job.ps1','app-server-actor.mjs',
    'actor-shutdown.mjs','app-server-usage.mjs','collect-supervised-usage.mjs'].map(f=>path.resolve(here,'..',f)));

export async function fingerprint(config) {
  const files={};
  const references=config.fullPilot?['A','B'].map(side=>path.join(config.sides[side].assessorCwd,'reference.txt')):[];
  for(const file of [...runtimeFiles,...config.files,...references].sort()) files[file]=hash(await fs.readFile(file));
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
  if(config.fullPilot)for(const side of ['A','B'])
    required.push(...['browser.json','wide.png','narrow.png'].map(name=>path.join(config.sides[side].readyCapture,name)));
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
    if(config.fullPilot&&side==='B'&&preflight.mcpProbeResult?.structuredContent?.result?.catalogRevision!==config.catalogRevision)
      throw Error('Native MCP discovery missing or using another catalog');
    if(config.fullPilot) {
      const capture=await json(path.join(config.sides[side].readyCapture,'browser.json'));
      if(capture.passed!==true||capture.views?.length!==2||
        ['wide','narrow'].some(name=>!capture.views.some(view=>view.name===name&&view.pointer===true&&view.keyboard===true)))
        throw Error('Real-browser readiness incomplete');
    }
  }
}

export async function runSequential(root,perform,phases=['worker','check']) {
  await fs.writeFile(path.join(root,'ATTEMPTED'),new Date().toISOString(),{flag:'wx'});
  const result={startedAt:new Date().toISOString(),passed:false,phases:[]};
  try {
    for(const side of ['A','B']) for(const phase of phases) {
      const startedAt=new Date().toISOString();
      let value;
      try {value=await perform(side,phase);}
      catch(error){value={passed:false,error:String(error)};}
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

async function actor(config,side,output,preflightOnly,role='worker') {
  await fs.mkdir(output);
  const arm=config.sides[side],assessor=role==='assessor';
  const budgetMs=preflightOnly?config.preflightMs:assessor?config.assessorMs:config.workerMs;
  const cwd=assessor?arm.assessorCwd:arm.cwd;
  const driver={executable:config.executable,cwd,codexHome:assessor?config.assessorHome:arm.codexHome,
    capabilityCommand:config.capabilityCommand,
    serverArgs:assessor?config.assessorServerArgs:arm.serverArgs,
    promptFile:assessor?config.assessorPromptFile:arm.promptFile,output,preflightOnly,
    checkChildProcesses:true,deadline:new Date(Date.now()+budgetMs-2000).toISOString(),interruptBeforeMs:6000};
  if(config.fullPilot&&preflightOnly&&side==='B')driver.mcpProbe={server:'dreadnought',tool:'dreadnought_context',
    arguments:{components:['Button'],layer:3,framework:'react',format:'usage'}};
  await save(path.join(output,'driver.json'),driver);
  const supervision=await supervised(config,path.join(output,'supervisor'),cwd,process.execPath,
    [path.join(here,'pilot-actor.mjs'),path.join(output,'driver.json')],budgetMs);
  let result;
  try {result=await json(path.join(output,'actor-result.json'));}
  catch(error){result={errors:['Missing authoritative actor result: '+error],pendingTools:[],turnStatus:'unknown'};}
  const passed=supervision.passed&&result.errors.length===0&&result.pendingTools.length===0&&
    result.model===config.model&&result.effort===config.effort&&
    result.turnStatus===(preflightOnly?'preflight':'completed')&&
    (preflightOnly||result.usage?.accountingComplete===true)&&
    (!preflightOnly||!config.fullPilot||side!=='B'||result.mcpProbeResult?.structuredContent?.result?.catalogRevision===config.catalogRevision);
  return {passed,result,registry:{name:side,agent:side,backend:'app-server-job',
    source:path.join(output,'events.jsonl'),actorResult:path.join(output,'actor-result.json'),
    supervisorReceipt:path.join(output,'supervisor/receipt.json')}};
}

async function check(config,side,root,ready) {
  const arm=config.sides[side];
  const workspace=ready?arm.readyCwd:arm.cwd;
  return supervised(config,path.join(root,side+'-checks'),workspace,process.execPath,
    [config.checkScript,workspace,side],config.functionalMs??config.checkMs);
}

async function capture(config,side,root,ready) {
  const arm=config.sides[side],output=ready?arm.readyCapture:arm.assessorCwd;
  const deadline=Date.now()+config.browserMs-2000;
  const result=await supervised(config,path.join(root,side+'-browser'),ready?arm.readyCwd:arm.cwd,process.execPath,
    [path.join(here,'capture-server.mjs'),ready?arm.readyCwd:arm.cwd,config.browserQueue,output,'5791',String(deadline)],config.browserMs);
  return {...result,output};
}

export async function validateNative(config,output) {
  if(output!==config.readinessOutput) throw Error('Use the configured immutable readiness output');
  await fs.access(config.executable);
  await fs.mkdir(output);
  const signature=await fingerprint(config),sides=[],evidence=[];
  for(const side of ['A','B']) {
    const checked=await check(config,side,output,true);
    const preflight=checked.passed?await actor(config,side,path.join(output,side+'-preflight'),true):null;
    const browser=config.fullPilot&&checked.passed&&preflight?.passed?await capture(config,side,output,true):null;
    sides.push({side,passed:checked.passed&&preflight?.passed===true&&(!config.fullPilot||browser?.passed===true),checked,preflight,browser});
  }
  for(const side of sides) for(const file of [path.join(output,side.side+'-checks/receipt.json'),side.checked.receipt.stdoutFile,
    side.preflight&&side.preflight.registry.actorResult,side.preflight&&side.preflight.registry.source,
    side.preflight&&side.preflight.registry.supervisorReceipt].filter(Boolean))
    try{evidence.push({file,sha256:hash(await fs.readFile(file))});}
    catch(error){if(error.code!=='ENOENT')throw error;}
  if(config.fullPilot)for(const side of sides)if(side.browser?.passed)
    for(const name of ['browser.json','wide.png','narrow.png']) {
      const file=path.join(side.browser.output,name);evidence.push({file,sha256:hash(await fs.readFile(file))});
    }
  const proof={signature,output,scope:config.fullPilot?'native-transport-functional-and-browser':'native-transport-and-functional-only',modelRequests:0,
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
  if(config.fullPilot) {
    const reference=manifest.artifacts.find(artifact=>artifact.id===manifest.inputs.pilot.reference);
    if(!reference||['A','B'].some(side=>!config.sides[side].assessorCwd))throw Error('Frozen visual reference required');
    for(const side of ['A','B'])if(hash(await fs.readFile(path.join(config.sides[side].assessorCwd,'reference.txt')))!==reference.sha256)
      throw Error('Blind reference does not match frozen visual reference');
  }
  await fs.writeFile(path.join(proof.output,'DISPATCH-ATTEMPTED'),JSON.stringify({output,at:new Date().toISOString()}),{flag:'wx'});
  await fs.mkdir(output);
  const registries=[];
  const setupMs=Number.isFinite(Date.parse(config.setupStartedAt))?Math.max(0,Date.now()-Date.parse(config.setupStartedAt)):config.setupMs;
  const result=await runSequential(output,async(side,phase)=>{
    if(phase==='check') {
      const checked=await check(config,side,output,false);
      if(!checked.passed||!config.fullPilot)return checked;
      const browser=await capture(config,side,output,false);
      return {passed:checked.passed&&browser.passed,checked,browser};
    }
    await assertReadiness(config,proof);
    const name=phase==='assess'?'assessor'+side:side;
    const actorOutput=path.join(output,name+'-actor');
    registries.push({name,agent:name,backend:'app-server-job',source:path.join(actorOutput,'events.jsonl'),
      actorResult:path.join(actorOutput,'actor-result.json'),supervisorReceipt:path.join(actorOutput,'supervisor/receipt.json')});
    await save(path.join(output,'actor-attempts-'+name+'.json'),registries.at(-1));
    const value=await actor(config,side,actorOutput,false,phase==='assess'?'assessor':'worker');
    if(phase==='worker'&&config.fullPilot) {
      const events=(await fs.readFile(path.join(actorOutput,'events.jsonl'),'utf8')).trim().split('\n').filter(Boolean).map(JSON.parse);
      value.discovery=inspectDiscovery(side,events,config.catalogRevision);
      value.passed&&=value.discovery.passed;
    }
    if(phase==='assess')value.passed&&=acceptVerdict(await json(path.join(config.sides[side].assessorCwd,'verdict.json')));
    return value;
  },config.fullPilot?['worker','check','assess']:['worker','check']);
  const usage=await collectPilotUsage(registries,path.join(output,'usage.json'));
  const report=config.fullPilot?await publishPilotResults({config:{...config,setupMs},manifest,result,usage,output}):null;
  await save(path.join(output,'pilot-summary.json'),{result,usage,
    qualityAccepted:report?.pilotReady??false,accountingScope:config.fullPilot?'workers and blind assessors; fixed deterministic browser/coordinator scripts':'workers only; assessment/coordinator and visual acceptance not yet included',
    targetMet:false});
  return {passed:result.passed,usage,qualityAccepted:report?.pilotReady??false};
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
