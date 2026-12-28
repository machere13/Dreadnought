import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.BAf5U5Ar.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{i as a}from"./menuPresentation.C8N_NPik.js";import{n as o,t as s}from"./tooltipPresentation.Bh0KhT_I.js";import{n as c,t as l}from"./Button.CgnZ9k1z.js";import{a as u,i as d}from"./Table.C_x5tq-3.js";import{n as f,r as p,t as m}from"./linearScale.IfGEYDzO.js";import{t as h}from"./attachRef.DRks0zaF.js";import{n as g,t as _}from"./markPresentation.BobPqNwD.js";import{n as v,r as y,t as b}from"./getChartSeriesIndex.B9Ujpgmr.js";import{t as x}from"./chartNativeProps.D9OhZKAN.js";import{n as S,t as C}from"./useChartPage.C5WlHWfY.js";function w(e){if(!e||typeof e!=`object`)throw TypeError(`Scatter options required`);let{series:t,xDomain:n,yDomain:r,width:i,height:a,pointRadius:o=5,maxBubbleRadius:s=24}=e;if(p(n),p(r),!Array.isArray(t))throw TypeError(`Scatter series must be an array`);for(let e of[i,a,o,s])if(!Number.isFinite(e)||e<=0)throw RangeError(`Scatter dimensions and radii must be finite and positive`);let c=new Set,l=0;for(let e of t){if(!e||typeof e.id!=`string`||!e.id.trim()||typeof e.label!=`string`||!Array.isArray(e.data))throw TypeError(`Scatter series require an ID, label and data array`);if(c.has(e.id))throw RangeError(`Scatter series IDs must be unique`);c.add(e.id);let t=new Set;for(let i of e.data){if(!i||typeof i.id!=`string`||!i.id.trim()||typeof i.label!=`string`||!Number.isFinite(i.x)||!Number.isFinite(i.y))throw TypeError(`Scatter points require an ID, label and finite coordinates`);if(t.has(i.id))throw RangeError(`Scatter point IDs must be unique within a series`);if(t.add(i.id),i.x<n[0]||i.x>n[1]||i.y<r[0]||i.y>r[1])throw RangeError(`Scatter coordinates must be inside domains`);if(i.size!==void 0){if(!Number.isFinite(i.size)||i.size<0)throw RangeError(`Scatter sizes must be finite and nonnegative`);l=Math.max(l,i.size)}}}return{width:i,height:a,xTicks:f(n,i),yTicks:f(r,a,!0),series:t.map(e=>({id:e.id,label:e.label,points:e.data.map(t=>({id:t.id,seriesId:e.id,value:{...t},x:m(t.x,n)*i,y:(1-m(t.y,r))*a,radius:t.size===void 0?o:l===0?0:s*Math.sqrt(t.size/l)}))}))}}var T=e(t(),1),E=(0,T.createContext)(null);function D(){let e=(0,T.useContext)(E);if(!e)throw Error(`ScatterChart parts must be rendered inside ScatterChart`);return e}var O=i();function k({rows:e,seriesNames:t,label:n,labels:r,format:i,slotProps:a,hasSize:o}){return(0,O.jsx)(O.Fragment,{children:(0,O.jsxs)(u,{...x(a.table,[`role`,`aria-hidden`,`hidden`]),"data-ui":`scatter-table`,children:[(0,O.jsxs)(`caption`,{children:[n,`: `,r.dataTable??`Все исходные данные`]}),(0,O.jsx)(u.Head,{children:(0,O.jsxs)(u.Row,{children:[(0,O.jsx)(u.HeaderCell,{scope:`col`,children:r.series??`Серия`}),(0,O.jsx)(u.HeaderCell,{scope:`col`,children:r.observation??`Наблюдение`}),(0,O.jsx)(u.HeaderCell,{scope:`col`,children:i.xLabel}),(0,O.jsx)(u.HeaderCell,{scope:`col`,children:i.yLabel}),o&&(0,O.jsx)(u.HeaderCell,{scope:`col`,children:i.sizeLabel})]})}),(0,O.jsx)(u.Body,{children:e.map(e=>(0,O.jsxs)(u.Row,{children:[(0,O.jsx)(u.Cell,{children:t.get(e.seriesId)}),(0,O.jsx)(u.HeaderCell,{scope:`row`,children:e.value.label||e.id}),(0,O.jsx)(u.Cell,{children:i.formatX(e.value.x)}),(0,O.jsx)(u.Cell,{children:i.formatY(e.value.y)}),o&&(0,O.jsx)(u.Cell,{children:e.value.size===void 0?`—`:i.formatSize(e.value.size)})]},JSON.stringify([e.seriesId,e.id])))})]})})}function A({source:e,left:t,top:n,inset:r,width:i,height:a,format:o,slotProps:s}){return(0,O.jsxs)(`g`,{transform:`translate(${t} ${n})`,children:[(0,O.jsxs)(`g`,{...x(s.grid),"aria-hidden":`true`,"data-ui":`scatter-grid`,children:[e.xTicks.map(e=>(0,O.jsx)(`line`,{x1:e.position*i,x2:e.position*i,y1:0,y2:a},`x${e.value}`)),e.yTicks.map(e=>(0,O.jsx)(`line`,{x1:0,x2:i,y1:e.position*a,y2:e.position*a},`y${e.value}`))]}),e.xTicks.map(e=>(0,T.createElement)(`text`,{...x(s.axisLabel?.(`x`,e.value)),key:`x${e.value}`,x:e.position*i,y:a+r+16,textAnchor:e.position===0?`start`:e.position===1?`end`:`middle`,"data-ui":`scatter-axis-label`},o.formatX(e.value))),e.yTicks.map(e=>(0,T.createElement)(`text`,{...x(s.axisLabel?.(`y`,e.value)),key:`y${e.value}`,x:-r-8,y:e.position*a,textAnchor:`end`,"data-ui":`scatter-axis-label`},o.formatY(e.value))),(0,O.jsx)(`text`,{x:-r,y:-r-8,"data-ui":`scatter-axis-label`,children:o.yLabel}),(0,O.jsx)(`text`,{x:i+r,y:a+r+36,textAnchor:`end`,"data-ui":`scatter-axis-label`,children:o.xLabel})]})}function j({source:e,series:t,visible:n,slotProps:r,format:i,width:s,height:c,children:l,tooltipContent:u}){let d=(0,T.useMemo)(()=>new Map(t.map(e=>[e.id,e])),[t]),f=(0,T.useMemo)(()=>e.series.flatMap(e=>e.points),[e]),p=Math.max(200,s),m=Math.max(240,c),_=f.reduce((e,t)=>Math.max(e,t.radius),0),v=_?Math.min(1,Math.min(p,m)/10/_):1,y=_*v+4,b=32+y,S=24+y,C=p-b-y-8,w=m-S-y-40,E=(0,T.useMemo)(()=>f.filter(e=>e.radius>0&&n.includes(e.seriesId)).map(e=>({...e,id:JSON.stringify([e.seriesId,e.id]),original:e})),[f,n]),[D,k]=(0,T.useState)(null),[j,M]=(0,T.useState)(!1),N=(0,T.useRef)(null),P=(0,T.useRef)(null),F=(0,T.useRef)(new Map),I=(0,T.useRef)(()=>{});function L(e){e?.element.isConnected&&F.current.get(e.id)===e.element&&(k(e.id),I.current(e.element))}let R=E.find(e=>e.id===D),z=E.map(e=>({value:e.id})),B=R?d.get(R.seriesId):void 0,V=R&&B?(0,O.jsxs)(`table`,{...x(r.tooltipTable,[`role`,`hidden`,`aria-hidden`]),children:[(0,O.jsx)(`caption`,{children:R.value.label||R.original.id}),(0,O.jsxs)(`tbody`,{children:[(0,O.jsxs)(`tr`,{children:[(0,O.jsx)(`td`,{children:(0,O.jsx)(g,{...x(r.tooltipMark?.(B),[`aria-hidden`]),shape:`circle`})}),(0,O.jsx)(`th`,{scope:`row`,colSpan:2,children:B.label||B.id})]}),(0,O.jsxs)(`tr`,{children:[(0,O.jsx)(`td`,{}),(0,O.jsx)(`th`,{scope:`row`,children:i.xLabel}),(0,O.jsx)(`td`,{children:i.formatX(R.value.x)})]}),(0,O.jsxs)(`tr`,{children:[(0,O.jsx)(`td`,{}),(0,O.jsx)(`th`,{scope:`row`,children:i.yLabel}),(0,O.jsx)(`td`,{children:i.formatY(R.value.y)})]}),R.value.size!==void 0&&(0,O.jsxs)(`tr`,{children:[(0,O.jsx)(`td`,{}),(0,O.jsx)(`th`,{scope:`row`,children:i.sizeLabel}),(0,O.jsx)(`td`,{children:i.formatSize(R.value.size)})]})]})]}):null,H=R&&B&&u?u({point:R.original,series:B,format:i,defaultContent:V}):V,U=H!=null&&H!==!1;return!U&&j&&M(!1),D!==null&&!R&&k(null),(0,O.jsx)(o,{...x(r.tooltip,[`ref`]),content:H,open:j&&U,onOpenChange:M,onPointerLeave:e=>{r.tooltip?.onPointerLeave?.(e),e.defaultPrevented||L(P.current)},children:({ref:t,...n})=>(I.current=t,(0,O.jsxs)(`svg`,{...x(r.plot,[`role`,`aria-hidden`,`tabIndex`]),width:s,height:c,viewBox:`0 0 ${p} ${m}`,preserveAspectRatio:`xMidYMid meet`,"data-ui":`scatter-plot`,children:[(0,O.jsx)(A,{source:e,left:b,top:S,inset:y,width:C,height:w,format:i,slotProps:r}),E.map(e=>{let t=d.get(e.seriesId),o=x(r.point?.(t,e.original),[`aria-hidden`,`hidden`]),s=D===e.id,c=b+e.x*C,u=S+e.y*w,f=e.radius*v,p=[t.label||t.id,e.value.label||e.original.id,`${i.xLabel}: ${i.formatX(e.value.x)}`,`${i.yLabel}: ${i.formatY(e.value.y)}`,...e.value.size===void 0?[]:[`${i.sizeLabel}: ${i.formatSize(e.value.size)}`]].join(`, `);return(0,O.jsxs)(T.Fragment,{children:[l&&(0,O.jsx)(`g`,{"aria-hidden":`true`,pointerEvents:`none`,"data-ui":`scatter-point-drawing`,children:l({point:e.original,series:t,cx:c,cy:u,radius:f,active:s&&!!n[`aria-describedby`],defaultContent:(0,O.jsx)(`circle`,{cx:c,cy:u,r:f,className:o.className,style:o.style})})}),(0,T.createElement)(`circle`,{...o,key:e.id,ref:t=>{if(t)return F.current.set(e.id,t),h(t,o.ref,()=>F.current.delete(e.id))},cx:c,cy:u,r:f,style:l?{...o.style,fillOpacity:0,strokeOpacity:`var(--scatter-hit-stroke-opacity, 0)`}:o.style,"data-custom":l?!0:void 0,role:`img`,tabIndex:0,"aria-label":p,"aria-describedby":s?n[`aria-describedby`]:void 0,"data-ui":`scatter-point`,"data-series-id":e.seriesId,"data-point-id":e.original.id,"data-active":s&&!!n[`aria-describedby`]||void 0,onPointerEnter:t=>{o.onPointerEnter?.(t),!t.defaultPrevented&&(N.current={id:e.id,element:t.currentTarget},k(e.id),n.onPointerEnter?.(t))},onPointerLeave:e=>{if(o.onPointerLeave?.(e),e.defaultPrevented)return;N.current=null;let t=e.relatedTarget,r=n[`aria-describedby`]?e.currentTarget.ownerDocument.getElementById(n[`aria-describedby`]):null;t instanceof Node&&r?.contains(t)||L(P.current),n.onPointerLeave?.(e)},onFocus:t=>{o.onFocus?.(t),!t.defaultPrevented&&(P.current={id:e.id,element:t.currentTarget},k(e.id),n.onFocus?.(t))},onBlur:e=>{o.onBlur?.(e),!e.defaultPrevented&&(P.current=null,L(N.current),n.onBlur?.(e))},onKeyDown:t=>{if(o.onKeyDown?.(t),t.defaultPrevented||t.nativeEvent.isComposing||(n.onKeyDown?.(t),t.defaultPrevented))return;let r=t.key===`ArrowLeft`||t.key===`ArrowRight`?`horizontal`:`vertical`,i=a(z,e.id,t.key,{orientation:r,loop:!0});i!==void 0&&(t.preventDefault(),F.current.get(i)?.focus())}})]},e.id)})]}))})}function M(e){let t=D(),{width:n,height:r,slotProps:i}=t,a=(0,T.useRef)(null),o=i.plotContainer?.ref,s=(0,T.useCallback)(e=>{if(a.current=e,e)return h(e,o,()=>{a.current=null})},[o]),c=y(n,r,a),l=c&&{...c,height:r??Math.max(280,c.height)};return(0,O.jsx)(`div`,{...x(i.plotContainer),ref:s,"data-ui":`scatter-plot-container`,children:l&&(0,O.jsx)(j,{...t,...l,...e})})}function N({children:e}){let{series:t,visible:n,toggle:r,labels:i,slotProps:a}=D();return(0,O.jsx)(`div`,{...x(a.legend),role:`group`,"aria-label":i.legend??`Серии`,"data-ui":`scatter-legend`,children:t.map(t=>{let i=x(a.legendButton?.(t),[`aria-label`,`aria-labelledby`,`disabled`]);return(0,T.createElement)(`button`,{...i,key:t.id,type:`button`,"aria-pressed":n.includes(t.id),"data-ui":`scatter-legend-button`,"data-series-id":t.id,onClick:e=>{i.onClick?.(e),e.defaultPrevented||r(t.id)}},e?e({series:t,visible:n.includes(t.id),defaultContent:t.label||t.id}):t.label||t.id)})})}function P(){let{page:e,seriesNames:t,label:n,labels:r,format:i,slotProps:a,hasSize:o}=D();return(0,O.jsx)(k,{rows:e.rows,seriesNames:t,label:n,labels:r,format:i,slotProps:a,hasSize:o})}function F(){let{page:e,slotProps:t}=D();return(0,O.jsx)(C,{...e,slotProps:t})}function I(){let{hasVisiblePoints:e,labels:t}=D();return e?null:(0,O.jsx)(`p`,{children:t.empty??`Нет точек для отображения`})}function L({label:e,description:t,series:n,xDomain:r,yDomain:i,width:a,height:o,pointRadius:s=5,maxBubbleRadius:c=24,xLabel:l=`X`,yLabel:u=`Y`,sizeLabel:d=`Размер`,formatX:f=String,formatY:p=String,formatSize:m=String,visibleSeries:h,defaultVisibleSeries:g,onVisibleSeriesChange:_,pageSize:y=50,labels:b={},slotProps:C={},children:D,...k}){let A=(0,T.useMemo)(()=>w({series:n,xDomain:r,yDomain:i,width:1,height:1,pointRadius:s,maxBubbleRadius:c}),[n,r[0],r[1],i[0],i[1],s,c]);if([e,l,u,d,...Object.values(b)].some(e=>typeof e!=`string`||!e.trim()))throw TypeError(`Scatter labels must be nonempty strings`);if(t!==void 0&&typeof t!=`string`)throw TypeError(`Scatter description must be a string`);if([f,p,m].some(e=>typeof e!=`function`))throw TypeError(`Scatter formatters must be functions`);if((a!==void 0||o!==void 0)&&(!Number.isFinite(a)||!Number.isFinite(o)||a<=0||o<=0))throw RangeError(`Scatter requires positive finite dimensions together`);for(let e of[h,g])if(e!==void 0&&(!Array.isArray(e)||e.some(e=>typeof e!=`string`)||new Set(e).size!==e.length))throw TypeError(`Scatter visibility requires unique string IDs`);let j=(0,T.useId)(),{visible:L,toggle:R}=v(n,h,g,_),z=(0,T.useMemo)(()=>A.series.flatMap(e=>e.points),[A]),B=(0,T.useMemo)(()=>new Map(n.map(e=>[e.id,e.label||e.id])),[n]),V=S(z,y),H=z.some(e=>e.value.size!==void 0),U={xLabel:l,yLabel:u,sizeLabel:d,formatX:f,formatY:p,formatSize:m},W={series:n,label:e,width:a,height:o,source:A,rows:z,seriesNames:B,visible:L,page:V,hasSize:H,hasVisiblePoints:z.some(e=>e.radius>0&&L.includes(e.seriesId)),format:U,labels:b,slotProps:C,toggle:e=>{n.some(t=>t.id===e)&&R(e)}};return(0,O.jsxs)(`figure`,{...x(k,[`role`]),"aria-labelledby":`${j}-label`,"aria-describedby":t===void 0?void 0:`${j}-description`,"data-ui":`scatter-chart`,children:[(0,O.jsx)(`figcaption`,{id:`${j}-label`,children:e}),t!==void 0&&(0,O.jsx)(`p`,{id:`${j}-description`,children:t}),(0,O.jsx)(E.Provider,{value:W,children:D===void 0?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(M,{}),(0,O.jsx)(I,{}),(0,O.jsx)(N,{}),(0,O.jsx)(P,{}),(0,O.jsx)(F,{})]}):D})]})}var R=Object.assign(L,{Plot:M,Legend:N,Table:P,Pagination:F,Empty:I}),z={root:`_root_13wiu_3`,plotContainer:`_plotContainer_13wiu_33`,plot:`_plot_13wiu_33`,pagination:`_pagination_13wiu_53`,pageInput:`_pageInput_13wiu_63`,axisLabel:`_axisLabel_13wiu_101`,grid:`_grid_13wiu_107`,point:`_point_13wiu_119`,series1:`_series1_13wiu_153`,series2:`_series2_13wiu_163`,series3:`_series3_13wiu_173`,series4:`_series4_13wiu_183`,series5:`_series5_13wiu_193`,series6:`_series6_13wiu_203`,legend:`_legend_13wiu_213`,legendButton:`_legendButton_13wiu_223`,tooltipTable:`_tooltipTable_13wiu_301`,tooltipMark:`_tooltipMark_13wiu_343`,table:`_table_13wiu_349`},B=z,V=[z.series1,z.series2,z.series3,z.series4,z.series5,z.series6];function H(e){let t=new Map,n=new Set;for(let r of[...new Set(e)].sort()){let e=b(r,V.length);if(n.size<V.length)for(;n.has(e);)e=(e+1)%V.length;n.add(e),t.set(r,V[e])}return t}var U=(...e)=>e.filter(Boolean).join(` `);function W({className:e,slotProps:t={},...n}){let r=H(n.series.map(e=>e.id));return(0,O.jsx)(R,{...n,pointRadius:n.pointRadius??(n.series.reduce((e,t)=>e+t.data.length,0)<=12?7:5),className:U(B.root,e),slotProps:{...t,pagination:{...t.pagination,className:U(B.pagination,t.pagination?.className)},paginationButton:{...t.paginationButton,className:U(c.root,c.variants.secondary,c.sizes.compact,t.paginationButton?.className)},pageInput:{...t.pageInput,className:U(B.pageInput,t.pageInput?.className)},plotContainer:{...t.plotContainer,className:U(B.plotContainer,t.plotContainer?.className)},plot:{...t.plot,className:U(B.plot,t.plot?.className)},grid:{...t.grid,className:U(B.grid,t.grid?.className)},axisLabel:(e,n)=>{let r=t.axisLabel?.(e,n);return{...r,className:U(B.axisLabel,r?.className)}},point:(e,n)=>{let i=t.point?.(e,n);return{...i,className:U(B.point,r.get(e.id),i?.className)}},tooltip:{...t.tooltip,className:U(s.root,t.tooltip?.className)},tooltipTable:{...t.tooltipTable,className:U(B.tooltipTable,t.tooltipTable?.className)},tooltipMark:e=>{let n=t.tooltipMark?.(e);return{...n,className:U(_.root,B.tooltipMark,r.get(e.id),n?.className)}},legend:{...t.legend,className:U(B.legend,t.legend?.className)},legendButton:e=>{let n=t.legendButton?.(e);return{...n,className:U(B.legendButton,r.get(e.id),n?.className)}},table:{...t.table,className:U(`dreadnought-text-table`,d.root,B.table,t.table?.className)}}})}var G=Object.assign(W,{Plot:R.Plot,Legend:R.Legend,Table:R.Table,Pagination:R.Pagination,Empty:R.Empty}),K=[{id:`search`,label:`Поиск`,data:[{id:`a`,label:`Кампания A`,x:10,y:24},{id:`b`,label:`Кампания B`,x:25,y:55},{id:`c`,label:`Кампания C`,x:40,y:72}]},{id:`social`,label:`Соцсети`,data:[{id:`d`,label:`Кампания D`,x:12,y:18},{id:`e`,label:`Кампания E`,x:28,y:38},{id:`f`,label:`Кампания F`,x:45,y:63}]}];function q(){return(0,O.jsx)(G,{label:`Бюджет и число заказов`,description:`Учебные данные: каждая точка — отдельная рекламная кампания.`,series:K,xDomain:[0,60],yDomain:[0,100],xLabel:`Бюджет, тыс. ₽`,yLabel:`Заказы`})}var J=`import { ScatterChart } from '@dreadnought/ui/react';\r
\r
const series = [\r
  {\r
    id: 'search',\r
    label: 'Поиск',\r
    data: [\r
      { id: 'a', label: 'Кампания A', x: 10, y: 24 },\r
      { id: 'b', label: 'Кампания B', x: 25, y: 55 },\r
      { id: 'c', label: 'Кампания C', x: 40, y: 72 },\r
    ],\r
  },\r
  {\r
    id: 'social',\r
    label: 'Соцсети',\r
    data: [\r
      { id: 'd', label: 'Кампания D', x: 12, y: 18 },\r
      { id: 'e', label: 'Кампания E', x: 28, y: 38 },\r
      { id: 'f', label: 'Кампания F', x: 45, y: 63 },\r
    ],\r
  },\r
];\r
\r
export function ScatterBasicDemo() {\r
  return (\r
    <ScatterChart\r
      label="Бюджет и число заказов"\r
      description="Учебные данные: каждая точка — отдельная рекламная кампания."\r
      series={series}\r
      xDomain={[0, 60]}\r
      yDomain={[0, 100]}\r
      xLabel="Бюджет, тыс. ₽"\r
      yLabel="Заказы"\r
    />\r
  );\r
}\r
`,Y=[{id:`search`,label:`Поиск`,data:[{id:`a`,label:`Кампания A`,x:10,y:24,size:60},{id:`b`,label:`Кампания B`,x:25,y:55,size:240},{id:`c`,label:`Кампания C`,x:40,y:72,size:360}]},{id:`social`,label:`Соцсети`,data:[{id:`d`,label:`Кампания D`,x:12,y:18,size:45},{id:`e`,label:`Кампания E`,x:28,y:38,size:95},{id:`f`,label:`Кампания F`,x:45,y:63,size:180}]}];function X(){let[e,t]=(0,T.useState)([`search`,`social`]);return(0,O.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,O.jsx)(G,{label:`Бюджет, заказы и выручка`,description:`Площадь пузырька показывает выручку. Учебные данные.`,series:Y,xDomain:[0,60],yDomain:[0,100],xLabel:`Бюджет, тыс. ₽`,yLabel:`Заказы`,sizeLabel:`Выручка, тыс. ₽`,maxBubbleRadius:28,visibleSeries:e,onVisibleSeriesChange:t}),(0,O.jsx)(l,{variant:`secondary`,style:{justifySelf:`start`},onClick:()=>t([`search`,`social`]),children:`Показать все серии`})]})}var Z=`import { useState } from 'react';\r
import { Button, ScatterChart } from '@dreadnought/ui/react';\r
\r
const series = [\r
  {\r
    id: 'search',\r
    label: 'Поиск',\r
    data: [\r
      { id: 'a', label: 'Кампания A', x: 10, y: 24, size: 60 },\r
      { id: 'b', label: 'Кампания B', x: 25, y: 55, size: 240 },\r
      { id: 'c', label: 'Кампания C', x: 40, y: 72, size: 360 },\r
    ],\r
  },\r
  {\r
    id: 'social',\r
    label: 'Соцсети',\r
    data: [\r
      { id: 'd', label: 'Кампания D', x: 12, y: 18, size: 45 },\r
      { id: 'e', label: 'Кампания E', x: 28, y: 38, size: 95 },\r
      { id: 'f', label: 'Кампания F', x: 45, y: 63, size: 180 },\r
    ],\r
  },\r
];\r
\r
export function ScatterBubbleDemo() {\r
  const [visible, setVisible] = useState(['search', 'social']);\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <ScatterChart\r
        label="Бюджет, заказы и выручка"\r
        description="Площадь пузырька показывает выручку. Учебные данные."\r
        series={series}\r
        xDomain={[0, 60]}\r
        yDomain={[0, 100]}\r
        xLabel="Бюджет, тыс. ₽"\r
        yLabel="Заказы"\r
        sizeLabel="Выручка, тыс. ₽"\r
        maxBubbleRadius={28}\r
        visibleSeries={visible}\r
        onVisibleSeriesChange={setVisible}\r
      />\r
      <Button\r
        variant="secondary"\r
        style={{ justifySelf: 'start' }}\r
        onClick={() => setVisible(['search', 'social'])}\r
      >\r
        Показать все серии\r
      </Button>\r
    </div>\r
  );\r
}\r
`;function Q(){let[e,t]=(0,T.useState)(!1);return(0,O.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,O.jsx)(G,{label:`Первые результаты кампании`,series:[{id:`campaigns`,label:`Кампании`,data:e?[{id:`a`,label:`С заказами`,x:10,y:24,size:60},{id:`b`,label:`Без выручки`,x:20,y:0,size:0}]:[]}],xDomain:[0,60],yDomain:[0,100],xLabel:`Бюджет, тыс. ₽`,yLabel:`Заказы`,sizeLabel:`Выручка, тыс. ₽`}),(0,O.jsx)(l,{variant:`secondary`,style:{justifySelf:`start`},onClick:()=>t(!e),children:e?`Очистить данные`:`Добавить результаты`})]})}var ee=`import { useState } from 'react';\r
import { Button, ScatterChart } from '@dreadnought/ui/react';\r
\r
export function ScatterEmptyDemo() {\r
  const [loaded, setLoaded] = useState(false);\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <ScatterChart\r
        label="Первые результаты кампании"\r
        series={[\r
          {\r
            id: 'campaigns',\r
            label: 'Кампании',\r
            data: loaded\r
              ? [\r
                  { id: 'a', label: 'С заказами', x: 10, y: 24, size: 60 },\r
                  { id: 'b', label: 'Без выручки', x: 20, y: 0, size: 0 },\r
                ]\r
              : [],\r
          },\r
        ]}\r
        xDomain={[0, 60]}\r
        yDomain={[0, 100]}\r
        xLabel="Бюджет, тыс. ₽"\r
        yLabel="Заказы"\r
        sizeLabel="Выручка, тыс. ₽"\r
      />\r
      <Button\r
        variant="secondary"\r
        style={{ justifySelf: 'start' }}\r
        onClick={() => setLoaded(!loaded)}\r
      >\r
        {loaded ? 'Очистить данные' : 'Добавить результаты'}\r
      </Button>\r
    </div>\r
  );\r
}\r
`,te=[{id:`search`,label:`Поиск`,data:[{id:`a`,label:`Кампания A`,x:20,y:30,size:25},{id:`b`,label:`Кампания B`,x:60,y:70,size:100}]},{id:`social`,label:`Соцсети`,data:[{id:`c`,label:`Кампания C`,x:40,y:50,size:50}]}];function ne({point:e,series:t,cx:n,cy:r,radius:i}){let{slotProps:a}=D(),o=a.point?.(t,e);return(0,O.jsx)(`path`,{className:o?.className,style:o?.style,d:`M${n} ${r-i} L${n+i} ${r} L${n} ${r+i} L${n-i} ${r} Z`})}function re(){let{visible:e,page:t}=D();return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`p`,{children:[`Видимых серий: `,e.length,`. Таблица: страница `,t.page,` из `,t.count,`.`]}),(0,O.jsx)(l,{size:`compact`,variant:`secondary`,style:{justifySelf:`start`},disabled:t.page===t.count,onClick:()=>t.change(t.page+1),children:`Следующие строки`})]})}function ie(){return(0,O.jsxs)(G,{series:te,label:`Ромбы вместо пузырьков`,xDomain:[0,100],yDomain:[0,100],xLabel:`Бюджет`,yLabel:`Заказы`,sizeLabel:`Выручка`,pageSize:2,children:[(0,O.jsx)(re,{}),(0,O.jsx)(G.Legend,{children:({series:e,visible:t})=>(0,O.jsxs)(`span`,{children:[e.label,`: `,t?`видна`:`скрыта`]})}),(0,O.jsx)(G.Plot,{tooltipContent:({defaultContent:e})=>(0,O.jsxs)(`div`,{children:[e,(0,O.jsx)(`p`,{children:`Точные данные кампании`})]}),children:e=>(0,O.jsx)(ne,{...e})}),(0,O.jsx)(G.Empty,{}),(0,O.jsx)(G.Table,{}),(0,O.jsx)(G.Pagination,{})]})}var ae=`import {\r
  Button,\r
  ScatterChart,\r
  useScatterChart,\r
  type ScatterChartPlotProps,\r
} from '@dreadnought/ui/react';\r
\r
const series = [\r
  {\r
    id: 'search',\r
    label: 'Поиск',\r
    data: [\r
      { id: 'a', label: 'Кампания A', x: 20, y: 30, size: 25 },\r
      { id: 'b', label: 'Кампания B', x: 60, y: 70, size: 100 },\r
    ],\r
  },\r
  {\r
    id: 'social',\r
    label: 'Соцсети',\r
    data: [{ id: 'c', label: 'Кампания C', x: 40, y: 50, size: 50 }],\r
  },\r
];\r
type Point = Parameters<NonNullable<ScatterChartPlotProps['children']>>[0];\r
function Diamond({ point, series, cx, cy, radius }: Point) {\r
  const { slotProps } = useScatterChart();\r
  const slot = slotProps.point?.(series, point);\r
  return (\r
    <path\r
      className={slot?.className}\r
      style={slot?.style}\r
      d={\`M\${cx} \${cy - radius} L\${cx + radius} \${cy} L\${cx} \${cy + radius} L\${cx - radius} \${cy} Z\`}\r
    />\r
  );\r
}\r
function Summary() {\r
  const { visible, page } = useScatterChart();\r
  return (\r
    <>\r
      <p>\r
        Видимых серий: {visible.length}. Таблица: страница {page.page} из {page.count}.\r
      </p>\r
      <Button\r
        size="compact"\r
        variant="secondary"\r
        style={{ justifySelf: 'start' }}\r
        disabled={page.page === page.count}\r
        onClick={() => page.change(page.page + 1)}\r
      >\r
        Следующие строки\r
      </Button>\r
    </>\r
  );\r
}\r
export function ScatterCompositionDemo() {\r
  return (\r
    <ScatterChart\r
      series={series}\r
      label="Ромбы вместо пузырьков"\r
      xDomain={[0, 100]}\r
      yDomain={[0, 100]}\r
      xLabel="Бюджет"\r
      yLabel="Заказы"\r
      sizeLabel="Выручка"\r
      pageSize={2}\r
    >\r
      <Summary />\r
      <ScatterChart.Legend>\r
        {({ series, visible }) => (\r
          <span>\r
            {series.label}: {visible ? 'видна' : 'скрыта'}\r
          </span>\r
        )}\r
      </ScatterChart.Legend>\r
      <ScatterChart.Plot\r
        tooltipContent={({ defaultContent }) => (\r
          <div>\r
            {defaultContent}\r
            <p>Точные данные кампании</p>\r
          </div>\r
        )}\r
      >\r
        {(context) => <Diamond {...context} />}\r
      </ScatterChart.Plot>\r
      <ScatterChart.Empty />\r
      <ScatterChart.Table />\r
      <ScatterChart.Pagination />\r
    </ScatterChart>\r
  );\r
}\r
`,$={...n(`scatterchart`),title:`ScatterChart`,description:`Точечная и пузырьковая диаграмма для сравнения числовых показателей.`,usage:`Когда важна связь между двумя величинами, распределение наблюдений или выбросы. Размер пузырька добавляет третий показатель. Для последовательности во времени лучше LineChart, для сравнения категорий — BarChart.`,primaryProps:[`series`,`xDomain`,`yDomain`,`label`,`maxBubbleRadius`,`visibleSeries`],adapterDescription:`ScatterChartAdapter предоставляет SVG, легенду, Tooltip, клавиатурную навигацию и таблицу без темы.`,logicDescription:`buildScatterLayout рассчитывает координаты, отметки осей и радиусы без React и DOM. Площадь пузырька пропорциональна size.`,notes:[(0,O.jsx)(O.Fragment,{children:`Без children выводятся Plot, Empty, Legend, Table и Pagination. Свои children задают набор и порядок частей; null оставляет подпись. useScatterChart возвращает series, source, rows всех наблюдений, seriesNames, visible/toggle, page с rows/page/count/change, hasSize, hasVisiblePoints, format, labels и slotProps. Некорректные страницы и неизвестные ID игнорируются. Части и хук работают внутри ближайшего ScatterChart[Adapter].`}),(0,O.jsx)(O.Fragment,{children:`Plot.children получает point из исходного layout, series, cx/cy/radius в координатах SVG, active и defaultContent. tooltipContent получает point, series, format, defaultContent; null/undefined/false скрывают подсказку. Legend.children меняет содержимое кнопки через series, visible, defaultContent. Декоративный SVG скрыт от скринридера и указателя. Исходный circle сохраняет ref, область наведения, фокус и доступное имя; вписывайте рисунок в эту область и не добавляйте интерактивных потомков. При замене Table сохраните все исходные наблюдения, включая нулевые размеры и скрытые серии. Данные передавайте неизменяемыми.`}),(0,O.jsx)(O.Fragment,{children:`Без size наблюдение становится обычной точкой. С size — пузырьком; нулевой размер остаётся только в таблице. Размеры сравниваются по всем сериям и не меняются при их скрытии.`}),(0,O.jsx)(O.Fragment,{children:`Укажите конечные диапазоны xDomain и yDomain с min меньше max. Все координаты должны попадать в них. Отрицательные координаты допустимы, отрицательный size — нет.`}),(0,O.jsx)(O.Fragment,{children:`ID серии уникален, ID наблюдения уникален внутри серии. Совпадающие координаты разрешены. Перекрытые точки можно просмотреть с клавиатуры или в таблице.`}),(0,O.jsx)(O.Fragment,{children:`Tab переводит фокус на точку; стрелки и Home/End перемещают его в порядке данных. Escape закрывает Tooltip. Легенда скрывает серию, но не строки таблицы.`}),(0,O.jsx)(O.Fragment,{children:`Без width и height размер определяется контейнером. Для фиксированного размера нужны оба свойства. Радиусы пропорционально уменьшаются, если не помещаются в область графика.`}),(0,O.jsx)(O.Fragment,{children:`До шести серий получают разные цвета. Скрытие и перестановка сохраняют их; изменение набора ID может перераспределить палитру. Названия в Tooltip и таблице позволяют различать серии без опоры только на цвет.`}),(0,O.jsx)(O.Fragment,{children:`pageSize ограничивает строки таблицы, а не точки графика. SVG рисует все наблюдения без прореживания. Для очень больших наборов сначала ограничьте или агрегируйте данные в приложении; это не Canvas-рендерер.`})],examples:[{id:`scatter-basic`,title:`Точки: бюджет и заказы`,description:`Сравните шесть кампаний двух каналов. По горизонтали бюджет, по вертикали заказы. Наведение или фокус показывает точные значения; легенда переключает каналы.`,demo:(0,O.jsx)(q,{}),code:J},{id:`scatter-bubble`,title:`Пузырьки: добавляем выручку`,description:`Поле size задаёт выручку. У кампании B выручка в четыре раза больше, чем у A, поэтому площадь в четыре раза больше, а радиус — в два. Скройте серию: оставшиеся пузырьки не увеличатся. Кнопка вернёт обе серии.`,demo:(0,O.jsx)(X,{}),code:Z},{id:`scatter-empty`,title:`Пустые данные и нулевой размер`,description:`Добавьте результаты: появится один пузырёк. Кампания без выручки останется в таблице со значением 0, но без видимого пузырька. Очистка возвращает пустое состояние.`,demo:(0,O.jsx)(Q,{}),code:ee},{id:`scatter-composition`,title:`Ромбы вместо пузырьков и свои элементы управления`,description:`Рисунок заменён ромбами внутри исходных круговых областей. Площади ромбов по-прежнему пропорциональны выручке; скрытие серии не меняет масштаб. Своя легенда сохраняет готовые кнопки, две пагинации управляют одной таблицей. Клавиатура и Tooltip работают на исходных наблюдениях.`,demo:(0,O.jsx)(ie,{}),code:ae}]};function oe(){return(0,O.jsx)(r,{component:`scatterchart`,doc:$})}export{oe as ScatterChartPage,$ as scatterChartDoc};