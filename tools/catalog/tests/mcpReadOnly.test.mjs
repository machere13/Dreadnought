import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Client} from '@modelcontextprotocol/client';
import {StdioClientTransport} from '@modelcontextprotocol/client/stdio';
import fs from 'node:fs/promises';
import path from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';

test('all catalog tools advertise their actual local read-only behavior',async t=>{
  const root=await fs.mkdtemp(path.join(tmpdir(),'catalog-read-only-'));
  t.after(()=>fs.rm(root,{recursive:true,force:true}));
  const catalog=path.join(root,'catalog.json');await fs.writeFile(catalog,'{}');
  const client=new Client({name:'catalog-annotation-test',version:'1'});
  try {
    await client.connect(new StdioClientTransport({command:process.execPath,args:[
      fileURLToPath(new URL('../src/mcp.mjs',import.meta.url)),'--catalog',catalog,'--project',root]}));
    const {tools}=await client.listTools();
    assert.equal(tools.length,5);
    for(const tool of tools)assert.deepEqual(tool.annotations,{readOnlyHint:true,destructiveHint:false,openWorldHint:false},tool.name);
  } finally {await client.close();}
});
