import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.Bl6v3xK0.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{i as a}from"./menuPresentation.C8N_NPik.js";import{n as o,t as s}from"./tooltipPresentation.Bh0KhT_I.js";import{t as c}from"./Button.CgnZ9k1z.js";import{i as l}from"./Table.C_x5tq-3.js";import{t as u}from"./attachRef.DRks0zaF.js";import{n as d,t as f}from"./markPresentation.BobPqNwD.js";import{n as p,r as m,t as h}from"./getChartSeriesIndex.B9Ujpgmr.js";import{t as g}from"./chartNativeProps.D9OhZKAN.js";function _(e){if(!e||typeof e!=`object`||Array.isArray(e))throw TypeError(`Pie options must be an object`);let{data:t,radius:n,innerRadius:r=0}=e;if(!Array.isArray(t))throw TypeError(`Pie data must be an array`);if(!Number.isFinite(n)||n<=0)throw RangeError(`Pie radius must be finite and positive`);if(!Number.isFinite(r)||r<0||r>=1)throw RangeError(`Pie innerRadius must be a ratio in [0, 1)`);let i=new Set,a=0;for(let e of t){if(!e||typeof e.id!=`string`||!e.id.trim()||typeof e.label!=`string`)throw TypeError(`Pie items require a nonempty ID and a string label`);if(i.has(e.id))throw RangeError(`Pie IDs must be unique`);if(!Number.isFinite(e.value)||e.value<0)throw RangeError(`Pie values must be finite and nonnegative`);i.add(e.id),a+=e.value}if(!Number.isFinite(a))throw RangeError(`Pie total must be finite`);let o=0,s=t.filter(e=>e.value>0).map(e=>{let t=o/a*Math.PI*2-Math.PI/2;return o+=e.value,{id:e.id,label:e.label,value:e.value,share:e.value/a,startAngle:t,endAngle:o/a*Math.PI*2-Math.PI/2}});return{total:a,radius:n,innerRadius:n*r,slices:s}}var v=e(t(),1),y=(0,v.createContext)(null);function b(){let e=(0,v.useContext)(y);if(!e)throw Error(`PieChart parts must be rendered inside PieChart`);return e}function x(e,t,n){let{startAngle:r,endAngle:i,share:a}=e,o=(e,t)=>`${e*Math.cos(t)} ${e*Math.sin(t)}`,s=(e,t,n,r)=>`A ${e} ${e} 0 ${n} ${r} ${o(e,t)}`;if(a===1){let e=r+Math.PI,a=`M ${o(t,r)} ${s(t,e,0,1)} ${s(t,i,0,1)} Z`;return n===0?a:`${a} M ${o(n,r)} ${s(n,e,0,0)} ${s(n,i,0,0)} Z`}let c=Number(a>.5),l=`M ${o(t,r)} ${s(t,i,c,1)}`;return n===0?`${l} L 0 0 Z`:`${l} L ${o(n,i)} ${s(n,r,c,0)} Z`}var S=i(),C=e=>`${Number((e*100).toFixed(2))}%`;function w({layout:e,slotProps:t,width:n,height:r,children:i,tooltipContent:s}){let[c,l]=(0,v.useState)(null),[f,p]=(0,v.useState)(!1),m=(0,v.useRef)(null),h=(0,v.useRef)(null),_=(0,v.useRef)(new Map),y=e.slices.find(e=>e.id===c),b=e.slices.map(e=>({value:e.id})),w=y?(0,S.jsx)(`table`,{...g(t.tooltipTable,[`role`,`hidden`,`aria-hidden`]),children:(0,S.jsx)(`tbody`,{children:(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{children:(0,S.jsx)(d,{...g(t.tooltipMark?.(y),[`aria-hidden`]),shape:`circle`})}),(0,S.jsx)(`th`,{scope:`row`,children:y.label||y.id}),(0,S.jsx)(`td`,{children:y.value}),(0,S.jsx)(`td`,{children:C(y.share)})]})})}):null,T=y&&s?s({slice:y,layout:e,defaultContent:w}):w,E=T!=null&&T!==!1;return!E&&f&&p(!1),c!==null&&!y&&l(null),(0,S.jsx)(o,{...g(t.tooltip,[`ref`]),content:T,open:f&&E,onOpenChange:p,children:({ref:o,...s})=>{let d=e=>{e?.element.isConnected&&_.current.get(e.id)===e.element&&(l(e.id),o(e.element))};return(0,S.jsx)(`svg`,{...g(t.plot,[`role`,`aria-hidden`,`tabIndex`]),width:n,height:r,viewBox:`-106 -106 212 212`,preserveAspectRatio:`xMidYMid meet`,"data-ui":`pie-plot`,children:e.slices.map(n=>{let r=g(t.slice?.(n),[`aria-hidden`,`hidden`]),o=c===n.id,f=x(n,e.radius,e.innerRadius);return(0,S.jsxs)(v.Fragment,{children:[i&&(0,S.jsx)(`g`,{"aria-hidden":`true`,pointerEvents:`none`,"data-ui":`pie-slice-drawing`,children:i({slice:n,path:f,radius:e.radius,innerRadius:e.innerRadius,active:o&&!!s[`aria-describedby`],defaultContent:(0,S.jsx)(`path`,{d:f,className:r.className,style:r.style})})}),(0,v.createElement)(`path`,{...r,key:n.id,ref:e=>{if(e)return _.current.set(n.id,e),u(e,r.ref,()=>_.current.delete(n.id))},d:f,style:i?{...r.style,fillOpacity:0,strokeOpacity:`var(--pie-hit-stroke-opacity, 0)`}:r.style,"data-custom":i?!0:void 0,role:`img`,tabIndex:0,"aria-label":`${n.label||n.id}: ${n.value} (${C(n.share)})`,"aria-describedby":o?s[`aria-describedby`]:void 0,"data-ui":`pie-slice`,"data-item-id":n.id,"data-active":o&&!!s[`aria-describedby`]||void 0,onPointerEnter:e=>{r.onPointerEnter?.(e),!e.defaultPrevented&&(m.current={id:n.id,element:e.currentTarget},l(n.id),s.onPointerEnter?.(e))},onPointerLeave:e=>{r.onPointerLeave?.(e),!e.defaultPrevented&&(m.current=null,d(h.current),s.onPointerLeave?.(e))},onFocus:e=>{r.onFocus?.(e),!e.defaultPrevented&&(h.current={id:n.id,element:e.currentTarget},l(n.id),s.onFocus?.(e))},onBlur:e=>{r.onBlur?.(e),!e.defaultPrevented&&(h.current=null,d(m.current),s.onBlur?.(e))},onKeyDown:e=>{if(r.onKeyDown?.(e),e.defaultPrevented||e.nativeEvent.isComposing||(s.onKeyDown?.(e),e.defaultPrevented))return;let t=e.key===`ArrowLeft`||e.key===`ArrowRight`?`horizontal`:`vertical`,i=a(b,n.id,e.key,{orientation:t,loop:!0});i!==void 0&&(e.preventDefault(),_.current.get(i)?.focus())}})]},n.id)})})}})}function T(e){let t=b(),{width:n,height:r,slotProps:i,layout:a}=t,o=(0,v.useRef)(null),s=i.plotContainer?.ref,c=(0,v.useCallback)(e=>{if(o.current=e,e)return u(e,s,()=>{o.current=null})},[s]),l=m(n,r,o);return(0,S.jsx)(`div`,{...g(i.plotContainer),ref:c,"data-ui":`pie-plot-container`,children:!!a.slices.length&&l&&(0,S.jsx)(w,{...t,...l,...e})})}function E(){let{layout:e,labels:t}=b();return e.slices.length?null:(0,S.jsx)(`p`,{role:`status`,children:t.empty})}function D({children:e}){let{data:t,visible:n,toggle:r,labels:i,slotProps:a,layout:o}=b(),s=new Map(o.slices.map(e=>[e.id,e.share]));return(0,S.jsx)(`div`,{...g(a.legend),role:`group`,"aria-label":i.legend,"data-ui":`pie-legend`,children:t.map(t=>{let i=g(a.legendButton?.(t),[`disabled`,`aria-label`,`aria-labelledby`]);return(0,v.createElement)(`button`,{...i,key:t.id,type:`button`,"aria-pressed":n.includes(t.id),"data-ui":`pie-legend-button`,"data-item-id":t.id,onClick:e=>{i.onClick?.(e),e.defaultPrevented||r(t.id)}},e?e({item:t,visible:n.includes(t.id),defaultContent:t.label||t.id}):t.label||t.id,!e&&s.has(t.id)&&(0,S.jsxs)(`span`,{"aria-hidden":`true`,"data-slot":`share`,children:[Number((s.get(t.id)*100).toFixed(2)),`%`]}))})})}function O(){let{data:e,label:t,labels:n,slotProps:r}=b();return(0,S.jsxs)(`table`,{...g(r.table,[`role`,`aria-hidden`,`hidden`]),"data-ui":`pie-table`,children:[(0,S.jsxs)(`caption`,{children:[t,` — `,n.dataTable]}),(0,S.jsx)(`thead`,{children:(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`th`,{scope:`col`,children:n.category}),(0,S.jsx)(`th`,{scope:`col`,children:n.value})]})}),(0,S.jsx)(`tbody`,{children:e.map(e=>(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`th`,{scope:`row`,children:e.label||e.id}),(0,S.jsx)(`td`,{children:e.value})]},e.id))})]})}var k={legend:`Категории`,dataTable:`Все исходные данные`,category:`Категория`,value:`Значение`,empty:`Нет положительных значений для отображения`};function A({data:e,label:t,description:n,innerRadius:r=0,width:i,height:a,visibleItems:o,defaultVisibleItems:s,onVisibleItemsChange:c,labels:l,slotProps:u={},children:d,...f}){let m=(0,v.useMemo)(()=>_({data:e,radius:100,innerRadius:r}),[e,r]);if(typeof t!=`string`||!t.trim())throw TypeError(`Pie label must be nonempty`);if(n!==void 0&&typeof n!=`string`)throw TypeError(`Pie description must be a string`);if((i!==void 0||a!==void 0)&&(!Number.isFinite(i)||!Number.isFinite(a)||!(i>0)||!(a>0)))throw RangeError(`Pie requires finite positive width and height together`);for(let e of[o,s])if(e!==void 0&&(!Array.isArray(e)||Array.from(e).some(e=>typeof e!=`string`)||new Set(e).size!==e.length))throw TypeError(`Pie visibility must contain unique string IDs`);if(l!==void 0&&(!l||typeof l!=`object`||Array.isArray(l)))throw TypeError(`Pie labels must be an object`);let h={...k,...l};if(Object.values(h).some(e=>typeof e!=`string`||!e.trim()))throw TypeError(`Pie labels must be nonempty strings`);let b=(0,v.useId)(),{visible:x,toggle:C}=p(e,o,s,c),w={data:e,label:t,width:i,height:a,source:m,layout:(0,v.useMemo)(()=>{let t=new Set(x);return _({data:e.filter(e=>t.has(e.id)),radius:100,innerRadius:r})},[e,x,r]),visible:x,labels:h,slotProps:u,toggle:t=>{e.some(e=>e.id===t)&&C(t)}};return(0,S.jsxs)(`figure`,{...g(f,[`role`]),"aria-labelledby":`${b}-label`,"aria-describedby":n===void 0?void 0:`${b}-description`,"data-ui":`pie-chart`,children:[(0,S.jsx)(`figcaption`,{id:`${b}-label`,children:t}),n!==void 0&&(0,S.jsx)(`p`,{id:`${b}-description`,children:n}),(0,S.jsx)(y.Provider,{value:w,children:d===void 0?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{"data-ui":`pie-breakdown`,children:[(0,S.jsx)(T,{}),(0,S.jsx)(E,{}),(0,S.jsx)(D,{})]}),(0,S.jsx)(O,{})]}):d})]})}var j=Object.assign(A,{Plot:T,Legend:D,Table:O,Empty:E}),M={root:`_root_1kq6x_3`,plotContainer:`_plotContainer_1kq6x_55`,legend:`_legend_1kq6x_63`,legendButton:`_legendButton_1kq6x_73`,plot:`_plot_1kq6x_55`,slice:`_slice_1kq6x_105`,tooltipTable:`_tooltipTable_1kq6x_213`,tooltipMark:`_tooltipMark_1kq6x_245`,table:`_table_1kq6x_251`,color1:`_color1_1kq6x_305`,color2:`_color2_1kq6x_311`,color3:`_color3_1kq6x_317`,color4:`_color4_1kq6x_323`,color5:`_color5_1kq6x_329`,color6:`_color6_1kq6x_335`},N=M,P=[M.color1,M.color2,M.color3,M.color4,M.color5,M.color6];function F(e){let t=new Map,n=new Set;for(let r of[...new Set(e)].sort()){let e=h(r,P.length);if(n.size<P.length)for(;n.has(e);)e=(e+1)%P.length;n.add(e),t.set(r,P[e])}return t}var I=(...e)=>e.filter(Boolean).join(` `);function L({className:e,slotProps:t={},...n}){let r=F(n.data.map(e=>e.id));return(0,S.jsx)(j,{...n,className:I(N.root,e),slotProps:{...t,plotContainer:{...t.plotContainer,className:I(N.plotContainer,t.plotContainer?.className)},plot:{...t.plot,className:I(N.plot,t.plot?.className)},slice:e=>{let n=t.slice?.(e);return{...n,className:I(N.slice,r.get(e.id),n?.className)}},legend:{...t.legend,className:I(N.legend,t.legend?.className)},legendButton:e=>{let n=t.legendButton?.(e);return{...n,className:I(N.legendButton,r.get(e.id),n?.className)}},tooltip:{...t.tooltip,className:I(s.root,t.tooltip?.className)},tooltipTable:{...t.tooltipTable,className:I(N.tooltipTable,t.tooltipTable?.className)},tooltipMark:e=>{let n=t.tooltipMark?.(e);return{...n,className:I(f.root,N.tooltipMark,r.get(e.id),n?.className)}},table:{...t.table,className:I(`dreadnought-text-table`,l.root,N.table,t.table?.className)}}})}var R=Object.assign(L,{Plot:j.Plot,Legend:j.Legend,Table:j.Table,Empty:j.Empty}),z=[{id:`direct`,label:`Прямые переходы`,value:420},{id:`search`,label:`Поиск`,value:350},{id:`social`,label:`Социальные сети`,value:150},{id:`email`,label:`Рассылка`,value:80}];function B(){return(0,S.jsx)(R,{label:`Источники 1 000 посещений`,data:z})}var V=`import { PieChart } from '@dreadnought/ui/react';\r
\r
const data = [\r
  { id: 'direct', label: 'Прямые переходы', value: 420 },\r
  { id: 'search', label: 'Поиск', value: 350 },\r
  { id: 'social', label: 'Социальные сети', value: 150 },\r
  { id: 'email', label: 'Рассылка', value: 80 },\r
];\r
\r
export function PieBasicDemo() {\r
  return <PieChart label="Источники 1 000 посещений" data={data} />;\r
}\r
`,H=[{id:`design`,label:`Дизайн`,value:24},{id:`development`,label:`Разработка`,value:56},{id:`testing`,label:`Тестирование`,value:20}];function U(){let[e,t]=(0,v.useState)(H.map(e=>e.id));return(0,S.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,S.jsx)(R,{label:`Распределение 100 часов работы`,data:H,innerRadius:.6,visibleItems:e,onVisibleItemsChange:t}),(0,S.jsx)(c,{variant:`secondary`,style:{justifySelf:`start`},onClick:()=>t(H.map(e=>e.id)),children:`Показать все категории`})]})}var W=`import { useState } from 'react';\r
import { Button, PieChart } from '@dreadnought/ui/react';\r
\r
const data = [\r
  { id: 'design', label: 'Дизайн', value: 24 },\r
  { id: 'development', label: 'Разработка', value: 56 },\r
  { id: 'testing', label: 'Тестирование', value: 20 },\r
];\r
\r
export function PieDonutDemo() {\r
  const [visible, setVisible] = useState(data.map((item) => item.id));\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <PieChart\r
        label="Распределение 100 часов работы"\r
        data={data}\r
        innerRadius={0.6}\r
        visibleItems={visible}\r
        onVisibleItemsChange={setVisible}\r
      />\r
      <Button\r
        variant="secondary"\r
        style={{ justifySelf: 'start' }}\r
        onClick={() => setVisible(data.map((item) => item.id))}\r
      >\r
        Показать все категории\r
      </Button>\r
    </div>\r
  );\r
}\r
`;function G(){let[e,t]=(0,v.useState)(0);return(0,S.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,S.jsx)(R,{label:`Заказы за сегодня`,innerRadius:.6,data:[{id:`orders`,label:`Оплаченные`,value:e}]}),(0,S.jsx)(c,{variant:`secondary`,style:{justifySelf:`start`},onClick:()=>t(e=>e===0?12:0),children:e===0?`Добавить 12 заказов`:`Обнулить заказы`})]})}var K=`import { useState } from 'react';\r
import { Button, PieChart } from '@dreadnought/ui/react';\r
\r
export function PieEmptyDemo() {\r
  const [value, setValue] = useState(0);\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <PieChart\r
        label="Заказы за сегодня"\r
        innerRadius={0.6}\r
        data={[{ id: 'orders', label: 'Оплаченные', value }]}\r
      />\r
      <Button\r
        variant="secondary"\r
        style={{ justifySelf: 'start' }}\r
        onClick={() => setValue((current) => (current === 0 ? 12 : 0))}\r
      >\r
        {value === 0 ? 'Добавить 12 заказов' : 'Обнулить заказы'}\r
      </Button>\r
    </div>\r
  );\r
}\r
`,q=[{id:`direct`,label:`Прямые`,value:60},{id:`search`,label:`Поиск`,value:30},{id:`email`,label:`Рассылка`,value:10}];function J({path:e,defaultContent:t}){let n=(0,v.useId)();return(0,S.jsxs)(S.Fragment,{children:[t,(0,S.jsx)(`defs`,{children:(0,S.jsx)(`pattern`,{id:n,width:6,height:6,patternUnits:`userSpaceOnUse`,children:(0,S.jsx)(`path`,{d:`M0 6 L6 0`,stroke:`currentColor`,strokeWidth:.6,opacity:.35})})}),(0,S.jsx)(`path`,{d:e,fill:`url(#${n})`})]})}function Y(){let{layout:e,data:t,visible:n,toggle:r}=b();return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`p`,{children:[`Видимая сумма: `,e.total,`. Доли пересчитываются среди видимых категорий.`]}),(0,S.jsx)(c,{size:`compact`,variant:`secondary`,style:{justifySelf:`start`},disabled:n.length===t.length,onClick:()=>t.filter(e=>!n.includes(e.id)).forEach(e=>r(e.id)),children:`Показать все категории`})]})}function X(){return(0,S.jsxs)(R,{data:q,label:`Секторы со своим оформлением`,innerRadius:.55,children:[(0,S.jsx)(Y,{}),(0,S.jsx)(R.Legend,{children:({item:e,visible:t})=>(0,S.jsxs)(`span`,{children:[e.label,`: `,t?`видна`:`скрыта`]})}),(0,S.jsx)(R.Plot,{tooltipContent:({defaultContent:e})=>(0,S.jsxs)(`div`,{children:[e,(0,S.jsx)(`p`,{children:`Доля видимой суммы`})]}),children:e=>(0,S.jsx)(J,{...e})}),(0,S.jsx)(R.Empty,{}),(0,S.jsx)(R.Table,{})]})}var Z=`import { useId } from 'react';\r
import { Button, PieChart, usePieChart, type PieChartPlotProps } from '@dreadnought/ui/react';\r
\r
const data = [\r
  { id: 'direct', label: 'Прямые', value: 60 },\r
  { id: 'search', label: 'Поиск', value: 30 },\r
  { id: 'email', label: 'Рассылка', value: 10 },\r
];\r
\r
type Slice = Parameters<NonNullable<PieChartPlotProps['children']>>[0];\r
function HatchedSlice({ path, defaultContent }: Slice) {\r
  const pattern = useId();\r
  return (\r
    <>\r
      {defaultContent}\r
      <defs>\r
        <pattern id={pattern} width={6} height={6} patternUnits="userSpaceOnUse">\r
          <path d="M0 6 L6 0" stroke="currentColor" strokeWidth={0.6} opacity={0.35} />\r
        </pattern>\r
      </defs>\r
      <path d={path} fill={\`url(#\${pattern})\`} />\r
    </>\r
  );\r
}\r
function Summary() {\r
  const { layout, data, visible, toggle } = usePieChart();\r
  return (\r
    <>\r
      <p>Видимая сумма: {layout.total}. Доли пересчитываются среди видимых категорий.</p>\r
      <Button\r
        size="compact"\r
        variant="secondary"\r
        style={{ justifySelf: 'start' }}\r
        disabled={visible.length === data.length}\r
        onClick={() =>\r
          data.filter((item) => !visible.includes(item.id)).forEach((item) => toggle(item.id))\r
        }\r
      >\r
        Показать все категории\r
      </Button>\r
    </>\r
  );\r
}\r
export function PieCompositionDemo() {\r
  return (\r
    <PieChart data={data} label="Секторы со своим оформлением" innerRadius={0.55}>\r
      <Summary />\r
      <PieChart.Legend>\r
        {({ item, visible }) => (\r
          <span>\r
            {item.label}: {visible ? 'видна' : 'скрыта'}\r
          </span>\r
        )}\r
      </PieChart.Legend>\r
      <PieChart.Plot\r
        tooltipContent={({ defaultContent }) => (\r
          <div>\r
            {defaultContent}\r
            <p>Доля видимой суммы</p>\r
          </div>\r
        )}\r
      >\r
        {(context) => <HatchedSlice {...context} />}\r
      </PieChart.Plot>\r
      <PieChart.Empty />\r
      <PieChart.Table />\r
    </PieChart>\r
  );\r
}\r
`,Q={...n(`piechart`),title:`PieChart`,description:`Круговая и кольцевая диаграмма долей одного целого.`,usage:`Когда нужно показать состав суммы из нескольких категорий. Для сравнения близких значений или большого числа категорий используйте BarChart или Table.`,primaryProps:[`data`,`innerRadius`,`label`,`visibleItems`,`onVisibleItemsChange`],adapterDescription:`PieChartAdapter предоставляет SVG, легенду, Tooltip и исходную таблицу без темы. slotProps настраивает части.`,logicDescription:`buildPieLayout вычисляет доли и углы секторов без React и SVG. Входной innerRadius — доля внешнего радиуса, выходной — абсолютный радиус.`,notes:[(0,S.jsx)(S.Fragment,{children:`Без children выводятся Plot, Empty, Legend и Table. Свои children заменяют набор и порядок частей, null оставляет подпись. usePieChart возвращает data, source полного набора, layout видимых категорий, visible/toggle, labels и slotProps. Неизвестные ID игнорируются. Части и хук работают внутри ближайшего PieChart[Adapter]. Empty выводит пустое состояние отдельно от Plot; пагинации у PieChart нет.`}),(0,S.jsx)(S.Fragment,{children:`Plot.children получает slice, path, radius, innerRadius (абсолютный), active, defaultContent; координаты нормализованы к радиусу 100. tooltipContent получает slice, layout, defaultContent. null/undefined/false скрывают подсказку. Legend.children меняет содержимое кнопки через item, visible, defaultContent. Декоративный SVG скрыт от скринридера и указателя; исходный path поверх него сохраняет ref, область наведения, фокус и имя. Не выходите рисунком за эту область и не вкладывайте интерактивные элементы. Своя Table должна сохранять исходные значения, включая скрытые и нулевые. Данные передавайте неизменяемыми.`}),(0,S.jsx)(S.Fragment,{children:`У каждой категории уникальный id и конечное неотрицательное value. Нулевые значения остаются в таблице и легенде, но не создают сектор.`}),(0,S.jsx)(S.Fragment,{children:`Круг — innerRadius=0, кольцо — например 0.6. Допустимые значения от 0 включительно до 1 не включительно.`}),(0,S.jsx)(S.Fragment,{children:`Доли в подсказке считаются среди видимых категорий. Скрытие не удаляет исходные данные из таблицы.`}),(0,S.jsx)(S.Fragment,{children:`Tab переводит фокус на сектор, стрелки и Home/End перемещают его, Escape закрывает Tooltip.`}),(0,S.jsx)(S.Fragment,{children:`Без width и height график адаптируется к контейнеру через ResizeObserver. Для фиксированного размера задайте оба свойства.`}),(0,S.jsx)(S.Fragment,{children:`До шести категорий получают разные цвета; дальше палитра повторяется. Скрытие и перестановка сохраняют цвета, изменение набора ID может их перераспределить. Автоматического объединения категорий нет.`})],examples:[{id:`pie-basic`,title:`Круг: доли источников посещений`,description:`Четыре источника дают 1 000 посещений. Наведите на сектор или перейдите к нему с клавиатуры: подсказка покажет название, число и процент. Кнопка в легенде скрывает категорию.`,demo:(0,S.jsx)(B,{}),code:V},{id:`pie-donut`,title:`Кольцо и управляемая легенда`,description:`innerRadius={0.6} оставляет отверстие. Видимые категории хранятся в состоянии приложения; кнопка возвращает все категории. Скройте две категории — оставшаяся займёт весь круг, её доля станет 100%.`,demo:(0,S.jsx)(U,{}),code:W},{id:`pie-empty`,title:`Нулевые данные и единственный сектор`,description:`При нулевой сумме диаграмма показывает сообщение вместо выдуманных долей. Добавьте заказы: единственная категория займёт всё кольцо. Обнуление возвращает пустое состояние.`,demo:(0,S.jsx)(G,{}),code:K},{id:`pie-composition`,title:`Свой рисунок и состав частей`,description:`Секторы дополнены штриховкой, легенда получила свои подписи, Tooltip — пояснение. Скройте категории: сумма над графиком и доли обновятся вместе. Кнопка возвращает категории, таблица сохраняет все исходные числа. Стрелки циклически переходят между видимыми секторами.`,demo:(0,S.jsx)(X,{}),code:Z}]};function $(){return(0,S.jsx)(r,{component:`piechart`,doc:Q})}export{$ as PieChartPage,Q as pieChartDoc};