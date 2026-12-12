import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {getContext} from '../src/query/index.mjs';
const catalog=JSON.parse(await fs.readFile(new URL('../dist/catalog.json',import.meta.url),'utf8'));
test('Table context always supplies the scroll/focus obligation, even with another composition recipe',()=>{
 const result=getContext(catalog,{components:['Table','Modal'],recipe:'dialog-trigger',maxBytes:32768});
 const table=result.items.find(item=>item.name==='Table');
 assert.ok(table.constraints.some(text=>text.includes('scrollIntoView')&&text.includes('onFocusCapture')));
 assert.equal(result.items.find(item=>item.name==='Modal').example.id,'dialog-trigger');
});
test('Table recipe contains runnable focus handling and keyboard visibility checks in one response',()=>{
 const result=getContext(catalog,{components:['Table'],recipe:'scrollable-table',maxBytes:32768});
 const example=result.items[0].example;
 assert.match(example.code,/scrollIntoView/);assert.match(example.code,/onFocusCapture/);
 assert.ok(example.responsibilities.some(text=>text.includes('Tab')&&text.includes('360')));
});
