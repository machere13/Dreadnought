import{n as e,t}from"./ComponentPage.CXtsTB8d.js";import{t as n}from"./jsx-runtime.BzgyUtJl.js";import{t as r}from"./Button.COqypZuO.js";import{n as i,r as a,t as o}from"./getBarChartAppearance.xLBhjSL7.js";var s=n();function c({className:e,slotProps:t,...n}){return(0,s.jsx)(i,{...n,...o(e,t)})}var l=Object.assign(c,{Plot:i.Plot,Legend:i.Legend,Table:i.Table,Pagination:i.Pagination,Empty:i.Empty}),u=[{id:`jan`,label:`Январь`},{id:`feb`,label:`Февраль`},{id:`mar`,label:`Март`}],d=[{id:`plan`,label:`План`,values:{jan:60,feb:85,mar:70}},{id:`actual`,label:`Факт`,values:{jan:40,feb:60,mar:90}}];function f(){return(0,s.jsx)(l,{label:`Заказы по месяцам`,description:`План и факт показаны рядом для каждого месяца, не суммируются.`,categories:u,minCategorySize:30,formatTick:String,series:d,domain:[0,100],categoryLabel:`Месяц`,valueLabel:`Заказы, шт.`,formatValue:e=>`${e} заказов`})}var p=`import { BarChart } from '@dreadnought/ui/react';\r
\r
const categories = [\r
  { id: 'jan', label: 'Январь' },\r
  { id: 'feb', label: 'Февраль' },\r
  { id: 'mar', label: 'Март' },\r
];\r
const series = [\r
  { id: 'plan', label: 'План', values: { jan: 60, feb: 85, mar: 70 } },\r
  { id: 'actual', label: 'Факт', values: { jan: 40, feb: 60, mar: 90 } },\r
];\r
\r
export function BarComparisonDemo() {\r
  return (\r
    <BarChart\r
      label="Заказы по месяцам"\r
      description="План и факт показаны рядом для каждого месяца, не суммируются."\r
      categories={categories}\r
      minCategorySize={30}\r
      formatTick={String}\r
      series={series}\r
      domain={[0, 100]}\r
      categoryLabel="Месяц"\r
      valueLabel="Заказы, шт."\r
      formatValue={(value) => \`\${value} заказов\`}\r
    />\r
  );\r
}\r
`,m=[{id:`dev`,label:`Разработка`},{id:`design`,label:`Дизайн`},{id:`docs`,label:`Документация`}],h=[{id:`hours`,label:`Трудозатраты`,values:{dev:14,design:8,docs:5}}];function g(){return(0,s.jsx)(l,{label:`Часы по направлениям`,description:`Время на разработку, дизайн и документацию.`,categories:m,minCategorySize:40,series:h,domain:[0,20],orientation:`horizontal`,categoryLabel:`Направление`,valueLabel:`Время, ч`,formatValue:e=>`${e} ч`})}var _=`import { BarChart } from '@dreadnought/ui/react';\r
\r
const categories = [\r
  { id: 'dev', label: 'Разработка' },\r
  { id: 'design', label: 'Дизайн' },\r
  { id: 'docs', label: 'Документация' },\r
];\r
const series = [{ id: 'hours', label: 'Трудозатраты', values: { dev: 14, design: 8, docs: 5 } }];\r
\r
export function BarHorizontalDemo() {\r
  return (\r
    <BarChart\r
      label="Часы по направлениям"\r
      description="Время на разработку, дизайн и документацию."\r
      categories={categories}\r
      minCategorySize={40}\r
      series={series}\r
      domain={[0, 20]}\r
      orientation="horizontal"\r
      categoryLabel="Направление"\r
      valueLabel="Время, ч"\r
      formatValue={(value) => \`\${value} ч\`}\r
    />\r
  );\r
}\r
`,v=[{id:`mon`,label:`Понедельник`},{id:`tue`,label:`Вторник`},{id:`wed`,label:`Среда`},{id:`thu`,label:`Четверг`}],y=[{id:`balance`,label:`Изменение`,values:{mon:12,tue:-8,wed:0,thu:null}}];function b(){return(0,s.jsx)(l,{label:`Баланс по дням`,description:`Пополнение, расход, отсутствие изменения и отсутствие измерения — разные состояния.`,categories:v,minCategorySize:96,series:y,domain:[-10,20],categoryLabel:`День`,valueLabel:`Изменение, ед.`,formatValue:e=>`${e} ед.`})}var x=`import { BarChart } from '@dreadnought/ui/react';\r
\r
const categories = [\r
  { id: 'mon', label: 'Понедельник' },\r
  { id: 'tue', label: 'Вторник' },\r
  { id: 'wed', label: 'Среда' },\r
  { id: 'thu', label: 'Четверг' },\r
];\r
const series = [\r
  { id: 'balance', label: 'Изменение', values: { mon: 12, tue: -8, wed: 0, thu: null } },\r
];\r
\r
export function BarBalanceDemo() {\r
  return (\r
    <BarChart\r
      label="Баланс по дням"\r
      description="Пополнение, расход, отсутствие изменения и отсутствие измерения — разные состояния."\r
      categories={categories}\r
      minCategorySize={96}\r
      series={series}\r
      domain={[-10, 20]}\r
      categoryLabel="День"\r
      valueLabel="Изменение, ед."\r
      formatValue={(value) => \`\${value} ед.\`}\r
    />\r
  );\r
}\r
`,S=[{id:`mon`,label:`Пн`},{id:`tue`,label:`Вт`},{id:`wed`,label:`Ср`}],C=[{id:`plan`,label:`План`,values:{mon:20,tue:30,wed:25}},{id:`actual`,label:`Факт`,values:{mon:15,tue:0,wed:-5}}];function w(){let{visible:e,page:t}=a();return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(`p`,{children:[`Видимых серий: `,e.length,`. Таблица: страница `,t.page,` из `,t.count,`.`]}),(0,s.jsx)(r,{size:`compact`,variant:`secondary`,disabled:t.page===t.count,style:{justifySelf:`start`},onClick:()=>t.change(t.page+1),children:`Следующие строки`})]})}function T(){return(0,s.jsxs)(l,{label:`Столбцы со своим рисунком`,categories:S,minCategorySize:26,series:C,domain:[-10,40],categoryLabel:`День`,valueLabel:`Заказы`,pageSize:2,children:[(0,s.jsx)(w,{}),(0,s.jsx)(l.Legend,{children:({series:e,visible:t})=>(0,s.jsxs)(`span`,{children:[e.label,`: `,t?`видна`:`скрыта`]})}),(0,s.jsx)(l.Plot,{tooltipContent:({defaultContent:e})=>(0,s.jsxs)(`div`,{children:[e,(0,s.jsx)(`p`,{children:`Значения за один день`})]}),children:({bar:e,defaultContent:t})=>e.value===0?t:(0,s.jsx)(`rect`,{x:e.x,y:e.y,width:e.width,height:e.height,rx:6})}),(0,s.jsx)(l.Table,{}),(0,s.jsx)(l.Pagination,{}),(0,s.jsx)(l.Empty,{})]})}var E=`import { BarChart, Button, useBarChart } from '@dreadnought/ui/react';\r
\r
const categories = [\r
  { id: 'mon', label: 'Пн' },\r
  { id: 'tue', label: 'Вт' },\r
  { id: 'wed', label: 'Ср' },\r
];\r
const series = [\r
  { id: 'plan', label: 'План', values: { mon: 20, tue: 30, wed: 25 } },\r
  { id: 'actual', label: 'Факт', values: { mon: 15, tue: 0, wed: -5 } },\r
];\r
\r
function Summary() {\r
  const { visible, page } = useBarChart();\r
  return (\r
    <>\r
      <p>\r
        Видимых серий: {visible.length}. Таблица: страница {page.page} из {page.count}.\r
      </p>\r
      <Button\r
        size="compact"\r
        variant="secondary"\r
        disabled={page.page === page.count}\r
        style={{ justifySelf: 'start' }}\r
        onClick={() => page.change(page.page + 1)}\r
      >\r
        Следующие строки\r
      </Button>\r
    </>\r
  );\r
}\r
\r
export function BarCompositionDemo() {\r
  return (\r
    <BarChart\r
      label="Столбцы со своим рисунком"\r
      categories={categories}\r
      minCategorySize={26}\r
      series={series}\r
      domain={[-10, 40]}\r
      categoryLabel="День"\r
      valueLabel="Заказы"\r
      pageSize={2}\r
    >\r
      <Summary />\r
      <BarChart.Legend>\r
        {({ series, visible }) => (\r
          <span>\r
            {series.label}: {visible ? 'видна' : 'скрыта'}\r
          </span>\r
        )}\r
      </BarChart.Legend>\r
      <BarChart.Plot\r
        tooltipContent={({ defaultContent }) => (\r
          <div>\r
            {defaultContent}\r
            <p>Значения за один день</p>\r
          </div>\r
        )}\r
      >\r
        {({ bar, defaultContent }) =>\r
          bar.value === 0 ? (\r
            defaultContent\r
          ) : (\r
            <rect x={bar.x} y={bar.y} width={bar.width} height={bar.height} rx={6} />\r
          )\r
        }\r
      </BarChart.Plot>\r
      <BarChart.Table />\r
      <BarChart.Pagination />\r
      <BarChart.Empty />\r
    </BarChart>\r
  );\r
}\r
`,D={...e(`barchart`),title:`BarChart`,usage:`Для сравнения величин по категориям, например плана и факта. Для изменения показателя по времени используйте LineChart; точные числа доступны в таблице графика.`,primaryProps:[`categories`,`series`,`orientation`,`domain`,`minCategorySize`,`pageSize`,`label`],description:`Сравнение значений категорий вертикальными или горизонтальными столбцами.`,adapterDescription:`BarChartAdapter строит SVG, связывает столбцы с Tooltip и клавиатурой, показывает легенду и полную таблицу без темы.`,logicDescription:`buildBarLayout вычисляет координаты столбцов, нулевую ось и отметки шкалы. Расчёт не зависит от React, DOM или SVG.`,notes:[(0,s.jsx)(s.Fragment,{children:`Без children выводится готовый график. Свои children задают порядок и набор частей: BarChart[Adapter].Plot, .Legend, .Table, .Pagination, .Empty. null оставляет подпись. Все части и useBarChart работают внутри своего корня. Хук возвращает source полного ряда, categories, series, visible/toggle, page с rows/page/count/change, параметры шкалы, подписи, форматирование и slotProps. Неизвестные ID и некорректные страницы игнорируются.`}),(0,s.jsx)(s.Fragment,{children:`Plot.children заменяет SVG-содержимое столбца: bar в координатах области, series, category, active и defaultContent. Фокус, прокрутка, клавиатура, доступное имя и Tooltip остаются на внешней обёртке. tooltipContent получает bar, category, rows, formatValue, defaultContent; null/undefined/false скрывают подсказку. Legend.children меняет содержимое готовой кнопки: series, visible, defaultContent. Не вкладывайте интерактивные элементы в рисунок или кнопку; сохраняйте заметное выделение фокуса и нулевые значения. При замене Table оставьте доступное представление исходных чисел, включая скрытые серии.`}),(0,s.jsx)(s.Fragment,{children:`Пагинация листает только таблицу; график прокручивается и виртуализируется отдельно. Размеры задаются на корне.`}),(0,s.jsx)(s.Fragment,{children:`domain должен включать ноль и все значения.`}),(0,s.jsx)(s.Fragment,{children:`Ключи values соответствуют id категорий; данные передавайте неизменяемыми.`}),(0,s.jsx)(s.Fragment,{children:`При нехватке места категории прокручиваются, minCategorySize задаёт минимальное пространство на серию.`}),(0,s.jsx)(s.Fragment,{children:`Без ResizeObserver задайте width и height вместе; иначе доступна таблица.`}),(0,s.jsx)(s.Fragment,{children:`Stacked, zoom и brush не поддерживаются.`})],examples:[{id:`bar-comparison`,title:`Сравнение плана и факта`,description:`В каждом месяце два столбца стоят рядом. categories задаёт названия, values связывает числа с id месяцев. Легенда скрывает серию, но не удаляет её из таблицы. Tooltip сравнивает видимые значения одного месяца.`,demo:(0,s.jsx)(f,{}),code:p},{id:`bar-horizontal`,title:`Горизонтальные столбцы`,description:`orientation="horizontal" удобен для сравнения направлений с текстовыми названиями. В примере значения — часы. Tab выбирает столбец, Up/Down переходят между ними, Escape закрывает Tooltip. График подстраивается под ширину контейнера.`,demo:(0,s.jsx)(g,{}),code:_},{id:`bar-balance`,title:`Отрицательное значение, ноль и пропуск`,description:`Понедельник: +12 единиц, вторник: −8, среда: 0, четверг: null. Отрицательный столбец идёт от нулевой оси в обратную сторону, ноль остаётся отметкой на оси, null не создаёт столбец. Таблица различает 0 и прочерк. На узком экране прокрутите график вправо, чтобы увидеть остальные дни.`,demo:(0,s.jsx)(b,{}),code:x},{id:`bar-composition`,title:`Свой рисунок столбцов и порядок частей`,description:`Столбцы скруглены, ноль остаётся линией. Подписи кнопок легенды заменены, Tooltip дополнен. Кнопка «Следующие строки» и нижняя пагинация листают одну таблицу; график остаётся полным. ←/→ и Home/End работают как у стандартных столбцов.`,demo:(0,s.jsx)(T,{}),code:E}]};function O(){return(0,s.jsx)(t,{component:`barchart`,doc:D})}export{O as BarChartPage,D as barChartDoc};