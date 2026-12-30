import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.Bl6v3xK0.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{i as a}from"./menuPresentation.C8N_NPik.js";import{n as o,t as s}from"./tooltipPresentation.Bh0KhT_I.js";import{n as c,t as l}from"./Button.CgnZ9k1z.js";import{a as u,i as d}from"./Table.C_x5tq-3.js";import{t as f}from"./attachRef.DRks0zaF.js";import{n as p,t as m}from"./markPresentation.BobPqNwD.js";import{t as h}from"./chartNativeProps.D9OhZKAN.js";import{n as g,t as _}from"./useChartPage.C5WlHWfY.js";var v=e=>typeof e==`string`&&!!e.trim();function y({nodes:e,links:t,width:n,height:r,nodeWidth:i=16,nodeGap:a=24}){if(!Array.isArray(e)||!Array.isArray(t))throw TypeError(`Sankey nodes and links must be arrays`);if(e.length>200||t.length>1e3)throw RangeError(`Sankey supports up to 200 nodes and 1000 links; aggregate larger graphs`);for(let e of[i,a,n??640,r??320])if(!Number.isFinite(e)||e<=0)throw RangeError(`Sankey dimensions and gaps must be finite and positive`);let o=new Map,s=[];for(let t of e){if(!t||!v(t.id)||!v(t.label)||o.has(t.id))throw TypeError(`Sankey nodes require unique nonempty IDs and labels`);let e={id:t.id,label:t.label,kind:`node`,index:s.length,incoming:0,outgoing:0,value:0,layer:0,x:0,y:0,width:i,height:0};s.push(e),o.set(e.id,e)}let c=new Set,l=s.map(()=>[]),u=s.map(()=>0),d=[];for(let e of t){if(!e||!v(e.id)||c.has(e.id))throw TypeError(`Sankey links require unique nonempty IDs`);let t=o.get(e.source),n=o.get(e.target);if(!t||!n)throw TypeError(`Sankey link endpoints must reference existing nodes`);if(!Number.isFinite(e.value)||e.value<=0)throw RangeError(`Sankey link values must be finite and positive`);if(c.add(e.id),t.outgoing+=e.value,n.incoming+=e.value,!Number.isFinite(t.outgoing)||!Number.isFinite(n.incoming))throw RangeError(`Sankey flow sum exceeds finite numbers`);l[t.index].push(n.index),u[n.index]++,d.push({id:e.id,source:e.source,target:e.target,value:e.value})}let f=s.filter(e=>u[e.index]===0);for(let e=0;e<f.length;e++){let t=f[e];for(let e of l[t.index])s[e].layer=Math.max(s[e].layer,t.layer+1),--u[e]===0&&f.push(s[e])}if(f.length!==s.length)throw RangeError(`Sankey does not support cycles`);let p=Math.max(0,...s.map(e=>e.layer)),m=Array.from({length:p+1},()=>[]);for(let e of s)!l[e.index].length&&e.incoming>0&&(e.layer=p),e.value=Math.max(e.incoming,e.outgoing),m[e.layer].push(e);let h=n??Math.max(640,280+i+p*Math.max(320,i+24)),g=r??Math.max(320,...m.map(e=>e.length*24+Math.max(0,e.length-1)*a));if(!Number.isFinite(h)||!Number.isFinite(g))throw RangeError(`Sankey automatic dimensions exceed finite numbers`);if(h<280+i+p*(i+24))throw RangeError(`Sankey width is too small for its layers and labels`);let _=Math.max(0,...s.map(e=>e.value)),y=g;for(let e of m){let t=g-Math.max(0,e.length-1)*a;if(t<=0)throw RangeError(`Sankey height is too small for node gaps`);let n=_?e.reduce((e,t)=>e+t.value/_,0):0;n>0&&(y=Math.min(y,t/n))}for(let e of m){for(let t of e)t.height=_?t.value/_*y:0;let t=(g-(e.reduce((e,t)=>e+t.height,0)+Math.max(0,e.length-1)*a))/2;for(let n of e)n.x=p?140+n.layer/p*(h-280-i):(h-i)/2,n.y=t,t+=n.height+a}let b=s.map(()=>0),x=s.map(()=>0);return{nodes:s,links:d.map(e=>{let t=o.get(e.source),n=o.get(e.target),r=e.value/_*y,a={...e,kind:`link`,sourceLabel:t.label,targetLabel:n.label,sourceIndex:t.index,sourceX:t.x+i,targetX:n.x,sourceY:t.y+b[t.index]+r/2,targetY:n.y+x[n.index]+r/2,width:r};return b[t.index]+=r,x[n.index]+=r,a}),width:h,height:g}}var b=e(t(),1),x=(0,b.createContext)(null);function S(){let e=(0,b.useContext)(x);if(!e)throw Error(`Sankey parts must be rendered inside Sankey`);return e}function C(){return S()}var w=i(),T={source:`Откуда`,target:`Куда`,value:`Значение`,incoming:`Входящие`,outgoing:`Исходящие`,empty:`Нет данных`,dataTable:`Данные`};function E(e){return e.kind===`node`?e.label:`${e.sourceLabel} → ${e.targetLabel}`}function ee({item:e,labels:t,formatValue:n,slotProps:r}){let i=e.kind===`node`?[[t.incoming,n(e.incoming)],[t.outgoing,n(e.outgoing)],[t.value,n(e.value)]]:[[t.source,e.sourceLabel],[t.target,e.targetLabel],[t.value,n(e.value)]];return(0,w.jsxs)(`div`,{"data-ui":`sankey-tooltip-content`,"data-color":(e.kind===`node`?e.index:e.sourceIndex)%6,children:[(0,w.jsxs)(`span`,{children:[(0,w.jsx)(p,{...h(r.tooltipMark),shape:`circle`}),E(e)]}),(0,w.jsx)(`table`,{...h(r.tooltipTable,[`role`,`hidden`,`aria-hidden`]),children:(0,w.jsx)(`tbody`,{children:i.map(([e,t],n)=>(0,w.jsxs)(`tr`,{children:[(0,w.jsx)(`th`,{scope:`row`,children:e}),(0,w.jsx)(`td`,{children:t})]},n))})})]})}function D({links:e,label:t,labels:n,formatValue:r,slotProps:i}){return(0,w.jsx)(`div`,{...h(i.tableContainer),onFocusCapture:e=>{i.tableContainer?.onFocusCapture?.(e),e.defaultPrevented||e.target.scrollIntoView?.({block:`nearest`,inline:`nearest`})},children:(0,w.jsxs)(u,{...h(i.table,[`role`,`hidden`,`aria-hidden`]),children:[(0,w.jsxs)(`caption`,{children:[t,`: `,n.dataTable]}),(0,w.jsx)(u.Head,{children:(0,w.jsx)(u.Row,{children:[n.source,n.target,n.value].map((e,t)=>(0,w.jsx)(u.HeaderCell,{scope:`col`,children:e},t))})}),(0,w.jsx)(u.Body,{children:e.map(e=>(0,w.jsxs)(u.Row,{children:[(0,w.jsx)(u.HeaderCell,{scope:`row`,children:e.sourceLabel}),(0,w.jsx)(u.Cell,{children:e.targetLabel}),(0,w.jsx)(u.Cell,{children:r(e.value)})]},e.id))})]})})}function O({drawing:e,item:t,itemKey:n,connected:r,layoutWidth:i,tabIndex:a,statistics:s,elements:c,tooltip:l,activate:u,focus:d,navigate:p}){let{slotProps:m,formatValue:g}=s,_=h(m.item?.(t),[`hidden`,`aria-hidden`,`aria-labelledby`]),v=t.kind===`node`,y=v?t.x:t.sourceX,b=v?t.y:Math.min(t.sourceY,t.targetY)-t.width/2,x=v?t.width:t.targetX-t.sourceX,S=v?Math.max(2,t.height):Math.abs(t.targetY-t.sourceY)+t.width,C=v?``:[`M0,${t.sourceY-b}`,`C${x/2},${t.sourceY-b}`,`${x/2},${t.targetY-b} ${x},${t.targetY-b}`].join(` `),T=(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`svg`,{width:`100%`,height:`100%`,"aria-hidden":`true`,style:{display:`block`,overflow:`visible`},children:v?(0,w.jsx)(`rect`,{width:x,height:S,fill:`currentColor`,style:{pointerEvents:`all`}}):(0,w.jsx)(`path`,{d:C,fill:`none`,stroke:`currentColor`,strokeWidth:t.width,style:{pointerEvents:`stroke`}})}),v&&(0,w.jsxs)(`span`,{"data-ui":`sankey-node-label`,"data-side":t.x>i-200?`left`:`right`,style:{position:`absolute`,top:`50%`,transform:`translateY(-50%)`,width:124,pointerEvents:`auto`,...t.x>i-200?{right:`calc(100% + 8px)`}:{left:`calc(100% + 8px)`}},children:[(0,w.jsx)(`span`,{children:t.label}),` `,(0,w.jsx)(`strong`,{children:g(t.value)})]})]});return(0,w.jsx)(o,{...l,children:i=>(0,w.jsx)(`span`,{..._,...i,role:`img`,tabIndex:a,"aria-label":`${E(t)}: ${g(t.value)}`,"data-ui":`sankey-item`,"data-kind":t.kind,"data-connected":r||void 0,"data-color":(v?t.index:t.sourceIndex)%6,style:{..._.style,position:`absolute`,left:y,top:b,width:x,height:S,zIndex:+!!v,pointerEvents:`none`},ref:e=>{if(i.ref(e),e)return c.current.set(n,e),f(e,_.ref,()=>{i.ref(null),c.current.delete(n)})},onClick:e=>{_.onClick?.(e),e.defaultPrevented||e.currentTarget.focus()},onPointerEnter:e=>{_.onPointerEnter?.(e),e.defaultPrevented||(u(),i.onPointerEnter?.(e))},onPointerLeave:e=>{_.onPointerLeave?.(e),e.defaultPrevented||i.onPointerLeave?.(e)},onFocus:e=>{_.onFocus?.(e),!e.defaultPrevented&&(u(),d(),e.currentTarget.scrollIntoView?.({block:`nearest`,inline:`nearest`}),e.currentTarget.querySelector(`[data-ui="sankey-node-label"]`)?.scrollIntoView?.({block:`nearest`,inline:`nearest`}),i.onFocus?.(e))},onBlur:e=>{_.onBlur?.(e),e.defaultPrevented||i.onBlur?.(e)},onKeyDown:e=>{_.onKeyDown?.(e),!(e.defaultPrevented||e.nativeEvent.isComposing)&&(i.onKeyDown?.(e),!e.defaultPrevented&&p(e.key)&&e.preventDefault())},children:e?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`span`,{inert:!0,"aria-hidden":`true`,"data-ui":`sankey-item-drawing`,style:{position:`absolute`,inset:0,pointerEvents:`none`},children:e({width:x,height:S,path:C,defaultContent:T})}),(0,w.jsx)(`span`,{"aria-hidden":`true`,"data-ui":`sankey-item-hit`,style:{position:`absolute`,inset:0,opacity:0,pointerEvents:`none`},children:T})]}):T})})}function k(e,t){let n=new Set;if(!t)return n;let r=e.links.find(e=>`link:`+e.id===t),i=e.nodes.find(e=>`node:`+e.id===t);if(!r&&!i)return n;n.add(t);for(let t of[!0,!1]){let a=i?i.id:t?r.target:r.source,o=new Map;for(let n of e.links){let e=t?n.source:n.target,r=o.get(e)??[];r.push(n),o.set(e,r)}let s=new Set([a]);for(let e of s){n.add(`node:`+e);for(let r of o.get(e)??[])n.add(`link:`+r.id),s.add(t?r.target:r.source)}}return n}function A({layout:e,children:t,tooltipContent:n,...r}){let{slotProps:i}=r,[o,s]=(0,b.useState)(),[c,l]=(0,b.useState)(null),u=(0,b.useRef)(null),d=(0,b.useRef)(new Map),f=k(e,c),p=[...e.nodes,...e.links],m=p.map(e=>({value:`${e.kind}:${e.id}`})),g=m.some(e=>e.value===o)?o:m[0]?.value;return(0,w.jsx)(`div`,{...h(i.plot),"data-ui":`sankey-scroll`,children:(0,w.jsx)(`div`,{style:{position:`relative`,width:e.width,height:e.height,margin:`8px auto`},children:p.map(o=>{let p=`${o.kind}:${o.id}`,_={item:o,active:c===p,labels:r.labels,formatValue:r.formatValue},v=(0,w.jsx)(ee,{item:o,...r}),y=n?n({..._,defaultContent:v}):v,b=y!=null&&y!==!1;return(0,w.jsx)(O,{item:o,drawing:t&&(e=>t({..._,active:_.active&&b,...e})),itemKey:p,connected:f.has(p),layoutWidth:e.width,tabIndex:p===g?0:-1,statistics:r,elements:d,activate:()=>{u.current=p},focus:()=>s(p),navigate:e=>{let t=a(m,p,e,{orientation:`horizontal`,loop:!1});return t!==void 0&&(d.current.get(t)?.focus(),!0)},tooltip:{...h(i.tooltip,[`ref`]),content:y,open:c===p&&b,onOpenChange:e=>{e&&u.current!==p||l(t=>e?p:t===p?null:t)}}},p)})})})}function j(e){let t=S();return t.layout.nodes.length?(0,w.jsx)(A,{...t,...e},t.plotKey):null}function M(){let{page:e,...t}=S();return(0,w.jsx)(D,{...t,links:e.rows})}function N(){let{page:e,slotProps:t}=S();return(0,w.jsx)(_,{...e,slotProps:t})}function P(){let{layout:e,labels:t}=S();return e.nodes.length?null:(0,w.jsx)(`p`,{children:t.empty})}function te({nodes:e,links:t,label:n,description:r,nodeGap:i,formatValue:a=String,pageSize:o=20,labels:s={},slotProps:c={},children:l,...u}){let d=(0,b.useMemo)(()=>y({nodes:e,links:t,nodeGap:i}),[e,t,i]),[f,p]=(0,b.useState)({layout:d,revision:0}),m=f.layout===d?f.revision:f.revision+1;f.layout!==d&&p({layout:d,revision:m});let _={...T,...s};if([n,...Object.values(_)].some(e=>typeof e!=`string`||!e.trim()))throw TypeError(`Sankey labels must be nonempty strings`);if(typeof a!=`function`)throw TypeError(`Sankey formatValue must be a function`);if(r!==void 0&&typeof r!=`string`)throw TypeError(`Sankey description must be a string`);let v=(0,b.useId)(),S={layout:d,page:g(d.links,o),label:n,labels:_,formatValue:a,slotProps:c,plotKey:String(m)};return(0,w.jsxs)(`figure`,{...h(u,[`role`]),"data-ui":`sankey`,"aria-labelledby":`${v}-label`,"aria-describedby":r===void 0?void 0:`${v}-description`,children:[(0,w.jsx)(`figcaption`,{id:`${v}-label`,children:n}),r!==void 0&&(0,w.jsx)(`p`,{id:`${v}-description`,children:r}),(0,w.jsx)(x.Provider,{value:S,children:l===void 0?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(j,{}),(0,w.jsx)(P,{}),(0,w.jsx)(M,{}),(0,w.jsx)(N,{})]}):l})]})}var F=Object.assign(te,{Plot:j,Table:M,Pagination:N,Empty:P}),I={root:`_root_1q11r_3`,tooltip:`_tooltip_1q11r_35`,plot:`_plot_1q11r_81`,item:`_item_1q11r_95`,tooltipTable:`_tooltipTable_1q11r_195`,mark:`_mark_1q11r_219`,tableContainer:`_tableContainer_1q11r_225`,table:`_table_1q11r_225`,pagination:`_pagination_1q11r_269`,pageInput:`_pageInput_1q11r_281`},L=(...e)=>e.filter(Boolean).join(` `);function R({className:e,slotProps:t={},...n}){return(0,w.jsx)(F,{...n,className:L(I.root,e),slotProps:{...t,plot:{...t.plot,className:L(I.plot,t.plot?.className)},item:e=>{let n=t.item?.(e);return{...n,className:L(I.item,n?.className)}},tooltip:{...t.tooltip,className:L(s.root,I.tooltip,t.tooltip?.className)},tooltipTable:{...t.tooltipTable,className:L(I.tooltipTable,t.tooltipTable?.className)},tooltipMark:{...t.tooltipMark,className:L(m.root,I.mark,t.tooltipMark?.className)},tableContainer:{...t.tableContainer,className:L(I.tableContainer,t.tableContainer?.className)},table:{...t.table,className:L(`dreadnought-text-table`,d.root,I.table,t.table?.className)},pagination:{...t.pagination,className:L(I.pagination,t.pagination?.className)},paginationButton:{...t.paginationButton,className:L(c.root,c.variants.secondary,c.sizes.compact,t.paginationButton?.className)},pageInput:{...t.pageInput,className:L(I.pageInput,t.pageInput?.className)}}})}var z=Object.assign(R,{Plot:F.Plot,Table:F.Table,Pagination:F.Pagination,Empty:F.Empty}),B=[{id:`search`,label:`Поиск`},{id:`email`,label:`Рассылка`},{id:`site`,label:`Сайт`},{id:`order`,label:`Заказ`},{id:`exit`,label:`Без заказа`}],V=[{id:`search-site`,source:`search`,target:`site`,value:70},{id:`email-site`,source:`email`,target:`site`,value:30},{id:`site-order`,source:`site`,target:`order`,value:60},{id:`site-exit`,source:`site`,target:`exit`,value:40}];function H(){return(0,w.jsx)(z,{label:`От источника к результату`,description:`100 посетителей: 70 из поиска и 30 из рассылки. 60 сделали заказ.`,nodes:B,links:V,formatValue:e=>`${e} чел.`})}var U=`import { Sankey } from '@dreadnought/ui/react';\r
\r
const nodes = [\r
  { id: 'search', label: 'Поиск' },\r
  { id: 'email', label: 'Рассылка' },\r
  { id: 'site', label: 'Сайт' },\r
  { id: 'order', label: 'Заказ' },\r
  { id: 'exit', label: 'Без заказа' },\r
];\r
const links = [\r
  { id: 'search-site', source: 'search', target: 'site', value: 70 },\r
  { id: 'email-site', source: 'email', target: 'site', value: 30 },\r
  { id: 'site-order', source: 'site', target: 'order', value: 60 },\r
  { id: 'site-exit', source: 'site', target: 'exit', value: 40 },\r
];\r
export function SankeyBasicDemo() {\r
  return (\r
    <Sankey\r
      label="От источника к результату"\r
      description="100 посетителей: 70 из поиска и 30 из рассылки. 60 сделали заказ."\r
      nodes={nodes}\r
      links={links}\r
      formatValue={(value) => \`\${value} чел.\`}\r
    />\r
  );\r
}\r
`,W=[{id:`income`,label:`Поступления`},{id:`account`,label:`Счёт`},{id:`rent`,label:`Аренда`},{id:`salary`,label:`Зарплаты`}],G=[{id:`in`,source:`income`,target:`account`,value:100},{id:`rent`,source:`account`,target:`rent`,value:25},{id:`salary`,source:`account`,target:`salary`,value:50}];function K(){return(0,w.jsx)(z,{label:`Распределение поступлений`,description:`На счёт пришло 100 тыс. ₽, ушло 75 тыс. ₽. Остаток 25 тыс. ₽ не является отдельным потоком.`,nodes:W,links:G,formatValue:e=>`${e} тыс. ₽`})}var q=`import { Sankey } from '@dreadnought/ui/react';\r
\r
const nodes = [\r
  { id: 'income', label: 'Поступления' },\r
  { id: 'account', label: 'Счёт' },\r
  { id: 'rent', label: 'Аренда' },\r
  { id: 'salary', label: 'Зарплаты' },\r
];\r
const links = [\r
  { id: 'in', source: 'income', target: 'account', value: 100 },\r
  { id: 'rent', source: 'account', target: 'rent', value: 25 },\r
  { id: 'salary', source: 'account', target: 'salary', value: 50 },\r
];\r
export function SankeyBalanceDemo() {\r
  return (\r
    <Sankey\r
      label="Распределение поступлений"\r
      description="На счёт пришло 100 тыс. ₽, ушло 75 тыс. ₽. Остаток 25 тыс. ₽ не является отдельным потоком."\r
      nodes={nodes}\r
      links={links}\r
      formatValue={(value) => \`\${value} тыс. ₽\`}\r
    />\r
  );\r
}\r
`,J=[{id:`new`,label:`Новый раздел`}],Y=[];function X(){let[e,t]=(0,b.useState)(!1);return(0,w.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,w.jsx)(l,{onClick:()=>t(e=>!e),children:e?`Показать раздел`:`Очистить данные`}),(0,w.jsx)(z,{label:`Раздел без переходов`,nodes:e?[]:J,links:Y})]})}var Z=`import { useState } from 'react';\r
import { Button, Sankey } from '@dreadnought/ui/react';\r
\r
const nodes = [{ id: 'new', label: 'Новый раздел' }];\r
const links = [] as const;\r
export function SankeyStatesDemo() {\r
  const [empty, setEmpty] = useState(false);\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <Button onClick={() => setEmpty((value) => !value)}>\r
        {empty ? 'Показать раздел' : 'Очистить данные'}\r
      </Button>\r
      <Sankey label="Раздел без переходов" nodes={empty ? [] : nodes} links={links} />\r
    </div>\r
  );\r
}\r
`,Q=Array.from({length:12},(e,t)=>({id:`team-${t}`,label:`Команда ${t+1}`})),ne=[{id:`budget`,label:`Общий бюджет`},...Q],re=Q.map((e,t)=>({id:e.id,source:`budget`,target:e.id,value:10+t*5}));function ie(){return(0,w.jsx)(z,{label:`Бюджет команд`,nodes:ne,links:re,pageSize:4,description:`12 связей на диаграмме, по четыре строки в таблице. Переключение страницы не меняет потоки.`})}var ae=`import { Sankey } from '@dreadnought/ui/react';\r
\r
const teams = Array.from({ length: 12 }, (_, index) => ({\r
  id: \`team-\${index}\`,\r
  label: \`Команда \${index + 1}\`,\r
}));\r
const nodes = [{ id: 'budget', label: 'Общий бюджет' }, ...teams];\r
const links = teams.map((team, index) => ({\r
  id: team.id,\r
  source: 'budget',\r
  target: team.id,\r
  value: 10 + index * 5,\r
}));\r
export function SankeyManyDemo() {\r
  return (\r
    <Sankey\r
      label="Бюджет команд"\r
      nodes={nodes}\r
      links={links}\r
      pageSize={4}\r
      description="12 связей на диаграмме, по четыре строки в таблице. Переключение страницы не меняет потоки."\r
    />\r
  );\r
}\r
`,oe=[{id:`site`,label:`Сайт`},{id:`order`,label:`Заказ`},{id:`exit`,label:`Выход`}],se=[{id:`order-flow`,source:`site`,target:`order`,value:60},{id:`exit-flow`,source:`site`,target:`exit`,value:40}];function ce(){let{layout:e,page:t}=C();return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(`p`,{children:[`В графе: `,e.nodes.length,` узла и `,e.links.length,` потока. Таблица: страница`,` `,t.page,` из `,t.count,`.`]}),(0,w.jsx)(l,{size:`compact`,variant:`secondary`,style:{justifySelf:`start`},disabled:t.page===t.count,onClick:()=>t.change(t.page+1),children:`Следующие потоки`})]})}function le(){return(0,w.jsxs)(z,{nodes:oe,links:se,label:`Свои узлы и потоки`,pageSize:1,children:[(0,w.jsx)(ce,{}),(0,w.jsx)(z.Plot,{tooltipContent:({item:e,defaultContent:t})=>(0,w.jsxs)(`div`,{children:[t,(0,w.jsx)(`p`,{children:e.kind===`node`?`Узел: входящие и исходящие`:`Поток: точное значение связи`})]}),children:({item:e,width:t,height:n,path:r})=>(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`svg`,{width:t,height:n,"aria-hidden":`true`,style:{display:`block`,overflow:`visible`},children:e.kind===`node`?(0,w.jsx)(`rect`,{width:t,height:n,rx:6,fill:`currentColor`}):(0,w.jsx)(`path`,{d:r,fill:`none`,stroke:`currentColor`,strokeWidth:e.width,strokeOpacity:.6})}),e.kind===`node`&&(0,w.jsx)(`span`,{"data-ui":`sankey-node-label`,"data-side":e.layer===0?`right`:`left`,style:{position:`absolute`,top:`50%`,transform:`translateY(-50%)`,width:124,...e.layer===0?{left:`calc(100% + 8px)`}:{right:`calc(100% + 8px)`}},children:e.label})]})}),(0,w.jsx)(z.Table,{}),(0,w.jsx)(z.Pagination,{}),(0,w.jsx)(z.Empty,{})]})}var ue=`import { Button, Sankey, useSankey } from '@dreadnought/ui/react';\r
\r
const nodes = [\r
  { id: 'site', label: 'Сайт' },\r
  { id: 'order', label: 'Заказ' },\r
  { id: 'exit', label: 'Выход' },\r
];\r
const links = [\r
  { id: 'order-flow', source: 'site', target: 'order', value: 60 },\r
  { id: 'exit-flow', source: 'site', target: 'exit', value: 40 },\r
];\r
\r
function Summary() {\r
  const { layout, page } = useSankey();\r
  return (\r
    <>\r
      <p>\r
        В графе: {layout.nodes.length} узла и {layout.links.length} потока. Таблица: страница{' '}\r
        {page.page} из {page.count}.\r
      </p>\r
      <Button\r
        size="compact"\r
        variant="secondary"\r
        style={{ justifySelf: 'start' }}\r
        disabled={page.page === page.count}\r
        onClick={() => page.change(page.page + 1)}\r
      >\r
        Следующие потоки\r
      </Button>\r
    </>\r
  );\r
}\r
\r
export function SankeyCompositionDemo() {\r
  return (\r
    <Sankey nodes={nodes} links={links} label="Свои узлы и потоки" pageSize={1}>\r
      <Summary />\r
      <Sankey.Plot\r
        tooltipContent={({ item, defaultContent }) => (\r
          <div>\r
            {defaultContent}\r
            <p>\r
              {item.kind === 'node' ? 'Узел: входящие и исходящие' : 'Поток: точное значение связи'}\r
            </p>\r
          </div>\r
        )}\r
      >\r
        {({ item, width, height, path }) => (\r
          <>\r
            <svg\r
              width={width}\r
              height={height}\r
              aria-hidden="true"\r
              style={{ display: 'block', overflow: 'visible' }}\r
            >\r
              {item.kind === 'node' ? (\r
                <rect width={width} height={height} rx={6} fill="currentColor" />\r
              ) : (\r
                <path\r
                  d={path}\r
                  fill="none"\r
                  stroke="currentColor"\r
                  strokeWidth={item.width}\r
                  strokeOpacity={0.6}\r
                />\r
              )}\r
            </svg>\r
            {item.kind === 'node' && (\r
              <span\r
                data-ui="sankey-node-label"\r
                data-side={item.layer === 0 ? 'right' : 'left'}\r
                style={{\r
                  position: 'absolute',\r
                  top: '50%',\r
                  transform: 'translateY(-50%)',\r
                  width: 124,\r
                  ...(item.layer === 0\r
                    ? { left: 'calc(100% + 8px)' }\r
                    : { right: 'calc(100% + 8px)' }),\r
                }}\r
              >\r
                {item.label}\r
              </span>\r
            )}\r
          </>\r
        )}\r
      </Sankey.Plot>\r
      <Sankey.Table />\r
      <Sankey.Pagination />\r
      <Sankey.Empty />\r
    </Sankey>\r
  );\r
}\r
`,$={...n(`sankey`),title:`Sankey`,description:`Откуда пришёл поток и куда он распределился.`,usage:`Покажите переходы пользователей, распределение бюджета или энергии между категориями. Для долей без переходов используйте PieChart, для изменения одной суммы — WaterfallChart.`,primaryProps:[`nodes`,`links`,`label`,`formatValue`,`pageSize`],adapterDescription:`SankeyAdapter соединяет расчёт с SVG, Tooltip, Mark, навигацией коллекций и таблицей. Тема не требуется.`,logicDescription:`buildSankeyLayout проверяет направленный граф без циклов, определяет колонки и рассчитывает размеры узлов и толщину связей без React и DOM.`,notes:[(0,w.jsx)(w.Fragment,{children:`Свои children задают состав и порядок Plot, Table, Pagination и Empty. Без children выводится готовый набор; null оставляет подпись. useSankey возвращает layout полного графа, page таблицы, labels, formatValue и slotProps. Пагинация меняет только таблицу, не узлы и потоки. Новые ссылки nodes/links сбрасывают страницу и Tooltip.`}),(0,w.jsx)(w.Fragment,{children:`Plot.children получает item (node или link), width/height локальной области, path потока, active, labels, formatValue и defaultContent рисунка с подписью. tooltipContent получает item, active, labels, formatValue и defaultContent подсказки. Свой рисунок декоративен и inert: исходные прозрачные фигуры и подписи сохраняют области наведения; span сохраняет ref, фокус и события. Вписывайте рисунок в исходную геометрию, не меняйте толщину потока и не добавляйте интерактивных потомков. null/undefined/false отключают Tooltip. Части и хук требуют ближайший Sankey[Adapter]. При замене таблицы сохраните все точные связи и значения.`}),(0,w.jsx)(w.Fragment,{children:`nodes задаёт категории с уникальными id и label. links содержит уникальный id связи, source и target — ID узлов, value — конечное положительное число. Параллельные связи разрешены. Самоссылки, циклы, неизвестные узлы и переполнение сумм отклоняются.`}),(0,w.jsx)(w.Fragment,{children:`Высота узла равна максимуму входящего и исходящего потока. Ширина всех связей использует общий масштаб. При несовпадении сумм компонент не придумывает остаток: добавьте для него отдельный узел и связь, если нужно показать его явно. Нулевую связь не передавайте.`}),(0,w.jsx)(w.Fragment,{children:`Потоки направлены слева направо. Колонки определяются графом, конечные узлы выравниваются справа; порядок узлов внутри колонки и связей сохраняется. Автоматической оптимизации пересечений нет: группируйте nodes и links в читаемом порядке.`}),(0,w.jsx)(w.Fragment,{children:`Tab входит в граф один раз, ←/→ и Home/End перемещают фокус сначала по узлам, затем по связям. Escape закрывает Tooltip. Наведение, фокус и нажатие раскрывают точные значения; цвет связи соответствует её источнику. Полное название доступно в подсказке даже при сокращённой подписи.`}),(0,w.jsx)(w.Fragment,{children:`На узком экране граф прокручивается внутри своего контейнера, таблица — отдельно. pageSize ограничивает только строки таблицы: граф остаётся целым. nodeGap задаёт вертикальный промежуток в пикселях, по умолчанию 24.`}),(0,w.jsx)(w.Fragment,{children:`Расчёт и память O(nodes + links), без нового движка визуализации. Поддерживается до 200 узлов и 1000 связей, весь граф находится в DOM — это не виртуализация. Для больших данных заранее объедините мелкие категории. nodes и links заменяйте, не изменяйте на месте; новая ссылка сбрасывает Tooltip и страницу таблицы.`})],examples:[{id:`basic`,title:`Объединить источники и разделить результат`,description:`Два источника дают 100 посетителей сайта. Поток делится на 60 заказов и 40 выходов. Наведите на узел «Сайт» или на связь: подписи в Tooltip покажут разные сведения.`,demo:(0,w.jsx)(H,{}),code:U},{id:`balance`,title:`Не скрывать разницу входа и выхода`,description:`У счёта вход 100, выход 75. Его высота соответствует 100, а незаполненная часть справа — не выдуманная связь. Сравните входящие и исходящие в Tooltip.`,demo:(0,w.jsx)(K,{}),code:q},{id:`states`,title:`Отличить категорию без потока от пустых данных`,description:`Узел без связей остаётся доступен с нулевыми значениями. Кнопка очищает граф полностью и возвращает его обратно.`,demo:(0,w.jsx)(X,{}),code:Z},{id:`many`,title:`Листать таблицу без разрыва графа`,description:`Все 12 команд остаются на диаграмме. Перейдите на вторую страницу таблицы: изменятся строки, но не ширины и не состав потоков.`,demo:(0,w.jsx)(ie,{}),code:ae},{id:`composition`,title:`Свои узлы и потоки с готовым поведением`,description:`Узлы получили скругление, потоки используют исходную геометрию, Tooltip различает их содержимое. Листайте таблицу своей кнопкой: граф остаётся целым. Стрелки проходят узлы и связи, Enter не нужен для просмотра Tooltip.`,demo:(0,w.jsx)(le,{}),code:ue}]};function de(){return(0,w.jsx)(r,{component:`sankey`,doc:$})}export{de as SankeyPage,$ as sankeyDoc};