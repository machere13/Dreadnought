import fs from 'node:fs/promises';
import {readFileSync,appendFileSync} from 'node:fs';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';

export function nativeCompletionObserved(result,deadline,helperAbsent){
 return helperAbsent&&['completed','failed','timed-out'].includes(result?.status)
  &&Number.isInteger(result.pid)&&result.pid>0&&Number.isInteger(result.exitCode)
  &&result.activeProcesses===0&&result.deadlineMs===deadline
  &&Number.isFinite(result.finishedAtMs)&&result.finishedAtMs<=deadline
  &&result.startedAtMs<=result.finishedAtMs;
}

export function quoteWindowsArgument(value) {
 return '"'+String(value).replace(/(\\*)"/g,'$1$1\\"').replace(/(\\+)$/,'$1$1')+'"';
}

export async function runSupervisedActor({executable,args=[],cwd,stdinFile,output,budgetMs,deadline,cleanupReserveMs=2000,signal}) {
 const started=Date.now(),absolute=Math.min(started+budgetMs,deadline?Date.parse(deadline):Infinity);
 if(!Number.isInteger(budgetMs)||budgetMs<=cleanupReserveMs||!Number.isInteger(cleanupReserveMs)||cleanupReserveMs<500||!Number.isFinite(absolute))throw Error('Invalid actor deadline/budget');
 if(absolute-cleanupReserveMs<=started)throw Error('Actor deadline reached before launch');
 if(signal?.aborted)throw Error('Actor supervisor aborted before launch');
 if(process.platform!=='win32')throw Error('This actor supervisor requires Windows Job Objects');
 for(const [key,value]of Object.entries({executable,cwd,output}))if(typeof value!=='string'||!path.isAbsolute(value))throw Error(key+' must be absolute');
 if(stdinFile!==undefined&&(typeof stdinFile!=='string'||!path.isAbsolute(stdinFile)))throw Error('stdinFile must be absolute');
 if(!args.every(a=>typeof a==='string'&&!a.includes('\0')))throw Error('Actor arguments must be literal strings without NUL');
 await fs.mkdir(output);
 const event=(type,details={})=>appendFileSync(path.join(output,'lifecycle.jsonl'),JSON.stringify({at:new Date().toISOString(),type,hostPid:process.pid,...details})+'\n');
 event('supervisor-entered');
 const stdoutFile=path.join(output,'stdout.jsonl'),stderrFile=path.join(output,'stderr.log'),resultFile=path.join(output,'native-result.json');
 const config={executable,args,cwd,stdinFile,stdoutFile,stderrFile,resultFile,deadlineMs:absolute,cleanupReserveMs,
  commandLine:[executable,...args].map(quoteWindowsArgument).join(' ')};
 const configFile=path.join(output,'launch.json');await fs.writeFile(configFile,JSON.stringify(config,null,2));
 const helper=fileURLToPath(new URL('./windows-actor-job.ps1',import.meta.url));
 let helperPid,timer,observer,transportError,completionProof;
 const helperExit=await new Promise(resolve=>{
  const child=spawn('powershell.exe',['-NoLogo','-NoProfile','-NonInteractive','-File',helper,'-Config',configFile],{windowsHide:true,stdio:['ignore','ignore','pipe']});
  helperPid=child.pid;let errors='',settled=false;
  event('helper-dispatched',{helperPid});
  child.stderr.on('data',chunk=>{errors=(errors+chunk).slice(-8192);});
  const cancel=()=>{transportError='Actor supervisor aborted';try{child.kill('SIGKILL');}catch(e){transportError+='; '+e;}};
  const finish=code=>{if(settled)return;settled=true;clearTimeout(timer);clearInterval(observer);signal?.removeEventListener('abort',cancel);transportError??=errors||undefined;child.stderr.destroy();child.unref();resolve(code);};
  child.once('error',error=>{transportError=String(error);finish(null);});
  child.once('close',finish);
  observer=setInterval(()=>{
   if(settled||transportError||!child.pid)return;
   try{
    const native=JSON.parse(readFileSync(resultFile,'utf8').replace(/^\uFEFF/,''));
    let absent=false;try{process.kill(child.pid,0);}catch(error){if(error.code==='ESRCH')absent=true;else throw error;}
    if(nativeCompletionObserved(native,absolute,absent)){
     completionProof='native receipt plus OS-confirmed helper exit';finish(null);
    }
   }catch{}
  },100);
  timer=setTimeout(()=>{transportError='Supervisor did not finish before its outer deadline';try{child.kill('SIGKILL');}catch(e){transportError+='; '+e;}finish(null);},Math.max(1,absolute-Date.now()));
  signal?.addEventListener('abort',cancel,{once:true});if(signal?.aborted)cancel();
 });
 let native;try{native=JSON.parse((await fs.readFile(resultFile,'utf8')).replace(/^\uFEFF/,''));}catch(error){native={status:'supervisor-failed',error:'Missing valid native result: '+error};}
 const elapsedMs=Date.now()-started;
 const result={...native,helperPid,helperExit,stdoutFile,stderrFile,elapsedMs,budgetMs,deadline:new Date(absolute).toISOString(),transportError,
  completionProof,scope:'local process and non-breakaway descendant job; remote server cancellation not established'};
 if((helperExit!==0&&!completionProof)||transportError||native.activeProcesses!==0||Date.now()>absolute)result.status='supervisor-failed';
 await fs.writeFile(path.join(output,'receipt.json'),JSON.stringify(result,null,2));return result;
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const configFile=process.argv[2];if(!configFile)throw Error('A prepared launch JSON file is required');
 const configuration=JSON.parse(await fs.readFile(path.resolve(configFile),'utf8'));
 const result=await runSupervisedActor(configuration);
 console.log(JSON.stringify({status:result.status,elapsedMs:result.elapsedMs,activeProcesses:result.activeProcesses,receipt:path.join(configuration.output,'receipt.json')}));
 process.exitCode=result.status==='completed'?0:result.status==='timed-out'?124:1;
}
