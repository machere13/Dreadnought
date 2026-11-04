import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inspectDiscovery} from './pilot-results.mjs';

const row=item=>({direction:'recv',message:{method:'item/completed',params:{item:{type:'mcpToolCall',server:'dreadnought',tool:'dreadnought_context',arguments:{components:['Button'],layer:3,framework:'react',format:'usage'},...item}}}});
const payload={operation:'context',compatibility:{status:'compatible'},result:{catalogRevision:'frozen',items:[{name:'Button'}]}};
test('failed approval cannot masquerade as successful MCP discovery',()=>{
  const denied=row({status:'failed',result:null,error:{message:'MCP tool call requires approval, but approval policy is never'}});
  assert.equal(inspectDiscovery('B',[denied],'frozen').passed,false);
  assert.equal(inspectDiscovery('B',[],'frozen').passed,false);
  assert.equal(inspectDiscovery('A',[],'frozen').passed,true);
  assert.equal(inspectDiscovery('A',[denied],'frozen').passed,false);
});
test('discovery requires an actual compatible response from the pinned catalog',()=>{
  const completed=row({status:'completed',result:{structuredContent:payload},error:null});
  assert.equal(inspectDiscovery('B',[completed],'frozen').passed,true);
  assert.equal(inspectDiscovery('B',[completed],'other').passed,false);
  assert.equal(inspectDiscovery('B',[completed,completed],'frozen').passed,false);
});
