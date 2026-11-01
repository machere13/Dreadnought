import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {JSDOM} from 'jsdom';
import userEvent from '@testing-library/user-event';

const require=createRequire(import.meta.url);
const {build}=createRequire(require.resolve('vite'))('esbuild');
const [workspace,side]=process.argv.slice(2);
assert.ok(path.isAbsolute(workspace)&&['A','B'].includes(side));
const source=await fs.readFile(path.join(workspace,'src.tsx'),'utf8');
const imports=[...source.matchAll(/(?:from\s*|import\s*|import\s*\()(['"])([^'"]+)\1/g)].map(m=>m[2]);
assert.ok(imports.every(name=>['react','react-dom/client','./style.css',
  ...(side==='B'?['@dreadnought/ui/react','@dreadnought/themes/default.css']:[])].includes(name)), 'Only declared public imports');
assert.ok(side==='A'?!source.includes('@dreadnought'):imports.includes('@dreadnought/ui/react'));
assert.ok(!/\beval\s*\(|\brequire\s*\(|\bfetch\s*\(|https?:|node:|process\./.test(source),'No outside data or hidden implementation');
const dist=path.join(workspace,'dist');await fs.mkdir(dist,{recursive:true});
await build({entryPoints:[path.join(workspace,'src.tsx')],outfile:path.join(dist,'app.js'),
  bundle:true,format:'esm',platform:'browser',jsx:'automatic',minify:true,loader:{'.woff2':'file'},logLevel:'silent'});
await fs.writeFile(path.join(dist,'index.html'),'<!doctype html><html lang="ru"><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Счётчик</title><link rel="stylesheet" href="/app.css"><div id="root"></div><script type="module" src="/app.js"></script></html>');
const testBundle=path.join(workspace,'.counter-check.cjs');
await build({entryPoints:[path.join(workspace,'src.tsx')],outfile:testBundle,
  bundle:true,format:'cjs',platform:'node',jsx:'automatic',external:['react','react/*','react-dom/*'],
  plugins:[{name:'omit-css-in-dom-test',setup(api){
    api.onResolve({filter:/\.css$/},()=>({path:'css',namespace:'empty-css'}));
    api.onLoad({filter:/.*/,namespace:'empty-css'},()=>({contents:'',loader:'js'}));
  }}],logLevel:'silent'});
const dom=new JSDOM('<!doctype html><div id="root"></div>',{url:'http://localhost'});
for(const key of ['window','document','HTMLElement','Node','navigator','getComputedStyle'])
  Object.defineProperty(globalThis,key,{value:typeof dom.window[key]==='function'&&key==='getComputedStyle'?dom.window[key].bind(dom.window):dom.window[key],configurable:true});
globalThis.IS_REACT_ACT_ENVIRONMENT=true;
const local=createRequire(path.join(workspace,'package.json'));
const {act}=local('react');
const errors=[];const original=console.error;console.error=(...args)=>errors.push(args.join(' '));
try {
  await act(async()=>local(testBundle));
  const buttons=[...document.querySelectorAll('button')];
  const increment=buttons.find(b=>b.textContent.trim()==='Увеличить');
  const reset=buttons.find(b=>b.textContent.trim()==='Сбросить');
  const output=document.querySelector('output');
  assert.ok(increment&&reset&&output,'Named buttons and semantic output required');
  assert.equal(output.textContent.trim(),'0');
  const user=userEvent.setup({document});
  await act(async()=>user.click(increment));assert.equal(output.textContent.trim(),'1');
  await act(async()=>user.click(reset));assert.equal(output.textContent.trim(),'0');
  reset.blur();
  await act(async()=>user.tab());assert.equal(document.activeElement,increment);
  await act(async()=>user.keyboard('{Enter}'));assert.equal(output.textContent.trim(),'1');
  await act(async()=>user.tab());assert.equal(document.activeElement,reset);
  await act(async()=>user.keyboard(' '));assert.equal(output.textContent.trim(),'0');
  assert.deepEqual(errors,[],'React console errors');
  console.log(JSON.stringify({passed:true,checks:{build:true,counter:true,keyboard:true,public:true},
    visualAcceptance:false,note:'DOM checks do not establish real-browser layout, physical input or blind visual quality'}));
} finally {console.error=original;dom.window.close();}
