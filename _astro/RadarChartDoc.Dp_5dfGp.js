import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.DY2cLGcz.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{n as a,t as o}from"./tooltipPresentation.CWC5EEdg.js";import{t as s}from"./Button.COqypZuO.js";import{a as c,i as l}from"./Table.CblKc_qk.js";import{t as u}from"./attachRef.DRks0zaF.js";import{n as d,t as f}from"./markPresentation.BkllJqpM.js";import{n as p,r as m,t as h}from"./getChartSeriesIndex.CsptSV38.js";import{t as g}from"./chartNativeProps.D9OhZKAN.js";function _(e,t){if(!e||typeof e!=`object`||Array.isArray(e)||typeof e.id!=`string`||!e.id.trim()||typeof e.label!=`string`)throw TypeError(`Radar entries require a nonempty string id and a string label.`);if(t.has(e.id))throw RangeError(`Duplicate Radar id: ${e.id}`);t.add(e.id)}function v(e){if(!e||typeof e!=`object`||Array.isArray(e))throw TypeError(`Radar options must be an object.`);let{metrics:t,series:n,radius:r}=e;if(!Array.isArray(t)||!Array.isArray(n))throw TypeError(`Radar metrics and series must be arrays.`);if(!Number.isFinite(r))throw TypeError(`Radar radius must be a finite number.`);if(r<=0||t.length<3)throw RangeError(`Radar requires a positive radius and at least three metrics.`);let i=new Set,a=new Set,o=Array.from(t,(e,n)=>{if(_(e,i),!Array.isArray(e.domain)||e.domain.length!==2||![e.domain[0],e.domain[1]].every(Number.isFinite))throw TypeError(`Radar domain must contain two finite numbers.`);if(e.domain[0]>=e.domain[1])throw RangeError(`Radar domain requires min < max.`);if(e.reverse!==void 0&&typeof e.reverse!=`boolean`)throw TypeError(`Radar reverse must be boolean.`);let a=-Math.PI/2+2*Math.PI*n/t.length;return{id:e.id,label:e.label,domain:[e.domain[0],e.domain[1]],reverse:e.reverse??!1,angle:a,x:r*Math.cos(a),y:r*Math.sin(a)}});return{axes:o,seriesPoints:Array.from(n,e=>{if(_(e,a),!e.values||typeof e.values!=`object`||Array.isArray(e.values))throw TypeError(`Radar values must be an object.`);return{id:e.id,label:e.label,points:o.map(t=>{let[n,i]=t.domain,a=e.values[t.id];if(!Object.hasOwn(e.values,t.id)||!Number.isFinite(a))throw TypeError(`Missing or nonfinite Radar value: ${t.id}`);if(a<n||a>i)throw RangeError(`Radar value is outside its domain: ${t.id}`);let o=i-n,s=Number.isFinite(o)?(a-n)/o:(a/2-n/2)/(i/2-n/2),c=t.reverse?1-s:s,l=r*c;return{metricId:t.id,value:a,normalizedValue:c,x:l*Math.cos(t.angle),y:l*Math.sin(t.angle)}})}})}}var y=e(t(),1),b=(0,y.createContext)(null);function x(){let e=(0,y.useContext)(b);if(!e)throw Error(`RadarChart parts must be rendered inside RadarChart`);return e}var S=i();function C({layout:e,metrics:t,series:n,visible:r,slotProps:i,width:o,height:s,children:c,tooltipContent:l}){let[u,f]=(0,y.useState)(null),[p,m]=(0,y.useState)(!1),h=(0,y.useRef)(null),_=(0,y.useRef)(null),v=n.find(e=>e.id===u?.series&&r.includes(e.id)),b=t.find(e=>e.id===u?.metric),x=v&&b?(0,S.jsxs)(`table`,{...g(i.tooltipTable,[`role`,`aria-hidden`,`hidden`]),"data-ui":`radar-tooltip-table`,children:[(0,S.jsx)(`caption`,{children:b.label||b.id}),(0,S.jsx)(`tbody`,{children:n.filter(e=>r.includes(e.id)).map(e=>(0,S.jsxs)(`tr`,{"data-series-id":e.id,children:[(0,S.jsx)(`td`,{children:(0,S.jsx)(d,{...g(i.tooltipMark?.(e),[`aria-hidden`]),shape:`circle`})}),(0,S.jsx)(`th`,{scope:`row`,children:e.label||e.id}),(0,S.jsx)(`td`,{children:e.values[b.id]})]},e.id))})]}):null,C=v&&b&&l?l({series:v,metric:b,visibleSeries:n.filter(e=>r.includes(e.id)),defaultContent:x}):x,w=C!=null&&C!==!1;!w&&p&&m(!1),u&&(!v||!b)&&f(null);let T=(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(`g`,{...g(i.grid),"data-ui":`radar-grid`,children:[.25,.5,.75,1].map(t=>(0,S.jsx)(`polygon`,{points:e.axes.map(e=>`${e.x*t},${e.y*t}`).join(` `)},t))}),e.axes.map((e,n)=>(0,S.jsxs)(`g`,{children:[(0,S.jsx)(`line`,{...g(i.axis?.(t[n])),x1:0,y1:0,x2:e.x,y2:e.y,"data-ui":`radar-axis`}),(0,S.jsx)(`text`,{...g(i.axisLabel?.(t[n])),x:e.x*1.12,y:e.y*1.12,textAnchor:Math.abs(e.x)<1e-8?`middle`:e.x>0?`start`:`end`,"data-ui":`radar-axis-label`,children:e.label||e.id})]},e.id)),e.seriesPoints.map((e,t)=>r.includes(e.id)&&(0,S.jsx)(`polygon`,{...g(i.series?.(n[t])),points:e.points.map(e=>`${e.x},${e.y}`).join(` `),"data-ui":`radar-series`,"data-series-id":e.id},e.id))]});return(0,S.jsx)(a,{...g(i.tooltip,[`ref`]),content:C,open:p&&w,onOpenChange:m,children:({ref:a,...l})=>(0,S.jsxs)(`svg`,{...g(i.plot,[`tabIndex`,`aria-hidden`]),width:o,height:s,viewBox:`-140 -140 280 280`,preserveAspectRatio:`xMidYMid meet`,"data-ui":`radar-plot`,children:[c?(0,S.jsx)(`g`,{"aria-hidden":`true`,style:{pointerEvents:`none`},children:c({layout:e,metrics:t,series:n,visible:r,width:o,height:s,defaultContent:T})}):T,e.seriesPoints.map((e,o)=>r.includes(e.id)&&e.points.map((r,s)=>{let c=n[o],d=t[s],p=g(i.point?.(c,d)),m=u?.series===e.id&&u.metric===d.id,v=t=>({series:e.id,metric:d.id,element:t}),b=e=>{e&&e.element.isConnected&&(f(e),a(e.element))};return(0,y.createElement)(`circle`,{...p,key:`${e.id}/${d.id}`,cx:r.x,cy:r.y,r:2,tabIndex:0,role:`img`,"aria-label":`${c.label||e.id}, ${d.label||d.id}: ${c.values[d.id]}`,"aria-describedby":m?l[`aria-describedby`]:void 0,"data-ui":`radar-point`,"data-series-id":e.id,"data-metric-id":d.id,"data-active":m&&!!l[`aria-describedby`]||void 0,onPointerEnter:e=>{p.onPointerEnter?.(e),e.defaultPrevented||(h.current=v(e.currentTarget),f(h.current),l.onPointerEnter?.(e))},onPointerLeave:e=>{p.onPointerLeave?.(e),e.defaultPrevented||(h.current=null,b(_.current),l.onPointerLeave?.(e))},onFocus:e=>{p.onFocus?.(e),e.defaultPrevented||(_.current=v(e.currentTarget),f(_.current),l.onFocus?.(e))},onBlur:e=>{p.onBlur?.(e),e.defaultPrevented||(_.current=null,b(h.current),l.onBlur?.(e))},onKeyDown:e=>{p.onKeyDown?.(e),e.defaultPrevented||l.onKeyDown?.(e)}})}))]})})}function w({metrics:e,series:t,label:n,labels:r,tableProps:i}){return(0,S.jsxs)(c,{...g(i,[`aria-hidden`,`hidden`,`role`]),children:[(0,S.jsxs)(`caption`,{children:[n,`: `,r.dataTable]}),(0,S.jsx)(c.Head,{children:(0,S.jsxs)(c.Row,{children:[[r.metric,r.domain,r.direction].map((e,t)=>(0,S.jsx)(c.HeaderCell,{scope:`col`,children:e},t)),t.map(e=>(0,S.jsx)(c.HeaderCell,{scope:`col`,children:e.label||e.id},e.id))]})}),(0,S.jsx)(c.Body,{children:e.map(e=>(0,S.jsxs)(c.Row,{children:[(0,S.jsx)(c.HeaderCell,{scope:`row`,children:e.label||e.id}),(0,S.jsxs)(c.Cell,{children:[e.domain[0],` — `,e.domain[1]]}),(0,S.jsx)(c.Cell,{children:e.reverse?r.decreasing:r.increasing}),t.map(t=>(0,S.jsx)(c.Cell,{children:t.values[e.id]},t.id))]},e.id))})]})}function T(e){let t=x(),{width:n,height:r,slotProps:i}=t,a=(0,y.useRef)(null),o=i.plotContainer?.ref,s=(0,y.useCallback)(e=>{if(a.current=e,e)return u(e,o,()=>{a.current=null})},[o]),c=m(n,r,a),l=c&&n===void 0?{width:Math.max(400,c.width),height:Math.max(320,c.height)}:c;return(0,S.jsx)(`div`,{...g(i.plotContainer),ref:s,"data-ui":`radar-plot-container`,children:l&&(0,S.jsx)(C,{...t,...l,...e})})}function E({children:e}){let{series:t,visible:n,toggle:r,labels:i,slotProps:a}=x();return(0,S.jsx)(`div`,{...g(a.legend),role:`group`,"aria-label":i.legend,"data-ui":`radar-legend`,children:t.map(t=>{let i=g(a.legendButton?.(t),[`aria-label`,`aria-labelledby`,`disabled`]),o=t.label||t.id;return(0,y.createElement)(`button`,{...i,key:t.id,type:`button`,"aria-pressed":n.includes(t.id),"data-ui":`radar-legend-button`,"data-series-id":t.id,onClick:e=>{i.onClick?.(e),e.defaultPrevented||r(t.id)}},e?e({series:t,visible:n.includes(t.id),defaultContent:o}):o)})})}function D(){let e=x();return(0,S.jsx)(w,{...e,tableProps:e.slotProps.table})}var O={legend:`Серии`,dataTable:`Данные`,metric:`Показатель`,domain:`Диапазон`,direction:`Шкала`,increasing:`Больше — дальше от центра`,decreasing:`Меньше — дальше от центра`};function k(e){if(e!==void 0){if(!Array.isArray(e)||Array.from(e).some(e=>typeof e!=`string`))throw TypeError(`Series visibility must be an array of strings`);if(new Set(e).size!==e.length)throw RangeError(`Series visibility IDs must be unique`)}}function A({metrics:e,series:t,label:n,description:r,width:i,height:a,visibleSeries:o,defaultVisibleSeries:s,onVisibleSeriesChange:c,labels:l,slotProps:u={},children:d,...f}){let m=v({metrics:e,series:t,radius:100});if(typeof n!=`string`||!n.trim())throw TypeError(`Radar label must be nonempty`);if(r!==void 0&&typeof r!=`string`)throw TypeError(`Radar description must be a string`);if(l!==void 0&&(!l||typeof l!=`object`||Array.isArray(l)))throw TypeError(`Radar labels must be an object`);let h={...O,...l};if(Object.values(h).some(e=>typeof e!=`string`||!e.trim()))throw TypeError(`Radar labels must be nonempty strings`);if(i!==void 0||a!==void 0){if(typeof i!=`number`||typeof a!=`number`||!Number.isFinite(i)||!Number.isFinite(a))throw TypeError(`Radar requires finite width and height together`);if(i<=0||a<=0)throw RangeError(`Radar dimensions must be positive`)}k(o),k(s);let _=(0,y.useId)(),{visible:x,toggle:C}=p(t,o,s,c);return(0,S.jsxs)(`figure`,{...g(f,[`role`]),"aria-labelledby":`${_}-label`,"aria-describedby":r===void 0?void 0:`${_}-description`,"data-ui":`radar-chart`,children:[(0,S.jsx)(`figcaption`,{id:`${_}-label`,children:n}),r!==void 0&&(0,S.jsx)(`p`,{id:`${_}-description`,children:r}),(0,S.jsx)(b.Provider,{value:{layout:m,metrics:e,series:t,visible:x,toggle:C,label:n,labels:h,slotProps:u,width:i,height:a},children:d===void 0?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(T,{}),(0,S.jsx)(E,{}),(0,S.jsx)(D,{})]}):d})]})}var j=Object.assign(A,{Plot:T,Legend:E,Table:D}),M={root:`_root_12xcd_3`,plotContainer:`_plotContainer_12xcd_31`,plot:`_plot_12xcd_31`,grid:`_grid_12xcd_51`,axis:`_axis_12xcd_61`,axisLabel:`_axisLabel_12xcd_69`,series:`_series_12xcd_77`,point:`_point_12xcd_91`,series1:`_series1_12xcd_121`,series2:`_series2_12xcd_131`,series3:`_series3_12xcd_141`,series4:`_series4_12xcd_151`,series5:`_series5_12xcd_161`,series6:`_series6_12xcd_171`,legend:`_legend_12xcd_181`,legendButton:`_legendButton_12xcd_191`,table:`_table_12xcd_267`,tooltipTable:`_tooltipTable_12xcd_277`,tooltipMark:`_tooltipMark_12xcd_319`},N={root:`dreadnought-text-radar-chart `+M.root,plotContainer:M.plotContainer,plot:M.plot,grid:M.grid,axis:M.axis,axisLabel:M.axisLabel,series:M.series,point:M.point,tooltipTable:M.tooltipTable,tooltipMark:M.tooltipMark,legend:M.legend,legendButton:M.legendButton,table:M.table,seriesStyles:[M.series1,M.series2,M.series3,M.series4,M.series5,M.series6]};function P(e){return N.seriesStyles[h(e,N.seriesStyles.length)]}var F=(...e)=>e.filter(Boolean).join(` `);function I({className:e,slotProps:t={},...n}){return(0,S.jsx)(j,{...n,className:F(N.root,e),slotProps:{...t,plotContainer:{...t.plotContainer,className:F(N.plotContainer,t.plotContainer?.className)},plot:{...t.plot,className:F(N.plot,t.plot?.className)},grid:{...t.grid,className:F(N.grid,t.grid?.className)},axis:e=>{let n=t.axis?.(e);return{...n,className:F(N.axis,n?.className)}},axisLabel:e=>{let n=t.axisLabel?.(e);return{...n,className:F(N.axisLabel,n?.className)}},series:e=>{let n=t.series?.(e);return{...n,className:F(N.series,P(e.id),n?.className)}},point:(e,n)=>{let r=t.point?.(e,n);return{...r,className:F(N.point,P(e.id),r?.className)}},tooltip:{...t.tooltip,className:F(o.root,t.tooltip?.className)},tooltipTable:{...t.tooltipTable,className:F(N.tooltipTable,t.tooltipTable?.className)},tooltipMark:e=>{let n=t.tooltipMark?.(e);return{...n,className:F(f.root,N.tooltipMark,P(e.id),n?.className)}},legend:{...t.legend,className:F(N.legend,t.legend?.className)},legendButton:e=>{let n=t.legendButton?.(e);return{...n,className:F(N.legendButton,P(e.id),n?.className)}},table:{...t.table,className:F(`dreadnought-text-table`,l.root,N.table,t.table?.className)}}})}var L=Object.assign(I,{Plot:j.Plot,Legend:j.Legend,Table:j.Table}),ee=[{id:`quality`,label:`Качество`,domain:[0,100]},{id:`coverage`,label:`Покрытие`,domain:[0,100]},{id:`stability`,label:`Стабильность`,domain:[0,100]},{id:`speed`,label:`Скорость`,domain:[0,100]},{id:`usability`,label:`Удобство`,domain:[0,100]}],R=[{id:`v1`,label:`Версия 1.0`,values:{quality:80,coverage:70,stability:90,speed:65,usability:75}},{id:`v2`,label:`Версия 1.1`,values:{quality:85,coverage:90,stability:80,speed:75,usability:85}}];function z(){let[e,t]=(0,y.useState)(R.map(e=>e.id));return(0,S.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,S.jsx)(L,{label:`Сравнение версий`,description:`Условные оценки двух версий по пяти показателям, в баллах от 0 до 100.`,metrics:ee,series:R,visibleSeries:e,onVisibleSeriesChange:t}),(0,S.jsx)(s,{style:{justifySelf:`start`},variant:`secondary`,onClick:()=>t(R.map(e=>e.id)),children:`Показать все серии`})]})}var B=`import { useState } from 'react';\r
import { Button, RadarChart } from '@dreadnought/ui/react';\r
\r
const metrics = [\r
  { id: 'quality', label: 'Качество', domain: [0, 100] as const },\r
  { id: 'coverage', label: 'Покрытие', domain: [0, 100] as const },\r
  { id: 'stability', label: 'Стабильность', domain: [0, 100] as const },\r
  { id: 'speed', label: 'Скорость', domain: [0, 100] as const },\r
  { id: 'usability', label: 'Удобство', domain: [0, 100] as const },\r
];\r
const series = [\r
  {\r
    id: 'v1',\r
    label: 'Версия 1.0',\r
    values: { quality: 80, coverage: 70, stability: 90, speed: 65, usability: 75 },\r
  },\r
  {\r
    id: 'v2',\r
    label: 'Версия 1.1',\r
    values: { quality: 85, coverage: 90, stability: 80, speed: 75, usability: 85 },\r
  },\r
];\r
\r
export function RadarComparisonDemo() {\r
  const [visible, setVisible] = useState(series.map((item) => item.id));\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <RadarChart\r
        label="Сравнение версий"\r
        description="Условные оценки двух версий по пяти показателям, в баллах от 0 до 100."\r
        metrics={metrics}\r
        series={series}\r
        visibleSeries={visible}\r
        onVisibleSeriesChange={setVisible}\r
      />\r
      <Button\r
        style={{ justifySelf: 'start' }}\r
        variant="secondary"\r
        onClick={() => setVisible(series.map((item) => item.id))}\r
      >\r
        Показать все серии\r
      </Button>\r
    </div>\r
  );\r
}\r
`,V=[{id:`quality`,label:`Качество`,score:80},{id:`coverage`,label:`Покрытие`,score:70},{id:`stability`,label:`Стабильность`,score:90},{id:`speed`,label:`Скорость`,score:65},{id:`availability`,label:`Доступность`,score:85},{id:`usability`,label:`Удобство`,score:75}],H=[{count:3,label:`3 оси`},{count:4,label:`4 оси`},{count:5,label:`5 осей`},{count:6,label:`6 осей`}];function U(){let[e,t]=(0,y.useState)(5),n=V.slice(0,e),r=n.map(({id:e,label:t})=>({id:e,label:t,domain:[0,100]})),i=[{id:`product`,label:`Оценка продукта`,values:Object.fromEntries(n.map(({id:e,score:t})=>[e,t]))}];return(0,S.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,S.jsx)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`},children:H.map(n=>(0,S.jsx)(s,{variant:n.count===e?`primary`:`secondary`,"aria-pressed":n.count===e,onClick:()=>t(n.count),children:n.label},n.count))}),(0,S.jsx)(`div`,{style:{maxWidth:`100%`,overflowX:`auto`},children:(0,S.jsx)(L,{label:`Количество осей`,description:`Один показатель создаёт одну ось. Оценки условные, от 0 до 100 баллов.`,metrics:r,series:i,width:560,height:320})})]})}var W=`import { useState } from 'react';\r
import { Button, RadarChart } from '@dreadnought/ui/react';\r
\r
const indicators = [\r
  { id: 'quality', label: 'Качество', score: 80 },\r
  { id: 'coverage', label: 'Покрытие', score: 70 },\r
  { id: 'stability', label: 'Стабильность', score: 90 },\r
  { id: 'speed', label: 'Скорость', score: 65 },\r
  { id: 'availability', label: 'Доступность', score: 85 },\r
  { id: 'usability', label: 'Удобство', score: 75 },\r
];\r
const choices = [\r
  { count: 3, label: '3 оси' },\r
  { count: 4, label: '4 оси' },\r
  { count: 5, label: '5 осей' },\r
  { count: 6, label: '6 осей' },\r
];\r
\r
export function RadarAxesDemo() {\r
  const [count, setCount] = useState(5);\r
  const selected = indicators.slice(0, count);\r
  const metrics = selected.map(({ id, label }) => ({ id, label, domain: [0, 100] as const }));\r
  const series = [\r
    {\r
      id: 'product',\r
      label: 'Оценка продукта',\r
      values: Object.fromEntries(selected.map(({ id, score }) => [id, score])),\r
    },\r
  ];\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>\r
        {choices.map((choice) => (\r
          <Button\r
            key={choice.count}\r
            variant={choice.count === count ? 'primary' : 'secondary'}\r
            aria-pressed={choice.count === count}\r
            onClick={() => setCount(choice.count)}\r
          >\r
            {choice.label}\r
          </Button>\r
        ))}\r
      </div>\r
      <div style={{ maxWidth: '100%', overflowX: 'auto' }}>\r
        <RadarChart\r
          label="Количество осей"\r
          description="Один показатель создаёт одну ось. Оценки условные, от 0 до 100 баллов."\r
          metrics={metrics}\r
          series={series}\r
          width={560}\r
          height={320}\r
        />\r
      </div>\r
    </div>\r
  );\r
}\r
`,G=[{id:`quality`,label:`Качество, баллы`,domain:[0,100]},{id:`coverage`,label:`Покрытие, %`,domain:[0,100]},{id:`latency`,label:`Задержка, мс`,domain:[0,200],reverse:!0}],K=[{id:`primary`,label:`Основной`,values:{quality:80,coverage:70,latency:60}},{id:`backup`,label:`Резервный`,values:{quality:60,coverage:90,latency:100}}];function q(){return(0,S.jsx)(`div`,{style:{maxWidth:`100%`,overflowX:`auto`},children:(0,S.jsx)(L,{label:`Сравнение сервисов`,description:`Условные показатели сервисов: качество и покрытие лучше при росте, задержка — при снижении.`,metrics:G,series:K,width:560,height:320})})}var J=`import { RadarChart } from '@dreadnought/ui/react';\r
\r
const metrics = [\r
  { id: 'quality', label: 'Качество, баллы', domain: [0, 100] as const },\r
  { id: 'coverage', label: 'Покрытие, %', domain: [0, 100] as const },\r
  { id: 'latency', label: 'Задержка, мс', domain: [0, 200] as const, reverse: true },\r
];\r
const series = [\r
  { id: 'primary', label: 'Основной', values: { quality: 80, coverage: 70, latency: 60 } },\r
  { id: 'backup', label: 'Резервный', values: { quality: 60, coverage: 90, latency: 100 } },\r
];\r
\r
export function RadarReverseDemo() {\r
  return (\r
    <div style={{ maxWidth: '100%', overflowX: 'auto' }}>\r
      <RadarChart\r
        label="Сравнение сервисов"\r
        description="Условные показатели сервисов: качество и покрытие лучше при росте, задержка — при снижении."\r
        metrics={metrics}\r
        series={series}\r
        width={560}\r
        height={320}\r
      />\r
    </div>\r
  );\r
}\r
`,Y=[{id:`quality`,label:`Качество`,domain:[0,100]},{id:`coverage`,label:`Покрытие`,domain:[0,100]},{id:`speed`,label:`Скорость`,domain:[0,100]},{id:`stability`,label:`Надёжность`,domain:[0,100]}],X=[{id:`v1`,label:`Версия 1`,values:{quality:80,coverage:65,speed:70,stability:90}},{id:`v2`,label:`Версия 2`,values:{quality:90,coverage:85,speed:80,stability:75}}];function Z(){let{visible:e,toggle:t}=x();return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:12},children:[(0,S.jsxs)(`p`,{children:[`Видимых серий: `,e.length]}),(0,S.jsx)(s,{variant:`secondary`,onClick:()=>t(`v1`),children:`Переключить версию 1`})]})}function Q({layout:e,visible:t}){let{slotProps:n}=x();return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`g`,{fill:`none`,stroke:`currentColor`,opacity:`0.2`,children:[[25,50,75,100].map(e=>(0,S.jsx)(`circle`,{r:e},e)),e.axes.map(e=>(0,S.jsx)(`line`,{x1:`0`,y1:`0`,x2:e.x,y2:e.y},e.id))]}),e.axes.map(e=>(0,S.jsx)(`text`,{x:e.x*1.15,y:e.y*1.15,textAnchor:`middle`,fill:`currentColor`,fontSize:`9`,children:e.label},e.id)),e.seriesPoints.map((e,r)=>t.includes(e.id)&&(0,S.jsx)(`polygon`,{className:n.series?.(X[r])?.className,points:e.points.map(e=>`${e.x},${e.y}`).join(` `),style:{fill:`none`,strokeWidth:3}},e.id))]})}function te(){return(0,S.jsxs)(L,{label:`Своя сетка и контуры RadarChart`,metrics:Y,series:X,children:[(0,S.jsx)(Z,{}),(0,S.jsx)(L.Legend,{children:({series:e,visible:t})=>(0,S.jsxs)(`span`,{children:[e.label,` — `,t?`видна`:`скрыта`]})}),(0,S.jsx)(L.Plot,{tooltipContent:({defaultContent:e})=>(0,S.jsxs)(S.Fragment,{children:[e,(0,S.jsx)(`p`,{children:`Исходные баллы, не нормализованная доля.`})]}),children:e=>(0,S.jsx)(Q,{...e})}),(0,S.jsx)(L.Table,{})]})}var ne=`import { Button, RadarChart, useRadarChart } from '@dreadnought/ui/react';\r
import type { RadarChartDrawingContext } from '@dreadnought/ui/react';\r
\r
const metrics = [\r
  { id: 'quality', label: 'Качество', domain: [0, 100] as const },\r
  { id: 'coverage', label: 'Покрытие', domain: [0, 100] as const },\r
  { id: 'speed', label: 'Скорость', domain: [0, 100] as const },\r
  { id: 'stability', label: 'Надёжность', domain: [0, 100] as const },\r
];\r
const series = [\r
  { id: 'v1', label: 'Версия 1', values: { quality: 80, coverage: 65, speed: 70, stability: 90 } },\r
  { id: 'v2', label: 'Версия 2', values: { quality: 90, coverage: 85, speed: 80, stability: 75 } },\r
];\r
function Controls() {\r
  const { visible, toggle } = useRadarChart();\r
  return (\r
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>\r
      <p>Видимых серий: {visible.length}</p>\r
      <Button variant="secondary" onClick={() => toggle('v1')}>\r
        Переключить версию 1\r
      </Button>\r
    </div>\r
  );\r
}\r
function Drawing({ layout, visible }: RadarChartDrawingContext) {\r
  const { slotProps } = useRadarChart();\r
  return (\r
    <>\r
      <g fill="none" stroke="currentColor" opacity="0.2">\r
        {[25, 50, 75, 100].map((radius) => (\r
          <circle key={radius} r={radius} />\r
        ))}\r
        {layout.axes.map((axis) => (\r
          <line key={axis.id} x1="0" y1="0" x2={axis.x} y2={axis.y} />\r
        ))}\r
      </g>\r
      {layout.axes.map((axis) => (\r
        <text\r
          key={axis.id}\r
          x={axis.x * 1.15}\r
          y={axis.y * 1.15}\r
          textAnchor="middle"\r
          fill="currentColor"\r
          fontSize="9"\r
        >\r
          {axis.label}\r
        </text>\r
      ))}\r
      {layout.seriesPoints.map(\r
        (item, index) =>\r
          visible.includes(item.id) && (\r
            <polygon\r
              key={item.id}\r
              className={slotProps.series?.(series[index])?.className}\r
              points={item.points.map((point) => \`\${point.x},\${point.y}\`).join(' ')}\r
              style={{ fill: 'none', strokeWidth: 3 }}\r
            />\r
          ),\r
      )}\r
    </>\r
  );\r
}\r
export function RadarCompositionDemo() {\r
  return (\r
    <RadarChart label="Своя сетка и контуры RadarChart" metrics={metrics} series={series}>\r
      <Controls />\r
      <RadarChart.Legend>\r
        {({ series, visible }) => (\r
          <span>\r
            {series.label} — {visible ? 'видна' : 'скрыта'}\r
          </span>\r
        )}\r
      </RadarChart.Legend>\r
      <RadarChart.Plot\r
        tooltipContent={({ defaultContent }) => (\r
          <>\r
            {defaultContent}\r
            <p>Исходные баллы, не нормализованная доля.</p>\r
          </>\r
        )}\r
      >\r
        {(context) => <Drawing {...context} />}\r
      </RadarChart.Plot>\r
      <RadarChart.Table />\r
    </RadarChart>\r
  );\r
}\r
`,$={...n(`radarchart`),title:`RadarChart`,usage:`Для сравнения профилей нескольких объектов по трём и более показателям. Для точного сравнения отдельных чисел используйте таблицу или BarChart.`,primaryProps:[`metrics`,`series`,`visibleSeries`,`onVisibleSeriesChange`,`label`],description:`Радарный график сравнения объектов по нескольким показателям.`,adapterDescription:`RadarChartAdapter второго слоя оставляет ту же разметку и поведение без оформления. slotProps передаёт классы и нативные свойства частям.`,logicDescription:`buildRadarLayout из core вычисляет оси и точки независимо от React. Используйте модель для собственной разметки или другого фреймворка.`,notes:[(0,S.jsx)(S.Fragment,{children:`Композиция: RadarChart.Plot, Legend и Table можно переставлять и опускать. useRadarChart внутри корня даёт layout, visible и toggle; controlled visibleSeries по-прежнему требует обновления пропса владельцем.`}),(0,S.jsx)(S.Fragment,{children:`Plot.children заменяет декоративные SVG-части в viewBox −140 −140 280 280: сетку, оси и контуры. Исходные circle-точки, их ref, фокус и Tooltip остаются поверх рисунка. Возвращайте неинтерактивный SVG без смены координат. tooltipContent получает metric, series, visibleSeries и defaultContent; null отключает подсказку.`}),(0,S.jsx)(S.Fragment,{children:`Нужно не менее трёх metrics; ключи values соответствуют их id.`}),(0,S.jsx)(S.Fragment,{children:`Задавайте width и height вместе либо оставьте оба для ResizeObserver.`}),(0,S.jsx)(S.Fragment,{children:`На узком экране рисунок сохраняет минимум 400×320 px и прокручивается внутри графика.`}),(0,S.jsx)(S.Fragment,{children:`Без него доступна таблица, для SVG нужны размеры.`}),(0,S.jsx)(S.Fragment,{children:`Длинные подписи могут пересекаться.`}),(0,S.jsx)(S.Fragment,{children:`Разные шкалы нормализуются по своим domain: площадь многоугольника не является итоговым баллом.`})],examples:[{id:`radar-comparison`,title:`Сравнение версий и управляемая легенда`,description:`Пять осей показывают условные оценки от 0 до 100 баллов. Нажмите версию в легенде, чтобы скрыть её: visibleSeries хранится в приложении, onVisibleSeriesChange обновляет его. Таблица сохраняет обе версии. «Показать все серии» возвращает их внешним изменением состояния.`,demo:(0,S.jsx)(z,{}),code:B},{id:`radar-axes`,title:`Треугольник, квадрат и другие формы`,description:`Выберите от 3 до 6 осей — форма изменится вместе с набором показателей. Число сторон определяется metrics. Размер примера — 560 × 320; на узком экране контейнер прокручивается.`,demo:(0,S.jsx)(U,{}),code:W},{id:`radar-reverse`,title:`Меньше — лучше: задержка сервиса`,description:`Для задержки меньше — лучше: 60 мс расположены дальше от центра, чем 100 мс. Это задаёт reverse=true. Наведите курсор или перейдите Tab на вершину: Tooltip покажет исходное число; Escape закроет подсказку.`,demo:(0,S.jsx)(q,{}),code:J},{id:`composition`,title:`Своя сетка, легенда и внешнее управление`,description:`Круглая сетка и незалитые контуры заменяют стандартный рисунок. Кнопка и легенда переключают общее состояние серий, таблица сохраняет обе версии. Наведение или Tab на вершину показывает исходные баллы; Escape закрывает Tooltip.`,demo:(0,S.jsx)(te,{}),code:ne}]};function re(){return(0,S.jsx)(r,{component:`radarchart`,doc:$})}export{re as RadarChartPage,$ as radarChartDoc};