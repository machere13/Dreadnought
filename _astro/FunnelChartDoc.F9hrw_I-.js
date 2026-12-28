import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.BAf5U5Ar.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{i as a}from"./menuPresentation.C8N_NPik.js";import{n as o,t as s}from"./tooltipPresentation.Bh0KhT_I.js";import{n as c,t as l}from"./Button.CgnZ9k1z.js";import{a as u,i as d}from"./Table.C_x5tq-3.js";import{t as f}from"./attachRef.DRks0zaF.js";import{n as p,t as m}from"./markPresentation.BobPqNwD.js";import{t as h}from"./chartNativeProps.D9OhZKAN.js";import{n as g,t as _}from"./useChartPage.C5WlHWfY.js";function v({data:e}){if(!Array.isArray(e))throw TypeError(`Funnel data must be an array`);let t=new Set,n=Array.from(e,(n,r)=>{if(!n||typeof n.id!=`string`||!n.id.trim()||typeof n.label!=`string`||!n.label.trim()||!Number.isFinite(n.value))throw TypeError(`Funnel stages require nonempty id/label and finite value`);if(t.has(n.id))throw RangeError(`Funnel stage IDs must be unique`);if(n.value<0||r>0&&n.value>e[r-1].value)throw RangeError(`Funnel values must be nonnegative and nonincreasing`);return t.add(n.id),{id:n.id,label:n.label,value:n.value}}),r=n[0]?.value??0;return{stages:n.map((e,t)=>{let i=n[t-1]?.value,a=n[t+1]?.value??e.value;return{...e,width:r>0?e.value/r:0,nextWidth:r>0?a/r:0,fromFirst:r>0?e.value/r:null,fromPrevious:i>0?e.value/i:null,drop:i===void 0?null:i-e.value}})}}var y=e(t(),1),b=(0,y.createContext)(null);function x(){let e=(0,y.useContext)(b);if(!e)throw Error(`FunnelChart parts must be rendered inside FunnelChart`);return e}var S=i();function C({drawing:e,active:t,stage:n,name:r,tabIndex:i,slotProps:a,elements:s,tooltip:c,activate:l,focus:u,navigate:d}){let p=h(a.stage?.(n),[`hidden`,`aria-hidden`,`aria-labelledby`]),m=50-n.width*48,g=50-n.nextWidth*48,_=`${m},0 ${100-m},0 ${100-g},100 ${g},100`,v=(0,S.jsx)(`svg`,{width:`100%`,height:`56`,viewBox:`0 0 100 100`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:n.width>0&&(0,S.jsx)(`polygon`,{...h(a.shape),points:_,fill:`currentColor`})});return(0,S.jsx)(o,{...c,children:a=>(0,S.jsx)(`span`,{...p,...a,role:`img`,tabIndex:i,"aria-label":r,"data-ui":`funnel-stage`,"data-active":t||void 0,ref:e=>{if(a.ref(e),e)return s.current.set(n.id,e),f(e,p.ref,()=>{a.ref(null),s.current.delete(n.id)})},onClick:e=>{p.onClick?.(e),e.defaultPrevented||e.currentTarget.focus()},onPointerEnter:e=>{p.onPointerEnter?.(e),!e.defaultPrevented&&(l(),a.onPointerEnter?.(e))},onPointerLeave:e=>{p.onPointerLeave?.(e),e.defaultPrevented||a.onPointerLeave?.(e)},onFocus:e=>{p.onFocus?.(e),!e.defaultPrevented&&(l(),u(),e.currentTarget.scrollIntoView?.({block:`nearest`,inline:`nearest`}),a.onFocus?.(e))},onBlur:e=>{p.onBlur?.(e),e.defaultPrevented||a.onBlur?.(e)},onKeyDown:e=>{p.onKeyDown?.(e),!(e.defaultPrevented||e.nativeEvent.isComposing)&&(a.onKeyDown?.(e),!e.defaultPrevented&&d(e.key)&&e.preventDefault())},children:e?(0,S.jsx)(`span`,{"aria-hidden":`true`,style:{display:`contents`,pointerEvents:`none`},children:e(v)}):v})})}var w={stage:`Этап`,value:`Количество`,fromFirst:`От первого`,fromPrevious:`От предыдущего`,drop:`Потеря`,empty:`Нет данных`,dataTable:`Данные`},T=[`value`,`fromFirst`,`fromPrevious`,`drop`];function E(e,{formatValue:t,formatPercent:n}){return T.map(r=>{let i=e[r];return[r,i===null?`—`:(r===`fromFirst`||r===`fromPrevious`?n:t)(i)]})}function D({stage:e,...t}){return(0,S.jsxs)(`div`,{"data-ui":`funnel-tooltip-content`,children:[(0,S.jsxs)(`span`,{children:[(0,S.jsx)(p,{...h(t.slotProps.tooltipMark),shape:`circle`}),e.label]}),(0,S.jsx)(`table`,{...h(t.slotProps.tooltipTable,[`role`,`hidden`,`aria-hidden`]),children:(0,S.jsx)(`tbody`,{children:E(e,t).map(([e,n])=>(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`th`,{scope:`row`,children:t.labels[e]}),(0,S.jsx)(`td`,{children:n})]},e))})})]})}function O({stages:e,label:t,...n}){return(0,S.jsx)(`div`,{...h(n.slotProps.tableContainer),children:(0,S.jsxs)(u,{...h(n.slotProps.table,[`role`,`hidden`,`aria-hidden`]),"data-ui":`funnel-table`,children:[(0,S.jsxs)(`caption`,{children:[t,`: `,n.labels.dataTable]}),(0,S.jsx)(u.Head,{children:(0,S.jsxs)(u.Row,{children:[(0,S.jsx)(u.HeaderCell,{scope:`col`,children:n.labels.stage}),T.map(e=>(0,S.jsx)(u.HeaderCell,{scope:`col`,children:n.labels[e]},e))]})}),(0,S.jsx)(u.Body,{children:e.map(e=>(0,S.jsxs)(u.Row,{children:[(0,S.jsx)(u.HeaderCell,{scope:`row`,children:e.label}),E(e,n).map(([e,t])=>(0,S.jsx)(u.Cell,{children:t},e))]},e.id))})]})})}function k({children:e,tooltipContent:t}){let{page:n,labels:r,formatValue:i,formatPercent:o,slotProps:s}=x(),[c,l]=(0,y.useState)(null),[u,d]=(0,y.useState)(null),f=(0,y.useRef)(null),p=(0,y.useRef)(new Map),m=n.rows.map(e=>({value:e.id})),g=m.some(e=>e.value===c)?c:m[0]?.value;u!==null&&!m.some(e=>e.value===u)&&d(null);let _={labels:r,formatValue:i,formatPercent:o,slotProps:s};return(0,S.jsx)(`div`,{...h(s.plot),"data-ui":`funnel-plot`,children:n.rows.map(n=>{let c=`${n.label}: ${i(n.value)}`,v={stage:n,labels:r,formatValue:i,formatPercent:o,active:u===n.id},y=(0,S.jsx)(D,{stage:n,..._}),b=t?t({...v,defaultContent:y}):y,x=b!=null&&b!==!1;return(0,S.jsxs)(`div`,{children:[(0,S.jsxs)(`div`,{"data-ui":`funnel-stage-label`,children:[(0,S.jsx)(`span`,{children:n.label}),(0,S.jsxs)(`span`,{children:[i(n.value),` — `,r.fromFirst,`:`,` `,n.fromFirst===null?`—`:o(n.fromFirst),n.drop!==null&&(0,S.jsxs)(`span`,{children:[` / `,r.drop,`: `,i(n.drop)]})]})]}),(0,S.jsx)(C,{stage:n,active:v.active&&x,drawing:e&&(t=>e({...v,active:v.active&&x,defaultContent:t})),name:c,tabIndex:g===n.id?0:-1,slotProps:s,elements:p,activate:()=>{f.current=n.id},focus:()=>l(n.id),navigate:e=>{let t=a(m,n.id,e,{orientation:`vertical`,loop:!1});return t!==void 0&&(p.current.get(t)?.focus(),!0)},tooltip:{...h(s.tooltip,[`ref`]),content:b,open:u===n.id&&x,onOpenChange:e=>{e&&f.current!==n.id||d(t=>e?n.id:t===n.id?null:t)}}})]},n.id)})})}function A(){let{page:e,...t}=x();return(0,S.jsx)(O,{...t,stages:e.rows})}function j(){let{page:e,slotProps:t}=x();return(0,S.jsx)(_,{...e,slotProps:t})}function M(){let{layout:e,labels:t}=x();return e.stages.length?null:(0,S.jsx)(`p`,{children:t.empty})}var N=e=>`${Number((e*100).toFixed(1))}%`;function ee({data:e,label:t,description:n,formatValue:r=String,formatPercent:i=N,pageSize:a=20,labels:o={},slotProps:s={},children:c,...l}){let u=(0,y.useMemo)(()=>v({data:e}),[e]),d={...w,...o};if([t,...Object.values(d)].some(e=>typeof e!=`string`||!e.trim()))throw TypeError(`Funnel labels must be nonempty strings`);if(typeof r!=`function`||typeof i!=`function`)throw TypeError(`Funnel formatters must be functions`);if(n!==void 0&&typeof n!=`string`)throw TypeError(`Funnel description must be a string`);let f=(0,y.useId)(),p={layout:u,page:g(u.stages,a),label:t,labels:d,formatValue:r,formatPercent:i,slotProps:s};return(0,S.jsxs)(`figure`,{...h(l,[`role`]),"data-ui":`funnel-chart`,"aria-labelledby":`${f}-label`,"aria-describedby":n===void 0?void 0:`${f}-description`,children:[(0,S.jsx)(`figcaption`,{id:`${f}-label`,children:t}),n!==void 0&&(0,S.jsx)(`p`,{id:`${f}-description`,children:n}),(0,S.jsx)(b.Provider,{value:p,children:c===void 0?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(M,{}),(0,S.jsx)(k,{}),(0,S.jsx)(A,{}),(0,S.jsx)(j,{})]}):c})]})}var P=Object.assign(ee,{Plot:k,Table:A,Pagination:j,Empty:M}),F={root:`_root_11yp4_3`,plot:`_plot_11yp4_31`,stage:`_stage_11yp4_71`,tooltip:`_tooltip_11yp4_97`,tooltipTable:`_tooltipTable_11yp4_123`,mark:`_mark_11yp4_147`,tableContainer:`_tableContainer_11yp4_153`,table:`_table_11yp4_153`,pagination:`_pagination_11yp4_213`,pageInput:`_pageInput_11yp4_225`},I=(...e)=>e.filter(Boolean).join(` `);function L({className:e,slotProps:t={},...n}){return(0,S.jsx)(P,{...n,className:I(F.root,e),slotProps:{...t,plot:{...t.plot,className:I(F.plot,t.plot?.className)},stage:e=>{let n=t.stage?.(e);return{...n,className:I(F.stage,n?.className)}},tooltip:{...t.tooltip,className:I(s.root,F.tooltip,t.tooltip?.className)},tooltipTable:{...t.tooltipTable,className:I(F.tooltipTable,t.tooltipTable?.className)},tooltipMark:{...t.tooltipMark,className:I(m.root,F.mark,t.tooltipMark?.className)},tableContainer:{...t.tableContainer,className:I(F.tableContainer,t.tableContainer?.className)},table:{...t.table,className:I(`dreadnought-text-table`,d.root,F.table,t.table?.className)},pagination:{...t.pagination,className:I(F.pagination,t.pagination?.className)},paginationButton:{...t.paginationButton,className:I(c.root,c.variants.secondary,c.sizes.compact,t.paginationButton?.className)},pageInput:{...t.pageInput,className:I(F.pageInput,t.pageInput?.className)}}})}var R=Object.assign(L,{Plot:P.Plot,Table:P.Table,Pagination:P.Pagination,Empty:P.Empty}),z=[{id:`visit`,label:`Посетили каталог`,value:1e3},{id:`product`,label:`Открыли товар`,value:650},{id:`cart`,label:`Добавили в корзину`,value:400},{id:`paid`,label:`Оплатили`,value:100}];function B(){return(0,S.jsx)(R,{label:`Путь к покупке`,description:`Уникальные пользователи за неделю`,data:z})}var V=`import { FunnelChart } from '@dreadnought/ui/react';\r
\r
const data = [\r
  { id: 'visit', label: 'Посетили каталог', value: 1000 },\r
  { id: 'product', label: 'Открыли товар', value: 650 },\r
  { id: 'cart', label: 'Добавили в корзину', value: 400 },\r
  { id: 'paid', label: 'Оплатили', value: 100 },\r
];\r
\r
export function FunnelChartBasicDemo() {\r
  return (\r
    <FunnelChart\r
      label="Путь к покупке"\r
      description="Уникальные пользователи за неделю"\r
      data={data}\r
    />\r
  );\r
}\r
`,H=[{id:`invite`,label:`Приглашены на обучение`,value:120},{id:`start`,label:`Начали курс`,value:90},{id:`finish`,label:`Завершили курс`,value:54}],U=new Intl.NumberFormat(`ru-RU`,{style:`percent`,maximumFractionDigits:1});function W(){return(0,S.jsx)(R,{label:`Завершение курса`,data:H,formatValue:e=>`${e} чел.`,formatPercent:e=>U.format(e),labels:{value:`Участники`,drop:`Не продолжили`}})}var G=`import { FunnelChart } from '@dreadnought/ui/react';\r
\r
const data = [\r
  { id: 'invite', label: 'Приглашены на обучение', value: 120 },\r
  { id: 'start', label: 'Начали курс', value: 90 },\r
  { id: 'finish', label: 'Завершили курс', value: 54 },\r
];\r
const percent = new Intl.NumberFormat('ru-RU', { style: 'percent', maximumFractionDigits: 1 });\r
\r
export function FunnelChartFormatDemo() {\r
  return (\r
    <FunnelChart\r
      label="Завершение курса"\r
      data={data}\r
      formatValue={(value) => \`\${value} чел.\`}\r
      formatPercent={(ratio) => percent.format(ratio)}\r
      labels={{ value: 'Участники', drop: 'Не продолжили' }}\r
    />\r
  );\r
}\r
`,K=[{id:`open`,label:`Открыли регистрацию`,value:80},{id:`submit`,label:`Отправили заявку`,value:0},{id:`confirm`,label:`Подтвердили почту`,value:0}];function q(){let[e,t]=(0,y.useState)(!1);return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(l,{variant:`secondary`,onClick:()=>t(!e),children:e?`Вернуть данные`:`Очистить данные`}),(0,S.jsx)(R,{label:`Регистрация`,data:e?[]:K})]})}var J=`import { useState } from 'react';\r
import { Button, FunnelChart } from '@dreadnought/ui/react';\r
\r
const data = [\r
  { id: 'open', label: 'Открыли регистрацию', value: 80 },\r
  { id: 'submit', label: 'Отправили заявку', value: 0 },\r
  { id: 'confirm', label: 'Подтвердили почту', value: 0 },\r
];\r
\r
export function FunnelChartStatesDemo() {\r
  const [empty, setEmpty] = useState(false);\r
  return (\r
    <>\r
      <Button variant="secondary" onClick={() => setEmpty(!empty)}>\r
        {empty ? 'Вернуть данные' : 'Очистить данные'}\r
      </Button>\r
      <FunnelChart label="Регистрация" data={empty ? [] : data} />\r
    </>\r
  );\r
}\r
`,Y=Array.from({length:12},(e,t)=>({id:`step-${t}`,label:`Завершили шаг ${t+1}`,value:1200-t*100}));function X(){return(0,S.jsx)(R,{label:`Длинный процесс подключения`,data:Y,pageSize:4})}var Z=`import { FunnelChart } from '@dreadnought/ui/react';\r
\r
const data = Array.from({ length: 12 }, (_, index) => ({\r
  id: \`step-\${index}\`,\r
  label: \`Завершили шаг \${index + 1}\`,\r
  value: 1200 - index * 100,\r
}));\r
\r
export function FunnelChartStagesDemo() {\r
  return <FunnelChart label="Длинный процесс подключения" data={data} pageSize={4} />;\r
}\r
`,Q=[{id:`visit`,label:`Посетили сайт`,value:1e3},{id:`cart`,label:`Добавили в корзину`,value:400},{id:`paid`,label:`Оплатили`,value:100}];function te(){let{layout:e,page:t,formatPercent:n}=x(),r=e.stages.at(-1)?.fromFirst;return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`p`,{children:[`Конверсия всего процесса: `,r==null?`—`:n(r),`. Страница`,` `,t.page,` из `,t.count,`.`]}),(0,S.jsx)(l,{size:`compact`,variant:`secondary`,style:{justifySelf:`start`},disabled:t.page===t.count,onClick:()=>t.change(t.page+1),children:`Следующие этапы`})]})}function ne(){return(0,S.jsxs)(R,{data:Q,label:`Этапы со своим рисунком`,pageSize:2,children:[(0,S.jsx)(te,{}),(0,S.jsx)(R.Plot,{tooltipContent:({defaultContent:e})=>(0,S.jsxs)(`div`,{children:[e,(0,S.jsx)(`p`,{children:`Конверсии рассчитаны по полному процессу`})]}),children:({stage:e})=>(0,S.jsx)(`svg`,{width:`100%`,height:`56`,viewBox:`0 0 100 100`,preserveAspectRatio:`none`,"aria-hidden":`true`,style:{display:`block`},children:e.width>0&&(0,S.jsx)(`rect`,{x:50-e.width*48,y:10,width:e.width*96,height:80,rx:4,fill:`currentColor`})})}),(0,S.jsx)(R.Table,{}),(0,S.jsx)(R.Pagination,{}),(0,S.jsx)(R.Empty,{})]})}var re=`import { Button, FunnelChart, useFunnelChart } from '@dreadnought/ui/react';\r
\r
const data = [\r
  { id: 'visit', label: 'Посетили сайт', value: 1000 },\r
  { id: 'cart', label: 'Добавили в корзину', value: 400 },\r
  { id: 'paid', label: 'Оплатили', value: 100 },\r
];\r
\r
function Summary() {\r
  const { layout, page, formatPercent } = useFunnelChart();\r
  const conversion = layout.stages.at(-1)?.fromFirst;\r
  return (\r
    <>\r
      <p>\r
        Конверсия всего процесса: {conversion == null ? '—' : formatPercent(conversion)}. Страница{' '}\r
        {page.page} из {page.count}.\r
      </p>\r
      <Button\r
        size="compact"\r
        variant="secondary"\r
        style={{ justifySelf: 'start' }}\r
        disabled={page.page === page.count}\r
        onClick={() => page.change(page.page + 1)}\r
      >\r
        Следующие этапы\r
      </Button>\r
    </>\r
  );\r
}\r
\r
export function FunnelChartCompositionDemo() {\r
  return (\r
    <FunnelChart data={data} label="Этапы со своим рисунком" pageSize={2}>\r
      <Summary />\r
      <FunnelChart.Plot\r
        tooltipContent={({ defaultContent }) => (\r
          <div>\r
            {defaultContent}\r
            <p>Конверсии рассчитаны по полному процессу</p>\r
          </div>\r
        )}\r
      >\r
        {({ stage }) => (\r
          <svg\r
            width="100%"\r
            height="56"\r
            viewBox="0 0 100 100"\r
            preserveAspectRatio="none"\r
            aria-hidden="true"\r
            style={{ display: 'block' }}\r
          >\r
            {stage.width > 0 && (\r
              <rect\r
                x={50 - stage.width * 48}\r
                y={10}\r
                width={stage.width * 96}\r
                height={80}\r
                rx={4}\r
                fill="currentColor"\r
              />\r
            )}\r
          </svg>\r
        )}\r
      </FunnelChart.Plot>\r
      <FunnelChart.Table />\r
      <FunnelChart.Pagination />\r
      <FunnelChart.Empty />\r
    </FunnelChart>\r
  );\r
}\r
`,$={...n(`funnelchart`),title:`FunnelChart`,description:`На каком этапе пользователи перестают двигаться дальше.`,usage:`Используйте для последовательной регистрации, покупки или обучения одной группы пользователей. Ширина показывает количество на этапе. Для независимых категорий или значений, которые растут от шага к шагу, выберите BarChart.`,primaryProps:[`data`,`label`,`formatValue`,`formatPercent`,`pageSize`],adapterDescription:`FunnelChartAdapter связывает этапы с SVG, Tooltip, Mark, таблицей и навигацией коллекций. Работает без темы и измерения DOM.`,logicDescription:`buildFunnelLayout сохраняет порядок этапов и считает ширины, конверсии и потери без React и DOM.`,notes:[(0,S.jsx)(S.Fragment,{children:`Свои children задают состав и порядок Plot, Table, Pagination и Empty. Без children выводится готовый набор, null оставляет подпись. useFunnelChart возвращает layout всех этапов, page текущих этапов, labels, форматы и slotProps. Пагинация меняет и график, и таблицу, но ширины и конверсии остаются рассчитанными по полному процессу.`}),(0,S.jsx)(S.Fragment,{children:`Plot.children получает stage, active, labels, formatValue, formatPercent и defaultContent рисунка; tooltipContent — те же поля с defaultContent подсказки. null/undefined/false отключают Tooltip. Исходная фокусируемая обёртка сохраняет ref, имя и события, свой рисунок декоративен, без интерактивных потомков. Части и хук требуют ближайший FunnelChart[Adapter]. При замене таблицы сохраните точные значения и доли, конверсии и потери. Данные передавайте неизменяемыми.`}),(0,S.jsx)(S.Fragment,{children:`Передавайте готовые количества для одного периода и одной группы. Компонент не анализирует журнал событий и не определяет, кто действительно прошёл все этапы.`}),(0,S.jsx)(S.Fragment,{children:`«От первого» = текущее / первое; «От предыдущего» = текущее / предыдущее. Потеря — разность с предыдущим этапом. У первого этапа нет предыдущего, а деление на ноль не определено: в этих случаях показывается «—».`}),(0,S.jsxs)(S.Fragment,{children:[`Верхняя ширина каждой фигуры пропорциональна количеству, нижняя соединяется со следующим этапом. Последняя фигура имеет равные ширины. Сравнивайте верхние ширины и подписи, не площади трапеций. Это подход`,` `,(0,S.jsx)(`a`,{href:`https://ant-design-charts.antgroup.com/en/components/plots/funnel`,children:`воронки Ant Design Charts`}),`.`]}),(0,S.jsx)(S.Fragment,{children:`Порядок data сохраняется. Отрицательные значения, рост между этапами, повторные ID, NaN и Infinity отклоняются, а не сортируются или обрезаются. Ноль остаётся в подписи и таблице, но не рисует ненулевую фигуру.`}),(0,S.jsx)(S.Fragment,{children:`Tab входит в график один раз; ↑/↓ и Home/End переключают этапы текущей страницы. Escape закрывает Tooltip. Для сенсорного экрана нажмите область этапа. Все значения доступны в таблице без наведения.`}),(0,S.jsx)(S.Fragment,{children:`pageSize ограничивает одновременно график и таблицу; ширины и обе конверсии считаются по полному процессу. Расчёт O(n), память O(n), массив data нужно заменять, а не изменять на месте.`})],examples:[{id:`basic`,title:`Понять, где теряются покупатели`,description:`Из 1000 посетителей оплатили 100: это 10% от начала. Но из 400 пользователей с корзиной оплатили 25%. Наведите на последний этап или перейдите к нему клавишей End — Tooltip покажет обе величины.`,demo:(0,S.jsx)(B,{}),code:V},{id:`format`,title:`Подписать единицы и проценты`,description:`Курс завершили 54 человека: 45% от приглашённых и 60% от начавших. formatPercent получает отношение 0–1; здесь проценты форматируются через Intl.NumberFormat.`,demo:(0,S.jsx)(W,{}),code:G},{id:`states`,title:`Нули — не отсутствие данных`,description:`Никто не отправил заявку: конверсия второго этапа 0%. У третьего переход 0/0 не определён — «—». Очистка показывает отдельное пустое состояние, возврат восстанавливает этапы.`,demo:(0,S.jsx)(q,{}),code:J},{id:`stages`,title:`Длинная последовательность`,description:`12 этапов по четыре на странице. На второй странице шаг 5 остаётся 66,7% от начала процесса, а не становится новыми 100%. Таблица и график перелистываются вместе.`,demo:(0,S.jsx)(X,{}),code:Z},{id:`composition`,title:`Свой рисунок и состав частей`,description:`Полосы со скруглением используют готовые ширины этапов. Своя кнопка листает график и таблицу вместе; итоговая конверсия 10% не меняется при переходе на последнюю страницу.`,demo:(0,S.jsx)(ne,{}),code:re}]};function ie(){return(0,S.jsx)(r,{component:`funnelchart`,doc:$})}export{ie as FunnelChartPage,$ as funnelChartDoc};