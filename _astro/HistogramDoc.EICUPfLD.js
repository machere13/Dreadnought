import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.BAf5U5Ar.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{t as a}from"./Button.CgnZ9k1z.js";import{r as o}from"./linearScale.IfGEYDzO.js";import{i as s,n as c,r as l,t as u}from"./getBarChartAppearance.CrAyo3Pt.js";function d({data:e,bins:t,domain:n}){if(!Array.isArray(e))throw TypeError(`Histogram data must be an array of finite numbers`);let r=t??Math.min(100,Math.ceil(Math.log2(e.length||1))+1);if(!Number.isInteger(r)||r<1||r>1e3)throw RangeError(`Histogram bins must be an integer from 1 to 1000`);n!==void 0&&o(n);let i=1/0,a=-1/0;for(let t of e){if(!Number.isFinite(t))throw TypeError(`Histogram observations must be finite numbers`);i=Math.min(i,t),a=Math.max(a,t)}if(!e.length&&!n)return{bins:[],total:0,domain:null};if(n){if(i<n[0]||a>n[1])throw RangeError(`Histogram observations must be inside domain`);[i,a]=n}else if(i===a){let e=Math.max(Math.abs(i)*.01,.5);i=Math.max(-Number.MAX_VALUE,i-e),a=Math.min(Number.MAX_VALUE,a+e)}let s=Array.from({length:r+1},(e,t)=>{if(t===0)return i;if(t===r)return a;let n=t/r;return Number.isFinite(a-i)?i+(a-i)*n:i*(1-n)+a*n}),c=s.slice(1).map((e,t)=>{let n=s[t];if(!(n<e))throw RangeError(`Histogram intervals are below numeric precision; reduce bins`);return{lower:n,upper:e,count:0,proportion:0,inclusiveUpper:t===r-1}});for(let t of e){let e=0,n=r-1;for(;e<n;){let r=Math.floor((e+n)/2);t<c[r].upper?n=r:e=r+1}c[e].count+=1}for(let t of c)t.proportion=e.length?t.count/e.length:0;return{bins:c,total:e.length,domain:[i,a]}}var f=e(t(),1),p=(0,f.createContext)(null);function m(){let e=(0,f.useContext)(p);if(!e)throw Error(`Histogram parts must be rendered inside Histogram`);return{...s(),layout:e}}var h=i();function g({children:e,tooltipContent:t}){let{layout:n}=m();return(0,h.jsx)(c.Plot,{tooltipContent:t&&(e=>t({...e,bin:n.bins[Number(e.category.id)]})),children:e&&(t=>e({...t,bin:n.bins[Number(t.category.id)]}))})}var _=[`histogram`];function v({data:e,bins:t,domain:n,formatBoundary:r=String,categoryLabel:i=`Интервал`,valueLabel:a=`Наблюдения`,minCategorySize:o,slotProps:s={},...u}){let m=(0,f.useMemo)(()=>d({data:e,bins:t,domain:n}),[e,t,n]);if(typeof r!=`function`)throw TypeError(`Histogram boundary formatter must be a function`);let g=(0,f.useMemo)(()=>m.bins.map((e,t)=>{let n=r(e.lower),i=r(e.upper);return{id:String(t),label:`[${n}; ${i}${e.inclusiveUpper?`]`:`)`}`,[l]:[n,i]}}),[m,r]),v=(0,f.useMemo)(()=>[{id:`histogram`,label:a,values:Object.fromEntries(m.bins.map((e,t)=>[String(t),e.count]))}],[m,a]),y=Math.max(1,...m.bins.map(e=>e.count));return(0,h.jsx)(p.Provider,{value:m,children:(0,h.jsx)(c,{...u,categories:g,series:v,domain:[0,Math.ceil(y/4)*4],categoryLabel:i,valueLabel:a,formatTick:String,formatValue:e=>`${e} (${m.total?Math.round(e/m.total*1e3)/10:0}%)`,orientation:`vertical`,gapRatio:0,minCategorySize:o===void 0?m.bins.length<=12?16:96:o,visibleSeries:_,slotProps:{...s,legend:{...s.legend,hidden:!0,style:{display:`none`}}}})})}var y=Object.assign(v,{Plot:g,Table:c.Table,Pagination:c.Pagination,Empty:c.Empty}),b={root:`_root_1gh0l_3`,table:`_table_1gh0l_3`};function x({className:e,slotProps:t={},...n}){let r=u([b.root,e].filter(Boolean).join(` `),{...t,table:{...t.table,className:[b.table,t.table?.className].filter(Boolean).join(` `)}});return(0,h.jsx)(y,{...n,...r})}var S=Object.assign(x,{Plot:y.Plot,Table:y.Table,Pagination:y.Pagination,Empty:y.Empty}),C=[42,65,81,110,125,131,145,162,180,195,210,245,280,320,410,580];function w(){return(0,h.jsx)(S,{label:`Время ответа сервера`,data:C,bins:6,domain:[0,600],categoryLabel:`Время, мс`,valueLabel:`Запросы`})}var T=`import { Histogram } from '@dreadnought/ui/react';\r
\r
const responseTimes = [42, 65, 81, 110, 125, 131, 145, 162, 180, 195, 210, 245, 280, 320, 410, 580];\r
\r
export function HistogramBasicDemo() {\r
  return (\r
    <Histogram\r
      label="Время ответа сервера"\r
      data={responseTimes}\r
      bins={6}\r
      domain={[0, 600]}\r
      categoryLabel="Время, мс"\r
      valueLabel="Запросы"\r
    />\r
  );\r
}\r
`,E=[-18,-12,-7,-5,-4,-2,0,1,2,3,4,5,7,9,12,18];function D(){let[e,t]=(0,f.useState)(4);return(0,h.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,h.jsx)(`div`,{role:`group`,"aria-label":`Количество интервалов`,style:{display:`flex`,gap:8,flexWrap:`wrap`},children:[2,4,8].map(n=>(0,h.jsxs)(a,{variant:n===e?`primary`:`secondary`,"aria-pressed":n===e,onClick:()=>t(n),children:[n,` `,n===8?`интервалов`:`интервала`]},n))}),(0,h.jsx)(S,{label:`Температура за период`,data:E,bins:e,domain:[-20,20],categoryLabel:`Температура, °C`,valueLabel:`Измерения`})]})}var O=`import { useState } from 'react';\r
import { Button, Histogram } from '@dreadnought/ui/react';\r
\r
const temperatures = [-18, -12, -7, -5, -4, -2, 0, 1, 2, 3, 4, 5, 7, 9, 12, 18];\r
\r
export function HistogramIntervalsDemo() {\r
  const [bins, setBins] = useState(4);\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <div\r
        role="group"\r
        aria-label="Количество интервалов"\r
        style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}\r
      >\r
        {[2, 4, 8].map((count) => (\r
          <Button\r
            key={count}\r
            variant={count === bins ? 'primary' : 'secondary'}\r
            aria-pressed={count === bins}\r
            onClick={() => setBins(count)}\r
          >\r
            {count} {count === 8 ? 'интервалов' : 'интервала'}\r
          </Button>\r
        ))}\r
      </div>\r
      <Histogram\r
        label="Температура за период"\r
        data={temperatures}\r
        bins={bins}\r
        domain={[-20, 20]}\r
        categoryLabel="Температура, °C"\r
        valueLabel="Измерения"\r
      />\r
    </div>\r
  );\r
}\r
`,k=[5,5,5,5];function A(){let[e,t]=(0,f.useState)(!0);return(0,h.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,h.jsx)(a,{variant:`secondary`,style:{justifySelf:`start`},onClick:()=>t(!e),children:e?`Очистить данные`:`Вернуть измерения`}),(0,h.jsx)(S,{label:`Одинаковые измерения`,data:e?k:[],bins:1})]})}var j=`import { useState } from 'react';\r
import { Button, Histogram } from '@dreadnought/ui/react';\r
\r
const measurements = [5, 5, 5, 5];\r
\r
export function HistogramStatesDemo() {\r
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
      <Histogram label="Одинаковые измерения" data={loaded ? measurements : []} bins={1} />\r
    </div>\r
  );\r
}\r
`,M=Array.from({length:1e5},(e,t)=>t*17%101+t*31%101);function N(){return(0,h.jsx)(S,{label:`100 000 измерений — 20 интервалов`,data:M,bins:20,domain:[0,200],pageSize:5,categoryLabel:`Значение`,valueLabel:`Измерения`})}var P=`import { Histogram } from '@dreadnought/ui/react';\r
\r
const measurements = Array.from(\r
  { length: 100000 },\r
  (_, index) => ((index * 17) % 101) + ((index * 31) % 101),\r
);\r
\r
export function HistogramLargeDemo() {\r
  return (\r
    <Histogram\r
      label="100 000 измерений — 20 интервалов"\r
      data={measurements}\r
      bins={20}\r
      domain={[0, 200]}\r
      pageSize={5}\r
      categoryLabel="Значение"\r
      valueLabel="Измерения"\r
    />\r
  );\r
}\r
`,F=[1,3,5,12,15,18,22,24,25,29,34,38],I=[0,40];function L(){let{layout:e,page:t}=m();return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)(`p`,{children:[e.total,` измерений, `,e.bins.length,` интервала. Таблица: страница `,t.page,` из`,` `,t.count,`.`]}),(0,h.jsx)(a,{size:`compact`,variant:`secondary`,style:{justifySelf:`start`},disabled:t.page===t.count,onClick:()=>t.change(t.page+1),children:`Следующие интервалы`})]})}function R(){return(0,h.jsxs)(S,{label:`Интервалы с подписями количества`,data:F,bins:4,domain:I,pageSize:2,children:[(0,h.jsx)(L,{}),(0,h.jsx)(S.Plot,{tooltipContent:({bin:e,defaultContent:t})=>(0,h.jsxs)(`div`,{children:[t,(0,h.jsx)(`p`,{children:e.inclusiveUpper?`Правая граница включена`:`Правая граница не включена`})]}),children:({bar:e,bin:t,defaultContent:n})=>(0,h.jsxs)(h.Fragment,{children:[n,(0,h.jsx)(`text`,{x:e.x+e.width/2,y:e.y+20,textAnchor:`middle`,style:{fill:`var(--dreadnought-color-text-inverse)`},pointerEvents:`none`,"aria-hidden":`true`,children:t.count})]})}),(0,h.jsx)(S.Table,{}),(0,h.jsx)(S.Pagination,{}),(0,h.jsx)(S.Empty,{})]})}var z=`import { Button, Histogram, useHistogram } from '@dreadnought/ui/react';\r
\r
const data = [1, 3, 5, 12, 15, 18, 22, 24, 25, 29, 34, 38];\r
const domain = [0, 40] as const;\r
\r
function Summary() {\r
  const { layout, page } = useHistogram();\r
  return (\r
    <>\r
      <p>\r
        {layout.total} измерений, {layout.bins.length} интервала. Таблица: страница {page.page} из{' '}\r
        {page.count}.\r
      </p>\r
      <Button\r
        size="compact"\r
        variant="secondary"\r
        style={{ justifySelf: 'start' }}\r
        disabled={page.page === page.count}\r
        onClick={() => page.change(page.page + 1)}\r
      >\r
        Следующие интервалы\r
      </Button>\r
    </>\r
  );\r
}\r
\r
export function HistogramCompositionDemo() {\r
  return (\r
    <Histogram\r
      label="Интервалы с подписями количества"\r
      data={data}\r
      bins={4}\r
      domain={domain}\r
      pageSize={2}\r
    >\r
      <Summary />\r
      <Histogram.Plot\r
        tooltipContent={({ bin, defaultContent }) => (\r
          <div>\r
            {defaultContent}\r
            <p>{bin.inclusiveUpper ? 'Правая граница включена' : 'Правая граница не включена'}</p>\r
          </div>\r
        )}\r
      >\r
        {({ bar, bin, defaultContent }) => (\r
          <>\r
            {defaultContent}\r
            <text\r
              x={bar.x + bar.width / 2}\r
              y={bar.y + 20}\r
              textAnchor="middle"\r
              style={{ fill: 'var(--dreadnought-color-text-inverse)' }}\r
              pointerEvents="none"\r
              aria-hidden="true"\r
            >\r
              {bin.count}\r
            </text>\r
          </>\r
        )}\r
      </Histogram.Plot>\r
      <Histogram.Table />\r
      <Histogram.Pagination />\r
      <Histogram.Empty />\r
    </Histogram>\r
  );\r
}\r
`,B={...n(`histogram`),title:`Histogram`,description:`Распределение числовых наблюдений по равным интервалам.`,usage:`Для времени ответа, сумм заказов и результатов измерений. Передайте исходные числа: компонент сам посчитает наблюдения в каждом интервале. Для сравнения готовых категорий используйте BarChart.`,primaryProps:[`data`,`bins`,`domain`,`label`,`categoryLabel`,`valueLabel`],adapterDescription:`HistogramAdapter превращает интервалы в столбцы и переиспользует BarChartAdapter: Tooltip, Mark, навигацию, прокрутку и таблицу.`,logicDescription:`buildHistogram проверяет исходные числа и рассчитывает границы, количество и долю наблюдений без React и DOM.`,notes:[(0,h.jsx)(h.Fragment,{children:`Без children доступны готовые график и таблица. Свои children задают состав и порядок Plot, Table, Pagination и Empty; null оставляет только подпись. useHistogram возвращает layout точных интервалов, source столбцов, page и оформление. Пагинация меняет только таблицу. Plot.children и tooltipContent получают bin, геометрию bar и defaultContent. null из tooltipContent отключает подсказку. Обёртка столбца сохраняет ref, имя и клавиатуру; рисунок должен оставаться внутри его области, без интерактивных потомков. Части и хук работают внутри Histogram или HistogramAdapter. При замене таблицы сохраняйте интервалы, количество и долю всей выборки.`}),(0,h.jsx)(h.Fragment,{children:`bins — число равных интервалов от 1 до 1000. Без него используется ceil(log₂(n)) + 1, максимум 100. domain задаёт общий диапазон: ширина интервала равна (max − min) / bins. Произвольные неравные интервалы и плотность распределения не поддерживаются.`}),(0,h.jsx)(h.Fragment,{children:`Интервал [a; b) включает a, но не b. Последний [a; b] включает максимум. Внутренняя граница попадает только в следующий интервал. Пустые интервалы сохраняются с нулём.`}),(0,h.jsx)(h.Fragment,{children:`Без domain берутся минимум и максимум выборки. Для одинаковых чисел диапазон расширяется на 1% модуля значения, но минимум на 0.5 с каждой стороны, в пределах конечных чисел. Для сравнения выборок задайте одинаковые domain и bins.`}),(0,h.jsx)(h.Fragment,{children:`NaN, Infinity, null и значения вне domain отклоняются. Компонент не удаляет выбросы и не обрезает данные. Если границы сливаются из-за точности чисел, уменьшите bins или расширьте domain.`}),(0,h.jsx)(h.Fragment,{children:`Высота — количество наблюдений, ось начинается с нуля. Tooltip и таблица показывают также долю всей выборки, округлённую до 0.1%. formatBoundary меняет подписи границ, но не группировку.`}),(0,h.jsx)(h.Fragment,{children:`Стрелки влево/вправо и Home/End перемещают фокус между интервалами без зацикливания; Escape закрывает Tooltip. При ширине столбца меньше 96 px на оси показаны границы интервалов. До 12 интервалов включительно минимальная ширина столбца составляет 16 px, для более длинных рядов — 96 px. Если места меньше, график можно прокрутить.`}),(0,h.jsx)(h.Fragment,{children:`Расчёт занимает O(n log bins), память модели — O(bins). Исходные наблюдения не создают отдельные DOM-элементы. Передавайте неизменяемый массив: результат кешируется по ссылке data, bins и domain. pageSize ограничивает только таблицу интервалов.`}),(0,h.jsx)(h.Fragment,{children:`Оформление и токены --dreadnought-bar-chart-* общие с BarChart. width и height задаются вместе; без них размер определяется по контейнеру. При SSR таблица доступна до появления графика.`})],examples:[{id:`histogram-basic`,title:`Как быстро отвечает сервер`,description:`16 запросов распределены по шести интервалам шириной 100 мс. Наведите указатель или сфокусируйте столбец: увидите количество и долю запросов.`,demo:(0,h.jsx)(w,{}),code:T},{id:`histogram-intervals`,title:`Больше интервалов — больше деталей`,description:`Переключайте 2, 4 и 8 интервалов. Выборка и диапазон −20…20 °C остаются прежними; меняется только группировка.`,demo:(0,h.jsx)(D,{}),code:O},{id:`histogram-states`,title:`Одинаковые значения и пустая выборка`,description:`Четыре измерения равны 5. Автодиапазон позволяет показать их без деления на ноль. Очистите выборку, чтобы увидеть пустое состояние.`,demo:(0,h.jsx)(A,{}),code:j},{id:`histogram-large`,title:`Большая выборка без 100 000 столбцов`,description:`Компонент агрегирует 100 000 чисел в 20 интервалов. На узком экране график прокручивается; таблица показывает по пять интервалов на странице.`,demo:(0,h.jsx)(N,{}),code:P},{id:`histogram-composition`,title:`Свой рисунок и состав частей`,description:`Количество подписано внутри столбцов, Tooltip поясняет границу интервала. Перелистывайте таблицу: все четыре столбца остаются на графике. На узком экране график прокручивается отдельно.`,demo:(0,h.jsx)(R,{}),code:z}]};function V(){return(0,h.jsx)(r,{component:`histogram`,doc:B})}export{V as HistogramPage,B as histogramDoc};