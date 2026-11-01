// Process exit and stdio closure are different events. A kill request is neither.
const osAbsent=pid=>{try{process.kill(pid,0);return false;}catch(error){return error.code==='ESRCH';}};
export async function shutdownActor(child,{deadline,graceMs=500,probeAbsent=osAbsent}){
 const result={processExited:child.exitCode!=null||child.signalCode!=null,terminationRequested:false,exitCode:child.exitCode,signal:child.signalCode};
 let notify;const exited=new Promise(resolve=>notify=resolve);
 const onExit=(code,signal)=>{Object.assign(result,{processExited:true,exitCode:code,signal});notify();};
 child.once('exit',onExit);
 const wait=async()=>{let timer;try{await Promise.race([exited,new Promise(resolve=>{timer=setTimeout(resolve,Math.max(1,Math.min(graceMs,deadline-Date.now())));})]);}finally{clearTimeout(timer);}};
 try{
  child.stdin.end();
  if(!result.processExited)await wait();
  if(!result.processExited){result.terminationRequested=true;child.kill();await wait();}
  if(!result.processExited&&Number.isInteger(child.pid)&&probeAbsent(child.pid)){result.processExited=true;result.proof='os-process-absent';}
  return result;
 }finally{child.removeListener('exit',onExit);child.stdin.destroy();child.stdout.destroy();child.stderr.destroy();child.unref();}
}
