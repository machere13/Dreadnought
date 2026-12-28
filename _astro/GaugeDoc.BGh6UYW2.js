import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.BAf5U5Ar.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{n as a,t as o}from"./tooltipPresentation.Bh0KhT_I.js";import{t as s}from"./Button.CgnZ9k1z.js";import{r as c,t as l}from"./linearScale.IfGEYDzO.js";import{t as u}from"./attachRef.DRks0zaF.js";import{n as d,t as f}from"./markPresentation.BobPqNwD.js";import{t as p}from"./chartNativeProps.D9OhZKAN.js";function m({value:e,min:t=0,max:n=100,variant:r=`semicircle`,thresholds:i=[]}){if(c([t,n]),e!==null&&(!Number.isFinite(e)||e<t||e>n))throw RangeError(`Gauge value must be null or a finite number in [min, max]`);if(r!==`semicircle`&&r!==`circle`)throw TypeError(`Gauge variant must be semicircle or circle`);if(!Array.isArray(i))throw TypeError(`Gauge thresholds must be an array`);let a=r===`circle`?Math.PI*.75:Math.PI,o=r===`circle`?Math.PI*1.5:Math.PI,s=e=>a+l(e,[t,n])*o,u=[],d=new Set,f=t;for(let e of i){if(!e||typeof e.id!=`string`||!e.id.trim()||typeof e.label!=`string`||!e.label.trim()||d.has(e.id))throw TypeError(`Gauge thresholds require unique nonempty IDs and labels`);if(!Number.isFinite(e.to)||e.to<=f||e.to>n)throw RangeError(`Gauge thresholds must increase strictly within (min, max]`);d.add(e.id),u.push({id:e.id,label:e.label,to:e.to,from:f,index:u.length,startAngle:s(f),endAngle:s(e.to)}),f=e.to}if(u.length&&f!==n)throw RangeError(`The last Gauge threshold must end at max`);let p=e===null?null:l(e,[t,n]),m=e===null?null:{x:Math.cos(s(e)),y:Math.sin(s(e))},h=e===null?void 0:u.find(t=>e<t.to)??u.at(-1);return{value:e,min:t,max:n,variant:r,ratio:p,needle:m,startAngle:a,endAngle:a+o,segments:u,activeSegmentId:h?.id??null}}var h=e(t(),1),g=(0,h.createContext)(null);function _(){let e=(0,h.useContext)(g);if(!e)throw Error(`Gauge parts must be rendered inside Gauge`);return e}var v=i(),y={value:`Значение`,min:`Минимум`,max:`Максимум`,status:`Состояние`,empty:`Нет данных`,thresholds:`Диапазоны`};function b({layout:e,active:t,label:n,labels:r,formatValue:i,slotProps:a}){let o=[[r.value,e.value===null?r.empty:i(e.value)],[r.min,i(e.min)],[r.max,i(e.max)],...t?[[r.status,t.label]]:[]];return(0,v.jsxs)(`div`,{"data-ui":`gauge-tooltip-content`,"data-color":t?t.index%6:void 0,children:[(0,v.jsxs)(`span`,{children:[(0,v.jsx)(d,{...p(a.mark?.(t)),shape:`circle`}),n]}),(0,v.jsx)(`table`,{...p(a.tooltipTable,[`role`,`hidden`,`aria-hidden`]),children:(0,v.jsx)(`tbody`,{children:o.map(([e,t],n)=>(0,v.jsxs)(`tr`,{children:[(0,v.jsx)(`th`,{scope:`row`,children:e}),(0,v.jsx)(`td`,{children:t})]},n))})})]})}function x(e){return Number(e.toFixed(6))}function S(e,t){let n=e=>`${x(80*Math.cos(e))},${x(80*Math.sin(e))}`;return`M${n(e)} A80,80 0 ${Number(t-e>Math.PI)} 1 ${n(t)}`}function C(e){let{layout:t,active:n,label:r,labels:i,formatValue:o,slotProps:s,children:c,tooltipContent:l}=e,[d,f]=(0,h.useState)(!1);t.value===null&&d&&f(!1);let m=p(s.plot,[`hidden`,`aria-hidden`,`aria-labelledby`]),g=t.value===null?i.empty:o(t.value),_=`${r}: ${g}; ${o(t.min)} — ${o(t.max)}`+(n?`; ${n.label}`:``),y=(0,v.jsx)(b,{...e}),C=l?l({...e,defaultContent:y}):y,w=C!=null&&C!==!1,T=(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(`svg`,{width:`200`,height:t.variant===`circle`?205:116,viewBox:`0 0 200 ${t.variant===`circle`?205:116}`,"aria-hidden":`true`,children:(0,v.jsxs)(`g`,{transform:`translate(100 100)`,children:[(0,v.jsx)(`path`,{d:S(t.startAngle,t.endAngle),fill:`none`,stroke:`currentColor`,strokeWidth:`14`,"data-ui":`gauge-track`}),t.segments.map(e=>(0,h.createElement)(`path`,{...p(s.segment?.(e),[`aria-hidden`,`tabIndex`,`role`]),key:e.id,d:S(e.startAngle,e.endAngle),fill:`none`,stroke:`currentColor`,strokeWidth:`14`,"data-ui":`gauge-segment`,"data-color":e.index%6})),!t.segments.length&&t.ratio!==null&&t.ratio>0&&(0,v.jsx)(`path`,{d:S(t.startAngle,t.startAngle+t.ratio*(t.endAngle-t.startAngle)),fill:`none`,stroke:`currentColor`,strokeWidth:`14`,"data-ui":`gauge-fill`}),t.needle&&(0,v.jsxs)(`g`,{"data-ui":`gauge-needle`,children:[(0,v.jsx)(`line`,{x1:`0`,y1:`0`,x2:x(t.needle.x*58),y2:x(t.needle.y*58),stroke:`currentColor`,strokeWidth:`3`}),(0,v.jsx)(`circle`,{r:`5`,fill:`currentColor`})]})]})}),(0,v.jsxs)(`span`,{"data-ui":`gauge-limits`,"aria-hidden":`true`,children:[(0,v.jsx)(`span`,{children:o(t.min)}),(0,v.jsx)(`span`,{children:o(t.max)})]}),(0,v.jsx)(`strong`,{"data-ui":`gauge-value`,"aria-hidden":`true`,children:g}),n&&(0,v.jsx)(`span`,{"data-ui":`gauge-status`,"aria-hidden":`true`,children:n.label})]});return(0,v.jsx)(a,{...p(s.tooltip,[`ref`]),disabled:t.value===null||!w,open:d&&t.value!==null&&w,onOpenChange:f,content:C,children:r=>(0,v.jsx)(`span`,{...m,...r,role:`img`,tabIndex:t.value===null?-1:0,"aria-label":_,"data-ui":`gauge-plot`,"data-color":n?n.index%6:void 0,ref:e=>{if(r.ref(e),e)return u(e,m.ref,()=>r.ref(null))},onPointerEnter:e=>{m.onPointerEnter?.(e),e.defaultPrevented||r.onPointerEnter?.(e)},onPointerLeave:e=>{m.onPointerLeave?.(e),e.defaultPrevented||r.onPointerLeave?.(e)},onFocus:e=>{m.onFocus?.(e),e.defaultPrevented||r.onFocus?.(e)},onBlur:e=>{m.onBlur?.(e),e.defaultPrevented||r.onBlur?.(e)},onKeyDown:e=>{m.onKeyDown?.(e),!e.defaultPrevented&&!e.nativeEvent.isComposing&&r.onKeyDown?.(e)},onClick:e=>{m.onClick?.(e),e.defaultPrevented||e.currentTarget.focus()},children:c?(0,v.jsx)(`span`,{inert:!0,"aria-hidden":`true`,style:{display:`contents`,pointerEvents:`none`},children:c({...e,defaultContent:T})}):T})})}function w(e){return(0,v.jsx)(C,{..._(),...e})}function T({children:e}){let{layout:t,active:n,labels:r,formatValue:i,slotProps:a}=_();return t.segments.length?(0,v.jsx)(`ul`,{...p(a.legend,[`role`,`aria-label`]),"aria-label":r.thresholds,children:t.segments.map(t=>{let r=(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(d,{...p(a.mark?.(t)),shape:`circle`}),(0,v.jsx)(`span`,{children:t.label}),(0,v.jsxs)(`span`,{children:[i(t.from),` — `,i(t.to)]})]});return(0,h.createElement)(`li`,{...p(a.band?.(t),[`aria-current`]),key:t.id,"data-color":t.index%6,"aria-current":t.id===n?.id?`true`:void 0},e?e({segment:t,active:t.id===n?.id,formatValue:i,defaultContent:r}):r)})}):null}function E({value:e,min:t,max:n,variant:r,thresholds:i,label:a,description:o,formatValue:s=String,labels:c={},slotProps:l={},children:u,...d}){let f=m({value:e,min:t,max:n,variant:r,thresholds:i}),_={...y,...c};if([a,...Object.values(_)].some(e=>typeof e!=`string`||!e.trim()))throw TypeError(`Gauge labels must be nonempty strings`);if(typeof s!=`function`)throw TypeError(`Gauge formatValue must be a function`);if(o!==void 0&&typeof o!=`string`)throw TypeError(`Gauge description must be a string`);let b=(0,h.useId)(),x=f.segments.find(e=>e.id===f.activeSegmentId);return(0,v.jsxs)(`figure`,{...p(d,[`role`]),"data-ui":`gauge`,"data-variant":f.variant,"aria-labelledby":`${b}-label`,"aria-describedby":o===void 0?void 0:`${b}-description`,children:[(0,v.jsx)(`figcaption`,{id:`${b}-label`,children:a}),o!==void 0&&(0,v.jsx)(`p`,{id:`${b}-description`,children:o}),(0,v.jsx)(g.Provider,{value:{layout:f,active:x,label:a,labels:_,formatValue:s,slotProps:l},children:u===void 0?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(w,{}),(0,v.jsx)(T,{})]}):u})]})}var D=Object.assign(E,{Plot:w,Legend:T}),O={root:`_root_1a5bf_3`,tooltip:`_tooltip_1a5bf_37`,plot:`_plot_1a5bf_91`,segment:`_segment_1a5bf_127`,legend:`_legend_1a5bf_201`,band:`_band_1a5bf_223`,mark:`_mark_1a5bf_273`,tooltipTable:`_tooltipTable_1a5bf_305`},k=(...e)=>e.filter(Boolean).join(` `);function A({className:e,slotProps:t={},...n}){return(0,v.jsx)(D,{...n,className:k(O.root,e),slotProps:{...t,plot:{...t.plot,className:k(O.plot,t.plot?.className)},segment:e=>{let n=t.segment?.(e);return{...n,className:k(O.segment,n?.className)}},legend:{...t.legend,className:k(O.legend,t.legend?.className)},band:e=>{let n=t.band?.(e);return{...n,className:k(O.band,n?.className)}},mark:e=>{let n=t.mark?.(e);return{...n,className:k(f.root,O.mark,n?.className)}},tooltip:{...t.tooltip,className:k(o.root,O.tooltip,t.tooltip?.className)},tooltipTable:{...t.tooltipTable,className:k(O.tooltipTable,t.tooltipTable?.className)}}})}var j=Object.assign(A,{Plot:D.Plot,Legend:D.Legend}),M=[{id:`normal`,label:`Норма`,to:60},{id:`warning`,label:`Внимание`,to:80},{id:`critical`,label:`Критично`,to:100}];function N(){return(0,v.jsx)(j,{label:`Загрузка сервера`,value:72,thresholds:M,description:`72% попадает в диапазон «Внимание»: от 60% до 80%.`,formatValue:e=>`${e}%`})}var P=`import { Gauge } from '@dreadnought/ui/react';\r
\r
const thresholds = [\r
  { id: 'normal', label: 'Норма', to: 60 },\r
  { id: 'warning', label: 'Внимание', to: 80 },\r
  { id: 'critical', label: 'Критично', to: 100 },\r
];\r
export function GaugeBasicDemo() {\r
  return (\r
    <Gauge\r
      label="Загрузка сервера"\r
      value={72}\r
      thresholds={thresholds}\r
      description="72% попадает в диапазон «Внимание»: от 60% до 80%."\r
      formatValue={(value) => \`\${value}%\`}\r
    />\r
  );\r
}\r
`;function F(){return(0,v.jsx)(j,{label:`Выполнение плана`,variant:`circle`,value:138,max:200,description:`Выполнено 138 задач из 200. Круговая шкала оставляет разрыв между минимумом и максимумом.`,formatValue:e=>`${e} задач`})}var I=`import { Gauge } from '@dreadnought/ui/react';\r
\r
export function GaugeCircleDemo() {\r
  return (\r
    <Gauge\r
      label="Выполнение плана"\r
      variant="circle"\r
      value={138}\r
      max={200}\r
      description="Выполнено 138 задач из 200. Круговая шкала оставляет разрыв между минимумом и максимумом."\r
      formatValue={(value) => \`\${value} задач\`}\r
    />\r
  );\r
}\r
`,L=[{id:`cold`,label:`Ниже нуля`,to:0},{id:`warm`,label:`Умеренно`,to:25},{id:`hot`,label:`Жарко`,to:40}];function R(){return(0,v.jsx)(j,{label:`Температура снаружи`,value:-5,min:-20,max:40,thresholds:L,description:`Диапазон от −20 до 40 °C. Отрицательная температура — обычное значение шкалы.`,formatValue:e=>`${e} °C`})}var z=`import { Gauge } from '@dreadnought/ui/react';\r
\r
const thresholds = [\r
  { id: 'cold', label: 'Ниже нуля', to: 0 },\r
  { id: 'warm', label: 'Умеренно', to: 25 },\r
  { id: 'hot', label: 'Жарко', to: 40 },\r
];\r
export function GaugeRangeDemo() {\r
  return (\r
    <Gauge\r
      label="Температура снаружи"\r
      value={-5}\r
      min={-20}\r
      max={40}\r
      thresholds={thresholds}\r
      description="Диапазон от −20 до 40 °C. Отрицательная температура — обычное значение шкалы."\r
      formatValue={(value) => \`\${value} °C\`}\r
    />\r
  );\r
}\r
`;function B(){let[e,t]=(0,h.useState)(0);return(0,v.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,v.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:8},children:[(0,v.jsx)(s,{disabled:e===null||e===0,onClick:()=>t(e=>e===null?null:e-10),children:`−10`}),(0,v.jsx)(s,{disabled:e===null||e===100,onClick:()=>t(e=>e===null?null:e+10),children:`+10`}),(0,v.jsx)(s,{onClick:()=>t(e=>e===null?0:null),children:e===null?`Вернуть ноль`:`Убрать значение`})]}),(0,v.jsx)(j,{label:`Использованный лимит`,value:e,formatValue:e=>`${e}%`})]})}var V=`import { useState } from 'react';\r
import { Button, Gauge } from '@dreadnought/ui/react';\r
\r
export function GaugeStatesDemo() {\r
  const [value, setValue] = useState<number | null>(0);\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>\r
        <Button\r
          disabled={value === null || value === 0}\r
          onClick={() => setValue((current) => (current === null ? null : current - 10))}\r
        >\r
          −10\r
        </Button>\r
        <Button\r
          disabled={value === null || value === 100}\r
          onClick={() => setValue((current) => (current === null ? null : current + 10))}\r
        >\r
          +10\r
        </Button>\r
        <Button onClick={() => setValue((current) => (current === null ? 0 : null))}>\r
          {value === null ? 'Вернуть ноль' : 'Убрать значение'}\r
        </Button>\r
      </div>\r
      <Gauge label="Использованный лимит" value={value} formatValue={(number) => \`\${number}%\`} />\r
    </div>\r
  );\r
}\r
`,H=[{id:`normal`,label:`Норма`,to:60},{id:`warning`,label:`Внимание`,to:100}];function U(){let{layout:e,active:t,formatValue:n}=_();return(0,v.jsxs)(`p`,{children:[`Показание: `,e.value===null?`Нет данных`:n(e.value),` `,t?.label]})}function W(){return(0,v.jsxs)(j,{label:`Линейная шкала из Gauge`,value:72,thresholds:H,formatValue:e=>`${e}%`,children:[(0,v.jsx)(U,{}),(0,v.jsx)(j.Plot,{tooltipContent:({defaultContent:e})=>(0,v.jsxs)(v.Fragment,{children:[e,(0,v.jsx)(`p`,{children:`Положение и состояние рассчитаны Gauge.`})]}),children:({layout:e,active:t,labels:n,formatValue:r})=>(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(`svg`,{viewBox:`0 0 200 42`,"aria-hidden":`true`,children:[(0,v.jsx)(`rect`,{x:`0`,y:`12`,width:`200`,height:`14`,rx:`7`,fill:`currentColor`,opacity:`0.15`}),(0,v.jsx)(`rect`,{x:`0`,y:`12`,width:200*(e.ratio??0),height:`14`,rx:`7`,fill:`currentColor`}),e.ratio!==null&&(0,v.jsx)(`line`,{x1:200*e.ratio,x2:200*e.ratio,y1:`6`,y2:`32`,stroke:`currentColor`,strokeWidth:`3`})]}),(0,v.jsxs)(`span`,{"data-ui":`gauge-limits`,children:[(0,v.jsx)(`span`,{children:r(e.min)}),(0,v.jsx)(`span`,{children:r(e.max)})]}),(0,v.jsx)(`strong`,{"data-ui":`gauge-value`,children:e.value===null?n.empty:r(e.value)}),(0,v.jsx)(`span`,{"data-ui":`gauge-status`,children:t?.label})]})}),(0,v.jsx)(j.Legend,{})]})}var G=`import { Gauge, useGauge } from '@dreadnought/ui/react';\r
\r
const thresholds = [\r
  { id: 'normal', label: 'Норма', to: 60 },\r
  { id: 'warning', label: 'Внимание', to: 100 },\r
];\r
function Reading() {\r
  const { layout, active, formatValue } = useGauge();\r
  return (\r
    <p>\r
      Показание: {layout.value === null ? 'Нет данных' : formatValue(layout.value)}{' '}\r
      {active?.label}\r
    </p>\r
  );\r
}\r
export function GaugeCompositionDemo() {\r
  return (\r
    <Gauge\r
      label="Линейная шкала из Gauge"\r
      value={72}\r
      thresholds={thresholds}\r
      formatValue={(value) => \`\${value}%\`}\r
    >\r
      <Reading />\r
      <Gauge.Plot\r
        tooltipContent={({ defaultContent }) => (\r
          <>\r
            {defaultContent}\r
            <p>Положение и состояние рассчитаны Gauge.</p>\r
          </>\r
        )}\r
      >\r
        {({ layout, active, labels, formatValue }) => (\r
          <>\r
            <svg viewBox="0 0 200 42" aria-hidden="true">\r
              <rect\r
                x="0"\r
                y="12"\r
                width="200"\r
                height="14"\r
                rx="7"\r
                fill="currentColor"\r
                opacity="0.15"\r
              />\r
              <rect\r
                x="0"\r
                y="12"\r
                width={200 * (layout.ratio ?? 0)}\r
                height="14"\r
                rx="7"\r
                fill="currentColor"\r
              />\r
              {layout.ratio !== null && (\r
                <line\r
                  x1={200 * layout.ratio}\r
                  x2={200 * layout.ratio}\r
                  y1="6"\r
                  y2="32"\r
                  stroke="currentColor"\r
                  strokeWidth="3"\r
                />\r
              )}\r
            </svg>\r
            <span data-ui="gauge-limits">\r
              <span>{formatValue(layout.min)}</span>\r
              <span>{formatValue(layout.max)}</span>\r
            </span>\r
            <strong data-ui="gauge-value">\r
              {layout.value === null ? labels.empty : formatValue(layout.value)}\r
            </strong>\r
            <span data-ui="gauge-status">{active?.label}</span>\r
          </>\r
        )}\r
      </Gauge.Plot>\r
      <Gauge.Legend />\r
    </Gauge>\r
  );\r
}\r
`,K={...n(`gauge`),title:`Gauge`,description:`Один показатель на шкале с понятными границами и состоянием.`,usage:`Покажите загрузку, температуру, расход лимита или выполнение плана. Пороги помогают прочитать состояние показателя. Для сравнения категорий используйте BarChart, для изменения во времени — LineChart, для процесса выполнения — Progress.`,primaryProps:[`value`,`min`,`max`,`thresholds`,`variant`,`formatValue`],adapterDescription:`GaugeAdapter рисует SVG и связывает фокус, наведение и нажатие с Tooltip. Список диапазонов использует Mark. Тема подключается отдельно.`,logicDescription:`buildGaugeLayout рассчитывает долю диапазона, углы шкалы и порогов, направление стрелки и текущее состояние без React и DOM.`,notes:[(0,v.jsx)(v.Fragment,{children:`Композиция: Gauge.Plot заменяет рисунок и tooltipContent; Gauge.Legend меняет содержимое диапазонов. useGauge даёт рассчитанную layout, active, labels и formatValue внутри Gauge. children корня заменяет стандартные части; null убирает их.`}),(0,v.jsx)(v.Fragment,{children:`Рисунок Plot декоративный, без кнопок и обработчиков: внешний span сохраняет фокус, ref, доступное название и Tooltip. Возврат null из tooltipContent отключает подсказку. defaultContent позволяет дополнить готовую разметку.`}),(0,v.jsx)(v.Fragment,{children:`value — конечное число внутри min/max или null для отсутствующих данных. По умолчанию диапазон 0–100; min должен быть меньше max. Числа вне диапазона, NaN и Infinity отклоняются. Ноль остаётся полноценным значением со стрелкой.`}),(0,v.jsx)(v.Fragment,{children:`thresholds — упорядоченные диапазоны с уникальными id, названием label и верхней границей to. Первый начинается в min, каждый следующий — после предыдущего, последний заканчивается в max. Граница относится к следующему диапазону, сам max — к последнему.`}),(0,v.jsx)(v.Fragment,{children:`semicircle показывает 180°, circle — 270° с разрывом 90°, чтобы начало и конец отличались. Без порогов дуга заполняется до текущего значения. С порогами видна вся шкала диапазонов, стрелка показывает положение, название под ней — состояние.`}),(0,v.jsx)(v.Fragment,{children:`Tab переводит фокус на шкалу и открывает Tooltip. Escape закрывает подсказку; наведение и нажатие также показывают детали. При обновлении value фокус сохраняется, содержимое открытой подсказки обновляется. При null стрелки и подсказки нет.`}),(0,v.jsx)(v.Fragment,{children:`formatValue добавляет единицы и форматирует все числа, включая границы диапазонов. Цвета доступны через --dreadnought-gauge-*. Названия диапазонов и текущее состояние дополняют цвет. labels переводит подписи Tooltip и пустое состояние.`})],examples:[{id:`basic`,title:`Понять, когда показатель требует внимания`,description:`Загрузка 72% находится между 60% и 80%. «Внимание» видно под шкалой и в списке диапазонов. Наведите или переведите фокус на шкалу, чтобы увидеть точное значение и границы.`,demo:(0,v.jsx)(N,{}),code:P},{id:`circle`,title:`Показать план в своих единицах`,description:`138 из 200 задач — это 69% шкалы. variant="circle" меняет геометрию; сами данные остаются количеством задач, а не процентом.`,demo:(0,v.jsx)(F,{}),code:I},{id:`range`,title:`Задать отрицательный минимум`,description:`−5 °C находится между −20 и 0. Стрелка использует весь диапазон −20…40, а не считает положение от нуля. Границы 0 и 25 переходят в следующий диапазон.`,demo:(0,v.jsx)(R,{}),code:z},{id:`states`,title:`Отличить ноль от отсутствующего значения`,description:`Изменяйте значение от 0 до 100. Кнопка «Убрать значение» передаёт null: стрелка исчезает, появляется «Нет данных». Верните ноль — стрелка снова покажет минимум.`,demo:(0,v.jsx)(B,{}),code:V},{id:`composition`,title:`Своя шкала с готовым поведением`,description:`Дуга заменена линейной шкалой: 72% и «Внимание» берутся из общей модели. Tab открывает подробности, Escape закрывает. Подпись и список диапазонов читают тот же контекст; код ниже — работающий пример.`,demo:(0,v.jsx)(W,{}),code:G}]};function q(){return(0,v.jsx)(r,{component:`gauge`,doc:K})}export{q as GaugePage,K as gaugeDoc};