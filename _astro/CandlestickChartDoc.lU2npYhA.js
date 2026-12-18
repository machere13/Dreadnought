import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.DY2cLGcz.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{i as a}from"./menuPresentation.m9t7rN1X.js";import{n as o,t as s}from"./tooltipPresentation.CWC5EEdg.js";import{n as c,t as l}from"./Button.COqypZuO.js";import{a as u,i as d,t as f}from"./Table.CblKc_qk.js";import{n as p,r as m,t as h}from"./linearScale.IfGEYDzO.js";import{t as g}from"./attachRef.DRks0zaF.js";import{n as _,t as v}from"./markPresentation.BkllJqpM.js";import{t as y}from"./chartNativeProps.D9OhZKAN.js";import{n as b,t as x}from"./useChartPage.B9VaXzqP.js";function S({data:e,domain:t,width:n=100,height:r=100}){if(!Array.isArray(e))throw TypeError(`Candlestick data must be an array`);if(![n,r].every(e=>Number.isFinite(e)&&e>0))throw RangeError(`Candlestick dimensions must be finite and positive`);let i=new Set,a=1/0,o=-1/0,s=Array.from(e,e=>{if(!e||typeof e.id!=`string`||!e.id.trim()||typeof e.label!=`string`||!e.label.trim()||i.has(e.id))throw TypeError(`Candlesticks require unique nonempty IDs and labels`);let{open:t,high:n,low:r,close:s}=e;if(![t,n,r,s].every(Number.isFinite))throw TypeError(`Candlestick OHLC values must be finite numbers`);if(r>Math.min(t,s)||n<Math.max(t,s))throw RangeError(`Candlestick low <= open/close <= high is required`);return i.add(e.id),a=Math.min(a,r),o=Math.max(o,n),{id:e.id,label:e.label,open:t,high:n,low:r,close:s}}),c=e.length?[a,o]:[0,1];if(a===o){let e=Math.max(1,Math.abs(a)*.01),t=a-e,n=o+e;c=[Number.isFinite(t)?t:a,Number.isFinite(n)?n:o]}let l=t??c;if(m(l),e.length&&(l[0]>a||l[1]<o))throw RangeError(`Candlestick domain must include all low/high values`);let u=e=>r*(1-h(e,l)),d=n/Math.max(1,s.length);return{width:n,height:r,domain:[l[0],l[1]],ticks:p(l,r,!0),candles:s.map((e,t)=>{let n=u(e.open),r=u(e.close);return{...e,trend:e.close>e.open?`up`:e.close<e.open?`down`:`flat`,x:d*(t+.2),width:d*.6,y:Math.min(n,r),height:Math.abs(n-r),openY:n,closeY:r,highY:u(e.high),lowY:u(e.low)}})}}var C=i(),ee={period:`Период`,open:`Открытие`,high:`Максимум`,low:`Минимум`,close:`Закрытие`,trend:`Движение`,up:`Рост`,down:`Падение`,flat:`Без изменений`,empty:`Нет данных`,dataTable:`Данные`},w=[`open`,`high`,`low`,`close`];function T(e,{labels:t,formatValue:n}){return`${e.label}: ${t[e.trend]}; `+w.map(r=>`${t[r]} ${n(e[r])}`).join(`; `)}function E({candle:e,labels:t,formatValue:n,slotProps:r}){return(0,C.jsxs)(`div`,{"data-ui":`candlestick-tooltip-content`,"data-trend":e.trend,children:[(0,C.jsxs)(`span`,{children:[(0,C.jsx)(_,{...y(r.tooltipMark),shape:`circle`}),e.label]}),(0,C.jsx)(`table`,{...y(r.tooltipTable,[`role`,`hidden`,`aria-hidden`]),children:(0,C.jsxs)(`tbody`,{children:[w.map(r=>(0,C.jsxs)(`tr`,{children:[(0,C.jsx)(`th`,{scope:`row`,children:t[r]}),(0,C.jsx)(`td`,{children:n(e[r])})]},r)),(0,C.jsxs)(`tr`,{children:[(0,C.jsx)(`th`,{scope:`row`,children:t.trend}),(0,C.jsx)(`td`,{children:t[e.trend]})]})]})})]})}function D({candles:e,label:t,labels:n,formatValue:r,slotProps:i}){return(0,C.jsx)(`div`,{...y(i.tableContainer),onFocusCapture:e=>{i.tableContainer?.onFocusCapture?.(e),e.defaultPrevented||e.target.scrollIntoView?.({block:`nearest`,inline:`nearest`})},children:(0,C.jsxs)(u,{...y(i.table,[`role`,`hidden`,`aria-hidden`]),children:[(0,C.jsxs)(`caption`,{children:[t,`: `,n.dataTable]}),(0,C.jsx)(u.Head,{children:(0,C.jsx)(u.Row,{children:[n.period,...w.map(e=>n[e]),n.trend].map((e,t)=>(0,C.jsx)(u.HeaderCell,{scope:`col`,children:e},t))})}),(0,C.jsx)(u.Body,{children:e.map(e=>(0,C.jsxs)(u.Row,{children:[(0,C.jsx)(u.HeaderCell,{scope:`row`,children:e.label}),w.map(t=>(0,C.jsx)(u.Cell,{children:r(e[t])},t)),(0,C.jsx)(u.Cell,{children:n[e.trend]})]},e.id))})]})})}var O=e(t(),1),k=(0,O.createContext)(null);function A(){return j()}function j(){let e=(0,O.useContext)(k);if(!e)throw Error(`CandlestickChart parts must be rendered inside CandlestickChart`);return e}function M({candle:e,tabIndex:t,children:n,description:r,slotProps:i,elements:a,tooltip:s,activate:c,focus:l,navigate:u}){let d=y(i.candle?.(e),[`hidden`,`aria-hidden`,`aria-labelledby`]);return(0,C.jsx)(o,{...s,children:i=>(0,C.jsx)(`span`,{...d,...i,role:`img`,tabIndex:t,"aria-label":r,"data-ui":`candlestick-candle`,"data-trend":e.trend,ref:t=>{if(i.ref(t),t)return a.current.set(e.id,t),g(t,d.ref,()=>{i.ref(null),a.current.delete(e.id)})},onClick:e=>{d.onClick?.(e),e.defaultPrevented||e.currentTarget.focus()},onPointerEnter:e=>{d.onPointerEnter?.(e),e.defaultPrevented||(c(),i.onPointerEnter?.(e))},onPointerLeave:e=>{d.onPointerLeave?.(e),e.defaultPrevented||i.onPointerLeave?.(e)},onFocus:e=>{d.onFocus?.(e),!e.defaultPrevented&&(c(),l(),e.currentTarget.scrollIntoView?.({block:`nearest`,inline:`nearest`}),i.onFocus?.(e))},onBlur:e=>{d.onBlur?.(e),e.defaultPrevented||i.onBlur?.(e)},onKeyDown:e=>{d.onKeyDown?.(e),!(e.defaultPrevented||e.nativeEvent.isComposing)&&(i.onKeyDown?.(e),!e.defaultPrevented&&u(e.key)&&e.preventDefault())},children:n})})}function N({candle:e,height:t,value:n}){let r={stroke:`currentColor`,strokeWidth:1.5,vectorEffect:`non-scaling-stroke`};return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`svg`,{width:`100%`,height:t,viewBox:`0 -2 100 104`,preserveAspectRatio:`none`,"aria-hidden":`true`,style:{display:`block`,overflow:`visible`},children:[(0,C.jsx)(`line`,{x1:`50`,x2:`50`,y1:e.highY,y2:e.y,...r}),(0,C.jsx)(`line`,{x1:`50`,x2:`50`,y1:e.y+e.height,y2:e.lowY,...r}),(0,C.jsx)(`rect`,{x:`20`,width:`60`,y:e.y,height:e.height,fill:e.trend===`up`?`none`:`currentColor`,...r,"data-ui":`candlestick-body`}),e.height===0&&(0,C.jsx)(`line`,{x1:`20`,x2:`80`,y1:e.y,y2:e.y,...r,"data-ui":`candlestick-doji`})]}),(0,C.jsxs)(`span`,{"data-ui":`candlestick-candle-label`,children:[e.label,(0,C.jsx)(`span`,{children:n})]})]})}function te({layout:e,candles:t,height:n=240,children:r,tooltipContent:i,...o}){let{slotProps:s,formatValue:c}=o,[l,u]=(0,O.useState)(),[d,f]=(0,O.useState)(null),p=(0,O.useRef)(null),m=(0,O.useRef)(new Map),h=t.map(e=>({value:e.id})),g=h.some(e=>e.value===l)?l:h[0]?.value;return(0,C.jsxs)(`div`,{...y(s.plot),"data-ui":`candlestick-plot`,children:[(0,C.jsx)(`div`,{"data-ui":`candlestick-axis`,"aria-hidden":`true`,style:{height:n},children:e.ticks.map((e,t)=>(0,C.jsx)(`span`,{style:{top:`${(e.position+2)/104*100}%`},children:c(e.value)},t))}),(0,C.jsx)(`div`,{"data-ui":`candlestick-scroll`,children:(0,C.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(${t.length}, minmax(5rem, 1fr))`},children:t.map(e=>{let t={candle:e,height:n,labels:o.labels,formatValue:c},l=(0,C.jsx)(N,{candle:e,height:n,value:c(e.close)}),_=(0,C.jsx)(E,{candle:e,...o}),v=i?i({...t,defaultContent:_}):_,b=v==null||v===!1;return(0,C.jsx)(M,{candle:e,children:r?r({...t,defaultContent:l}):l,description:T(e,o),tabIndex:g===e.id?0:-1,slotProps:s,elements:m,activate:()=>{p.current=e.id},focus:()=>u(e.id),navigate:t=>{let n=a(h,e.id,t,{orientation:`horizontal`,loop:!1});return n!==void 0&&(m.current.get(n)?.focus(),!0)},tooltip:{...y(s.tooltip,[`ref`]),content:v,disabled:b,open:!b&&d===e.id,onOpenChange:t=>{t&&p.current!==e.id||f(n=>t?e.id:n===e.id?null:n)}}},e.id)})})})]})}function P(e){let{plotKey:t,...n}=j(),r=e.height??240;if(!Number.isFinite(r)||r<=0)throw RangeError(`CandlestickChart plot height must be positive and finite`);return n.candles.length?(0,C.jsx)(te,{...n,...e,height:r},t):null}function F(){let{candles:e,labels:t}=j();return e.length?null:(0,C.jsx)(`p`,{children:t.empty})}function I(){let e=j();return(0,C.jsx)(D,{...e})}function L(){let{page:e,slotProps:t}=j();return(0,C.jsx)(x,{...e,slotProps:t})}function R({data:e,domain:t,label:n,description:r,formatValue:i=String,pageSize:a=12,labels:o={},slotProps:s={},children:c,...l}){let u=(0,O.useMemo)(()=>S({data:e,domain:t}),[e,t]),[d,f]=(0,O.useState)({layout:u,revision:0}),p=d.layout===u?d.revision:d.revision+1;d.layout!==u&&f({layout:u,revision:p});let m={...ee,...o};if([n,...Object.values(m)].some(e=>typeof e!=`string`||!e.trim()))throw TypeError(`Candlestick labels must be nonempty strings`);if(typeof i!=`function`)throw TypeError(`Candlestick formatValue must be a function`);if(r!==void 0&&typeof r!=`string`)throw TypeError(`Candlestick description must be a string`);let h=(0,O.useId)(),g=b(u.candles,a),_={layout:u,candles:g.rows,page:g,label:n,labels:m,formatValue:i,slotProps:s,plotKey:`${p}:${g.page}:${a}`};return(0,C.jsxs)(`figure`,{...y(l,[`role`]),"data-ui":`candlestick-chart`,"aria-labelledby":`${h}-label`,"aria-describedby":r===void 0?void 0:`${h}-description`,children:[(0,C.jsx)(`figcaption`,{id:`${h}-label`,children:n}),r!==void 0&&(0,C.jsx)(`p`,{id:`${h}-description`,children:r}),(0,C.jsx)(k.Provider,{value:_,children:c===void 0?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(P,{}),(0,C.jsx)(F,{}),(0,C.jsx)(I,{}),(0,C.jsx)(L,{})]}):c})]})}var z=Object.assign(R,{Plot:P,Table:I,Pagination:L,Empty:F}),B={root:`_root_1s5n4_3`,tooltip:`_tooltip_1s5n4_35`,plot:`_plot_1s5n4_57`,candle:`_candle_1s5n4_107`,tooltipTable:`_tooltipTable_1s5n4_185`,mark:`_mark_1s5n4_209`,tableContainer:`_tableContainer_1s5n4_215`,table:`_table_1s5n4_215`,pagination:`_pagination_1s5n4_259`,pageInput:`_pageInput_1s5n4_271`},V=(...e)=>e.filter(Boolean).join(` `);function H({className:e,slotProps:t={},...n}){return(0,C.jsx)(z,{...n,className:V(B.root,e),slotProps:{...t,plot:{...t.plot,className:V(B.plot,t.plot?.className)},candle:e=>{let n=t.candle?.(e);return{...n,className:V(B.candle,n?.className)}},tooltip:{...t.tooltip,className:V(s.root,B.tooltip,t.tooltip?.className)},tooltipTable:{...t.tooltipTable,className:V(B.tooltipTable,t.tooltipTable?.className)},tooltipMark:{...t.tooltipMark,className:V(v.root,B.mark,t.tooltipMark?.className)},tableContainer:{...t.tableContainer,className:V(B.tableContainer,t.tableContainer?.className)},table:{...t.table,className:V(`dreadnought-text-table`,d.root,B.table,t.table?.className)},pagination:{...t.pagination,className:V(B.pagination,t.pagination?.className)},paginationButton:{...t.paginationButton,className:V(c.root,c.variants.secondary,c.sizes.compact,t.paginationButton?.className)},pageInput:{...t.pageInput,className:V(B.pageInput,t.pageInput?.className)}}})}var U=Object.assign(H,{Plot:z.Plot,Table:z.Table,Pagination:z.Pagination,Empty:z.Empty}),W=[{id:`mon`,label:`Пн`,open:100,close:110,low:96,high:114},{id:`tue`,label:`Вт`,open:110,close:103,low:99,high:117},{id:`wed`,label:`Ср`,open:103,close:103,low:98,high:108},{id:`thu`,label:`Чт`,open:103,close:115,low:101,high:119},{id:`fri`,label:`Пт`,open:115,close:112,low:109,high:120}];function G(){return(0,C.jsx)(U,{label:`Котировки за неделю`,data:W,description:`Полая свеча — рост, заполненная — падение. В среду открытие равно закрытию: тело показано линией.`,formatValue:e=>e.toFixed(2)})}var K=`import { CandlestickChart } from '@dreadnought/ui/react';\r
\r
const data = [\r
  { id: 'mon', label: 'Пн', open: 100, close: 110, low: 96, high: 114 },\r
  { id: 'tue', label: 'Вт', open: 110, close: 103, low: 99, high: 117 },\r
  { id: 'wed', label: 'Ср', open: 103, close: 103, low: 98, high: 108 },\r
  { id: 'thu', label: 'Чт', open: 103, close: 115, low: 101, high: 119 },\r
  { id: 'fri', label: 'Пт', open: 115, close: 112, low: 109, high: 120 },\r
];\r
export function CandlestickChartBasicDemo() {\r
  return (\r
    <CandlestickChart\r
      label="Котировки за неделю"\r
      data={data}\r
      description="Полая свеча — рост, заполненная — падение. В среду открытие равно закрытию: тело показано линией."\r
      formatValue={(value) => value.toFixed(2)}\r
    />\r
  );\r
}\r
`,q=[{id:`a`,label:`День 1`,open:105,close:110,low:100,high:115},{id:`b`,label:`День 2`,open:110,close:118,low:106,high:125},{id:`c`,label:`День 3`,open:118,close:114,low:108,high:122}],J=[80,140];function Y(){return(0,C.jsx)(U,{label:`Фиксированная шкала`,data:q,domain:J,description:`Диапазон 80–140 можно использовать в нескольких графиках для сравнения. Все минимумы и максимумы должны в него помещаться.`})}var X=`import { CandlestickChart } from '@dreadnought/ui/react';\r
\r
const data = [\r
  { id: 'a', label: 'День 1', open: 105, close: 110, low: 100, high: 115 },\r
  { id: 'b', label: 'День 2', open: 110, close: 118, low: 106, high: 125 },\r
  { id: 'c', label: 'День 3', open: 118, close: 114, low: 108, high: 122 },\r
];\r
const domain = [80, 140] as const;\r
export function CandlestickChartScaleDemo() {\r
  return (\r
    <CandlestickChart\r
      label="Фиксированная шкала"\r
      data={data}\r
      domain={domain}\r
      description="Диапазон 80–140 можно использовать в нескольких графиках для сравнения. Все минимумы и максимумы должны в него помещаться."\r
    />\r
  );\r
}\r
`,Z=[{id:`flat`,label:`Без изменений`,open:0,close:0,low:0,high:0}];function ne(){let[e,t]=(0,O.useState)(!1);return(0,C.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,C.jsx)(l,{onClick:()=>t(e=>!e),children:e?`Вернуть нулевую свечу`:`Очистить данные`}),(0,C.jsx)(U,{label:`Ноль или нет данных`,data:e?[]:Z,description:`Когда все четыре цены равны нулю, свеча остаётся линией с Tooltip. Пустой массив показывает отдельное состояние.`})]})}var re=`import { useState } from 'react';\r
import { Button, CandlestickChart } from '@dreadnought/ui/react';\r
\r
const data = [{ id: 'flat', label: 'Без изменений', open: 0, close: 0, low: 0, high: 0 }];\r
export function CandlestickChartStatesDemo() {\r
  const [empty, setEmpty] = useState(false);\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <Button onClick={() => setEmpty((value) => !value)}>\r
        {empty ? 'Вернуть нулевую свечу' : 'Очистить данные'}\r
      </Button>\r
      <CandlestickChart\r
        label="Ноль или нет данных"\r
        data={empty ? [] : data}\r
        description="Когда все четыре цены равны нулю, свеча остаётся линией с Tooltip. Пустой массив показывает отдельное состояние."\r
      />\r
    </div>\r
  );\r
}\r
`,ie=Array.from({length:1e4},(e,t)=>{let n=100+t%100*.25,r=n+(t%7-3)*.2;return{id:`period-${t}`,label:`Период ${t+1}`,open:n,close:r,low:Math.min(n,r)-.4,high:Math.max(n,r)+.6}});function ae(){return(0,C.jsx)(U,{label:`Длинный ряд: 10 000 периодов`,data:ie,pageSize:20,description:`20 свечей и 20 строк таблицы на странице. Введите 500, чтобы перейти к последним периодам; шкала останется общей.`,formatValue:e=>e.toFixed(2)})}var Q=`import { CandlestickChart } from '@dreadnought/ui/react';\r
\r
const data = Array.from({ length: 10000 }, (_, index) => {\r
  const open = 100 + (index % 100) * 0.25;\r
  const close = open + ((index % 7) - 3) * 0.2;\r
  return {\r
    id: \`period-\${index}\`,\r
    label: \`Период \${index + 1}\`,\r
    open,\r
    close,\r
    low: Math.min(open, close) - 0.4,\r
    high: Math.max(open, close) + 0.6,\r
  };\r
});\r
export function CandlestickChartManyDemo() {\r
  return (\r
    <CandlestickChart\r
      label="Длинный ряд: 10 000 периодов"\r
      data={data}\r
      pageSize={20}\r
      description="20 свечей и 20 строк таблицы на странице. Введите 500, чтобы перейти к последним периодам; шкала останется общей."\r
      formatValue={(value) => value.toFixed(2)}\r
    />\r
  );\r
}\r
`,oe=[{id:`mon`,label:`Пн`,open:100,high:120,low:90,close:110},{id:`tue`,label:`Вт`,open:110,high:115,low:80,close:100},{id:`wed`,label:`Ср`,open:105,high:130,low:100,close:105},{id:`thu`,label:`Чт`,open:105,high:140,low:95,close:125}];function se(){let{candles:e,page:t,labels:n,formatValue:r,slotProps:i,label:a}=A();return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`p`,{children:[`Страница `,t.page,` из `,t.count,`. Шкала общая для всех периодов.`]}),(0,C.jsx)(l,{disabled:t.page===t.count,onClick:()=>t.change(t.page+1),children:`Следующие периоды`}),(0,C.jsx)(`div`,{...i.tableContainer,onFocusCapture:e=>{i.tableContainer?.onFocusCapture?.(e),e.defaultPrevented||e.target.scrollIntoView?.({block:`nearest`,inline:`nearest`})},children:(0,C.jsxs)(f,{...i.table,children:[(0,C.jsxs)(`caption`,{children:[a,`: цены`]}),(0,C.jsx)(f.Head,{children:(0,C.jsxs)(f.Row,{children:[(0,C.jsx)(f.HeaderCell,{scope:`col`,children:n.period}),[`open`,`high`,`low`,`close`].map(e=>(0,C.jsx)(f.HeaderCell,{scope:`col`,children:n[e]},e))]})}),(0,C.jsx)(f.Body,{children:e.map(e=>(0,C.jsxs)(f.Row,{children:[(0,C.jsx)(f.HeaderCell,{scope:`row`,children:e.label}),[`open`,`high`,`low`,`close`].map(t=>(0,C.jsx)(f.Cell,{children:r(e[t])},t))]},e.id))})]})})]})}function ce(){return(0,C.jsxs)(U,{data:oe,label:`OHLC-бары вместо свечей`,pageSize:2,children:[(0,C.jsx)(U.Plot,{height:180,tooltipContent:({defaultContent:e})=>(0,C.jsxs)(`div`,{children:[`OHLC-бар`,e]}),children:({candle:e,height:t,formatValue:n})=>(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`svg`,{width:`100%`,height:t,viewBox:`0 -2 100 104`,preserveAspectRatio:`none`,"aria-hidden":`true`,style:{display:`block`,marginInline:`auto`,maxWidth:`3rem`},children:(0,C.jsx)(`path`,{d:`M50 ${e.highY} V${e.lowY} M20 ${e.openY} H50 M50 ${e.closeY} H80`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,vectorEffect:`non-scaling-stroke`})}),(0,C.jsxs)(`span`,{"data-ui":`candlestick-candle-label`,children:[e.label,(0,C.jsx)(`span`,{children:n(e.close)})]})]})}),(0,C.jsx)(U.Empty,{}),(0,C.jsx)(se,{}),(0,C.jsx)(U.Pagination,{})]})}var le=`import { Button, CandlestickChart, Table, useCandlestickChart } from '@dreadnought/ui/react';\r
\r
const data = [\r
  { id: 'mon', label: 'Пн', open: 100, high: 120, low: 90, close: 110 },\r
  { id: 'tue', label: 'Вт', open: 110, high: 115, low: 80, close: 100 },\r
  { id: 'wed', label: 'Ср', open: 105, high: 130, low: 100, close: 105 },\r
  { id: 'thu', label: 'Чт', open: 105, high: 140, low: 95, close: 125 },\r
];\r
\r
function Prices() {\r
  const { candles, page, labels, formatValue, slotProps, label } = useCandlestickChart();\r
  return (\r
    <>\r
      <p>\r
        Страница {page.page} из {page.count}. Шкала общая для всех периодов.\r
      </p>\r
      <Button disabled={page.page === page.count} onClick={() => page.change(page.page + 1)}>\r
        Следующие периоды\r
      </Button>\r
      <div\r
        {...slotProps.tableContainer}\r
        onFocusCapture={(event) => {\r
          slotProps.tableContainer?.onFocusCapture?.(event);\r
          if (!event.defaultPrevented)\r
            (event.target as HTMLElement).scrollIntoView?.({ block: 'nearest', inline: 'nearest' });\r
        }}\r
      >\r
        <Table {...slotProps.table}>\r
          <caption>{label}: цены</caption>\r
          <Table.Head>\r
            <Table.Row>\r
              <Table.HeaderCell scope="col">{labels.period}</Table.HeaderCell>\r
              {(['open', 'high', 'low', 'close'] as const).map((field) => (\r
                <Table.HeaderCell key={field} scope="col">\r
                  {labels[field]}\r
                </Table.HeaderCell>\r
              ))}\r
            </Table.Row>\r
          </Table.Head>\r
          <Table.Body>\r
            {candles.map((candle) => (\r
              <Table.Row key={candle.id}>\r
                <Table.HeaderCell scope="row">{candle.label}</Table.HeaderCell>\r
                {(['open', 'high', 'low', 'close'] as const).map((field) => (\r
                  <Table.Cell key={field}>{formatValue(candle[field])}</Table.Cell>\r
                ))}\r
              </Table.Row>\r
            ))}\r
          </Table.Body>\r
        </Table>\r
      </div>\r
    </>\r
  );\r
}\r
\r
export function CandlestickChartCompositionDemo() {\r
  return (\r
    <CandlestickChart data={data} label="OHLC-бары вместо свечей" pageSize={2}>\r
      <CandlestickChart.Plot\r
        height={180}\r
        tooltipContent={({ defaultContent }) => <div>OHLC-бар{defaultContent}</div>}\r
      >\r
        {({ candle, height, formatValue }) => (\r
          <>\r
            <svg\r
              width="100%"\r
              height={height}\r
              viewBox="0 -2 100 104"\r
              preserveAspectRatio="none"\r
              aria-hidden="true"\r
              style={{ display: 'block', marginInline: 'auto', maxWidth: '3rem' }}\r
            >\r
              <path\r
                d={\`M50 \${candle.highY} V\${candle.lowY} M20 \${candle.openY} H50 M50 \${candle.closeY} H80\`}\r
                fill="none"\r
                stroke="currentColor"\r
                strokeWidth="2"\r
                vectorEffect="non-scaling-stroke"\r
              />\r
            </svg>\r
            <span data-ui="candlestick-candle-label">\r
              {candle.label}\r
              <span>{formatValue(candle.close)}</span>\r
            </span>\r
          </>\r
        )}\r
      </CandlestickChart.Plot>\r
      <CandlestickChart.Empty />\r
      <Prices />\r
      <CandlestickChart.Pagination />\r
    </CandlestickChart>\r
  );\r
}\r
`,$={...n(`candlestickchart`),title:`CandlestickChart`,description:`Открытие, закрытие, минимум и максимум за каждый период.`,usage:`Покажите котировки, курсы или другой ряд из четырёх OHLC-значений. Свечи помогают увидеть движение внутри периода. Если на период приходится одно число, используйте LineChart; для распределения наблюдений — BoxPlot.`,primaryProps:[`data`,`label`,`domain`,`formatValue`,`pageSize`],adapterDescription:`CandlestickChartAdapter связывает расчёт с SVG, Tooltip, Mark, таблицей, пагинацией и навигацией коллекций. Не зависит от темы.`,logicDescription:`buildCandlestickLayout проверяет OHLC, рассчитывает общую шкалу, тело и тени свечей, определяет рост, падение и отсутствие изменения без React и DOM.`,notes:[(0,C.jsx)(C.Fragment,{children:`Без children график собирает Plot, Empty, Table и Pagination автоматически. Передайте свои части, чтобы менять порядок или заменять их; children=null оставляет только подпись. В обоих слоях доступны CandlestickChart[Adapter].Plot, .Empty, .Table, .Pagination и useCandlestickChart: layout — полный ряд и шкала, candles — текущая страница, page.change — переход.`}),(0,C.jsx)(C.Fragment,{children:`Plot принимает height (положительное конечное число, по умолчанию 240), children для рисунка периода и tooltipContent для содержимого подсказки. Оба callback получают candle, height, labels, formatValue и defaultContent. null/undefined/false из tooltipContent отключают подсказку. Фокус, доступное OHLC-описание и события остаются на внешней обёртке: не добавляйте интерактивные элементы внутрь рисунка. Части и хук работают только внутри своего графика. Если заменяете Table, сохраните доступное представление всех четырёх цен.`}),(0,C.jsx)(C.Fragment,{children:`Каждый элемент data содержит уникальный id, название периода label и числа open, high, low, close. Требуется low ≤ open/close ≤ high; значения должны быть конечными. Порядок сохраняется: передавайте уже отсортированный ряд.`}),(0,C.jsx)(C.Fragment,{children:`Тело соединяет открытие и закрытие, тонкая линия — минимум и максимум. Рост показан полым телом, падение — заполненным, равенство open/close — горизонтальной линией (doji). Числа и текст движения доступны в Tooltip и таблице независимо от цвета.`}),(0,C.jsx)(C.Fragment,{children:`Автоматическая шкала включает все low/high полного ряда и не обязана начинаться с нуля. domain задаёт общие границы и не может обрезать данные. Если все цены совпадают, шкала расширяется на 1% с каждой стороны, не менее чем на 1, в пределах конечных чисел.`}),(0,C.jsx)(C.Fragment,{children:`pageSize ограничивает одновременно свечи и строки таблицы, по умолчанию 12. Масштаб всегда общий для всех страниц. На узком экране свечи и таблица прокручиваются отдельно; переход фокуса раскрывает свечу целиком.`}),(0,C.jsx)(C.Fragment,{children:`Tab входит в свечи один раз. ←/→ и Home/End перемещают фокус по текущей странице, Escape закрывает Tooltip. Наведение и нажатие также показывают подробности. Подпись под периодом — цена закрытия.`}),(0,C.jsx)(C.Fragment,{children:`Расчёт и память O(n) по полному data, в DOM не более pageSize свечей и строк. Периоды не отбрасываются и не усредняются. Новые ссылки data/domain сбрасывают страницу и Tooltip; изменяйте массивы заменой, а не на месте.`})],examples:[{id:`basic`,title:`Прочитать рост, падение и отсутствие изменения`,description:`Понедельник закрылся выше открытия, вторник — ниже, среда — на той же цене. Наведите на свечу: Tooltip покажет все четыре числа и направление движения. Те же данные есть в таблице.`,demo:(0,C.jsx)(G,{}),code:K},{id:`scale`,title:`Сравнить ряды на одной шкале`,description:`Здесь явно задан domain=[80,140]. Положение свечей можно сравнить с другим графиком на такой же шкале; автоматически приближать каждый ряд компонент не будет.`,demo:(0,C.jsx)(Y,{}),code:X},{id:`states`,title:`Отличить нулевые цены от пустого ряда`,description:`Одна свеча с четырьмя нулями остаётся доступной линией. Очистите данные: вместо свечей появится «Нет данных».`,demo:(0,C.jsx)(ne,{}),code:re},{id:`many`,title:`Просматривать 10 000 периодов частями`,description:`На странице 20 свечей и 20 строк. Перейдите на страницу 500: появятся периоды 9981–10000, а шкала останется прежней. ←/→ и Home/End помогают просматривать свечи при горизонтальной прокрутке.`,demo:(0,C.jsx)(ae,{}),code:Q},{id:`composition`,title:`Заменить свечи OHLC-барами и собрать свою таблицу`,description:`Вертикаль показывает минимум и максимум, левая риска — открытие, правая — закрытие. Рисунок и таблица заменены, Tooltip дополнен. Клавиатура, форматирование, общая шкала и пагинация остались готовыми. Кнопка над таблицей и нижняя пагинация управляют одной страницей.`,demo:(0,C.jsx)(ce,{}),code:le}]};function ue(){return(0,C.jsx)(r,{component:`candlestickchart`,doc:$})}export{ue as CandlestickChartPage,$ as candlestickChartDoc};