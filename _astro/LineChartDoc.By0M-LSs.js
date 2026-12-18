import{n as e,t}from"./ComponentPage.DjsrwVlv.js";import{t as n}from"./jsx-runtime.BzgyUtJl.js";import{t as r}from"./Button.COqypZuO.js";import{n as i,t as a}from"./LineChart.SVqqKTpr.js";var o=n(),s=[{id:`plan`,label:`План`,data:[{x:1,y:20},{x:2,y:45},{x:3,y:35},{x:4,y:70},{x:5,y:60},{x:6,y:85}]},{id:`actual`,label:`Факт`,data:[{x:1,y:40},{x:2,y:30},{x:3,y:65},{x:4,y:50},{x:5,y:80},{x:6,y:70}]}];function c(){return(0,o.jsx)(a,{label:`Заказы по дням`,description:`План и фактическое число заказов за шесть дней.`,series:s,xDomain:[1,6],yDomain:[0,100],xLabel:`День`,yLabel:`Заказы, шт.`,formatX:e=>`День ${e}`,formatY:e=>`${e} заказов`,zoom:!1})}var l=`import { LineChart } from '@dreadnought/ui/react';\r
\r
const series = [\r
  {\r
    id: 'plan',\r
    label: 'План',\r
    data: [\r
      { x: 1, y: 20 },\r
      { x: 2, y: 45 },\r
      { x: 3, y: 35 },\r
      { x: 4, y: 70 },\r
      { x: 5, y: 60 },\r
      { x: 6, y: 85 },\r
    ],\r
  },\r
  {\r
    id: 'actual',\r
    label: 'Факт',\r
    data: [\r
      { x: 1, y: 40 },\r
      { x: 2, y: 30 },\r
      { x: 3, y: 65 },\r
      { x: 4, y: 50 },\r
      { x: 5, y: 80 },\r
      { x: 6, y: 70 },\r
    ],\r
  },\r
];\r
\r
export function LineComparisonDemo() {\r
  return (\r
    <LineChart\r
      label="Заказы по дням"\r
      description="План и фактическое число заказов за шесть дней."\r
      series={series}\r
      xDomain={[1, 6]}\r
      yDomain={[0, 100]}\r
      xLabel="День"\r
      yLabel="Заказы, шт."\r
      formatX={(value) => \`День \${value}\`}\r
      formatY={(value) => \`\${value} заказов\`}\r
      zoom={false}\r
    />\r
  );\r
}\r
`,u=[{id:`temperature`,label:`Температура`,data:[{x:0,y:18},{x:1,y:20},{x:2,y:null},{x:3,y:21},{x:4,y:24}]}];function d(){return(0,o.jsx)(a,{label:`Температура с пропуском`,description:`В 2 часа измерение отсутствует: это не нулевая температура.`,series:u,xDomain:[0,4],yDomain:[0,30],xLabel:`Время, ч`,yLabel:`Температура, °C`,formatX:e=>`${e} ч`,formatY:e=>`${e} °C`,zoom:!1})}var f=`import { LineChart } from '@dreadnought/ui/react';\r
\r
const series = [\r
  {\r
    id: 'temperature',\r
    label: 'Температура',\r
    data: [\r
      { x: 0, y: 18 },\r
      { x: 1, y: 20 },\r
      { x: 2, y: null },\r
      { x: 3, y: 21 },\r
      { x: 4, y: 24 },\r
    ],\r
  },\r
];\r
\r
export function LineMissingDemo() {\r
  return (\r
    <LineChart\r
      label="Температура с пропуском"\r
      description="В 2 часа измерение отсутствует: это не нулевая температура."\r
      series={series}\r
      xDomain={[0, 4]}\r
      yDomain={[0, 30]}\r
      xLabel="Время, ч"\r
      yLabel="Температура, °C"\r
      formatX={(value) => \`\${value} ч\`}\r
      formatY={(value) => \`\${value} °C\`}\r
      zoom={false}\r
    />\r
  );\r
}\r
`,p=[{id:`orders`,label:`Поступления`,data:[20,32,28,40,35,48,44,52,46,58,50,60].map((e,t)=>({x:t+1,y:e}))}];function m(){return(0,o.jsx)(`div`,{style:{maxWidth:`100%`,overflowX:`auto`},children:(0,o.jsx)(a,{label:`Поступления за 12 дней`,description:`Диапазон изменяет график, а таблица сохраняет все исходные значения.`,series:p,xDomain:[1,12],yDomain:[0,80],xLabel:`День`,yLabel:`Заказы, шт.`,formatX:e=>`День ${e}`,formatY:e=>`${e} заказов`,zoom:!0,pageSize:4,width:560,height:280})})}var h=`import { LineChart } from '@dreadnought/ui/react';\r
\r
const values = [20, 32, 28, 40, 35, 48, 44, 52, 46, 58, 50, 60];\r
const series = [\r
  { id: 'orders', label: 'Поступления', data: values.map((y, index) => ({ x: index + 1, y })) },\r
];\r
\r
export function LineRangeDemo() {\r
  return (\r
    <div style={{ maxWidth: '100%', overflowX: 'auto' }}>\r
      <LineChart\r
        label="Поступления за 12 дней"\r
        description="Диапазон изменяет график, а таблица сохраняет все исходные значения."\r
        series={series}\r
        xDomain={[1, 12]}\r
        yDomain={[0, 80]}\r
        xLabel="День"\r
        yLabel="Заказы, шт."\r
        formatX={(value) => \`День \${value}\`}\r
        formatY={(value) => \`\${value} заказов\`}\r
        zoom\r
        pageSize={4}\r
        width={560}\r
        height={280}\r
      />\r
    </div>\r
  );\r
}\r
`,g=[{id:`plan`,label:`План`,data:[{x:1,y:20},{x:2,y:30},{x:3,y:25},{x:4,y:40}]},{id:`actual`,label:`Факт`,data:[{x:1,y:15},{x:2,y:25},{x:3,y:null},{x:4,y:35}]}];function _({series:e,points:t}){let{slotProps:n}=i(),r=n.series?.(e);return(0,o.jsx)(`path`,{className:r?.className,style:r?.style,d:t.map((e,t)=>t?`H${e.x} V${e.y}`:`M${e.x} ${e.y}`).join(` `)})}function v(){let{xs:e,range:t}=i();return(0,o.jsxs)(`div`,{style:{display:`flex`,gap:`0.5rem`,flexWrap:`wrap`},children:[(0,o.jsx)(r,{size:`compact`,variant:`secondary`,onClick:()=>t.change(0,1),children:`Первые два дня`}),(0,o.jsx)(r,{size:`compact`,variant:`secondary`,onClick:()=>t.change(0,e.length-1),children:`Весь диапазон`})]})}function y(){return(0,o.jsxs)(a,{label:`Ступенчатый план и факт`,series:g,xDomain:[1,4],yDomain:[0,50],xLabel:`День`,yLabel:`Заказы`,pageSize:2,children:[(0,o.jsx)(v,{}),(0,o.jsx)(a.Legend,{children:({series:e,visible:t})=>(0,o.jsxs)(`span`,{children:[e.label,`: `,t?`видна`:`скрыта`]})}),(0,o.jsx)(a.Plot,{tooltipContent:({defaultContent:e})=>(0,o.jsxs)(`div`,{children:[e,(0,o.jsx)(`p`,{children:`Точные исходные значения`})]}),children:e=>(0,o.jsx)(_,{...e})}),(0,o.jsx)(a.RangeControls,{}),(0,o.jsx)(a.Table,{}),(0,o.jsx)(a.Pagination,{}),(0,o.jsx)(a.Empty,{})]})}var b=`import { Button, LineChart, useLineChart, type LineChartPlotProps } from '@dreadnought/ui/react';\r
\r
const series = [\r
  {\r
    id: 'plan',\r
    label: 'План',\r
    data: [\r
      { x: 1, y: 20 },\r
      { x: 2, y: 30 },\r
      { x: 3, y: 25 },\r
      { x: 4, y: 40 },\r
    ],\r
  },\r
  {\r
    id: 'actual',\r
    label: 'Факт',\r
    data: [\r
      { x: 1, y: 15 },\r
      { x: 2, y: 25 },\r
      { x: 3, y: null },\r
      { x: 4, y: 35 },\r
    ],\r
  },\r
];\r
\r
type Segment = Parameters<NonNullable<LineChartPlotProps['children']>>[0];\r
function StepLine({ series, points }: Segment) {\r
  const { slotProps } = useLineChart();\r
  const slot = slotProps.series?.(series);\r
  return (\r
    <path\r
      className={slot?.className}\r
      style={slot?.style}\r
      d={points\r
        .map((point, index) => (index ? \`H\${point.x} V\${point.y}\` : \`M\${point.x} \${point.y}\`))\r
        .join(' ')}\r
    />\r
  );\r
}\r
\r
function RangeButtons() {\r
  const { xs, range } = useLineChart();\r
  return (\r
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>\r
      <Button size="compact" variant="secondary" onClick={() => range.change(0, 1)}>\r
        Первые два дня\r
      </Button>\r
      <Button size="compact" variant="secondary" onClick={() => range.change(0, xs.length - 1)}>\r
        Весь диапазон\r
      </Button>\r
    </div>\r
  );\r
}\r
\r
export function LineCompositionDemo() {\r
  return (\r
    <LineChart\r
      label="Ступенчатый план и факт"\r
      series={series}\r
      xDomain={[1, 4]}\r
      yDomain={[0, 50]}\r
      xLabel="День"\r
      yLabel="Заказы"\r
      pageSize={2}\r
    >\r
      <RangeButtons />\r
      <LineChart.Legend>\r
        {({ series, visible }) => (\r
          <span>\r
            {series.label}: {visible ? 'видна' : 'скрыта'}\r
          </span>\r
        )}\r
      </LineChart.Legend>\r
      <LineChart.Plot\r
        tooltipContent={({ defaultContent }) => (\r
          <div>\r
            {defaultContent}\r
            <p>Точные исходные значения</p>\r
          </div>\r
        )}\r
      >\r
        {(context) => <StepLine {...context} />}\r
      </LineChart.Plot>\r
      <LineChart.RangeControls />\r
      <LineChart.Table />\r
      <LineChart.Pagination />\r
      <LineChart.Empty />\r
    </LineChart>\r
  );\r
}\r
`,x={...e(`linechart`),title:`LineChart`,usage:`Для изменения числового показателя по времени или другой числовой шкале. Для сравнения отдельных категорий используйте BarChart; точные числа доступны в таблице графика.`,primaryProps:[`series`,`xDomain`,`yDomain`,`formatX`,`formatY`,`zoom`,`pageSize`,`label`],description:`Линейный график изменения числовых показателей.`,adapterDescription:`LineChartAdapter строит SVG, связывает наведение и клавиатуру с Tooltip и оставляет разметку без темы.`,logicDescription:`buildLineLayout готовит полные данные; sampleLineLayout сокращает геометрию по ширине экрана, getLinePointAtX двоичным поиском находит точный исходный X. Расчёты независимы от React, DOM и SVG.`,notes:[(0,o.jsx)(o.Fragment,{children:`Без children выводится готовый график. Свои children задают порядок и набор частей: LineChart[Adapter].Plot, .Legend, .RangeControls, .Table, .Pagination, .Empty. null оставляет подпись. Все части и useLineChart работают внутри своего корня и используют одно состояние. Хук возвращает series, source полного ряда, xs, values, visible/toggle, активный xDomain, range с индексами start/end и change(start,end), page с rows/page/count/change, подписи, форматирование и slotProps. Некорректные индексы и неизвестные ID игнорируются.`}),(0,o.jsx)(o.Fragment,{children:`Plot.children заменяет SVG-рисунок непрерывного сегмента: series, points в координатах области, defaultContent. Разрывы null остаются отдельными сегментами; маркеры, поиск и клавиатура сохраняются. tooltipContent получает point, rows, formatX/formatY и defaultContent; null/undefined/false скрывают подсказку. Legend.children меняет содержимое готовой кнопки, получает series, visible, defaultContent. Не добавляйте интерактивных потомков в рисунок или кнопку легенды. При замене Table сохраните доступные исходные значения.`}),(0,o.jsx)(o.Fragment,{children:`Пагинация листает только таблицу. Диапазон управляет графиком отдельно; размеры задаются на корне.`}),(0,o.jsx)(o.Fragment,{children:`X уникален внутри серии; точки должны попадать в xDomain/yDomain.`}),(0,o.jsx)(o.Fragment,{children:`Передавайте данные неизменяемыми.`}),(0,o.jsx)(o.Fragment,{children:`Без ResizeObserver задайте width и height вместе; иначе доступна таблица.`}),(0,o.jsx)(o.Fragment,{children:`Большие наборы сокращаются только для рисования, не для Tooltip и таблицы; стоимость всё равно зависит от объёма и числа серий.`}),(0,o.jsx)(o.Fragment,{children:`Готовые brush, временная шкала и сглаживание не поддерживаются; свой рисунок можно задать через Plot.`})],examples:[{id:`line-comparison`,title:`План и факт по дням`,description:`Две линии сравнивают число заказов за шесть дней. Нажмите «План» или «Факт» в легенде: линия скроется, но её значения останутся в таблице. Наведение или Tab на точку показывает Tooltip; Left/Right проходят точки, Escape закрывает подсказку. zoom={false} убирает ползунки.`,demo:(0,o.jsx)(c,{}),code:l},{id:`line-missing`,title:`Пропуск измерения — не ноль`,description:`В 2 часа y равен null. Линия прерывается, а таблица показывает прочерк, не 0 °C. formatX и formatY добавляют единицы к числовым значениям. Число по X — часы, не строковая дата.`,demo:(0,o.jsx)(d,{}),code:f},{id:`line-range`,title:`Диапазон и страницы исходных данных`,description:`Перемещайте ползунки zoom: изменится видимый диапазон, исходные записи сохранятся. Таблица делит 12 дней на страницы по 4. График имеет фиксированный размер 560 × 280 и прокручивается на узком экране; это учебный набор, не тест производительности.`,demo:(0,o.jsx)(m,{}),code:h},{id:`line-composition`,title:`Своя линия, легенда и кнопки диапазона`,description:`Ступенчатый рисунок заменяет обычные отрезки, сохраняя маркеры, разрыв Факта и точные подсказки. Своя легенда использует готовые кнопки. Кнопки диапазона и ползунки управляют одним состоянием; пагинация листает только исходную таблицу.`,demo:(0,o.jsx)(y,{}),code:b}]};function S(){return(0,o.jsx)(t,{component:`linechart`,doc:x})}export{S as LineChartPage,x as lineChartDoc};