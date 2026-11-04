import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {reportFiles} from './cli.mjs';

const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
export function inspectDiscovery(side,events,revision) {
  const calls=events.filter(row=>row.direction!=='send'&&row.message?.method==='item/completed'&&
    row.message.params?.item?.type==='mcpToolCall'&&row.message.params.item.server==='dreadnought')
    .map(row=>row.message.params.item);
  if(side==='A')return {passed:calls.length===0,calls:calls.length};
  const call=calls[0];
  let payload=call?.result?.structuredContent;
  if(!payload)try{payload=JSON.parse(call.result.content.find(item=>item.type==='text').text);}catch{}
  const passed=calls.length===1&&call.tool==='dreadnought_context'&&call.status==='completed'&&
    !call.error&&!call.result?.isError&&call.arguments?.components?.includes('Button')&&
    payload?.operation==='context'&&payload.compatibility?.status==='compatible'&&
    typeof revision==='string'&&payload.result?.catalogRevision===revision&&
    payload.result?.items?.some(item=>item.name==='Button');
  return {passed:!!passed,calls:calls.length,error:call?.error??null};
}

export function acceptVerdict(value) {
  const names=['hierarchy','spacing','typography','contrast','states'];
  return value?.blind===true&&Object.keys(value.scores??{}).length===5&&
    names.every(name=>[1,2].includes(value.scores[name]))&&
    names.reduce((sum,name)=>sum+value.scores[name],0)>=8;
}

export async function publishPilotResults({config,manifest,result,usage,output}) {
  const evidence=[];
  const keep=async(file,name)=>{
    const bytes=await fs.readFile(file);
    const target=path.join(output,'evidence',name);
    await fs.writeFile(target,bytes,{flag:'wx'});
    const ref={file:'evidence/'+name,sha256:digest(bytes)};
    evidence.push(ref);return ref;
  };
  await fs.mkdir(path.join(output,'evidence'));
  const runs=[];
  for(const side of ['A','B']) {
    const phases=result.phases.filter(phase=>phase.side===side);
    if(!phases.length)continue;
    const sideEvidence=[];
    for(const phase of phases)sideEvidence.push(await keep(path.join(output,side+'-'+phase.phase+'.json'),side+'-'+phase.phase+'.json'));
    const actors=[];
    for(const metric of usage?.actors?.filter(a=>a.name===side||a.name==='assessor'+side)??[]) {
      const source=await keep(metric.source,metric.name+'-events.jsonl');
      sideEvidence.push(await keep(metric.actorResult,metric.name+'-result.json'));
      sideEvidence.push(await keep(metric.supervisorReceipt,metric.name+'-supervisor.json'));
      actors.push({...metric,role:metric.name===side?'worker':'assessor',
        source:source.file,sourceHash:source.sha256,terminal:metric.turnStatus});
    }
    const arm=config.sides[side];
    let browser=null,verdict=null;
    for(const name of ['browser.json','wide.png','narrow.png','reference.txt','verdict.json']) {
      const file=path.join(arm.assessorCwd,name);
      try {
        sideEvidence.push(await keep(file,side+'-'+name));
        if(name==='browser.json')browser=JSON.parse(await fs.readFile(file,'utf8'));
        if(name==='verdict.json')verdict=JSON.parse(await fs.readFile(file,'utf8'));
      } catch(error){if(error.code!=='ENOENT')throw error;}
    }
    const functional=phases.find(p=>p.phase==='check');
    const assessed=phases.find(p=>p.phase==='assess');
    runs.push({id:`pilot.r1.${side}`,protocolHash:manifest.hash,conditionsHash:manifest.conditionsHash,
      status:phases.length===3&&phases.every(p=>p.passed)?'completed':'failed',
      startedAt:phases[0].startedAt,finishedAt:phases.at(-1).finishedAt,setupMs:config.setupMs,
      attempts:1,coordinatorMode:'deterministic',actors,
      quality:{blind:verdict?.blind===true,scores:verdict?.scores??{},
        checks:{build:functional?.passed===true,counter:functional?.passed===true,public:functional?.passed===true,
          discovery:phases.find(p=>p.phase==='worker')?.discovery?.passed===true,
          keyboard:browser?.passed===true,wide:browser?.passed===true,narrow:browser?.passed===true,
          design:assessed?.passed===true&&acceptVerdict(verdict)},evidence:sideEvidence}});
  }
  const file=path.join(output,'results.json');
  await fs.writeFile(file,JSON.stringify({protocolHash:manifest.hash,runs},null,2),{flag:'wx'});
  const report=await reportFiles(config.frozenDirectory,file);
  await fs.writeFile(path.join(output,'protocol-report.json'),JSON.stringify(report,null,2),{flag:'wx'});
  return report;
}
