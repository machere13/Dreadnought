import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.DjsrwVlv.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{i as a}from"./menuPresentation.m9t7rN1X.js";import{n as o,t as s}from"./tooltipPresentation.CMA35jor.js";import{n as c,t as l}from"./Button.COqypZuO.js";import{a as u,i as d}from"./Table.C0UYSQtf.js";import{r as f,t as p}from"./linearScale.IfGEYDzO.js";import{t as m}from"./attachRef.DRks0zaF.js";import{n as h,t as g}from"./markPresentation.BkllJqpM.js";import{t as _}from"./chartNativeProps.D9OhZKAN.js";import{n as v,t as y}from"./useChartPage.CtmhmTT_.js";function b(e){if(!Array.isArray(e))throw TypeError(`Heatmap categories must be arrays`);let t=new Set;return e.map(e=>{if(!e||typeof e.id!=`string`||!e.id.trim()||typeof e.label!=`string`)throw TypeError(`Heatmap categories require a nonempty ID and a label`);if(t.has(e.id))throw RangeError(`Heatmap category IDs must be unique per axis`);return t.add(e.id),{...e}})}function x(e){if(!e||typeof e!=`object`)throw TypeError(`Heatmap options required`);let t=b(e.columns),n=b(e.rows);if(!Array.isArray(e.data))throw TypeError(`Heatmap data must be an array`);e.domain!==void 0&&f(e.domain);let r=new Set(t.map(e=>e.id)),i=new Set(n.map(e=>e.id)),a=new Map,o=1/0,s=-1/0;for(let t of e.data){if(!t||!r.has(t.column)||!i.has(t.row))throw RangeError(`Heatmap coordinates must reference known categories`);if(t.value!==null&&!Number.isFinite(t.value))throw TypeError(`Heatmap values must be finite numbers or null`);let n=JSON.stringify([t.row,t.column]);if(a.has(n))throw RangeError(`Heatmap coordinates must be unique`);if(a.set(n,t.value),t.value!==null){if(e.domain&&(t.value<e.domain[0]||t.value>e.domain[1]))throw RangeError(`Heatmap values must be inside the domain`);o=Math.min(o,t.value),s=Math.max(s,t.value)}}let c=e.domain?[...e.domain]:o===1/0?null:[o,s];return{columns:t,rows:n,cells:n.flatMap((e,n)=>t.map((t,r)=>{let i=JSON.stringify([e.id,t.id]),o=a.get(i)??null;return{id:i,column:t,row:e,columnIndex:r,rowIndex:n,value:o,intensity:o===null||c===null?null:c[0]===c[1]?.5:p(o,c)}})),domain:c}}var S=e(t(),1),C=(0,S.createContext)(null);function w(){let e=(0,S.useContext)(C);if(!e)throw Error(`Heatmap parts must be rendered inside Heatmap`);return e}var T=i();function E({layout:e,label:t,labels:n,formatValue:r,showValues:i,slotProps:s,children:c,tooltipContent:l}){let[u,d]=(0,S.useState)(null),[f,p]=(0,S.useState)(!1),[g,v]=(0,S.useState)(null),y=(0,S.useRef)(null),b=(0,S.useRef)(null),x=(0,S.useRef)(new Map),C=(0,S.useRef)(()=>{}),w=e.cells.find(e=>e.id===u);u!==null&&!w&&(d(null),p(!1));let E=e.cells.some(e=>e.id===g)?g:e.cells[0]?.id;function D(e){e?.element.isConnected&&x.current.get(e.id)===e.element&&(d(e.id),C.current(e.element))}let O=w?(0,T.jsx)(`table`,{..._(s.tooltipTable,[`role`,`hidden`,`aria-hidden`]),children:(0,T.jsxs)(`tbody`,{children:[(0,T.jsxs)(`tr`,{children:[(0,T.jsx)(`td`,{}),(0,T.jsx)(`th`,{scope:`row`,children:n.row}),(0,T.jsx)(`td`,{children:w.row.label||w.row.id})]}),(0,T.jsxs)(`tr`,{children:[(0,T.jsx)(`td`,{}),(0,T.jsx)(`th`,{scope:`row`,children:n.column}),(0,T.jsx)(`td`,{children:w.column.label||w.column.id})]}),(0,T.jsxs)(`tr`,{children:[(0,T.jsx)(`td`,{children:(0,T.jsx)(h,{..._(s.tooltipMark?.(w),[`aria-hidden`]),shape:`circle`})}),(0,T.jsx)(`th`,{scope:`row`,children:n.value}),(0,T.jsx)(`td`,{children:w.value===null?n.missing:r(w.value)})]})]})}):null,k=w&&l?l({cell:w,active:!0,labels:n,formatValue:r,showValues:i,defaultContent:O}):O,A=k!=null&&k!==!1;return!A&&f&&p(!1),(0,T.jsx)(o,{..._(s.tooltip,[`ref`]),content:k,open:!!w&&f&&A,onOpenChange:p,onPointerLeave:e=>{s.tooltip?.onPointerLeave?.(e),e.defaultPrevented||D(y.current)},children:({ref:o,...l})=>(C.current=o,e.cells.length===0?null:(0,T.jsx)(`div`,{..._(s.viewport),"data-ui":`heatmap-viewport`,children:(0,T.jsxs)(`div`,{..._(s.grid),role:`group`,"aria-label":t,"data-ui":`heatmap-grid`,style:{...s.grid?.style,display:`grid`,gridTemplateColumns:`minmax(6rem, max-content) repeat(${e.columns.length}, minmax(var(--dreadnought-heatmap-cell-min-width, 44px), 1fr))`},children:[(0,T.jsxs)(`span`,{..._(s.axisLabel),children:[n.row,` / `,n.column]}),e.columns.map(e=>(0,S.createElement)(`span`,{..._(s.axisLabel),key:e.id},e.label||e.id)),e.rows.map((e,t)=>(0,S.createElement)(`span`,{..._(s.axisLabel),key:e.id,style:{...s.axisLabel?.style,gridColumn:1,gridRow:t+2}},e.label||e.id)),e.cells.map(t=>{let o=_(s.cell?.(t),[`hidden`,`aria-hidden`]),u=w?.id===t.id,p=t.value===null?n.missing:r(t.value);return(0,S.createElement)(`span`,{...o,key:t.id,role:`img`,tabIndex:E===t.id?0:-1,"aria-label":`${t.row.label||t.row.id}, ${t.column.label||t.column.id}: ${p}`,"aria-describedby":u?l[`aria-describedby`]:void 0,"data-ui":`heatmap-cell`,"data-missing":t.value===null||void 0,"data-active":u&&!!l[`aria-describedby`]||void 0,style:{...o.style,gridColumn:t.columnIndex+2,gridRow:t.rowIndex+2},ref:e=>{if(e)return x.current.set(t.id,e),m(e,o.ref,()=>x.current.delete(t.id))},onClick:e=>{o.onClick?.(e),e.defaultPrevented||e.currentTarget.focus()},onPointerEnter:e=>{o.onPointerEnter?.(e),!e.defaultPrevented&&(b.current={id:t.id,element:e.currentTarget},d(t.id),l.onPointerEnter?.(e))},onPointerLeave:e=>{if(o.onPointerLeave?.(e),e.defaultPrevented)return;b.current=null;let t=l[`aria-describedby`]?e.currentTarget.ownerDocument.getElementById(l[`aria-describedby`]):null,n=e.relatedTarget;n instanceof Node&&t?.contains(n)||D(y.current),l.onPointerLeave?.(e)},onFocus:e=>{o.onFocus?.(e),!e.defaultPrevented&&(y.current={id:t.id,element:e.currentTarget},v(t.id),d(t.id),e.currentTarget.scrollIntoView?.({block:`nearest`,inline:`nearest`}),l.onFocus?.(e))},onBlur:e=>{o.onBlur?.(e),!e.defaultPrevented&&(y.current=null,D(b.current),l.onBlur?.(e))},onKeyDown:n=>{if(o.onKeyDown?.(n),n.defaultPrevented||n.nativeEvent.isComposing||(l.onKeyDown?.(n),n.defaultPrevented))return;let r=n.key===`ArrowUp`||n.key===`ArrowDown`,i=e.cells.filter(e=>r?e.columnIndex===t.columnIndex:e.rowIndex===t.rowIndex),s=a(i.map(({id:e})=>({value:e})),t.id,n.key,{orientation:r?`vertical`:`horizontal`,loop:!1});s!==void 0&&(n.preventDefault(),x.current.get(s)?.focus())}},c?(0,T.jsx)(`span`,{inert:!0,"aria-hidden":`true`,style:{display:`contents`,pointerEvents:`none`},children:c({cell:t,active:u&&f&&A,labels:n,formatValue:r,showValues:i,defaultContent:t.value===null?`—`:i?r(t.value):null})}):t.value===null?`—`:i?r(t.value):null)})]})}))})}function D({cells:e,label:t,labels:n,formatValue:r,slotProps:i}){return(0,T.jsx)(`div`,{..._(i.tableContainer),children:(0,T.jsxs)(u,{..._(i.table,[`role`,`hidden`,`aria-hidden`]),"data-ui":`heatmap-table`,children:[(0,T.jsxs)(`caption`,{children:[t,`: `,n.dataTable]}),(0,T.jsx)(u.Head,{children:(0,T.jsxs)(u.Row,{children:[(0,T.jsx)(u.HeaderCell,{scope:`col`,children:n.row}),(0,T.jsx)(u.HeaderCell,{scope:`col`,children:n.column}),(0,T.jsx)(u.HeaderCell,{scope:`col`,children:n.value})]})}),(0,T.jsx)(u.Body,{children:e.map(e=>(0,T.jsxs)(u.Row,{children:[(0,T.jsx)(u.HeaderCell,{scope:`row`,children:e.row.label||e.row.id}),(0,T.jsx)(u.Cell,{children:e.column.label||e.column.id}),(0,T.jsx)(u.Cell,{children:e.value===null?n.missing:r(e.value)})]},e.id))})]})})}function O(e){return(0,T.jsx)(E,{...w(),...e})}function k(){let{page:e,...t}=w();return(0,T.jsx)(D,{...t,cells:e.rows})}function A(){let{page:e,slotProps:t}=w();return(0,T.jsx)(y,{...e,slotProps:t})}function j(){let{hasValues:e,labels:t}=w();return e?null:(0,T.jsx)(`p`,{children:t.empty})}function M({children:e}){let{layout:t,hasValues:n,labels:r,formatValue:i,slotProps:a}=w(),o=t.domain;if(!o||!n)return null;let s=(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`span`,{children:r.value}),(0,T.jsx)(`span`,{children:i(o[0])}),(0,T.jsx)(`span`,{..._(a.scale),"aria-hidden":`true`,"data-ui":`heatmap-scale`,"data-constant":o[0]===o[1]||void 0}),o[0]!==o[1]&&(0,T.jsx)(`span`,{children:i(o[1])})]});return(0,T.jsx)(`div`,{..._(a.legend),role:`group`,"aria-label":r.legend,"data-ui":`heatmap-legend`,children:e?e({domain:o,labels:r,formatValue:i,defaultContent:s}):s})}var N={column:`Столбец`,row:`Строка`,value:`Значение`,missing:`Нет данных`,empty:`Нет значений для отображения`,legend:`Цветовая шкала`,dataTable:`Все данные`};function P({columns:e,rows:t,data:n,domain:r,label:i,description:a,formatValue:o=String,showValues:s=!0,pageSize:c=50,labels:l={},slotProps:u={},children:d,...f}){let p=(0,S.useMemo)(()=>x({columns:e,rows:t,data:n,domain:r}),[e,t,n,r?.[0],r?.[1]]),m={...N,...l};if([i,...Object.values(m)].some(e=>typeof e!=`string`||!e.trim()))throw TypeError(`Heatmap labels must be nonempty strings`);if(a!==void 0&&typeof a!=`string`)throw TypeError(`Heatmap description must be a string`);if(typeof o!=`function`)throw TypeError(`Heatmap formatter must be a function`);let h=(0,S.useId)(),g=p.cells.some(e=>e.value!==null),y=v(p.cells,c);return(0,T.jsxs)(`figure`,{..._(f,[`role`]),"aria-labelledby":`${h}-label`,"aria-describedby":a===void 0?void 0:`${h}-description`,"data-ui":`heatmap`,children:[(0,T.jsx)(`figcaption`,{id:`${h}-label`,children:i}),a!==void 0&&(0,T.jsx)(`p`,{id:`${h}-description`,children:a}),(0,T.jsx)(C.Provider,{value:{layout:p,hasValues:g,label:i,labels:m,formatValue:o,showValues:s,slotProps:u,page:y},children:d===void 0?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(O,{}),(0,T.jsx)(j,{}),(0,T.jsx)(M,{}),(0,T.jsx)(k,{}),(0,T.jsx)(A,{})]}):d})]})}var F=Object.assign(P,{Plot:O,Legend:M,Table:k,Pagination:A,Empty:j}),I={root:`_root_b4wn3_3`,viewport:`_viewport_b4wn3_33`,grid:`_grid_b4wn3_45`,axisLabel:`_axisLabel_b4wn3_57`,cell:`_cell_b4wn3_79`,legend:`_legend_b4wn3_129`,scale:`_scale_b4wn3_157`,tooltipTable:`_tooltipTable_b4wn3_213`,tableContainer:`_tableContainer_b4wn3_235`,table:`_table_b4wn3_235`,pagination:`_pagination_b4wn3_275`,pageInput:`_pageInput_b4wn3_287`};function L(e,t){let n=`var(--dreadnought-heatmap-missing-bg)`,r=`var(--dreadnought-heatmap-text)`;if(e!==null){let i=t===`diverging`;n=`color-mix(in srgb, var(--dreadnought-heatmap-${i?e<=.5?`negative`:`middle`:`low`}), var(--dreadnought-heatmap-${i?e<=.5?`middle`:`positive`:`high`}) ${(i?e<=.5?e*2:e*2-1:e)*100}%)`,r=i||e>=.42?`var(--dreadnought-heatmap-text-on-light)`:`var(--dreadnought-heatmap-text-on-dark)`}return{"--heatmap-cell-bg":n,"--heatmap-cell-text":r}}var R=(...e)=>e.filter(Boolean).join(` `);function ee({colorScale:e=`sequential`,className:t,slotProps:n={},...r}){if(e!==`sequential`&&e!==`diverging`)throw TypeError(`Heatmap colorScale must be sequential or diverging`);return(0,T.jsx)(F,{...r,"data-color-scale":e,className:R(I.root,t),slotProps:{...n,viewport:{...n.viewport,className:R(I.viewport,n.viewport?.className)},grid:{...n.grid,className:R(I.grid,n.grid?.className)},axisLabel:{...n.axisLabel,className:R(I.axisLabel,n.axisLabel?.className)},cell:t=>{let r=n.cell?.(t);return{...r,className:R(I.cell,r?.className),style:{...L(t.intensity,e),...r?.style}}},tooltip:{...n.tooltip,className:R(s.root,n.tooltip?.className)},tooltipTable:{...n.tooltipTable,className:R(I.tooltipTable,n.tooltipTable?.className)},tooltipMark:t=>{let r=n.tooltipMark?.(t),i=L(t.intensity,e);return{...r,className:R(g.root,r?.className),style:{"--dreadnought-mark-color":i[`--heatmap-cell-bg`],...r?.style}}},legend:{...n.legend,className:R(I.legend,n.legend?.className)},scale:{...n.scale,className:R(I.scale,n.scale?.className)},table:{...n.table,className:R(`dreadnought-text-table`,d.root,I.table,n.table?.className)},tableContainer:{...n.tableContainer,className:R(I.tableContainer,n.tableContainer?.className)},pagination:{...n.pagination,className:R(I.pagination,n.pagination?.className)},paginationButton:{...n.paginationButton,className:R(c.root,c.variants.secondary,c.sizes.compact,n.paginationButton?.className)},pageInput:{...n.pageInput,className:R(I.pageInput,n.pageInput?.className)}}})}var z=Object.assign(ee,{Plot:F.Plot,Legend:F.Legend,Table:F.Table,Pagination:F.Pagination,Empty:F.Empty}),B=[`Пн`,`Вт`,`Ср`,`Чт`,`Пт`,`Сб`,`Вс`].map(e=>({id:e,label:e})),V=[`Поддержка`,`Разработка`,`Дизайн`].map(e=>({id:e,label:e})),te=[[12,18,24,16,22,4,0],[6,9,14,20,16,0,0],[8,12,6,10,14,0,0]],ne=V.flatMap((e,t)=>B.map((n,r)=>({row:e.id,column:n.id,value:te[t][r]})));function re(){return(0,T.jsx)(z,{label:`Закрытые задачи за неделю`,columns:B,rows:V,data:ne,domain:[0,24],labels:{column:`День`,row:`Команда`,value:`Задачи`},pageSize:7})}var ie=`import { Heatmap } from '@dreadnought/ui/react';\r
\r
const columns = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((day) => ({ id: day, label: day }));\r
const rows = ['Поддержка', 'Разработка', 'Дизайн'].map((team) => ({ id: team, label: team }));\r
const counts = [\r
  [12, 18, 24, 16, 22, 4, 0],\r
  [6, 9, 14, 20, 16, 0, 0],\r
  [8, 12, 6, 10, 14, 0, 0],\r
];\r
const data = rows.flatMap((row, r) =>\r
  columns.map((column, c) => ({\r
    row: row.id,\r
    column: column.id,\r
    value: counts[r][c],\r
  })),\r
);\r
\r
export function HeatmapBasicDemo() {\r
  return (\r
    <Heatmap\r
      label="Закрытые задачи за неделю"\r
      columns={columns}\r
      rows={rows}\r
      data={data}\r
      domain={[0, 24]}\r
      labels={{ column: 'День', row: 'Команда', value: 'Задачи' }}\r
      pageSize={7}\r
    />\r
  );\r
}\r
`,H=[`Январь`,`Февраль`,`Март`].map(e=>({id:e,label:e})),U=[`Поиск`,`Соцсети`,`Рассылки`].map(e=>({id:e,label:e})),W=[[-20,-5,10],[0,15,20],[-10,5,0]],G=U.flatMap((e,t)=>H.map((n,r)=>({row:e.id,column:n.id,value:W[t][r]})));function K(){return(0,T.jsx)(z,{label:`Отклонение от плана`,description:`Синий — ниже плана, светлый — по плану, оранжевый — выше.`,columns:H,rows:U,data:G,domain:[-20,20],colorScale:`diverging`,formatValue:e=>`${e>0?`+`:``}${e}%`,labels:{column:`Месяц`,row:`Канал`,value:`Отклонение`}})}var q=`import { Heatmap } from '@dreadnought/ui/react';\r
\r
const columns = ['Январь', 'Февраль', 'Март'].map((month) => ({ id: month, label: month }));\r
const rows = ['Поиск', 'Соцсети', 'Рассылки'].map((channel) => ({ id: channel, label: channel }));\r
const changes = [\r
  [-20, -5, 10],\r
  [0, 15, 20],\r
  [-10, 5, 0],\r
];\r
const data = rows.flatMap((row, r) =>\r
  columns.map((column, c) => ({\r
    row: row.id,\r
    column: column.id,\r
    value: changes[r][c],\r
  })),\r
);\r
\r
export function HeatmapDivergingDemo() {\r
  return (\r
    <Heatmap\r
      label="Отклонение от плана"\r
      description="Синий — ниже плана, светлый — по плану, оранжевый — выше."\r
      columns={columns}\r
      rows={rows}\r
      data={data}\r
      domain={[-20, 20]}\r
      colorScale="diverging"\r
      formatValue={(value) => \`\${value > 0 ? '+' : ''}\${value}%\`}\r
      labels={{ column: 'Месяц', row: 'Канал', value: 'Отклонение' }}\r
    />\r
  );\r
}\r
`,J=[{id:`a`,label:`Утро`},{id:`b`,label:`День`},{id:`c`,label:`Вечер`}],ae=[{id:`sensor`,label:`Датчик`}];function oe(){let[e,t]=(0,S.useState)(!0);return(0,T.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,T.jsx)(z,{label:`Количество событий`,columns:J,rows:ae,domain:[0,10],data:e?[{column:`a`,row:`sensor`,value:0},{column:`b`,row:`sensor`,value:7},{column:`c`,row:`sensor`,value:null}]:[],labels:{row:`Источник`,column:`Период`,value:`События`}}),(0,T.jsx)(l,{variant:`secondary`,style:{justifySelf:`start`},onClick:()=>t(!e),children:e?`Очистить данные`:`Вернуть данные`})]})}var se=`import { useState } from 'react';\r
import { Button, Heatmap } from '@dreadnought/ui/react';\r
\r
const columns = [\r
  { id: 'a', label: 'Утро' },\r
  { id: 'b', label: 'День' },\r
  { id: 'c', label: 'Вечер' },\r
];\r
const rows = [{ id: 'sensor', label: 'Датчик' }];\r
\r
export function HeatmapMissingDemo() {\r
  const [loaded, setLoaded] = useState(true);\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <Heatmap\r
        label="Количество событий"\r
        columns={columns}\r
        rows={rows}\r
        domain={[0, 10]}\r
        data={\r
          loaded\r
            ? [\r
                { column: 'a', row: 'sensor', value: 0 },\r
                { column: 'b', row: 'sensor', value: 7 },\r
                { column: 'c', row: 'sensor', value: null },\r
              ]\r
            : []\r
        }\r
        labels={{ row: 'Источник', column: 'Период', value: 'События' }}\r
      />\r
      <Button\r
        variant="secondary"\r
        style={{ justifySelf: 'start' }}\r
        onClick={() => setLoaded(!loaded)}\r
      >\r
        {loaded ? 'Очистить данные' : 'Вернуть данные'}\r
      </Button>\r
    </div>\r
  );\r
}\r
`,Y=Array.from({length:24},(e,t)=>({id:String(t),label:`${t}:00`})),X=[`Пн`,`Вт`,`Ср`,`Чт`,`Пт`].map(e=>({id:e,label:e})),ce=X.flatMap((e,t)=>Y.map((n,r)=>({row:e.id,column:n.id,value:r>=9&&r<=18?10+(r*7+t*11)%80:0})));function le(){return(0,T.jsx)(z,{label:`Обращения по часам`,columns:Y,rows:X,data:ce,showValues:!1,pageSize:5,domain:[0,100],labels:{row:`День`,column:`Час`,value:`Обращения`}})}var ue=`import { Heatmap } from '@dreadnought/ui/react';\r
\r
const columns = Array.from({ length: 24 }, (_, hour) => ({\r
  id: String(hour),\r
  label: \`\${hour}:00\`,\r
}));\r
const rows = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт'].map((day) => ({ id: day, label: day }));\r
const data = rows.flatMap((row, r) =>\r
  columns.map((column, hour) => ({\r
    row: row.id,\r
    column: column.id,\r
    value: hour >= 9 && hour <= 18 ? 10 + ((hour * 7 + r * 11) % 80) : 0,\r
  })),\r
);\r
\r
export function HeatmapWideDemo() {\r
  return (\r
    <Heatmap\r
      label="Обращения по часам"\r
      columns={columns}\r
      rows={rows}\r
      data={data}\r
      showValues={false}\r
      pageSize={5}\r
      domain={[0, 100]}\r
      labels={{ row: 'День', column: 'Час', value: 'Обращения' }}\r
    />\r
  );\r
}\r
`,Z=[`Пн`,`Вт`,`Ср`,`Чт`,`Пт`,`Сб`].map(e=>({id:e,label:e})),Q=[`Разработка`,`Дизайн`].map(e=>({id:e,label:e})),de=[[0,4,8,12,16,20],[20,16,12,8,4,null]],fe=Q.flatMap((e,t)=>Z.map((n,r)=>({row:e.id,column:n.id,value:de[t][r]})));function pe(){let{layout:e,page:t}=w();return(0,T.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:12},children:[(0,T.jsxs)(`p`,{children:[e.cells.length,` ячеек, таблица: `,t.page,` из `,t.count]}),(0,T.jsx)(l,{variant:`secondary`,disabled:t.page===t.count,onClick:()=>t.change(t.page+1),children:`Следующие строки`})]})}function me(){return(0,T.jsxs)(z,{label:`Свои маркеры активности`,columns:Z,rows:Q,data:fe,domain:[0,20],pageSize:6,labels:{row:`Команда`,column:`День`,value:`Задачи`},children:[(0,T.jsx)(pe,{}),(0,T.jsx)(z.Legend,{}),(0,T.jsx)(z.Plot,{tooltipContent:({defaultContent:e})=>(0,T.jsxs)(T.Fragment,{children:[e,(0,T.jsx)(`p`,{children:`Круг дополняет цвет; числа остаются точными.`})]}),children:({cell:e,defaultContent:t})=>(0,T.jsxs)(`span`,{style:{display:`grid`,justifyItems:`center`,gap:4},children:[(0,T.jsx)(`svg`,{width:`28`,height:`28`,viewBox:`0 0 28 28`,"aria-hidden":`true`,children:e.intensity!==null&&(0,T.jsx)(`circle`,{cx:`14`,cy:`14`,r:3+e.intensity*9,fill:`none`,stroke:`currentColor`,strokeWidth:`2`})}),(0,T.jsx)(`span`,{children:t})]})}),(0,T.jsx)(z.Empty,{}),(0,T.jsx)(z.Table,{}),(0,T.jsx)(z.Pagination,{})]})}var he=`import { Button, Heatmap, useHeatmap } from '@dreadnought/ui/react';\r
\r
const columns = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'].map((day) => ({ id: day, label: day }));\r
const rows = ['Разработка', 'Дизайн'].map((team) => ({ id: team, label: team }));\r
const values = [\r
  [0, 4, 8, 12, 16, 20],\r
  [20, 16, 12, 8, 4, null],\r
];\r
const data = rows.flatMap((row, r) =>\r
  columns.map((column, c) => ({ row: row.id, column: column.id, value: values[r][c] })),\r
);\r
\r
function Controls() {\r
  const { layout, page } = useHeatmap();\r
  return (\r
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>\r
      <p>\r
        {layout.cells.length} ячеек, таблица: {page.page} из {page.count}\r
      </p>\r
      <Button\r
        variant="secondary"\r
        disabled={page.page === page.count}\r
        onClick={() => page.change(page.page + 1)}\r
      >\r
        Следующие строки\r
      </Button>\r
    </div>\r
  );\r
}\r
export function HeatmapCompositionDemo() {\r
  return (\r
    <Heatmap\r
      label="Свои маркеры активности"\r
      columns={columns}\r
      rows={rows}\r
      data={data}\r
      domain={[0, 20]}\r
      pageSize={6}\r
      labels={{ row: 'Команда', column: 'День', value: 'Задачи' }}\r
    >\r
      <Controls />\r
      <Heatmap.Legend />\r
      <Heatmap.Plot\r
        tooltipContent={({ defaultContent }) => (\r
          <>\r
            {defaultContent}\r
            <p>Круг дополняет цвет; числа остаются точными.</p>\r
          </>\r
        )}\r
      >\r
        {({ cell, defaultContent }) => (\r
          <span style={{ display: 'grid', justifyItems: 'center', gap: 4 }}>\r
            <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">\r
              {cell.intensity !== null && (\r
                <circle\r
                  cx="14"\r
                  cy="14"\r
                  r={3 + cell.intensity * 9}\r
                  fill="none"\r
                  stroke="currentColor"\r
                  strokeWidth="2"\r
                />\r
              )}\r
            </svg>\r
            <span>{defaultContent}</span>\r
          </span>\r
        )}\r
      </Heatmap.Plot>\r
      <Heatmap.Empty />\r
      <Heatmap.Table />\r
      <Heatmap.Pagination />\r
    </Heatmap>\r
  );\r
}\r
`,$={...n(`heatmap`),title:`Heatmap`,description:`Тепловая карта: значения на пересечении двух категорий показаны цветом.`,usage:`Для нагрузки по часам, активности команд и матриц показателей. Позволяет находить скопления и пробелы. Для точного сравнения нескольких категорий удобнее BarChart, для связи числовых координат — ScatterChart.`,primaryProps:[`columns`,`rows`,`data`,`label`,`domain`,`colorScale`],adapterDescription:`HeatmapAdapter связывает матрицу с Tooltip, навигацией по двум осям и таблицей данных без темы.`,logicDescription:`buildHeatmapLayout проверяет категории и значения, заполняет пропуски и вычисляет интенсивность 0–1 без React и DOM.`,notes:[(0,T.jsx)(T.Fragment,{children:`Композиция: Heatmap.Plot, Legend, Table, Pagination и Empty можно переставлять и опускать. useHeatmap внутри корня даёт layout, hasValues, page, подписи и форматирование. children=undefined оставляет стандартный набор, null убирает части.`}),(0,T.jsx)(T.Fragment,{children:`Plot.children меняет декоративное содержимое ячейки, tooltipContent — подсказку. Оба callback получают cell, active, labels, formatValue, showValues и defaultContent. Внешний span сохраняет фон, координаты, ref, фокус, доступное название и обработчики; рисунок не содержит интерактивных элементов. null из tooltipContent отключает подсказку.`}),(0,T.jsx)(T.Fragment,{children:`Table и Pagination используют общую page из контекста. Листается только таблица: полный набор ячеек, фокус и общая шкала не сбрасываются. Legend.children позволяет заменить содержимое шкалы, получая domain, labels, formatValue и defaultContent.`}),(0,T.jsx)(T.Fragment,{children:`columns и rows задают порядок категорий. Каждая запись data содержит column, row и value. Повтор одной пары координат — ошибка; агрегируйте такие записи заранее.`}),(0,T.jsx)(T.Fragment,{children:`Ноль — измеренное значение. null и отсутствующая запись — нет данных: пунктирная ячейка с тире. Пропуски не влияют на диапазон шкалы.`}),(0,T.jsx)(T.Fragment,{children:`Без domain шкала строится по минимуму и максимуму данных. Для сравнения нескольких карт или обновлений задайте одинаковый domain. Значения за его пределами отклоняются, а не обрезаются.`}),(0,T.jsx)(T.Fragment,{children:`Расходящаяся шкала diverging имеет светлую середину диапазона. Чтобы она соответствовала нулю, задайте симметричный domain, например [-20, 20]. При одинаковых значениях без domain все ячейки и легенда получают средний цвет.`}),(0,T.jsx)(T.Fragment,{children:`Tab входит в матрицу один раз. Стрелки двигают фокус по строкам и столбцам без зацикливания; Home/End — в начало и конец строки. Escape закрывает Tooltip. На сенсорном экране нажмите ячейку.`}),(0,T.jsx)(T.Fragment,{children:`На узком экране прокручивается сама матрица. Сфокусированная ячейка автоматически становится видимой. showValues скрывает только текст ячеек, но не подписи для скринридера, Tooltip или таблицу.`}),(0,T.jsx)(T.Fragment,{children:`Матрица содержит rows × columns ячеек, включая пропуски. pageSize ограничивает только таблицу. Виртуализации и автоматической агрегации нет: большие наборы группируйте до передачи компоненту.`})],examples:[{id:`heatmap-basic`,title:`Нагрузка команды по дням`,description:`Чем светлее ячейка, тем больше закрытых задач. Наведите указатель или перейдите к ячейке с клавиатуры: Tooltip покажет команду, день и число задач.`,demo:(0,T.jsx)(re,{}),code:ie},{id:`heatmap-diverging`,title:`Выше и ниже плана`,description:`Два цвета разделяют отрицательные и положительные отклонения. Диапазон [-20, 20] фиксирует ноль в светлой середине шкалы.`,demo:(0,T.jsx)(K,{}),code:q},{id:`heatmap-missing`,title:`Ноль — не отсутствие данных`,description:`Утром измерен 0, днём — 7, вечером нет измерения. Очистите данные: категории сохранятся, все ячейки станут пропусками, а шкала исчезнет.`,demo:(0,T.jsx)(oe,{}),code:se},{id:`heatmap-wide`,title:`24 часа без сжатия ячеек`,description:`Прокрутите матрицу или перейдите стрелками к последнему часу. Значения спрятаны в ячейках, но доступны в Tooltip и таблице; перелистывание таблицы не меняет график.`,demo:(0,T.jsx)(le,{}),code:ue},{id:`composition`,title:`Свой рисунок ячеек и управление таблицей`,description:`Размер круга дополняет цвет: ноль — маленький круг, пропуск — тире. Кнопка и нижняя пагинация листают общую таблицу, но все 12 ячеек остаются в матрице. Tab входит в неё один раз; стрелки и Home/End перемещают фокус, Escape закрывает Tooltip. Код ниже соответствует примеру.`,demo:(0,T.jsx)(me,{}),code:he}]};function ge(){return(0,T.jsx)(r,{component:`heatmap`,doc:$})}export{ge as HeatmapPage,$ as heatmapDoc};