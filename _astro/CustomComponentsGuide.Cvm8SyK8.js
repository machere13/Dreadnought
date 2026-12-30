import{i as e,t}from"./react.DB-4Zxce.js";import{t as n}from"./DocsShell.BvHlzI2A.js";import{t as r}from"./jsx-runtime.BzgyUtJl.js";import{n as i,t as a}from"./CodeBlock.D-0kCMkd.js";import{a as o}from"./iconGeometry.CadTUZab.js";import{t as s}from"./Select.Ci1Ana00.js";import{I as c}from"./Icon.DlaAMtAM.js";import{t as l}from"./getDisclosureState.DJNGrcsh.js";import{t as u}from"./getDraftTransition.C-kOXdut.js";import{a as d,t as f}from"./Button.CgnZ9k1z.js";import{t as p}from"./Input.sRCprvWo.js";import{r as m,t as h}from"./Table.C_x5tq-3.js";import{t as g}from"./Card.DGkczfSY.js";import{n as _,t as v}from"./Documentation.module.CEl5nuqu.js";function y(e){if(typeof e!=`string`&&!(typeof e==`number`&&Number.isFinite(e)))throw TypeError(`Collection keys must be strings or finite numbers.`)}function b(e,t,n={}){if(!Number.isSafeInteger(t.index)||t.index<0)throw RangeError(`Collection position must be a nonnegative safe integer.`);[t.from,t.to,t.item].forEach(y);let r=new Set,i=new Set;for(let t of e){if(y(t.id),r.has(t.id))throw TypeError(`Duplicate collection container key.`);if(r.add(t.id),!Array.isArray(t.items))throw TypeError(`Collection items must be an array.`);for(let e of t.items){if(y(e),i.has(e))throw TypeError(`Duplicate collection item key.`);i.add(e)}}let a=e.find(e=>e.id===t.from),o=e.find(e=>e.id===t.to);if(!a||!o||n.disabled||n.disabledItems?.includes(t.item)||n.disabledContainers?.includes(t.from)||n.disabledContainers?.includes(t.to))return e;let s=a.items.indexOf(t.item);if(s<0)return e;let c=a.items.filter(e=>e!==t.item),l=a===o?c:o.items,u=Math.min(t.index,l.length);if(a===o&&s===u)return e;let d=[...l];return d.splice(u,0,t.item),e.map(e=>e===o?{...e,items:d}:e===a?{...e,items:c}:e)}var x=e(t(),1);function S(e){let t=(0,x.useId)(),n=(0,x.useRef)(null),r=(0,x.useRef)(null),i=(0,x.useRef)(null),a=(0,x.useRef)(e),o=(0,x.useRef)(!1),s=(0,x.useRef)(e.value),c=(0,x.useRef)(null),l=(0,x.useRef)(null),[d,f]=(0,x.useState)({editing:!1,draft:e.value,pending:!1,error:void 0}),p=(0,x.useRef)(d);function m(e){p.current=e,f(e)}function h(){c.current?.abort(),c.current=null}function g(){let e=n.current?.ownerDocument;return!(!e||e.activeElement!==e.body&&!n.current?.contains(e.activeElement))}function _(e=!0){h(),l.current=e&&g()?`preview`:null,m({editing:!1,draft:u(a.current.value,{type:`cancel`},{format:e=>e}).draft,pending:!1,error:void 0})}(0,x.useLayoutEffect)(()=>(o.current=!0,()=>{o.current=!1,h()}),[]),(0,x.useLayoutEffect)(()=>{a.current=e;let t=e.isEqual??Object.is;p.current.editing&&(e.disabled||!t(s.current,e.value))&&_(!e.disabled);let n=l.current,o=n===`editor`?i.current:r.current;e.disabled||n===`preview`&&!g()?l.current=null:n&&o&&(l.current=null,o.focus({preventScroll:!0}))});function v(){!o.current||a.current.disabled||p.current.editing||(h(),s.current=a.current.value,l.current=`editor`,m({editing:!0,draft:s.current,pending:!1,error:void 0}))}function y(e){if(!o.current||a.current.disabled||!p.current.editing)return;h();let t=u(a.current.value,{type:`edit`,draft:e},{format:e=>e});m({...p.current,draft:t.draft,pending:!1,error:void 0})}async function b(){if(!o.current||a.current.disabled||!p.current.editing||p.current.pending)return!1;let e=p.current.draft,t=new AbortController;c.current=t,m({...p.current,pending:!0,error:void 0});let n;try{n=await a.current.validate?.(e,{signal:t.signal})}catch{n=`Не удалось проверить значение. Повторите попытку.`}if(!o.current||c.current!==t||t.signal.aborted)return!1;if(c.current=null,n)return l.current=g()?`editor`:null,m({...p.current,pending:!1,error:n}),!1;let r=u(a.current.value,{type:`confirm`,value:e},{format:e=>e,controlled:!0,isEqual:a.current.isEqual});return _(),r.changed&&a.current.onValueChange(e),!0}function S(){o.current&&p.current.editing&&_()}function C(e){e.defaultPrevented||e.nativeEvent.isComposing||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.target!==i.current||!p.current.editing||(e.key===`Escape`&&(e.preventDefault(),S()),e.key===`Enter`&&(e.preventDefault(),b()))}return{...d,begin:v,setDraft:y,confirm:b,cancel:S,rootProps:{ref:e=>{n.current=e},onKeyDown:C},previewProps:{ref:e=>{r.current=e},type:`button`,disabled:e.disabled,onClick:e=>{e.defaultPrevented||v()}},editorProps:{ref:e=>{i.current=e},"aria-invalid":!!d.error||void 0,"aria-busy":d.pending||void 0,"aria-describedby":d.error?t:void 0},confirmProps:{type:`button`,disabled:e.disabled||d.pending||!d.editing,onClick:e=>{e.defaultPrevented||b()}},cancelProps:{type:`button`,disabled:e.disabled||!d.editing,onClick:e=>{e.defaultPrevented||S()}},errorProps:{id:t,role:`alert`}}}function C(e,t,n){return r=>{if(!r){e.delete(t),typeof n==`function`?n(null):n&&(n.current=null);return}e.set(t,r);let i=typeof n==`function`?n(r):void 0;return n&&typeof n!=`function`&&(n.current=r),()=>{e.get(t)===r&&e.delete(t),typeof i==`function`?i():typeof n==`function`?n(null):n?.current===r&&(n.current=null)}}}function w(e){let t=(0,x.useRef)(e),n=(0,x.useRef)(null);(0,x.useLayoutEffect)(()=>{t.current=e});function r(){let e=n.current;if(n.current=null,!e)return;let t=e.handle.ownerDocument.defaultView;e.frame!==void 0&&t?.cancelAnimationFrame(e.frame),e.handle.hasPointerCapture?.(e.id)&&e.handle.releasePointerCapture(e.id)}(0,x.useLayoutEffect)(()=>r,[]);function i(){let e=n.current;if(!e)return;let r=e.handle.ownerDocument.elementFromPoint?.(e.x,e.y);if(r){for(let[e,n]of t.current.containers.current)if(n.contains(r)&&!t.current.disabledContainers?.includes(e))return{id:e,node:n}}}function a(){let e=n.current;if(!e)return;let r=i();if(!r){t.current.target(null);return}let a=t.current.collections.find(e=>e.id===r.id)?.items.filter(t=>t!==e.item)??[],o=a.length;for(let n=0;n<a.length;n++){let r=t.current.items.current.get(a[n])?.getBoundingClientRect();if(r&&e.y<r.top+r.height/2){o=n;break}}t.current.target({container:r.id,index:o})}function o(){let e=n.current;if(!e)return;let t=i();if(t){let n=t.node.getBoundingClientRect(),r=e.y<n.top+24?e.y-n.top-24:e.y>n.bottom-24?e.y-n.bottom+24:0,i=Math.max(-12,Math.min(12,r/2));if(i){let e=Math.max(0,t.node.scrollHeight-t.node.clientHeight);t.node.scrollTop=Math.max(0,Math.min(e,t.node.scrollTop+i)),a()}}e.frame=e.handle.ownerDocument.defaultView?.requestAnimationFrame(o)}function s(e,r,i){e.defaultPrevented||e.button!==0||e.isPrimary===!1||n.current||t.current.begin(r,i,e.currentTarget)&&(e.preventDefault(),n.current={id:e.pointerId,item:i,handle:e.currentTarget,x:e.clientX,y:e.clientY},e.currentTarget.setPointerCapture?.(e.pointerId),o())}function c(e){let t=n.current;t&&t.id===e.pointerId&&(t.x=e.clientX,t.y=e.clientY,a())}function l(e){n.current?.id===e.pointerId&&(c(e),r(),t.current.finish(!0))}function u(e){n.current?.id===e.pointerId&&(r(),t.current.finish(!1))}return{start:s,move:c,end:l,cancel:u,stop:r}}function T(e){let t=(0,x.useId)(),n=(0,x.useRef)(e),r=(0,x.useRef)(new Map),i=(0,x.useRef)(new Map),a=(0,x.useRef)(new Map),o=(0,x.useRef)(null),[s,c]=(0,x.useState)(null),[l,u]=(0,x.useState)(``),d=(0,x.useRef)(null);(0,x.useLayoutEffect)(()=>{n.current=e});let f=e=>n.current.getItemLabel?.(e)??String(e),p=e=>n.current.getContainerLabel?.(e)??String(e);function m(e,t,r=n.current){return r.disabled||r.disabledItems?.includes(t)||r.disabledContainers?.includes(e)}function h(e,t,r){if(o.current||m(e,t)||r.matches(`:disabled`))return!1;let i=n.current.collections,a=i.find(t=>t.id===e)?.items.indexOf(t)??-1;if(a<0)return!1;let s={snapshot:i,move:{item:t,from:e,to:e,index:a},target:{container:e,index:a}};return o.current=s,c(s),u(`Выбран для переноса: ${f(t)}.`),r.focus({preventScroll:!0}),o.current===s}function g(e){let t=o.current;if(!t||t.target?.container===e?.container&&t.target?.index===e?.index)return;let n={...t,target:e};o.current=n,c(n),u(e?`Место переноса: ${p(e.container)}, позиция ${e.index+1}.`:`Нет места для переноса.`)}function _(e,t=!0){let i=o.current;if(o.current=null,v.stop(),!i)return;let s=a.current.get(i.move.item),l=s?.ownerDocument??r.current.get(i.move.from)?.ownerDocument;t&&l&&(d.current={item:i.move.item,from:i.move.from,doc:l,previous:l.activeElement}),c(null);let h=n.current;if(e&&i.target&&h.collections===i.snapshot&&s?.isConnected&&!s.matches(`:disabled`)&&!m(i.move.from,i.move.item)){let e={...i.move,to:i.target.container,index:i.target.index},t=b(h.collections,e,h);if(t!==h.collections){u(`Запрошен перенос: ${f(e.item)} в ${p(e.to)}, позиция ${e.index+1}.`),h.onMove(t,e);return}}u(e?`Порядок не изменён.`:`Перенос отменён.`)}let v=w({...e,containers:r,items:i,begin:h,target:g,finish:_});(0,x.useLayoutEffect)(()=>{let t=o.current;t&&(!a.current.get(t.move.item)?.isConnected||a.current.get(t.move.item)?.matches(`:disabled`)||t.snapshot!==e.collections||m(t.move.from,t.move.item)||t.target&&e.disabledContainers?.includes(t.target.container))&&_(!1);let n=d.current;if(d.current=null,!n||n.doc.activeElement!==n.previous&&n.doc.activeElement!==n.doc.body)return;let i=a.current.get(n.item);(i?.isConnected&&!i.matches(`:disabled`)?i:r.current.get(n.from))?.focus({preventScroll:!0})}),(0,x.useLayoutEffect)(()=>()=>{o.current=null,d.current=null},[]);function y(e,t,r){if(e.defaultPrevented||e.nativeEvent.isComposing||e.ctrlKey||e.metaKey||e.altKey||m(t,r))return;let i=o.current;if(!i){(e.key===` `||e.key===`Enter`)&&(e.preventDefault(),h(t,r,e.currentTarget));return}if(i.move.item!==r)return;if(e.key===`Escape`||e.key===`Tab`){e.key===`Escape`&&e.preventDefault(),_(!1,e.key!==`Tab`);return}if(e.key===` `||e.key===`Enter`){e.preventDefault(),_(!0);return}let a=i.target??{container:t,index:i.move.index},s=n.current.collections.filter(e=>!n.current.disabledContainers?.includes(e.id)),c=s.find(e=>e.id===a.container);if(!c)return;let l=a.index;if(e.key===`ArrowLeft`||e.key===`ArrowRight`){let t=e.key===`ArrowLeft`?-1:1;c=s[Math.max(0,Math.min(s.length-1,s.indexOf(c)+t))]}else if(e.key===`ArrowUp`)l--;else if(e.key===`ArrowDown`)l++;else if(e.key===`Home`)l=0;else if(e.key===`End`)l=c.items.length;else return;e.preventDefault();let u=c.items.length-Number(c.items.includes(r));g({container:c.id,index:Math.max(0,Math.min(u,l))})}function S(e,t={}){return{...t,role:t.role??`list`,tabIndex:t.tabIndex??-1,ref:C(r.current,e,t.ref)}}function T(e,t,n={}){return{...n,role:n.role??`listitem`,"data-reorder-active":s?.move.item===t?``:void 0,ref:C(i.current,t,n.ref)}}function E(n,r,i={}){return{...i,type:`button`,disabled:i.disabled||!!m(n,r,e),ref:C(a.current,r,i.ref),style:{...i.style,touchAction:`none`},"aria-pressed":s?.move.item===r,"aria-describedby":[i[`aria-describedby`],t].filter(Boolean).join(` `),onKeyDown:e=>{i.onKeyDown?.(e),y(e,n,r)},onBlur:e=>{i.onBlur?.(e),!e.defaultPrevented&&o.current?.move.item===r&&_(!1,!1)},onPointerDown:e=>{i.onPointerDown?.(e),v.start(e,n,r)},onPointerMove:e=>{i.onPointerMove?.(e),e.defaultPrevented||v.move(e)},onPointerUp:e=>{i.onPointerUp?.(e),e.defaultPrevented?v.cancel(e):v.end(e)},onPointerCancel:e=>{i.onPointerCancel?.(e),v.cancel(e)},onLostPointerCapture:e=>{i.onLostPointerCapture?.(e),v.cancel(e)}}}return{activeItem:s?.move.item,target:s?.target??null,announcement:l,instructionsProps:{id:t,children:`Enter или пробел — начать и подтвердить перенос. Стрелки — место, Home/End — края, Escape — отмена.`},statusProps:{role:`status`,"aria-live":`polite`,"aria-atomic":!0,children:l},cancel:()=>_(!1),getContainerProps:S,getItemProps:T,getHandleProps:E}}var E=r();function D({open:e,defaultOpen:t=!1,disabled:n=!1,onOpenChange:r,onTriggerClick:i}){let a=(0,x.useId)(),[s,c]=(0,x.useState)(t),u=e===void 0?s:e,d=(0,x.useRef)(null),f=(0,x.useRef)(null),p=(0,x.useRef)(u),m=l({open:u,disabled:n,triggerId:`${a}-trigger`,panelId:`${a}-panel`});(0,x.useLayoutEffect)(()=>{let e=f.current;p.current&&!u&&e?.contains(e.ownerDocument.activeElement)&&d.current?.focus(),p.current=u},[u]);function h(t){let i=o(u,t,{disabled:n});i!==u&&(e===void 0&&c(i),r?.(i))}return(0,E.jsxs)(g,{className:v.demo,children:[(0,E.jsx)(`button`,{...m.triggerProps,ref:d,className:v.coreDemoButton,onClick:e=>{i?.(e),e.defaultPrevented||h(`toggle`)},children:`Дополнительные настройки`}),(0,E.jsxs)(`div`,{...m.panelProps,ref:f,children:[(0,E.jsx)(`input`,{"aria-label":`Примечание`}),(0,E.jsx)(`button`,{type:`button`,className:v.coreDemoButton,disabled:n,onClick:()=>h(`close`),children:`Закрыть настройки`})]})]})}var O=`import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { MouseEventHandler } from 'react';
import { getDisclosureOpen, getDisclosureState } from '@dreadnought/core';
import type { DisclosureAction } from '@dreadnought/core';

interface DisclosureDemoProps {
  open?: boolean;
  defaultOpen?: boolean;
  disabled?: boolean;
  onOpenChange?: (open: boolean) => void;
  onTriggerClick?: MouseEventHandler<HTMLButtonElement>;
}

export function DisclosureDemo({ open, defaultOpen = false, disabled = false,
  onOpenChange, onTriggerClick }: DisclosureDemoProps) {
  const id = useId();
  const [internal, setInternal] = useState(defaultOpen);
  const effectiveOpen = open === undefined ? internal : open;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(effectiveOpen);
  const state = getDisclosureState({ open: effectiveOpen, disabled,
    triggerId: \`\${id}-trigger\`, panelId: \`\${id}-panel\` });

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (wasOpen.current && !effectiveOpen && panel?.contains(panel.ownerDocument.activeElement)) {
      triggerRef.current?.focus();
    }
    wasOpen.current = effectiveOpen;
  }, [effectiveOpen]);

  function request(action: DisclosureAction) {
    const next = getDisclosureOpen(effectiveOpen, action, { disabled });
    if (next === effectiveOpen) return;
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  }

  return <>
    <button {...state.triggerProps} ref={triggerRef} onClick={event => {
      onTriggerClick?.(event);
      if (!event.defaultPrevented) request('toggle');
    }}>Дополнительные настройки</button>
    <div {...state.panelProps} ref={panelRef}>
      <input aria-label="Примечание" />
      <button type="button" disabled={disabled}
        onClick={() => request('close')}>Закрыть настройки</button>
    </div>
  </>;
}`,k=[{id:`todo`,items:[`design`,`build`,`review`]},{id:`done`,items:[]}],A={design:`Спроектировать`,build:`Реализовать`,review:`Проверить (недоступно)`},j={todo:`Запланировано`,done:`Готово`};function M(){let[e,t]=(0,x.useState)(k),[n,r]=(0,x.useState)(!1),i=T({collections:e,disabledItems:[`review`],getItemLabel:e=>A[e],getContainerLabel:e=>j[e],onMove:e=>{n||t(e)}});return(0,E.jsxs)(`div`,{children:[(0,E.jsx)(`p`,{...i.instructionsProps}),(0,E.jsx)(m,{checked:n,onChange:e=>r(e.currentTarget.checked),children:`Отклонять запросы переноса`}),(0,E.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:16,marginBlock:16},children:e.map(e=>(0,E.jsxs)(g,{size:`compact`,style:{flex:`1 1 240px`,minWidth:0},children:[(0,E.jsx)(`h3`,{children:j[e.id]}),(0,E.jsx)(`div`,{...i.getContainerProps(e.id,{"aria-label":j[e.id]}),style:{height:224,overflow:`auto`,padding:4},children:e.items.map(t=>(0,E.jsx)(`div`,{...i.getItemProps(e.id,t),style:{marginBlock:8},children:(0,E.jsx)(f,{...i.getHandleProps(e.id,t,{style:{width:`100%`}}),variant:i.activeItem===t?`primary`:`secondary`,children:A[t]})},t))})]},e.id))}),(0,E.jsx)(f,{variant:`outlined`,onClick:()=>t(k),children:`Восстановить порядок`}),(0,E.jsx)(`p`,{...i.statusProps})]})}var N=`import { useState } from 'react';\r
import type { CollectionContainer } from '@dreadnought/core';\r
import { useCollectionReorder } from '@dreadnought/react/logic';\r
import { Button, Card, Checkbox } from '@dreadnought/ui/react';\r
\r
const initial: readonly CollectionContainer<string, string>[] = [\r
  { id: 'todo', items: ['design', 'build', 'review'] },\r
  { id: 'done', items: [] },\r
];\r
const labels: Record<string, string> = {\r
  design: 'Спроектировать',\r
  build: 'Реализовать',\r
  review: 'Проверить (недоступно)',\r
};\r
const columns: Record<string, string> = { todo: 'Запланировано', done: 'Готово' };\r
\r
export function CollectionReorderDemo() {\r
  const [collections, setCollections] = useState(initial);\r
  const [refuse, setRefuse] = useState(false);\r
  const reorder = useCollectionReorder({\r
    collections,\r
    disabledItems: ['review'],\r
    getItemLabel: (item) => labels[item],\r
    getContainerLabel: (container) => columns[container],\r
    onMove: (next) => {\r
      if (!refuse) setCollections(next);\r
    },\r
  });\r
  return (\r
    <div>\r
      <p {...reorder.instructionsProps} />\r
      <Checkbox checked={refuse} onChange={(event) => setRefuse(event.currentTarget.checked)}>\r
        Отклонять запросы переноса\r
      </Checkbox>\r
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBlock: 16 }}>\r
        {collections.map((column) => (\r
          <Card key={column.id} size="compact" style={{ flex: '1 1 240px', minWidth: 0 }}>\r
            <h3>{columns[column.id]}</h3>\r
            <div\r
              {...reorder.getContainerProps(column.id, { 'aria-label': columns[column.id] })}\r
              style={{ height: 224, overflow: 'auto', padding: 4 }}\r
            >\r
              {column.items.map((item) => (\r
                <div\r
                  key={item}\r
                  {...reorder.getItemProps(column.id, item)}\r
                  style={{ marginBlock: 8 }}\r
                >\r
                  <Button\r
                    {...reorder.getHandleProps(column.id, item, { style: { width: '100%' } })}\r
                    variant={reorder.activeItem === item ? 'primary' : 'secondary'}\r
                  >\r
                    {labels[item]}\r
                  </Button>\r
                </div>\r
              ))}\r
            </div>\r
          </Card>\r
        ))}\r
      </div>\r
      <Button variant="outlined" onClick={() => setCollections(initial)}>\r
        Восстановить порядок\r
      </Button>\r
      <p {...reorder.statusProps} />\r
    </div>\r
  );\r
}\r
`;async function P(e,{signal:t}){if(!e.trim())return`Введите название`;if(await Promise.resolve(),!t.aborted&&e.toLowerCase()===`admin`)return`Это название занято`}function F({value:e,onValueChange:t}){let n=S({value:e,onValueChange:t,validate:P});return(0,E.jsx)(`div`,{...n.rootProps,children:n.editing?(0,E.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,E.jsx)(p,{...n.editorProps,"aria-label":`Название задачи`,value:n.draft,onChange:e=>n.setDraft(e.target.value)}),(0,E.jsxs)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`},children:[(0,E.jsx)(f,{...n.confirmProps,size:`compact`,children:n.pending?`Проверяем…`:`Сохранить`}),(0,E.jsx)(f,{...n.cancelProps,size:`compact`,variant:`outlined`,children:`Отмена`})]}),n.error&&(0,E.jsx)(`p`,{...n.errorProps,children:n.error})]}):(0,E.jsx)(f,{...n.previewProps,variant:`ghosted`,"aria-label":`Изменить название: ${e}`,children:e})})}function I(){let[e,t]=(0,x.useState)(`План релиза`);return(0,E.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,E.jsx)(h,{"aria-label":`Редактирование задачи`,bordered:!0,pagination:!1,dataSource:[{key:`task`,title:e}],columns:[{key:`title`,title:`Название задачи`,render:()=>(0,E.jsx)(F,{value:e,onValueChange:t})}]}),(0,E.jsx)(f,{variant:`outlined`,onClick:()=>t(e=>e===`Обновлено извне`?`План релиза`:`Обновлено извне`),children:`Изменить значение извне`}),(0,E.jsxs)(`p`,{role:`status`,children:[`Сохранено: `,e]})]})}var L=`import { useState } from 'react';\r
import { useInlineEdit } from '@dreadnought/react/logic';\r
import { Button, Input, Table } from '@dreadnought/ui/react';\r
\r
async function validateTitle(value: string, { signal }: { signal: AbortSignal }) {\r
  if (!value.trim()) return 'Введите название';\r
  await Promise.resolve();\r
  if (!signal.aborted && value.toLowerCase() === 'admin') return 'Это название занято';\r
}\r
\r
function EditableTitle({\r
  value,\r
  onValueChange,\r
}: {\r
  value: string;\r
  onValueChange: (value: string) => void;\r
}) {\r
  const edit = useInlineEdit({ value, onValueChange, validate: validateTitle });\r
  return (\r
    <div {...edit.rootProps}>\r
      {edit.editing ? (\r
        <div style={{ display: 'grid', gap: 8 }}>\r
          <Input\r
            {...edit.editorProps}\r
            aria-label="Название задачи"\r
            value={edit.draft}\r
            onChange={(event) => edit.setDraft(event.target.value)}\r
          />\r
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>\r
            <Button {...edit.confirmProps} size="compact">\r
              {edit.pending ? 'Проверяем…' : 'Сохранить'}\r
            </Button>\r
            <Button {...edit.cancelProps} size="compact" variant="outlined">\r
              Отмена\r
            </Button>\r
          </div>\r
          {edit.error && <p {...edit.errorProps}>{edit.error}</p>}\r
        </div>\r
      ) : (\r
        <Button {...edit.previewProps} variant="ghosted" aria-label={\`Изменить название: \${value}\`}>\r
          {value}\r
        </Button>\r
      )}\r
    </div>\r
  );\r
}\r
\r
export function InlineEditTextDemo() {\r
  const [title, setTitle] = useState('План релиза');\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <Table\r
        aria-label="Редактирование задачи"\r
        bordered\r
        pagination={false}\r
        dataSource={[{ key: 'task', title }]}\r
        columns={[\r
          {\r
            key: 'title',\r
            title: 'Название задачи',\r
            render: () => <EditableTitle value={title} onValueChange={setTitle} />,\r
          },\r
        ]}\r
      />\r
      <Button\r
        variant="outlined"\r
        onClick={() =>\r
          setTitle((value) => (value === 'Обновлено извне' ? 'План релиза' : 'Обновлено извне'))\r
        }\r
      >\r
        Изменить значение извне\r
      </Button>\r
      <p role="status">Сохранено: {title}</p>\r
    </div>\r
  );\r
}\r
`,R=[{value:`anna`,label:`Анна`},{value:`nina`,label:`Нина`}];function z(){let[e,t]=(0,x.useState)(`anna`),n=S({value:e,onValueChange:t,validate:e=>e?void 0:`Выберите исполнителя`}),r=R.find(t=>t.value===e)?.label??`Не назначен`;return(0,E.jsxs)(g,{title:`Исполнитель`,children:[(0,E.jsx)(`div`,{...n.rootProps,style:{display:`grid`,gap:8},children:n.editing?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(s,{...n.editorProps,"aria-label":`Исполнитель`,options:R,allowClear:!0,value:n.draft,onValueChange:n.setDraft}),(0,E.jsxs)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`},children:[(0,E.jsx)(f,{...n.confirmProps,size:`compact`,children:`Подтвердить`}),(0,E.jsx)(f,{...n.cancelProps,size:`compact`,variant:`outlined`,children:`Отмена`})]}),n.error&&(0,E.jsx)(`p`,{...n.errorProps,children:n.error})]}):(0,E.jsx)(f,{...n.previewProps,variant:`ghosted`,"aria-label":`Изменить исполнителя: ${r}`,children:r})}),(0,E.jsxs)(`p`,{role:`status`,children:[`Сохранено: `,r]})]})}var B=`import { useState } from 'react';\r
import { useInlineEdit } from '@dreadnought/react/logic';\r
import { Button, Card, Select } from '@dreadnought/ui/react';\r
\r
const people = [\r
  { value: 'anna', label: 'Анна' },\r
  { value: 'nina', label: 'Нина' },\r
];\r
\r
export function InlineEditSelectDemo() {\r
  const [value, setValue] = useState<string | null>('anna');\r
  const edit = useInlineEdit({\r
    value,\r
    onValueChange: setValue,\r
    validate: (draft) => (draft ? undefined : 'Выберите исполнителя'),\r
  });\r
  const label = people.find((person) => person.value === value)?.label ?? 'Не назначен';\r
  return (\r
    <Card title="Исполнитель">\r
      <div {...edit.rootProps} style={{ display: 'grid', gap: 8 }}>\r
        {edit.editing ? (\r
          <>\r
            <Select\r
              {...edit.editorProps}\r
              aria-label="Исполнитель"\r
              options={people}\r
              allowClear\r
              value={edit.draft}\r
              onValueChange={edit.setDraft}\r
            />\r
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>\r
              <Button {...edit.confirmProps} size="compact">\r
                Подтвердить\r
              </Button>\r
              <Button {...edit.cancelProps} size="compact" variant="outlined">\r
                Отмена\r
              </Button>\r
            </div>\r
            {edit.error && <p {...edit.errorProps}>{edit.error}</p>}\r
          </>\r
        ) : (\r
          <Button\r
            {...edit.previewProps}\r
            variant="ghosted"\r
            aria-label={\`Изменить исполнителя: \${label}\`}\r
          >\r
            {label}\r
          </Button>\r
        )}\r
      </div>\r
      <p role="status">Сохранено: {label}</p>\r
    </Card>\r
  );\r
}\r
`,V={copy:`Копировать`,copied:`Скопировано`,error:`Ошибка копирования`},H=`import { useState } from 'react';
import { copy, getButtonState } from '@dreadnought/core';
import styles from './CopyValue.module.css';

export function CopyValue({ value }: { value: string }) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const state = getButtonState({ loading });

  async function handleClick() {
    if (state.actionBlocked) return;
    setLoading(true);
    try {
      await copy(value);
      setMessage('Скопировано');
    } catch {
      setMessage('Не удалось скопировать');
    } finally {
      setLoading(false);
    }
  }

  return <>
    <button type="button" className={styles.button}
      disabled={state.disabled}
      aria-disabled={state.ariaDisabled || undefined}
      aria-busy={state.busy || undefined}
      onClick={handleClick}>
      Скопировать значение
    </button>
    <span role="status">{message}</span>
  </>;
}`,U=`import { download, pickFiles, readClipboard } from '@dreadnought/core';

const files = await pickFiles({ accept: 'image/*', multiple: true });
const text = await readClipboard();
download(new Blob([text], { type: 'text/plain' }), 'note.txt');`;function W(){let[e,t]=(0,x.useState)(!1),[n,r]=(0,x.useState)(``),a=d({loading:e});async function o(){if(!a.actionBlocked){t(!0);try{await i(`Dreadnought`),r(`Скопировано: Dreadnought`)}catch{r(`Не удалось скопировать`)}finally{t(!1)}}}return(0,E.jsx)(g,{className:v.demo,children:(0,E.jsxs)(`div`,{className:v.demoRow,children:[(0,E.jsx)(`button`,{type:`button`,className:v.coreDemoButton,disabled:a.disabled,"aria-disabled":a.ariaDisabled||void 0,"aria-busy":a.busy||void 0,onClick:o,children:`Скопировать значение`}),(0,E.jsx)(`span`,{role:`status`,className:v.demoResult,children:n})]})})}var G=[{value:`news`,label:`Новости`},{value:`updates`,label:`Обновления`},{value:`archive`,label:`Архив`,disabled:!0}],K=`import { useState } from 'react';
import { getSelectionValue } from '@dreadnought/core';

export function TopicPicker() {
  const [selected, setSelected] = useState<string[]>([]);
  return <div role="group" aria-label="Темы">
    {['Новости', 'Обновления'].map(topic =>
      <button key={topic} type="button" aria-pressed={selected.includes(topic)}
        onClick={() => setSelected(current =>
          getSelectionValue(current, { type: 'toggle', value: topic }))}>
        {topic}
      </button>)}
  </div>;
}`;function q(){let[e,t]=(0,x.useState)([]);return(0,E.jsxs)(g,{className:v.demo,children:[(0,E.jsx)(`div`,{role:`group`,"aria-label":`Темы`,className:v.demoRow,children:G.map(n=>(0,E.jsx)(`button`,{type:`button`,className:v.coreDemoButton,"aria-pressed":e.includes(n.value),disabled:n.disabled,onClick:()=>t(e=>c(e,{type:`toggle`,value:n.value},{disabledValues:[`archive`]})),children:n.label},n.value))}),(0,E.jsxs)(`p`,{role:`status`,className:v.demoResult,children:[`Выбрано: `,G.filter(t=>e.includes(t.value)).map(e=>e.label).join(`, `)||`ничего`]})]})}function J(){return(0,E.jsxs)(`article`,{className:v.article,children:[(0,E.jsx)(_,{items:[{label:`Документация`,href:`/Dreadnought/docs/`},{label:`Свой компонент`}],"aria-label":`Путь по документации`}),(0,E.jsxs)(`div`,{className:v.pageHeading,children:[(0,E.jsx)(`h1`,{className:v.title,children:`Свой компонент из core`}),(0,E.jsx)(`p`,{className:v.lead,children:`Если готового компонента нет или нужна своя разметка, возьмите из ядра отдельные правила и действия. Оно не привязано к React и не рисует интерфейс за вас.`})]}),(0,E.jsxs)(`section`,{"data-knowledge":!0,className:v.section,"aria-labelledby":`core-parts`,children:[(0,E.jsx)(`h2`,{id:`core-parts`,className:v.sectionTitle,children:`Что берём из ядра, а что пишем сами`}),(0,E.jsxs)(`p`,{className:v.bodyText,children:[(0,E.jsx)(`code`,{children:`getButtonState`}),` вычисляет, когда действие заблокировано и какие признаки состояния нужны кнопке. `,(0,E.jsx)(`code`,{children:`copy`}),` выполняет само копирование. JSX, CSS Module, текст результата и обработка ошибки принадлежат вашему компоненту.`]}),(0,E.jsxs)(`p`,{className:v.bodyText,children:[`Так можно сочетать возможности ядра с собственной структурой, не импортируя готовый Button или React-адаптер. Если разметка стандартной кнопки подходит, начните с `,(0,E.jsx)(`a`,{href:`/Dreadnought/components/button/`,children:`Button`}),` или `,(0,E.jsx)(`code`,{children:`ButtonAdapter`}),` — к ядру стоит спускаться, когда действительно нужна своя реализация.`]})]}),(0,E.jsxs)(`section`,{"data-knowledge":!0,className:v.section,"aria-labelledby":`core-example`,children:[(0,E.jsx)(`h2`,{id:`core-example`,className:v.sectionTitle,children:`Пример: собственная кнопка копирования`}),(0,E.jsxs)(`p`,{className:v.bodyText,children:[`Ниже обычная кнопка приложения: её поведение собрано из двух экспортов `,(0,E.jsx)(`code`,{children:`@dreadnought/core`}),`, а оформление остаётся в вашем CSS Module.`]}),(0,E.jsx)(W,{}),(0,E.jsx)(`div`,{className:v.startExamples,children:(0,E.jsx)(a,{code:H,language:`tsx`,copyLabels:V})}),(0,E.jsx)(`p`,{className:v.footnote,children:`Для буфера обмена нужен защищённый контекст: HTTPS или localhost. Ошибка доступа не скрывается ядром — покажите её пользователю, как в примере.`})]}),(0,E.jsxs)(`section`,{"data-knowledge":!0,className:v.section,"aria-labelledby":`other-actions`,children:[(0,E.jsx)(`h2`,{id:`other-actions`,className:v.sectionTitle,children:`Другие самостоятельные действия`}),(0,E.jsxs)(`p`,{className:v.bodyText,children:[(0,E.jsx)(`code`,{children:`pickFiles`}),` открывает выбор файлов, `,(0,E.jsx)(`code`,{children:`readClipboard`}),` читает текст из буфера, `,(0,E.jsx)(`code`,{children:`download`}),` запускает скачивание Blob. Эти функции не требуют компонента библиотеки и не управляют его визуальным состоянием.`]}),(0,E.jsx)(a,{code:U,language:`ts`,copyLabels:V}),(0,E.jsxs)(`p`,{className:v.footnote,children:[`Выбор файлов и чтение буфера вызывайте в ответ на действие пользователя. `,(0,E.jsx)(`code`,{children:`download`}),` не загружает данные с сервера: Blob нужно подготовить самостоятельно.`]})]}),(0,E.jsxs)(`section`,{"data-knowledge":!0,className:v.section,"aria-labelledby":`core-keyboard`,children:[(0,E.jsx)(`h2`,{id:`core-keyboard`,className:v.sectionTitle,children:`Клавиши и направление навигации`}),(0,E.jsxs)(`p`,{className:v.bodyText,children:[(0,E.jsxs)(`code`,{children:[`getComboboxKeyAction(key, `,`{ open, searchable?, openOnEnter? }`,`)`]}),` определяет действие Combobox: open, close, select или navigate. Результат содержит preventDefault, но не вызывает его. Escape закрывает открытый список, Tab закрывает без отмены перехода фокуса, Enter открывает или выбирает. В поисковом режиме Space и Home/End остаются текстовому вводу; в непоисковом Space активирует, Home/End навигируют. По умолчанию searchable и openOnEnter — true; openOnEnter: false оставляет Enter закрытого поля форме. Проверки disabled, отмены события и IME, выполнение действия и фокус остаются вашему адаптеру.`]}),(0,E.jsxs)(`p`,{className:v.bodyText,children:[(0,E.jsx)(`code`,{children:`getNavigationDirection(key, options)`}),` превращает строку клавиши в previous, next, first или last. Посторонняя клавиша возвращает undefined. По умолчанию используются стрелки вверх/вниз и Home/End; горизонтальная ориентация использует стрелки влево/вправо.`]}),(0,E.jsx)(a,{language:`ts`,copyLabels:V,code:`import { getNavigationDirection, getNextEnabledValue } from '@dreadnought/core';
const items = [{ value: 'copy' }, { value: 'save' }];
const direction = getNavigationDirection('ArrowRight', { orientation: 'horizontal' });
const next = direction === undefined
  ? undefined
  : getNextEnabledValue(items, 'copy', direction); // save`}),(0,E.jsx)(`p`,{className:v.footnote,children:`Для поискового поля передайте homeEnd: false: Home/End продолжат управлять текстовым курсором. События, их отмена, модификаторы, IME, RTL и перенос фокуса остаются в вашем адаптере. Tabs, Menu и Select уже используют это правило, сохраняя своё поведение и публичные пропсы.`})]}),(0,E.jsxs)(`section`,{"data-knowledge":!0,className:v.section,"aria-labelledby":`core-stepped-value`,children:[(0,E.jsx)(`h2`,{id:`core-stepped-value`,className:v.sectionTitle,children:`Числовое значение с шагом и границами`}),(0,E.jsxs)(`p`,{className:v.bodyText,children:[(0,E.jsxs)(`code`,{children:[`getSteppedValue(value, `,`{ min, max, step? }`,`)`]}),` выбирает ближайшую точку сетки от min, не выходя за max. Step по умолчанию 1; при равном расстоянии выбирается большая точка. Если max не кратен шагу от min, верхняя доступная точка будет ниже max.`]}),(0,E.jsx)(a,{language:`ts`,copyLabels:V,code:`import { getSteppedValue } from '@dreadnought/core';
const grid = { min: 1, max: 6, step: 2 };
const value = getSteppedValue(4, grid);
const next = getSteppedValue(value + grid.step, grid);
const last = getSteppedValue(grid.max, grid);`}),(0,E.jsx)(`p`,{className:v.footnote,children:`Все входы должны быть конечными числами; min ≤ max, step > 0. Нечисловой или бесконечный вход вызывает TypeError, неверная сетка — RangeError. Функция нормализует переданного кандидата, а не обрабатывает события. Координаты, клавиатура, disabled, ARIA, форма и хранение состояния остаются вашему адаптеру. Это number, не денежная модель с произвольной точностью.`})]}),(0,E.jsxs)(`section`,{"data-knowledge":!0,className:v.section,"aria-labelledby":`core-radar`,children:[(0,E.jsx)(`h2`,{id:`core-radar`,className:v.sectionTitle,children:`Модель Radar без отрисовки`}),(0,E.jsxs)(`p`,{className:v.bodyText,children:[(0,E.jsxs)(`code`,{children:[`buildRadarLayout(`,`{ metrics, series, radius }`,`)`]}),` вычисляет оси и точки серий. Каждому показателю задайте ID, подпись и диапазон domain; значения серии связываются с ID. Это доменная модель core, не готовый RadarChart.`]}),(0,E.jsx)(a,{language:`ts`,copyLabels:V,code:`import { buildRadarLayout } from '@dreadnought/core';
const layout = buildRadarLayout({ radius: 100, metrics: ['quality', 'coverage', 'latency'].map(id => ({ id, label: id, domain: [0, 100] as const })), series: [{ id: 'a', label: 'A', values: { quality: 80, coverage: 70, latency: 60 } }] });
const points = layout.seriesPoints[0].points.map(point => [point.x, point.y]);`}),(0,E.jsx)(`p`,{className:v.footnote,children:`Минимум три показателя. Оси идут по часовой стрелке от верха, в порядке metrics; angle — в радианах. Центр (0,0), x вправо, y вниз. Нормализация от 0 до 1; reverse разворачивает шкалу. ID непустые и уникальные отдельно у показателей и серий; пустые подписи и series допустимы. Domain содержит два конечных числа min < max, radius конечный и > 0. Каждое значение должно быть собственным конечным числом внутри domain; лишние ключи игнорируются. Пропущенные значения не заменяются нулём и не обрезаются. TypeError означает неверную структуру, тип или отсутствующее/неконечное значение; RangeError — неверные границы, мало осей, повтор ID или выход за domain. Вход не меняется. SVG, размеры контейнера, подписи, стили и доступность обеспечивает адаптер.`})]}),(0,E.jsxs)(`section`,{"data-knowledge":!0,className:v.section,"aria-labelledby":`core-typeahead`,children:[(0,E.jsx)(`h2`,{id:`core-typeahead`,className:v.sectionTitle,children:`Переход по набранным буквам`}),(0,E.jsxs)(`p`,{className:v.bodyText,children:[(0,E.jsx)(`code`,{children:`getTypeaheadValue(items, currentValue, query, options)`}),` возвращает ключ доступного пункта по началу названия. Передайте пункты со строковыми value и text. Отключённые пункты пропускаются; регистр и пробелы по краям не учитываются. Пустой запрос или отсутствие совпадения возвращает undefined.`]}),(0,E.jsx)(a,{language:`ts`,copyLabels:V,code:`import { getTypeaheadValue } from '@dreadnought/core';
const items = [
  { value: 'news', text: 'Новости' },
  { value: 'settings', text: 'Настройки' },
];
const next = getTypeaheadValue(items, 'news', 'на'); // settings
const refined = getTypeaheadValue(items, 'settings', 'наст', { includeCurrent: true });`}),(0,E.jsxs)(`p`,{className:v.footnote,children:[`По умолчанию поиск начинается после текущего пункта и идёт по кругу; includeCurrent начинает с текущего пункта при уточнении запроса. Ядро не хранит набранный текст и не переносит фокус. Готовый `,(0,E.jsx)(`a`,{href:`/Dreadnought/components/menu/`,children:`Menu`}),` уже связывает поиск с клавиатурой: повтор одной буквы перебирает совпадения, пауза больше 500 мс сбрасывает запрос. Само действие не запускается.`]})]}),(0,E.jsxs)(`section`,{"data-knowledge":!0,className:v.section,"aria-labelledby":`core-selection`,children:[(0,E.jsx)(`h2`,{id:`core-selection`,className:v.sectionTitle,children:`Своя разметка выбора`}),(0,E.jsxs)(`p`,{className:v.bodyText,children:[(0,E.jsx)(`code`,{children:`getSelectionValue(current, action, options)`}),` возвращает новое значение без изменения исходного. Строка, число или null означают одиночный выбор, массив — множественный. Действия: select, deselect, toggle и clear.`]}),(0,E.jsx)(q,{}),(0,E.jsx)(`div`,{className:v.startExamples,children:(0,E.jsx)(a,{code:K,language:`tsx`,copyLabels:V})}),(0,E.jsxs)(`p`,{className:v.footnote,children:[(0,E.jsx)(`code`,{children:`disabled`}),` блокирует изменение целиком, `,(0,E.jsx)(`code`,{children:`disabledValues`}),` запрещает менять указанные пункты и сохраняет их при clear, `,(0,E.jsx)(`code`,{children:`required`}),` не позволяет снять последний выбранный пункт. Пустое начальное значение допустимо: функция не выбирает за пользователя. Семантику, клавиатуру, фокус и хранение состояния обеспечивает ваш компонент.`]})]}),(0,E.jsxs)(`section`,{"data-knowledge":!0,className:v.section,"aria-labelledby":`core-disclosure`,children:[(0,E.jsx)(`h2`,{id:`core-disclosure`,className:v.sectionTitle,children:`Своя раскрывающаяся секция`}),(0,E.jsxs)(`p`,{className:v.bodyText,children:[(0,E.jsx)(`code`,{children:`getDisclosureState`}),` связывает кнопку и панель через ARIA и hidden. `,(0,E.jsx)(`code`,{children:`getDisclosureOpen`}),` вычисляет open, close или toggle; disabled блокирует запрос, но не закрывает уже открытую секцию. Внешний владелец может изменить open независимо от disabled.`]}),(0,E.jsx)(D,{}),(0,E.jsx)(`div`,{className:v.startExamples,children:(0,E.jsx)(a,{code:O,language:`tsx`,copyLabels:V})}),(0,E.jsx)(`p`,{className:v.footnote,children:`ID задаёт владелец: непустые, разные, без ASCII-пробелов и уникальные на странице. В React useId подходит для нескольких экземпляров. Хранение состояния, отмена клика, DOM и фокус остаются в компоненте. Нативная кнопка сама поддерживает Enter/Space; при закрытии возвращаем фокус только из панели, не перехватывая внешний. Отключённую кнопку не включаем ради фокуса. Содержимое остаётся mounted. Это раскрытие секции, не готовый popup.`})]}),(0,E.jsxs)(`section`,{"data-knowledge":!0,className:v.section,"aria-labelledby":`core-markdown`,children:[(0,E.jsx)(`h2`,{id:`core-markdown`,className:v.sectionTitle,children:`Команды Markdown без редактора`}),(0,E.jsxs)(`p`,{className:v.bodyText,children:[(0,E.jsx)(`code`,{children:`applyMarkdownCommand(document, command)`}),` возвращает новый текст и выделение. Индексы start/end — полуоткрытый диапазон UTF-16, как у текстового поля. Исходный документ не меняется.`]}),(0,E.jsx)(a,{language:`ts`,copyLabels:V,code:`import { applyMarkdownCommand } from '@dreadnought/core';
const document = { text: 'hello', selection: { start: 0, end: 5 } };
const result = applyMarkdownCommand(document, { type: 'bold' });`}),(0,E.jsx)(`p`,{className:v.bodyText,children:`Доступны bold, italic, strikethrough, inlineCode, codeBlock, comment, link, image, heading, quote, list, horizontalRule, table, indent, outdent, newLine, duplicateLines и moveLines. Для heading задайте level от 1 до 6; для list — style unordered, ordered или task; для moveLines — direction previous или next. Indent/outdent принимают size от 1 до 16, по умолчанию 2.`}),(0,E.jsx)(`p`,{className:v.footnote,children:`Команды сохраняют LF/CRLF и работают без DOM и React. История undo, клавиатура, фокус, восстановление выделения и отображение Markdown остаются адаптеру. Это не полный Markdown-парсер и не санитайзер ссылок: безопасное отображение контента должен обеспечивать рендерер.`})]}),(0,E.jsxs)(`section`,{"data-knowledge":!0,className:v.section,"aria-labelledby":`markdown-editor-adapter`,children:[(0,E.jsx)(`h2`,{id:`markdown-editor-adapter`,className:v.sectionTitle,children:`React-адаптер Markdown`}),(0,E.jsxs)(`p`,{className:v.bodyText,children:[(0,E.jsx)(`code`,{children:`MarkdownEditorAdapter`}),` связывает команды core с textarea без стилей. Свою панель можно передать через renderToolbar; для собственной разметки используйте useMarkdownEditor из `,(0,E.jsx)(`code`,{children:`@dreadnought/react/logic`}),`.`]}),(0,E.jsx)(a,{language:`tsx`,copyLabels:V,code:`import { MarkdownEditorAdapter } from '@dreadnought/react/unstyled';
export function Editor() {
  return <MarkdownEditorAdapter aria-label="Markdown" defaultValue="hello"
    renderToolbar={({ execute, disabled, readOnly }) =>
      <button type="button" disabled={disabled || readOnly}
        onClick={() => execute({ type: 'bold' })}>Bold</button>} />;
}`}),(0,E.jsx)(`p`,{className:v.footnote,children:`onValueChange получает строки после ввода, команд и undo/redo; onChange вызывается только для реального ввода. В controlled-режиме синхронно обновляйте value для восстановления курсора и истории. CRLF/CR нормализуются в LF. Tab и Shift+Enter остаются нативными. История использует getHistoryState из core; undo/redo и режимы edit/live/preview доступны через controls. Во втором слое отображение передайте через renderPreview с MarkdownPreviewAdapter; третий слой подключает его оформление автоматически.`})]}),(0,E.jsxs)(`section`,{id:`collection-reorder`,"data-knowledge":!0,className:v.section,"aria-labelledby":`collection-reorder-heading`,children:[(0,E.jsx)(`h2`,{id:`collection-reorder-heading`,className:v.sectionTitle,children:`Перенос между коллекциями`}),(0,E.jsx)(`p`,{className:v.bodyText,children:`Перетащите кнопку в соседний список или используйте Enter, стрелки и Enter ещё раз. Escape отменяет операцию. Пустой список тоже принимает элементы. Переключатель отказа показывает controlled-поведение: хук только запрашивает новый порядок; приложение решает, применять ли его.`}),(0,E.jsx)(M,{}),(0,E.jsx)(a,{code:N,language:`tsx`,copyLabels:V}),(0,E.jsx)(`p`,{className:v.footnote,children:`useCollectionReorder использует getCollectionMove из core. Рендерите instructionsProps и statusProps, передавайте все refs и handlers. Контейнеры должны быть вертикальными, непересекающимися и находиться в одном document; все строки должны быть смонтированы. Виртуализированный drag пока не поддерживается. Изменение identity collections во время операции отменяет её. Автоскролл действует на зарегистрированный контейнер у его вертикальных краёв; для touch перетаскивайте кнопку, остальные области списка сохраняют обычную прокрутку.`})]}),(0,E.jsxs)(`section`,{id:`inline-editing`,"data-knowledge":!0,className:v.section,"aria-labelledby":`inline-editing-heading`,children:[(0,E.jsx)(`h2`,{id:`inline-editing-heading`,className:v.sectionTitle,children:`Редактирование на месте`}),(0,E.jsx)(`p`,{className:v.bodyText,children:`useInlineEdit объединяет getDraftTransition из core с проверкой, отменой и фокусом. Значение остаётся у приложения; хук хранит только черновик. Подключите rootProps, previewProps и editorProps к своим элементам, а confirmProps и cancelProps — к кнопкам. Ввод передавайте через setDraft, ошибки выводите с errorProps.`}),(0,E.jsx)(`h3`,{id:`inline-edit-text`,className:v.subheading,children:`Название в ячейке таблицы`}),(0,E.jsx)(`p`,{className:v.bodyText,children:`Нажмите название и измените его. Enter сохраняет, Escape отменяет; пустое название и admin не проходят проверку. Кнопка внешнего изменения показывает, как устаревший черновик отменяется при обновлении данных.`}),(0,E.jsx)(I,{}),(0,E.jsx)(a,{code:L,language:`tsx`,copyLabels:V}),(0,E.jsx)(`h3`,{id:`inline-edit-select`,className:v.subheading,children:`Выбор исполнителя`}),(0,E.jsx)(`p`,{className:v.bodyText,children:`Выбор в Select меняет только черновик. Enter в раскрытом списке выбирает пункт; кнопка «Подтвердить» сохраняет его. Первый Escape закрывает список, следующий отменяет редактирование. Уход фокуса в popup или за пределы редактора ничего не сохраняет.`}),(0,E.jsx)(z,{}),(0,E.jsx)(a,{code:B,language:`tsx`,copyLabels:V}),(0,E.jsx)(`p`,{className:v.footnote,children:`value и draft имеют один тип; объектные значения обновляйте неизменяемо и при необходимости задавайте isEqual. Внешнее изменение value отменяет черновик. onValueChange сообщает валидированный запрос — владелец может его отклонить. confirm() возвращает true после успешной проверки, а не подтверждает принятие владельцем. Непрошедшая или отклонённая проверка оставляет редактор открытым; новый ввод, отмена, отключение и unmount обезвреживают старые async-ответы через AbortSignal и проверку актуальности запроса.`}),(0,E.jsx)(`p`,{className:v.footnote,children:`Клавиши обрабатываются на root после дочернего поля: не переносите обработчик на input. IME, модификаторы и preventDefault сохраняются. Shift+Enter не подтверждает. После завершения фокус возвращается к кнопке просмотра, если пользователь не перевёл его наружу. Правила валидации применяются к снимку черновика на момент confirm; сохранение на сервер и состояние ошибки сохранения принадлежат приложению.`})]})]})}function Y(){return(0,E.jsx)(n,{section:`custom-components`,children:(0,E.jsx)(J,{})})}export{J as CustomComponentsGuide,Y as CustomComponentsPage};