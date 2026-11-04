import fs from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import {randomUUID} from 'node:crypto';

const [workspace,queue,output,portText,deadlineText]=process.argv.slice(2);
const port=Number(portText),deadline=Number(deadlineText),id=randomUUID();
if(![workspace,queue,output].every(path.isAbsolute)||!Number.isInteger(port)||!Number.isFinite(deadline))
  throw Error('Absolute capture paths, port and deadline required');
const root=await fs.realpath(path.join(workspace,'dist'));
const server=http.createServer(async(req,res)=>{
  try {
    const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if(name==='/favicon.ico'){res.writeHead(204).end();return;}
    const file=path.resolve(root,'.'+(name==='/'?'/index.html':name));
    const real=await fs.realpath(file);
    const relative=path.relative(root,real);
    if(relative.startsWith('..')||path.isAbsolute(relative))throw Error('Outside dist');
    const type={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2'}[path.extname(real)];
    if(!type)throw Error('Unsupported asset');
    res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store'});
    res.end(await fs.readFile(real));
  } catch {res.writeHead(404).end();}
});
await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(port,'127.0.0.1',resolve);});
await fs.writeFile(path.join(queue,id+'.request.json'),JSON.stringify({id,url:`http://127.0.0.1:${port}/?capture=${id}`,output,deadline}),{flag:'wx'});
try {
  let receipt;
  while(Date.now()<deadline){
    try{receipt=JSON.parse(await fs.readFile(path.join(output,'browser.json'),'utf8'));break;}
    catch(error){if(error.code!=='ENOENT')throw error;}
    await new Promise(resolve=>setTimeout(resolve,100));
  }
  if(!receipt||receipt.id!==id||receipt.passed!==true)throw Error('Browser capture failed or timed out');
  console.log(JSON.stringify({passed:true,id,receipt:path.join(output,'browser.json')}));
} finally {await new Promise(resolve=>server.close(resolve));}
