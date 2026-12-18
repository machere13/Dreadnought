import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.DjsrwVlv.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{i as a}from"./menuPresentation.m9t7rN1X.js";import{n as o,t as s}from"./tooltipPresentation.CMA35jor.js";import{n as c,t as l}from"./Button.COqypZuO.js";import{a as u,i as d}from"./Table.C0UYSQtf.js";import{n as f,r as p,t as m}from"./linearScale.IfGEYDzO.js";import{t as h}from"./attachRef.DRks0zaF.js";import{n as g,t as _}from"./markPresentation.BkllJqpM.js";import{t as v}from"./chartNativeProps.D9OhZKAN.js";import{n as y,t as b}from"./useChartPage.CtmhmTT_.js";function x(e,t){let n=(e.length-1)*t,r=Math.floor(n),i=n-r,a=e[r],o=e[Math.ceil(n)];return Number.isFinite(o-a)?a+(o-a)*i:a*(1-i)+o*i}function S({data:e,domain:t}){if(!Array.isArray(e))throw TypeError(`BoxPlot data must be an array`);t!==void 0&&p(t);let n=new Set,r=1/0,i=-1/0,a=Array.from(e,e=>{if(!e||typeof e.id!=`string`||!e.id.trim()||typeof e.label!=`string`||!e.label.trim()||!Array.isArray(e.values))throw TypeError(`BoxPlot groups require an ID, label and values array`);if(n.has(e.id))throw RangeError(`BoxPlot IDs must be unique`);n.add(e.id);for(let t of e.values)if(!Number.isFinite(t))throw TypeError(`BoxPlot values must be finite numbers`);let t=[...e.values].sort((e,t)=>e-t),a={id:e.id,label:e.label,count:t.length,summary:null,positions:null,outliers:[]};if(!t.length)return a;let o=x(t,.25),s=x(t,.5),c=x(t,.75),l=(c-o)*1.5,u=Number.isFinite(l)?o-l:(o/4-(c/4-o/4)*1.5)*4,d=Number.isFinite(l)?c+l:(c/4+(c/4-o/4)*1.5)*4,f=e=>e>=u&&e<=d,p=t.find(f),m=t.length-1;for(;!f(t[m]);)--m;let h=t[m];a.summary={min:t[0],q1:o,median:s,q3:c,max:t[t.length-1],lowerWhisker:p,upperWhisker:h},r=Math.min(r,a.summary.min),i=Math.max(i,a.summary.max);for(let e of t){if(f(e))continue;let t=a.outliers[a.outliers.length-1];t?.value===e?t.count+=1:a.outliers.push({value:e,count:1,position:0})}return a});if(t){if(r<t[0]||i>t[1])throw RangeError(`BoxPlot values must be inside domain`);[r,i]=t}else if(r===1/0)return{groups:a,domain:null,ticks:[]};else if(r===i){let e=Math.max(Math.abs(r)*.01,.5);r=Math.max(-Number.MAX_VALUE,r-e),i=Math.min(Number.MAX_VALUE,i+e)}let o=[r,i];for(let e of a){if(!e.summary)continue;let{q1:t,median:n,q3:r,lowerWhisker:i,upperWhisker:a}=e.summary;e.positions={q1:m(t,o),median:m(n,o),q3:m(r,o),lowerWhisker:m(i,o),upperWhisker:m(a,o)};for(let t of e.outliers)t.position=m(t.value,o)}return{groups:a,domain:o,ticks:f(o,1)}}var C=i(),ee={group:`Группа`,count:`Наблюдения`,min:`Минимум`,q1:`Q1`,median:`Медиана`,q3:`Q3`,max:`Максимум`,lowerWhisker:`Нижний ус`,upperWhisker:`Верхний ус`,outliers:`Выбросы`,empty:`Нет данных`,dataTable:`Статистика`},w=[`min`,`lowerWhisker`,`q1`,`median`,`q3`,`upperWhisker`,`max`];function T(e,t){return[[`count`,String(e.count)],...w.map(n=>[n,e.summary?t(e.summary[n]):`—`]),[`outliers`,e.outliers.length?e.outliers.map(e=>`${t(e.value)}${e.count>1?` × ${e.count}`:``}`).join(`; `):`—`]]}function E({group:e,labels:t,formatValue:n,slotProps:r}){return(0,C.jsxs)(`div`,{"data-ui":`box-plot-tooltip-content`,children:[(0,C.jsxs)(`span`,{children:[(0,C.jsx)(g,{...v(r.tooltipMark),shape:`circle`}),` `,e.label]}),(0,C.jsx)(`table`,{...v(r.tooltipTable,[`role`,`hidden`,`aria-hidden`]),children:(0,C.jsx)(`tbody`,{children:T(e,n).map(([e,n])=>(0,C.jsxs)(`tr`,{children:[(0,C.jsx)(`th`,{scope:`row`,children:t[e]}),(0,C.jsx)(`td`,{children:n})]},e))})})]})}function D({groups:e,label:t,labels:n,formatValue:r,slotProps:i}){return(0,C.jsx)(`div`,{...v(i.tableContainer),children:(0,C.jsxs)(u,{...v(i.table,[`role`,`hidden`,`aria-hidden`]),"data-ui":`box-plot-table`,children:[(0,C.jsxs)(`caption`,{children:[t,`: `,n.dataTable]}),(0,C.jsx)(u.Head,{children:(0,C.jsxs)(u.Row,{children:[(0,C.jsx)(u.HeaderCell,{scope:`col`,children:n.group}),[`count`,...w,`outliers`].map(e=>(0,C.jsx)(u.HeaderCell,{scope:`col`,children:n[e]},e))]})}),(0,C.jsx)(u.Body,{children:e.map(e=>(0,C.jsxs)(u.Row,{children:[(0,C.jsx)(u.HeaderCell,{scope:`row`,children:e.label}),e.summary?T(e,r).map(([e,t])=>(0,C.jsx)(u.Cell,{children:t},e)):(0,C.jsx)(u.Cell,{colSpan:9,children:n.empty})]},e.id))})]})})}var O=e(t(),1),k=(0,O.createContext)(null);function A(){let e=(0,O.useContext)(k);if(!e)throw Error(`BoxPlot parts must be rendered inside BoxPlot`);return e}function j({group:e,slotProps:t}){let n=e.positions,r=e=>`${2+e*96}%`,i=r(n.lowerWhisker),a=r(n.upperWhisker);return(0,C.jsxs)(`svg`,{width:`100%`,height:`64`,"aria-hidden":`true`,children:[(0,C.jsxs)(`g`,{...v(t.whisker),fill:`none`,stroke:`currentColor`,children:[(0,C.jsx)(`line`,{x1:i,x2:a,y1:32,y2:32}),(0,C.jsx)(`line`,{x1:i,x2:i,y1:20,y2:44}),(0,C.jsx)(`line`,{x1:a,x2:a,y1:20,y2:44})]}),(0,C.jsx)(`rect`,{...v(t.box),x:r(n.q1),y:16,width:`${(n.q3-n.q1)*96}%`,height:32,fill:`currentColor`,fillOpacity:.2,stroke:`currentColor`,vectorEffect:`non-scaling-stroke`}),(0,C.jsx)(`line`,{...v(t.median),x1:r(n.median),x2:r(n.median),y1:16,y2:48,stroke:`currentColor`,strokeWidth:3,vectorEffect:`non-scaling-stroke`}),e.outliers.map(e=>(0,C.jsx)(`circle`,{...v(t.outlier),cx:r(e.position),cy:32,r:4,fill:`none`,stroke:`currentColor`,vectorEffect:`non-scaling-stroke`},e.value))]})}function M({children:e,tooltipContent:t}){let{page:n,labels:r,formatValue:i,slotProps:s}=A(),[c,l]=(0,O.useState)(null),[u,d]=(0,O.useState)(null),f=(0,O.useRef)(new Map),p=(0,O.useRef)(null),m=n.rows.filter(e=>e.summary).map(e=>({value:e.id})),g=m.some(e=>e.value===c)?c:m[0]?.value;return u!==null&&!m.some(e=>e.value===u)&&d(null),(0,C.jsx)(`div`,{...v(s.plot),"data-ui":`box-plot-groups`,children:n.rows.map(n=>{let c=v(s.group?.(n),[`hidden`,`aria-hidden`]),_={group:n,labels:r,formatValue:i,active:u===n.id},y=(0,C.jsx)(E,{group:n,labels:r,formatValue:i,slotProps:s}),b=n.summary&&t?t({..._,defaultContent:y}):y,x=b!=null&&b!==!1;return(0,C.jsxs)(`div`,{children:[(0,C.jsx)(`span`,{children:n.label}),n.summary?(0,C.jsx)(o,{...v(s.tooltip,[`ref`]),open:u===n.id&&x,onOpenChange:e=>{e&&p.current!==n.id||d(t=>e?n.id:t===n.id?null:t)},content:b,children:t=>(0,C.jsx)(`span`,{...c,...t,role:`img`,tabIndex:g===n.id?0:-1,"aria-label":`${n.label}: ${r.median} ${i(n.summary.median)}, ${r.q1} ${i(n.summary.q1)}, ${r.q3} ${i(n.summary.q3)}`,"data-ui":`box-plot-group`,ref:e=>{if(t.ref(e),e)return f.current.set(n.id,e),h(e,c.ref,()=>{t.ref(null),f.current.delete(n.id)})},onClick:e=>{c.onClick?.(e),e.defaultPrevented||e.currentTarget.focus()},onPointerEnter:e=>{c.onPointerEnter?.(e),!e.defaultPrevented&&(p.current=n.id,t.onPointerEnter?.(e))},onPointerLeave:e=>{c.onPointerLeave?.(e),e.defaultPrevented||t.onPointerLeave?.(e)},onFocus:e=>{c.onFocus?.(e),!e.defaultPrevented&&(p.current=n.id,l(n.id),e.currentTarget.scrollIntoView?.({block:`nearest`,inline:`nearest`}),t.onFocus?.(e))},onBlur:e=>{c.onBlur?.(e),e.defaultPrevented||t.onBlur?.(e)},onKeyDown:e=>{if(c.onKeyDown?.(e),e.defaultPrevented||e.nativeEvent.isComposing||(t.onKeyDown?.(e),e.defaultPrevented))return;let r=a(m,n.id,e.key,{orientation:`vertical`,loop:!1});r!==void 0&&(e.preventDefault(),f.current.get(r)?.focus())},children:e?(0,C.jsx)(`span`,{"aria-hidden":`true`,style:{display:`contents`,pointerEvents:`none`},children:e({..._,active:_.active&&x,defaultContent:(0,C.jsx)(j,{group:n,slotProps:s})})}):(0,C.jsx)(j,{group:n,slotProps:s})})}):(0,C.jsx)(`p`,{children:r.empty})]},n.id)})})}function N(){let{layout:e,valueLabel:t,formatValue:n,slotProps:r}=A();return e.domain&&(0,C.jsxs)(`div`,{...v(r.axis),"data-ui":`box-plot-axis`,children:[(0,C.jsx)(`span`,{children:t}),(0,C.jsx)(`svg`,{width:`100%`,height:`28`,"aria-hidden":`true`,children:e.ticks.map((e,t)=>(0,C.jsx)(`text`,{x:`${2+e.position*96}%`,y:20,textAnchor:t===0?`start`:t===4?`end`:`middle`,fill:`currentColor`,children:n(e.value)},t))})]})}function P(){let{page:e,label:t,labels:n,formatValue:r,slotProps:i}=A();return(0,C.jsx)(D,{groups:e.rows,label:t,labels:n,formatValue:r,slotProps:i})}function F(){let{page:e,slotProps:t}=A();return(0,C.jsx)(b,{...e,slotProps:t})}function I(){let{layout:e,labels:t}=A();return e.groups.length?null:(0,C.jsx)(`p`,{children:t.empty})}function L({data:e,domain:t,label:n,description:r,valueLabel:i=`Значение`,formatValue:a=String,pageSize:o=20,labels:s={},slotProps:c={},children:l,...u}){let d=(0,O.useMemo)(()=>S({data:e,domain:t}),[e,t?.[0],t?.[1]]),f={...ee,...s};if([n,i,...Object.values(f)].some(e=>typeof e!=`string`||!e.trim()))throw TypeError(`BoxPlot labels must be nonempty strings`);if(typeof a!=`function`)throw TypeError(`BoxPlot formatter must be a function`);if(r!==void 0&&typeof r!=`string`)throw TypeError(`BoxPlot description must be a string`);let p=(0,O.useId)(),m={layout:d,page:y(d.groups,o),label:n,labels:f,valueLabel:i,formatValue:a,slotProps:c};return(0,C.jsxs)(`figure`,{...v(u,[`role`]),"data-ui":`box-plot`,"aria-labelledby":`${p}-label`,"aria-describedby":r===void 0?void 0:`${p}-description`,children:[(0,C.jsx)(`figcaption`,{id:`${p}-label`,children:n}),r!==void 0&&(0,C.jsx)(`p`,{id:`${p}-description`,children:r}),(0,C.jsx)(k.Provider,{value:m,children:l===void 0?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(I,{}),(0,C.jsx)(M,{}),(0,C.jsx)(N,{}),(0,C.jsx)(P,{}),(0,C.jsx)(F,{})]}):l})]})}var R=Object.assign(L,{Plot:M,Axis:N,Table:P,Pagination:F,Empty:I}),z={root:`_root_q2jl6_3`,plot:`_plot_q2jl6_31`,group:`_group_q2jl6_49`,axis:`_axis_q2jl6_75`,tooltip:`_tooltip_q2jl6_101`,tooltipTable:`_tooltipTable_q2jl6_125`,mark:`_mark_q2jl6_151`,tableContainer:`_tableContainer_q2jl6_157`,table:`_table_q2jl6_157`,pagination:`_pagination_q2jl6_197`,pageInput:`_pageInput_q2jl6_209`},B=(...e)=>e.filter(Boolean).join(` `);function V({className:e,slotProps:t={},...n}){return(0,C.jsx)(R,{...n,className:B(z.root,e),slotProps:{...t,plot:{...t.plot,className:B(z.plot,t.plot?.className)},group:e=>{let n=t.group?.(e);return{...n,className:B(z.group,n?.className)}},axis:{...t.axis,className:B(z.axis,t.axis?.className)},tooltip:{...t.tooltip,className:B(s.root,z.tooltip,t.tooltip?.className)},tooltipTable:{...t.tooltipTable,className:B(z.tooltipTable,t.tooltipTable?.className)},tooltipMark:{...t.tooltipMark,className:B(_.root,z.mark,t.tooltipMark?.className)},tableContainer:{...t.tableContainer,className:B(z.tableContainer,t.tableContainer?.className)},table:{...t.table,className:B(`dreadnought-text-table`,d.root,z.table,t.table?.className)},pagination:{...t.pagination,className:B(z.pagination,t.pagination?.className)},paginationButton:{...t.paginationButton,className:B(c.root,c.variants.secondary,c.sizes.compact,t.paginationButton?.className)},pageInput:{...t.pageInput,className:B(z.pageInput,t.pageInput?.className)}}})}var H=Object.assign(V,{Plot:R.Plot,Axis:R.Axis,Table:R.Table,Pagination:R.Pagination,Empty:R.Empty}),U=[{id:`search`,label:`Поиск`,values:[80,90,100,110,120,130,140,150,320]},{id:`catalog`,label:`Каталог`,values:[100,120,140,160,180,200,220,240,260]},{id:`cart`,label:`Корзина`,values:[70,90,100,110,120,130,140,150,160]}];function W(){return(0,C.jsx)(H,{label:`Время ответа сервисов`,data:U,domain:[0,400],valueLabel:`Время, мс`,formatValue:e=>`${e} мс`})}var G=`import { BoxPlot } from '@dreadnought/ui/react';\r
\r
const data = [\r
  { id: 'search', label: 'Поиск', values: [80, 90, 100, 110, 120, 130, 140, 150, 320] },\r
  { id: 'catalog', label: 'Каталог', values: [100, 120, 140, 160, 180, 200, 220, 240, 260] },\r
  { id: 'cart', label: 'Корзина', values: [70, 90, 100, 110, 120, 130, 140, 150, 160] },\r
];\r
\r
export function BoxPlotBasicDemo() {\r
  return (\r
    <BoxPlot\r
      label="Время ответа сервисов"\r
      data={data}\r
      domain={[0, 400]}\r
      valueLabel="Время, мс"\r
      formatValue={(value) => \`\${value} мс\`}\r
    />\r
  );\r
}\r
`,K=[{id:`batch`,label:`Партия датчиков`,values:[-20,18,19,20,20,20,21,22,60,60]}];function q(){return(0,C.jsx)(H,{label:`Выбросы в измерениях температуры`,data:K,domain:[-20,60],valueLabel:`Температура, °C`,formatValue:e=>`${e} °C`})}var J=`import { BoxPlot } from '@dreadnought/ui/react';\r
\r
const data = [\r
  { id: 'batch', label: 'Партия датчиков', values: [-20, 18, 19, 20, 20, 20, 21, 22, 60, 60] },\r
];\r
\r
export function BoxPlotOutliersDemo() {\r
  return (\r
    <BoxPlot\r
      label="Выбросы в измерениях температуры"\r
      data={data}\r
      domain={[-20, 60]}\r
      valueLabel="Температура, °C"\r
      formatValue={(value) => \`\${value} °C\`}\r
    />\r
  );\r
}\r
`,Y=[{id:`constant`,label:`Три одинаковых измерения`,values:[5,5,5]},{id:`single`,label:`Одно измерение`,values:[5]},{id:`empty`,label:`Измерения ещё не поступили`,values:[]}];function X(){let[e,t]=(0,O.useState)(!0);return(0,C.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,C.jsx)(l,{variant:`secondary`,style:{justifySelf:`start`},onClick:()=>t(!e),children:e?`Очистить данные`:`Вернуть измерения`}),(0,C.jsx)(H,{label:`Неполные данные`,data:e?Y:[]})]})}var Z=`import { useState } from 'react';\r
import { BoxPlot, Button } from '@dreadnought/ui/react';\r
\r
const data = [\r
  { id: 'constant', label: 'Три одинаковых измерения', values: [5, 5, 5] },\r
  { id: 'single', label: 'Одно измерение', values: [5] },\r
  { id: 'empty', label: 'Измерения ещё не поступили', values: [] },\r
];\r
\r
export function BoxPlotStatesDemo() {\r
  const [loaded, setLoaded] = useState(true);\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <Button\r
        variant="secondary"\r
        style={{ justifySelf: 'start' }}\r
        onClick={() => setLoaded(!loaded)}\r
      >\r
        {loaded ? 'Очистить данные' : 'Вернуть измерения'}\r
      </Button>\r
      <BoxPlot label="Неполные данные" data={loaded ? data : []} />\r
    </div>\r
  );\r
}\r
`,Q=Array.from({length:12},(e,t)=>({id:`team-${t}`,label:`Команда ${t+1}`,values:Array.from({length:1e3},(e,n)=>10+(n*17+t*11)%70)}));function te(){return(0,C.jsx)(H,{label:`12 команд — 12 000 наблюдений`,data:Q,domain:[0,100],valueLabel:`Время, мин`,pageSize:3})}var ne=`import { BoxPlot } from '@dreadnought/ui/react';\r
\r
const data = Array.from({ length: 12 }, (_, index) => ({\r
  id: \`team-\${index}\`,\r
  label: \`Команда \${index + 1}\`,\r
  values: Array.from({ length: 1000 }, (_, sample) => 10 + ((sample * 17 + index * 11) % 70)),\r
}));\r
\r
export function BoxPlotGroupsDemo() {\r
  return (\r
    <BoxPlot\r
      label="12 команд — 12 000 наблюдений"\r
      data={data}\r
      domain={[0, 100]}\r
      valueLabel="Время, мин"\r
      pageSize={3}\r
    />\r
  );\r
}\r
`,re=[{id:`search`,label:`Поиск`,values:[80,90,100,110,120,130,140,150,320]},{id:`catalog`,label:`Каталог`,values:[120,150,170,180,190,210,240]},{id:`checkout`,label:`Оформление`,values:[180,190,200,210,220]}];function ie(){let{layout:e,page:t}=A();return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`p`,{children:[`Общая шкала: `,e.domain?.join(`–`),` мс. Страница `,t.page,` из `,t.count,`.`]}),(0,C.jsx)(l,{size:`compact`,variant:`secondary`,style:{justifySelf:`start`},disabled:t.page===t.count,onClick:()=>t.change(t.page+1),children:`Следующие сервисы`})]})}function ae({group:e}){let t=e.positions,n=e=>`${2+e*96}%`;return(0,C.jsx)(`svg`,{width:`100%`,height:`64`,"aria-hidden":`true`,style:{display:`block`},children:(0,C.jsxs)(`g`,{stroke:`currentColor`,fill:`none`,children:[(0,C.jsx)(`line`,{x1:n(t.lowerWhisker),x2:n(t.upperWhisker),y1:32,y2:32}),(0,C.jsx)(`line`,{x1:n(t.lowerWhisker),x2:n(t.lowerWhisker),y1:24,y2:40}),(0,C.jsx)(`line`,{x1:n(t.upperWhisker),x2:n(t.upperWhisker),y1:24,y2:40}),(0,C.jsx)(`rect`,{x:n(t.q1),y:12,width:`${(t.q3-t.q1)*96}%`,height:40,rx:8,fill:`currentColor`,fillOpacity:.25}),(0,C.jsx)(`line`,{x1:n(t.median),x2:n(t.median),y1:12,y2:52,strokeWidth:3}),e.outliers.map(e=>(0,C.jsx)(`circle`,{cx:n(e.position),cy:32,r:4},e.value))]})})}function oe(){return(0,C.jsxs)(H,{label:`Свои боксы на общей шкале`,data:re,valueLabel:`Время, мс`,pageSize:2,children:[(0,C.jsx)(ie,{}),(0,C.jsx)(H.Axis,{}),(0,C.jsx)(H.Plot,{tooltipContent:({group:e,defaultContent:t})=>(0,C.jsxs)(`div`,{children:[t,(0,C.jsxs)(`p`,{children:[`Всего измерений: `,e.count]})]}),children:e=>(0,C.jsx)(ae,{...e})}),(0,C.jsx)(H.Table,{}),(0,C.jsx)(H.Pagination,{}),(0,C.jsx)(H.Empty,{})]})}var se=`import { Button, BoxPlot, useBoxPlot, type BoxPlotRenderContext } from '@dreadnought/ui/react';\r
\r
const data = [\r
  { id: 'search', label: 'Поиск', values: [80, 90, 100, 110, 120, 130, 140, 150, 320] },\r
  { id: 'catalog', label: 'Каталог', values: [120, 150, 170, 180, 190, 210, 240] },\r
  { id: 'checkout', label: 'Оформление', values: [180, 190, 200, 210, 220] },\r
];\r
\r
function Summary() {\r
  const { layout, page } = useBoxPlot();\r
  return (\r
    <>\r
      <p>\r
        Общая шкала: {layout.domain?.join('–')} мс. Страница {page.page} из {page.count}.\r
      </p>\r
      <Button\r
        size="compact"\r
        variant="secondary"\r
        style={{ justifySelf: 'start' }}\r
        disabled={page.page === page.count}\r
        onClick={() => page.change(page.page + 1)}\r
      >\r
        Следующие сервисы\r
      </Button>\r
    </>\r
  );\r
}\r
\r
function RoundedBox({ group }: BoxPlotRenderContext) {\r
  const positions = group.positions!;\r
  const x = (position: number) => \`\${2 + position * 96}%\`;\r
  return (\r
    <svg width="100%" height="64" aria-hidden="true" style={{ display: 'block' }}>\r
      <g stroke="currentColor" fill="none">\r
        <line x1={x(positions.lowerWhisker)} x2={x(positions.upperWhisker)} y1={32} y2={32} />\r
        <line x1={x(positions.lowerWhisker)} x2={x(positions.lowerWhisker)} y1={24} y2={40} />\r
        <line x1={x(positions.upperWhisker)} x2={x(positions.upperWhisker)} y1={24} y2={40} />\r
        <rect\r
          x={x(positions.q1)}\r
          y={12}\r
          width={\`\${(positions.q3 - positions.q1) * 96}%\`}\r
          height={40}\r
          rx={8}\r
          fill="currentColor"\r
          fillOpacity={0.25}\r
        />\r
        <line x1={x(positions.median)} x2={x(positions.median)} y1={12} y2={52} strokeWidth={3} />\r
        {group.outliers.map((outlier) => (\r
          <circle key={outlier.value} cx={x(outlier.position)} cy={32} r={4} />\r
        ))}\r
      </g>\r
    </svg>\r
  );\r
}\r
\r
export function BoxPlotCompositionDemo() {\r
  return (\r
    <BoxPlot label="Свои боксы на общей шкале" data={data} valueLabel="Время, мс" pageSize={2}>\r
      <Summary />\r
      <BoxPlot.Axis />\r
      <BoxPlot.Plot\r
        tooltipContent={({ group, defaultContent }) => (\r
          <div>\r
            {defaultContent}\r
            <p>Всего измерений: {group.count}</p>\r
          </div>\r
        )}\r
      >\r
        {(context) => <RoundedBox {...context} />}\r
      </BoxPlot.Plot>\r
      <BoxPlot.Table />\r
      <BoxPlot.Pagination />\r
      <BoxPlot.Empty />\r
    </BoxPlot>\r
  );\r
}\r
`,$={...n(`boxplot`),title:`BoxPlot`,description:`Медиана, разброс и выбросы в нескольких выборках.`,usage:`Сравнивайте время ответа, сроки выполнения или измерения. Полоса внутри бокса — медиана, сам бокс — средние 50% данных, усы — крайние значения без выбросов, отдельные точки — выбросы. Для формы распределения одной выборки используйте Histogram.`,primaryProps:[`data`,`label`,`domain`,`valueLabel`,`formatValue`,`pageSize`],adapterDescription:`BoxPlotAdapter связывает статистику с SVG, Tooltip, Mark, навигацией коллекций и таблицей. Работает без темы и без измерения DOM.`,logicDescription:`buildBoxPlotLayout вычисляет статистики и нормализованные координаты без React и DOM; возвращает общую шкалу и сгруппированные выбросы.`,notes:[(0,C.jsx)(C.Fragment,{children:`Свои children задают состав и порядок Plot, Axis, Table, Pagination и Empty. Без children выводится готовый набор; null оставляет подпись. useBoxPlot возвращает layout всех групп, page с текущими группами, labels, formatValue и slotProps. Общая шкала не меняется при перелистывании. Части и хук требуют ближайший BoxPlot или BoxPlotAdapter. Plot.children получает group, active, labels, formatValue и defaultContent рисунка; tooltipContent — те же поля с defaultContent подсказки. null/undefined/false отключают Tooltip. Свой рисунок декоративен: исходный span сохраняет ref, фокус, доступное имя и события. Не добавляйте интерактивных потомков. При замене таблицы сохраняйте точные статистики и выбросы, включая число совпадений.`}),(0,C.jsxs)(C.Fragment,{children:[`Квартили Q1/Q3 и медиана рассчитываются линейной интерполяцией type 7: позиция p × (n − 1). Метод указан явно, потому что разные статистические пакеты могут давать разные квартили на маленьких выборках.`,` `,(0,C.jsx)(`a`,{href:`https://search.r-project.org/R/refmans/stats/html/quantile.html`,children:`Описание метода в R`}),`.`]}),(0,C.jsxs)(C.Fragment,{children:[`IQR = Q3 − Q1. Усы доходят до крайних наблюдений внутри [Q1 − 1.5 IQR; Q3 + 1.5 IQR], а не до самих границ. Остальные наблюдения — выбросы; это не означает ошибку измерения.`,` `,(0,C.jsx)(`a`,{href:`https://itl.nist.gov/div898/handbook/prc/section1/prc16.htm`,children:`Правило выбросов NIST`}),`.`]}),(0,C.jsx)(C.Fragment,{children:`Совпадающие выбросы занимают одну точку. В Tooltip и таблице записано точное значение и число совпадений, например «60 °C × 2». Никакие наблюдения не удаляются.`}),(0,C.jsx)(C.Fragment,{children:`domain задаёт общую шкалу для всех групп и страниц. Без него берутся минимум и максимум всех данных. Для постоянной выборки диапазон расширяется на max(|value| × 0.01, 0.5). Значения вне явного domain, NaN и Infinity отклоняются.`}),(0,C.jsx)(C.Fragment,{children:`Пустая группа остаётся с надписью «Нет данных», не рисует ноль и не участвует в диапазоне. Для одного значения и одинаковых чисел бокс схлопывается в линию медианы.`}),(0,C.jsx)(C.Fragment,{children:`Tab входит в график один раз. Стрелки вверх/вниз и Home/End перемещают фокус между непустыми группами текущей страницы, Escape закрывает Tooltip. На сенсорном экране нажмите бокс. Таблица прокручивается внутри контейнера.`}),(0,C.jsx)(C.Fragment,{children:`pageSize ограничивает одновременно график и таблицу, но статистики и шкала рассчитываются по всем данным. Сортировка каждой выборки O(n log n), память O(n); передавайте неизменяемые массивы. Уникальные выбросы рисуются без прореживания: для десятков тысяч выбросов в одной группе рассмотрите Histogram.`})],examples:[{id:`boxplot-basic`,title:`Сравнить скорость сервисов`,description:`У поиска медиана 120 мс и отдельный медленный ответ 320 мс. У каталога медиана 180 мс и более широкий разброс. Наведите указатель или нажмите Tab, чтобы прочитать точные статистики.`,demo:(0,C.jsx)(W,{}),code:G},{id:`boxplot-outliers`,title:`Выбросы с обеих сторон`,description:`Большинство измерений около 20 °C. Точки −20 °C и 60 °C лежат за усами. Значение 60 °C встретилось дважды — в подсказке и таблице это отмечено множителем.`,demo:(0,C.jsx)(q,{}),code:J},{id:`boxplot-states`,title:`Одинаковые, одиночные и пустые данные`,description:`Первые две группы показывают медиану 5 без искусственного разброса. Третья группа не имеет измерений. Кнопка очищает и возвращает весь набор.`,demo:(0,C.jsx)(X,{}),code:Z},{id:`boxplot-groups`,title:`Много групп на общей шкале`,description:`12 000 чисел сводятся к статистикам 12 команд. Перелистывайте по три группы: график и таблица меняются вместе, шкала 0–100 остаётся прежней.`,demo:(0,C.jsx)(te,{}),code:ne},{id:`boxplot-composition`,title:`Свой рисунок и состав частей`,description:`Боксы со скруглением используют готовые квартили, усы и выбросы. Шкала перенесена выше рисунка. Кнопка перелистывает график и таблицу вместе; общая шкала остаётся прежней.`,demo:(0,C.jsx)(oe,{}),code:se}]};function ce(){return(0,C.jsx)(r,{component:`boxplot`,doc:$})}export{ce as BoxPlotPage,$ as boxPlotDoc};