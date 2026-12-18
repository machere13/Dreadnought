import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.DjsrwVlv.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{i as a}from"./menuPresentation.m9t7rN1X.js";import{n as o,t as s}from"./tooltipPresentation.CMA35jor.js";import{n as c,t as l}from"./Button.COqypZuO.js";import{a as u,i as d}from"./Table.C0UYSQtf.js";import{n as f,r as p,t as m}from"./linearScale.IfGEYDzO.js";import{t as h}from"./attachRef.DRks0zaF.js";import{n as g,t as _}from"./markPresentation.BkllJqpM.js";import{t as v}from"./chartNativeProps.D9OhZKAN.js";import{n as y,t as b}from"./useChartPage.CtmhmTT_.js";function x({data:e,domain:t,width:n=100,height:r=100}){if(!Array.isArray(e))throw TypeError(`Waterfall data must be an array`);if(![n,r].every(e=>Number.isFinite(e)&&e>0))throw RangeError(`Waterfall dimensions must be finite and positive`);let i=new Set,a=0,o=0,s=0,c=Array.from(e,(e,t)=>{if(!e||typeof e.id!=`string`||!e.id.trim()||typeof e.label!=`string`||!e.label.trim())throw TypeError(`Waterfall steps require nonempty id and label`);if(i.has(e.id))throw RangeError(`Waterfall IDs must be unique`);if(i.add(e.id),![`start`,`change`,`total`].includes(e.kind))throw TypeError(`Invalid waterfall step kind`);if(e.kind===`start`&&t!==0)throw RangeError(`Only the first waterfall step can be start`);if(e.kind===`total`?`value`in e:!Number.isFinite(e.value))throw TypeError(`Waterfall totals have no value; other steps require a finite value`);let n=a;if(e.kind!==`total`&&(a=(e.kind===`start`?e.value:a+e.value)||0),!Number.isFinite(a))throw RangeError(`Waterfall accumulated value must be finite`);let r=e.kind===`change`?n:0,c=a;o=Math.min(o,r,c),s=Math.max(s,r,c);let l=e.kind===`total`?a:e.value,u=e.kind===`change`?l>0?`positive`:l<0?`negative`:`neutral`:`total`;return{id:e.id,label:e.label,kind:e.kind,value:l,from:r,to:c,before:n,after:a,tone:u}}),l=t??(o===s?[0,1]:[o,s]);if(p(l),l[0]>o||l[1]<s)throw RangeError(`Waterfall domain must include zero and all accumulated values`);let u=e=>r*(1-m(e,l)),d=n/Math.max(1,c.length);return{domain:[l[0],l[1]],width:n,height:r,total:a,baseline:u(0),ticks:f(l,r,!0),steps:c.map((e,t)=>({...e,x:d*(t+.2),width:d*.6,y:Math.min(u(e.from),u(e.to)),height:Math.abs(u(e.from)-u(e.to)),endY:u(e.after)}))}}var S=e(t(),1),C=(0,S.createContext)(null);function w(){let e=(0,S.useContext)(C);if(!e)throw Error(`WaterfallChart parts must be rendered inside WaterfallChart`);return e}function T(){return w()}var E=i();function D({drawing:e,step:t,baseline:n,connector:r,tabIndex:i,value:a,slotProps:s,elements:c,tooltip:l,activate:u,focus:d,navigate:f}){let p=v(s.step?.(t),[`hidden`,`aria-hidden`,`aria-labelledby`]),m=(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`svg`,{width:`100%`,height:`240`,viewBox:`0 -2 100 104`,preserveAspectRatio:`none`,"aria-hidden":`true`,style:{display:`block`,overflow:`visible`},children:[(0,E.jsx)(`line`,{x1:`0`,x2:`100`,y1:n,y2:n,stroke:`currentColor`,strokeOpacity:`0.4`,vectorEffect:`non-scaling-stroke`,"data-ui":`waterfall-baseline`}),(0,E.jsx)(`rect`,{x:`20`,width:`60`,y:t.y,height:t.height,fill:`currentColor`,"data-ui":`waterfall-bar`}),t.height===0&&(0,E.jsx)(`line`,{x1:`20`,x2:`80`,y1:t.y,y2:t.y,stroke:`currentColor`,vectorEffect:`non-scaling-stroke`}),r&&(0,E.jsx)(`line`,{x1:`80`,x2:`120`,y1:t.endY,y2:t.endY,stroke:`currentColor`,strokeDasharray:`3 3`,vectorEffect:`non-scaling-stroke`,"data-ui":`waterfall-connector`})]}),(0,E.jsxs)(`span`,{"data-ui":`waterfall-step-label`,children:[t.label,(0,E.jsx)(`span`,{children:a})]})]});return(0,E.jsx)(o,{...l,children:n=>(0,E.jsx)(`span`,{...p,...n,role:`img`,tabIndex:i,"aria-label":`${t.label}: ${a}`,"data-ui":`waterfall-step`,"data-tone":t.tone,ref:e=>{if(n.ref(e),e)return c.current.set(t.id,e),h(e,p.ref,()=>{n.ref(null),c.current.delete(t.id)})},onClick:e=>{p.onClick?.(e),e.defaultPrevented||e.currentTarget.focus()},onPointerEnter:e=>{p.onPointerEnter?.(e),e.defaultPrevented||(u(),n.onPointerEnter?.(e))},onPointerLeave:e=>{p.onPointerLeave?.(e),e.defaultPrevented||n.onPointerLeave?.(e)},onFocus:e=>{p.onFocus?.(e),!e.defaultPrevented&&(u(),d(),e.currentTarget.scrollIntoView?.({block:`nearest`,inline:`nearest`}),n.onFocus?.(e))},onBlur:e=>{p.onBlur?.(e),e.defaultPrevented||n.onBlur?.(e)},onKeyDown:e=>{p.onKeyDown?.(e),!(e.defaultPrevented||e.nativeEvent.isComposing)&&(n.onKeyDown?.(e),!e.defaultPrevented&&f(e.key)&&e.preventDefault())},children:e?(0,E.jsx)(`span`,{"aria-hidden":`true`,style:{display:`contents`,pointerEvents:`none`},children:e(m)}):m})})}var O={step:`Шаг`,kind:`Тип`,start:`Начало`,change:`Изменение`,total:`Итог`,value:`Значение`,before:`До шага`,after:`После шага`,empty:`Нет данных`,dataTable:`Данные`};function k(e,t){return e.kind!==`change`||e.value===0?t(e.value):`${e.value>0?`+`:`−`}${t(Math.abs(e.value))}`}function ee({step:e,labels:t,formatValue:n,slotProps:r}){return(0,E.jsxs)(`div`,{"data-ui":`waterfall-tooltip-content`,"data-tone":e.tone,children:[(0,E.jsxs)(`span`,{children:[(0,E.jsx)(g,{...v(r.tooltipMark),shape:`circle`}),e.label]}),(0,E.jsx)(`table`,{...v(r.tooltipTable,[`role`,`hidden`,`aria-hidden`]),children:(0,E.jsxs)(`tbody`,{children:[(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`th`,{scope:`row`,children:t.kind}),(0,E.jsx)(`td`,{children:t[e.kind]})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`th`,{scope:`row`,children:t.value}),(0,E.jsx)(`td`,{children:k(e,n)})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`th`,{scope:`row`,children:t.before}),(0,E.jsx)(`td`,{children:n(e.before)})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`th`,{scope:`row`,children:t.after}),(0,E.jsx)(`td`,{children:n(e.after)})]})]})})]})}function A({steps:e,label:t,labels:n,formatValue:r,slotProps:i}){return(0,E.jsx)(`div`,{...v(i.tableContainer),onFocusCapture:e=>{i.tableContainer?.onFocusCapture?.(e),e.defaultPrevented||e.target.scrollIntoView?.({block:`nearest`,inline:`nearest`})},children:(0,E.jsxs)(u,{...v(i.table,[`role`,`hidden`,`aria-hidden`]),children:[(0,E.jsxs)(`caption`,{children:[t,`: `,n.dataTable]}),(0,E.jsx)(u.Head,{children:(0,E.jsx)(u.Row,{children:[n.step,n.kind,n.value,n.before,n.after].map((e,t)=>(0,E.jsx)(u.HeaderCell,{scope:`col`,children:e},t))})}),(0,E.jsx)(u.Body,{children:e.map(e=>(0,E.jsxs)(u.Row,{children:[(0,E.jsx)(u.HeaderCell,{scope:`row`,children:e.label}),(0,E.jsx)(u.Cell,{children:n[e.kind]}),(0,E.jsx)(u.Cell,{children:k(e,r)}),(0,E.jsx)(u.Cell,{children:r(e.before)}),(0,E.jsx)(u.Cell,{children:r(e.after)})]},e.id))})]})})}function j({layout:e,steps:t,children:n,tooltipContent:r,...i}){let{slotProps:o,formatValue:s}=i,[c,l]=(0,S.useState)(),[u,d]=(0,S.useState)(null),f=(0,S.useRef)(null),p=(0,S.useRef)(new Map),m=t.map(e=>({value:e.id})),h=m.some(e=>e.value===c)?c:m[0]?.value;return(0,E.jsxs)(`div`,{...v(o.plot),"data-ui":`waterfall-plot`,children:[(0,E.jsx)(`div`,{"data-ui":`waterfall-axis`,"aria-hidden":`true`,children:e.ticks.map((e,t)=>(0,E.jsx)(`span`,{style:{top:`${(e.position+2)/104*100}%`},children:s(e.value)},t))}),(0,E.jsx)(`div`,{"data-ui":`waterfall-scroll`,children:(0,E.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(${t.length}, minmax(6rem, 1fr))`},children:t.map((c,g)=>{let _={step:c,baseline:e.baseline,connector:g<t.length-1,active:u===c.id,labels:i.labels,formatValue:s},y=(0,E.jsx)(ee,{step:c,...i}),b=r?r({..._,defaultContent:y}):y,x=b!=null&&b!==!1;return(0,E.jsx)(D,{step:c,drawing:n&&(e=>n({..._,active:_.active&&x,defaultContent:e})),baseline:e.baseline,connector:g<t.length-1,value:k(c,s),tabIndex:h===c.id?0:-1,slotProps:o,elements:p,activate:()=>{f.current=c.id},focus:()=>l(c.id),navigate:e=>{let t=a(m,c.id,e,{orientation:`horizontal`,loop:!1});return t!==void 0&&(p.current.get(t)?.focus(),!0)},tooltip:{...v(o.tooltip,[`ref`]),content:b,open:u===c.id&&x,onOpenChange:e=>{e&&f.current!==c.id||d(t=>e?c.id:t===c.id?null:t)}}},c.id)})})})]})}function M(e){let t=w();return t.layout.steps.length?(0,E.jsx)(j,{...t,steps:t.page.rows,...e},t.plotKey):null}function N(){let{page:e,...t}=w();return(0,E.jsx)(A,{...t,steps:e.rows})}function P(){let{page:e,slotProps:t}=w();return(0,E.jsx)(b,{...e,slotProps:t})}function F(){let{layout:e,labels:t}=w();return e.steps.length?null:(0,E.jsx)(`p`,{children:t.empty})}function I({data:e,domain:t,label:n,description:r,formatValue:i=String,pageSize:a=12,labels:o={},slotProps:s={},children:c,...l}){let u=(0,S.useMemo)(()=>x({data:e,domain:t}),[e,t]),[d,f]=(0,S.useState)({layout:u,revision:0}),p=d.layout===u?d.revision:d.revision+1;d.layout!==u&&f({layout:u,revision:p});let m={...O,...o};if([n,...Object.values(m)].some(e=>typeof e!=`string`||!e.trim()))throw TypeError(`Waterfall labels must be nonempty strings`);if(typeof i!=`function`)throw TypeError(`Waterfall formatValue must be a function`);if(r!==void 0&&typeof r!=`string`)throw TypeError(`Waterfall description must be a string`);let h=(0,S.useId)(),g=y(u.steps,a),_={layout:u,page:g,label:n,labels:m,formatValue:i,slotProps:s,plotKey:`${p}:${g.page}`};return(0,E.jsxs)(`figure`,{...v(l,[`role`]),"data-ui":`waterfall-chart`,"aria-labelledby":`${h}-label`,"aria-describedby":r===void 0?void 0:`${h}-description`,children:[(0,E.jsx)(`figcaption`,{id:`${h}-label`,children:n}),r!==void 0&&(0,E.jsx)(`p`,{id:`${h}-description`,children:r}),(0,E.jsx)(C.Provider,{value:_,children:c===void 0?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(M,{}),(0,E.jsx)(F,{}),(0,E.jsx)(N,{}),(0,E.jsx)(P,{})]}):c})]})}var L=Object.assign(I,{Plot:M,Table:N,Pagination:P,Empty:F}),R={root:`_root_1w7zf_3`,tooltip:`_tooltip_1w7zf_35`,plot:`_plot_1w7zf_65`,step:`_step_1w7zf_117`,tooltipTable:`_tooltipTable_1w7zf_187`,mark:`_mark_1w7zf_211`,tableContainer:`_tableContainer_1w7zf_217`,table:`_table_1w7zf_217`,pagination:`_pagination_1w7zf_261`,pageInput:`_pageInput_1w7zf_273`},z=(...e)=>e.filter(Boolean).join(` `);function B({className:e,slotProps:t={},...n}){return(0,E.jsx)(L,{...n,className:z(R.root,e),slotProps:{...t,plot:{...t.plot,className:z(R.plot,t.plot?.className)},step:e=>{let n=t.step?.(e);return{...n,className:z(R.step,n?.className)}},tooltip:{...t.tooltip,className:z(s.root,R.tooltip,t.tooltip?.className)},tooltipTable:{...t.tooltipTable,className:z(R.tooltipTable,t.tooltipTable?.className)},tooltipMark:{...t.tooltipMark,className:z(_.root,R.mark,t.tooltipMark?.className)},tableContainer:{...t.tableContainer,className:z(R.tableContainer,t.tableContainer?.className)},table:{...t.table,className:z(`dreadnought-text-table`,d.root,R.table,t.table?.className)},pagination:{...t.pagination,className:z(R.pagination,t.pagination?.className)},paginationButton:{...t.paginationButton,className:z(c.root,c.variants.secondary,c.sizes.compact,t.paginationButton?.className)},pageInput:{...t.pageInput,className:z(R.pageInput,t.pageInput?.className)}}})}var V=Object.assign(B,{Plot:L.Plot,Table:L.Table,Pagination:L.Pagination,Empty:L.Empty}),H=[{id:`start`,label:`Начало месяца`,kind:`start`,value:100},{id:`sales`,label:`Продажи`,kind:`change`,value:40},{id:`subtotal`,label:`После продаж`,kind:`total`},{id:`rent`,label:`Аренда`,kind:`change`,value:-25},{id:`total`,label:`Остаток`,kind:`total`}];function U(){return(0,E.jsx)(V,{label:`Изменение бюджета`,description:`Суммы в тысячах рублей за месяц`,data:H,formatValue:e=>`${e} тыс. ₽`})}var W=`import { WaterfallChart } from '@dreadnought/ui/react';\r
\r
const data = [\r
  { id: 'start', label: 'Начало месяца', kind: 'start', value: 100 },\r
  { id: 'sales', label: 'Продажи', kind: 'change', value: 40 },\r
  { id: 'subtotal', label: 'После продаж', kind: 'total' },\r
  { id: 'rent', label: 'Аренда', kind: 'change', value: -25 },\r
  { id: 'total', label: 'Остаток', kind: 'total' },\r
] as const;\r
\r
export function WaterfallChartBasicDemo() {\r
  return (\r
    <WaterfallChart\r
      label="Изменение бюджета"\r
      description="Суммы в тысячах рублей за месяц"\r
      data={data}\r
      formatValue={(value) => \`\${value} тыс. ₽\`}\r
    />\r
  );\r
}\r
`,G=[{id:`start`,label:`На счёте`,kind:`start`,value:50},{id:`payment`,label:`Оплата подрядчику`,kind:`change`,value:-80},{id:`subtotal`,label:`Задолженность`,kind:`total`},{id:`income`,label:`Поступление`,kind:`change`,value:60},{id:`total`,label:`Баланс`,kind:`total`}],K=[-100,150];function q(){return(0,E.jsx)(V,{label:`Переход через ноль`,data:G,domain:K})}var J=`import { WaterfallChart } from '@dreadnought/ui/react';\r
\r
const data = [\r
  { id: 'start', label: 'На счёте', kind: 'start', value: 50 },\r
  { id: 'payment', label: 'Оплата подрядчику', kind: 'change', value: -80 },\r
  { id: 'subtotal', label: 'Задолженность', kind: 'total' },\r
  { id: 'income', label: 'Поступление', kind: 'change', value: 60 },\r
  { id: 'total', label: 'Баланс', kind: 'total' },\r
] as const;\r
const domain = [-100, 150] as const;\r
\r
export function WaterfallChartNegativeDemo() {\r
  return <WaterfallChart label="Переход через ноль" data={data} domain={domain} />;\r
}\r
`,Y=[{id:`change`,label:`Без изменений`,kind:`change`,value:0},{id:`total`,label:`Итог`,kind:`total`}],X=[];function Z(){let[e,t]=(0,S.useState)(!1);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(l,{onClick:()=>t(e=>!e),children:e?`Вернуть данные`:`Очистить данные`}),(0,E.jsx)(V,{label:`Нет движения средств`,data:e?X:Y})]})}var Q=`import { useState } from 'react';\r
import { Button, WaterfallChart } from '@dreadnought/ui/react';\r
\r
const data = [\r
  { id: 'change', label: 'Без изменений', kind: 'change', value: 0 },\r
  { id: 'total', label: 'Итог', kind: 'total' },\r
] as const;\r
const empty = [] as const;\r
export function WaterfallChartStatesDemo() {\r
  const [cleared, setCleared] = useState(false);\r
  return (\r
    <>\r
      <Button onClick={() => setCleared((value) => !value)}>\r
        {cleared ? 'Вернуть данные' : 'Очистить данные'}\r
      </Button>\r
      <WaterfallChart label="Нет движения средств" data={cleared ? empty : data} />\r
    </>\r
  );\r
}\r
`,te=[{id:`start`,label:`Начальный запас`,kind:`start`,value:100},...Array.from({length:18},(e,t)=>({id:`day-${t}`,label:`День ${t+1}`,kind:`change`,value:t%2?-5:10})),{id:`total`,label:`Осталось на складе`,kind:`total`}];function ne(){return(0,E.jsx)(V,{label:`Движение запасов`,data:te,pageSize:5})}var re=`import { WaterfallChart } from '@dreadnought/ui/react';\r
import type { WaterfallDatum } from '@dreadnought/core';\r
\r
const data: WaterfallDatum[] = [\r
  { id: 'start', label: 'Начальный запас', kind: 'start', value: 100 },\r
  ...Array.from({ length: 18 }, (_, index): WaterfallDatum => ({\r
    id: \`day-\${index}\`,\r
    label: \`День \${index + 1}\`,\r
    kind: 'change',\r
    value: index % 2 ? -5 : 10,\r
  })),\r
  { id: 'total', label: 'Осталось на складе', kind: 'total' },\r
];\r
export function WaterfallChartManyDemo() {\r
  return <WaterfallChart label="Движение запасов" data={data} pageSize={5} />;\r
}\r
`,ie=[{id:`start`,label:`Начало`,kind:`start`,value:100},{id:`sales`,label:`Продажи`,kind:`change`,value:40},{id:`subtotal`,label:`После продаж`,kind:`total`},{id:`rent`,label:`Аренда`,kind:`change`,value:-25},{id:`end`,label:`Остаток`,kind:`total`}];function ae(){let{layout:e,page:t,formatValue:n}=T();return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`p`,{children:[`Итог всего ряда: `,n(e.steps.at(-1)?.after??0),`. Страница `,t.page,` из`,` `,t.count,`.`]}),(0,E.jsx)(l,{size:`compact`,variant:`secondary`,style:{justifySelf:`start`},disabled:t.page===t.count,onClick:()=>t.change(t.page+1),children:`Следующие шаги`})]})}function oe(){return(0,E.jsxs)(V,{data:ie,label:`Свой рисунок шагов и общий итог`,pageSize:3,children:[(0,E.jsx)(ae,{}),(0,E.jsx)(V.Plot,{tooltipContent:({defaultContent:e})=>(0,E.jsxs)(`div`,{children:[e,(0,E.jsx)(`p`,{children:`Баланс рассчитан по полному ряду`})]}),children:({step:e,baseline:t,connector:n,labels:r,formatValue:i})=>(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`svg`,{width:`100%`,height:`240`,viewBox:`0 -2 100 104`,preserveAspectRatio:`none`,"aria-hidden":`true`,style:{display:`block`,overflow:`visible`},children:[(0,E.jsx)(`line`,{x1:0,x2:100,y1:t,y2:t,stroke:`currentColor`,strokeOpacity:.4,vectorEffect:`non-scaling-stroke`}),(0,E.jsx)(`rect`,{x:20,y:e.y,width:60,height:e.height,rx:3,fill:`currentColor`}),e.height===0&&(0,E.jsx)(`line`,{x1:20,x2:80,y1:e.y,y2:e.y,stroke:`currentColor`,vectorEffect:`non-scaling-stroke`}),n&&(0,E.jsx)(`line`,{x1:80,x2:120,y1:e.endY,y2:e.endY,stroke:`currentColor`,strokeDasharray:`3 3`,vectorEffect:`non-scaling-stroke`})]}),(0,E.jsxs)(`span`,{"data-ui":`waterfall-step-label`,children:[e.label,(0,E.jsxs)(`span`,{children:[r[e.kind],`, после: `,i(e.after)]})]})]})}),(0,E.jsx)(V.Table,{}),(0,E.jsx)(V.Pagination,{}),(0,E.jsx)(V.Empty,{})]})}var se=`import { Button, WaterfallChart, useWaterfallChart } from '@dreadnought/ui/react';\r
\r
const data = [\r
  { id: 'start', label: 'Начало', kind: 'start', value: 100 },\r
  { id: 'sales', label: 'Продажи', kind: 'change', value: 40 },\r
  { id: 'subtotal', label: 'После продаж', kind: 'total' },\r
  { id: 'rent', label: 'Аренда', kind: 'change', value: -25 },\r
  { id: 'end', label: 'Остаток', kind: 'total' },\r
] as const;\r
\r
function Summary() {\r
  const { layout, page, formatValue } = useWaterfallChart();\r
  return (\r
    <>\r
      <p>\r
        Итог всего ряда: {formatValue(layout.steps.at(-1)?.after ?? 0)}. Страница {page.page} из{' '}\r
        {page.count}.\r
      </p>\r
      <Button\r
        size="compact"\r
        variant="secondary"\r
        style={{ justifySelf: 'start' }}\r
        disabled={page.page === page.count}\r
        onClick={() => page.change(page.page + 1)}\r
      >\r
        Следующие шаги\r
      </Button>\r
    </>\r
  );\r
}\r
\r
export function WaterfallChartCompositionDemo() {\r
  return (\r
    <WaterfallChart data={data} label="Свой рисунок шагов и общий итог" pageSize={3}>\r
      <Summary />\r
      <WaterfallChart.Plot\r
        tooltipContent={({ defaultContent }) => (\r
          <div>\r
            {defaultContent}\r
            <p>Баланс рассчитан по полному ряду</p>\r
          </div>\r
        )}\r
      >\r
        {({ step, baseline, connector, labels, formatValue }) => (\r
          <>\r
            <svg\r
              width="100%"\r
              height="240"\r
              viewBox="0 -2 100 104"\r
              preserveAspectRatio="none"\r
              aria-hidden="true"\r
              style={{ display: 'block', overflow: 'visible' }}\r
            >\r
              <line\r
                x1={0}\r
                x2={100}\r
                y1={baseline}\r
                y2={baseline}\r
                stroke="currentColor"\r
                strokeOpacity={0.4}\r
                vectorEffect="non-scaling-stroke"\r
              />\r
              <rect x={20} y={step.y} width={60} height={step.height} rx={3} fill="currentColor" />\r
              {step.height === 0 && (\r
                <line\r
                  x1={20}\r
                  x2={80}\r
                  y1={step.y}\r
                  y2={step.y}\r
                  stroke="currentColor"\r
                  vectorEffect="non-scaling-stroke"\r
                />\r
              )}\r
              {connector && (\r
                <line\r
                  x1={80}\r
                  x2={120}\r
                  y1={step.endY}\r
                  y2={step.endY}\r
                  stroke="currentColor"\r
                  strokeDasharray="3 3"\r
                  vectorEffect="non-scaling-stroke"\r
                />\r
              )}\r
            </svg>\r
            <span data-ui="waterfall-step-label">\r
              {step.label}\r
              <span>\r
                {labels[step.kind]}, после: {formatValue(step.after)}\r
              </span>\r
            </span>\r
          </>\r
        )}\r
      </WaterfallChart.Plot>\r
      <WaterfallChart.Table />\r
      <WaterfallChart.Pagination />\r
      <WaterfallChart.Empty />\r
    </WaterfallChart>\r
  );\r
}\r
`,$={...n(`waterfallchart`),title:`WaterfallChart`,description:`Как отдельные изменения складываются в итог.`,usage:`Объясните изменение бюджета, остатков или показателя: что прибавилось, что убыло и сколько осталось. Для независимых категорий используйте BarChart, для тенденции во времени — LineChart.`,primaryProps:[`data`,`label`,`domain`,`formatValue`,`pageSize`],adapterDescription:`WaterfallChartAdapter связывает расчёт с SVG, Tooltip, Mark, таблицей и клавиатурной навигацией коллекций. Не зависит от темы.`,logicDescription:`buildWaterfallLayout вычисляет суммы до и после каждого шага, геометрию столбцов и общую шкалу без React и DOM.`,notes:[(0,E.jsx)(E.Fragment,{children:`Свои children задают состав и порядок Plot, Table, Pagination и Empty. Без children выводится готовый набор; null оставляет подпись. useWaterfallChart возвращает layout полного ряда, page текущих шагов, labels, formatValue и slotProps. Пагинация меняет график и таблицу вместе, но сохраняет общую шкалу и накопление. Соединители рисуются только между шагами одной страницы.`}),(0,E.jsx)(E.Fragment,{children:`Plot.children и tooltipContent получают step, baseline, connector, active, labels, formatValue и defaultContent рисунка/подсказки. Координаты рисунка — нормализованный SVG 0…100, стандартный viewBox «0 -2 100 104». Свой рисунок декоративен, без интерактивных потомков; исходный span сохраняет ref, фокус, имя и события. null/undefined/false отключают Tooltip. Части и хук требуют ближайший WaterfallChart[Adapter]. При замене таблицы сохраните тип, точное значение, баланс до и после шага.`}),(0,E.jsx)(E.Fragment,{children:`kind: start задаёт начальное значение и допустим только первым. change прибавляет value со знаком. total показывает накопленную сумму и не изменяет её — используйте его и для промежуточного, и для последнего итога. Без start расчёт начинается с нуля.`}),(0,E.jsx)(E.Fragment,{children:`У total нет value: итог нельзя случайно посчитать дважды или передать противоречащую сумму. Порядок data сохраняется. Пустые ID и названия, повторные ID, неизвестный kind, NaN, Infinity и переполнение суммы отклоняются.`}),(0,E.jsx)(E.Fragment,{children:`Столбец изменения соединяет предыдущее и новое значения, начало и итог идут от нуля. Рост и падение различаются цветом и знаком числа; тип шага также указан в таблице и Tooltip. Нулевое изменение — линия, а не искусственно увеличенный столбец.`}),(0,E.jsx)(E.Fragment,{children:`domain задаёт общую шкалу, которая должна включать ноль и все накопленные значения. По умолчанию шкала вычисляется автоматически, для полностью нулевых данных используется [0, 1]. Соединительные линии показывают баланс после шага, а не отдельное значение.`}),(0,E.jsx)(E.Fragment,{children:`Tab входит в диаграмму один раз. ←/→ и Home/End перемещают фокус по текущей странице; Escape закрывает Tooltip. На узком экране шаги прокручиваются горизонтально и раскрываются при фокусе. Таблица прокручивается отдельно.`}),(0,E.jsx)(E.Fragment,{children:`pageSize ограничивает одновременно диаграмму и таблицу. Накопление и шкала всегда считаются по полному data, между страницами соединительная линия не рисуется. Расчёт и память O(n); data и domain заменяйте, не меняйте на месте. Новые ссылки сбрасывают страницу и Tooltip.`}),(0,E.jsx)(E.Fragment,{children:`formatValue форматирует число, но не меняет расчёт. У изменений компонент сам добавляет + или − и передаёт форматтеру модуль значения. Для шкалы, балансов и итогов форматтер получает число со знаком.`})],examples:[{id:`basic`,title:`Понять, из чего получился остаток`,description:`100 в начале, +40 от продаж, −25 на аренду — осталось 115. «После продаж» показывает промежуточные 140 и не прибавляет их ещё раз. Наведите на расход: Tooltip покажет 140 до шага и 115 после.`,demo:(0,E.jsx)(U,{}),code:W},{id:`negative`,title:`Уйти в минус и вернуться`,description:`После оплаты баланс падает с 50 до −30, поступление 60 возвращает его к 30. Промежуточная задолженность рисуется ниже нуля. Здесь явно задана шкала [−100, 150].`,demo:(0,E.jsx)(q,{}),code:J},{id:`states`,title:`Отличить ноль от отсутствия данных`,description:`У нулевых шагов нет высоты, но остаются подпись, фокус и Tooltip. Очистите данные: вместо диаграммы появится отдельное пустое состояние.`,demo:(0,E.jsx)(Z,{}),code:Q},{id:`many`,title:`Перелистывать, не теряя накопление`,description:`20 шагов по пять на странице. Вторая страница продолжает баланс первой, а не начинает с нуля. На последней итог — 145; шкала одинакова на всех страницах.`,demo:(0,E.jsx)(ne,{}),code:re},{id:`composition`,title:`Свой рисунок и состав частей`,description:`Бары со скруглением и свои подписи используют готовые координаты. Кнопка листает шаги и таблицу вместе. Итог всего ряда остаётся 115, на последней странице расход начинается с накопленных 140.`,demo:(0,E.jsx)(oe,{}),code:se}]};function ce(){return(0,E.jsx)(r,{component:`waterfallchart`,doc:$})}export{ce as WaterfallChartPage,$ as waterfallChartDoc};