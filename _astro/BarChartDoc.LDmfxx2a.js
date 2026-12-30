import{n as e,t}from"./ComponentPage.Bl6v3xK0.js";import{t as n}from"./jsx-runtime.BzgyUtJl.js";import{t as r}from"./Button.CgnZ9k1z.js";import{i}from"./getBarChartAppearance.CrAyo3Pt.js";import{t as a}from"./BarChart.kyCZjiDi.js";var o=n(),s=[{id:`jan`,label:`Январь`},{id:`feb`,label:`Февраль`},{id:`mar`,label:`Март`}],c=[{id:`plan`,label:`План`,values:{jan:60,feb:85,mar:70}},{id:`actual`,label:`Факт`,values:{jan:40,feb:60,mar:90}}];function l(){return(0,o.jsx)(a,{label:`Заказы по месяцам`,description:`План и факт показаны рядом для каждого месяца, не суммируются.`,categories:s,minCategorySize:30,formatTick:String,series:c,domain:[0,100],categoryLabel:`Месяц`,valueLabel:`Заказы, шт.`,formatValue:e=>`${e} заказов`})}var u=`import { BarChart } from '@dreadnought/ui/react';\r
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
`,d=[{id:`dev`,label:`Разработка`},{id:`design`,label:`Дизайн`},{id:`docs`,label:`Документация`}],f=[{id:`hours`,label:`Трудозатраты`,values:{dev:14,design:8,docs:5}}];function p(){return(0,o.jsx)(a,{label:`Часы по направлениям`,description:`Время на разработку, дизайн и документацию.`,categories:d,minCategorySize:40,series:f,domain:[0,20],orientation:`horizontal`,categoryLabel:`Направление`,valueLabel:`Время, ч`,formatValue:e=>`${e} ч`})}var m=`import { BarChart } from '@dreadnought/ui/react';\r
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
`,h=[{id:`mon`,label:`Понедельник`},{id:`tue`,label:`Вторник`},{id:`wed`,label:`Среда`},{id:`thu`,label:`Четверг`}],g=[{id:`balance`,label:`Изменение`,values:{mon:12,tue:-8,wed:0,thu:null}}];function _(){return(0,o.jsx)(a,{label:`Баланс по дням`,description:`Пополнение, расход, отсутствие изменения и отсутствие измерения — разные состояния.`,categories:h,minCategorySize:96,series:g,domain:[-10,20],categoryLabel:`День`,valueLabel:`Изменение, ед.`,formatValue:e=>`${e} ед.`})}var v=`import { BarChart } from '@dreadnought/ui/react';\r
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
`,y=[{id:`mon`,label:`Пн`},{id:`tue`,label:`Вт`},{id:`wed`,label:`Ср`}],b=[{id:`plan`,label:`План`,values:{mon:20,tue:30,wed:25}},{id:`actual`,label:`Факт`,values:{mon:15,tue:0,wed:-5}}];function x(){let{visible:e,page:t}=i();return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(`p`,{children:[`Видимых серий: `,e.length,`. Таблица: страница `,t.page,` из `,t.count,`.`]}),(0,o.jsx)(r,{size:`compact`,variant:`secondary`,disabled:t.page===t.count,style:{justifySelf:`start`},onClick:()=>t.change(t.page+1),children:`Следующие строки`})]})}function S(){return(0,o.jsxs)(a,{label:`Столбцы со своим рисунком`,categories:y,minCategorySize:26,series:b,domain:[-10,40],categoryLabel:`День`,valueLabel:`Заказы`,pageSize:2,children:[(0,o.jsx)(x,{}),(0,o.jsx)(a.Legend,{children:({series:e,visible:t})=>(0,o.jsxs)(`span`,{children:[e.label,`: `,t?`видна`:`скрыта`]})}),(0,o.jsx)(a.Plot,{tooltipContent:({defaultContent:e})=>(0,o.jsxs)(`div`,{children:[e,(0,o.jsx)(`p`,{children:`Значения за один день`})]}),children:({bar:e,defaultContent:t})=>e.value===0?t:(0,o.jsx)(`rect`,{x:e.x,y:e.y,width:e.width,height:e.height,rx:6})}),(0,o.jsx)(a.Table,{}),(0,o.jsx)(a.Pagination,{}),(0,o.jsx)(a.Empty,{})]})}var C=`import { BarChart, Button, useBarChart } from '@dreadnought/ui/react';\r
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
`,w={...e(`barchart`),title:`BarChart`,usage:`Для сравнения величин по категориям, например плана и факта. Для изменения показателя по времени используйте LineChart; точные числа доступны в таблице графика.`,primaryProps:[`categories`,`series`,`orientation`,`domain`,`minCategorySize`,`pageSize`,`label`],description:`Сравнение значений категорий вертикальными или горизонтальными столбцами.`,adapterDescription:`BarChartAdapter строит SVG, связывает столбцы с Tooltip и клавиатурой, показывает легенду и полную таблицу без темы.`,logicDescription:`buildBarLayout вычисляет координаты столбцов, нулевую ось и отметки шкалы. Расчёт не зависит от React, DOM или SVG.`,notes:[(0,o.jsx)(o.Fragment,{children:`Без children выводится готовый график. Свои children задают порядок и набор частей: BarChart[Adapter].Plot, .Legend, .Table, .Pagination, .Empty. null оставляет подпись. Все части и useBarChart работают внутри своего корня. Хук возвращает source полного ряда, categories, series, visible/toggle, page с rows/page/count/change, параметры шкалы, подписи, форматирование и slotProps. Неизвестные ID и некорректные страницы игнорируются.`}),(0,o.jsx)(o.Fragment,{children:`Plot.children заменяет SVG-содержимое столбца: bar в координатах области, series, category, active и defaultContent. Фокус, прокрутка, клавиатура, доступное имя и Tooltip остаются на внешней обёртке. tooltipContent получает bar, category, rows, formatValue, defaultContent; null/undefined/false скрывают подсказку. Legend.children меняет содержимое готовой кнопки: series, visible, defaultContent. Не вкладывайте интерактивные элементы в рисунок или кнопку; сохраняйте заметное выделение фокуса и нулевые значения. При замене Table оставьте доступное представление исходных чисел, включая скрытые серии.`}),(0,o.jsx)(o.Fragment,{children:`Пагинация листает только таблицу; график прокручивается и виртуализируется отдельно. Размеры задаются на корне.`}),(0,o.jsx)(o.Fragment,{children:`domain должен включать ноль и все значения.`}),(0,o.jsx)(o.Fragment,{children:`Ключи values соответствуют id категорий; данные передавайте неизменяемыми.`}),(0,o.jsx)(o.Fragment,{children:`При нехватке места категории прокручиваются, minCategorySize задаёт минимальное пространство на серию.`}),(0,o.jsx)(o.Fragment,{children:`Без ResizeObserver задайте width и height вместе; иначе доступна таблица.`}),(0,o.jsx)(o.Fragment,{children:`Stacked, zoom и brush не поддерживаются.`})],examples:[{id:`bar-comparison`,title:`Сравнение плана и факта`,description:`В каждом месяце два столбца стоят рядом. categories задаёт названия, values связывает числа с id месяцев. Легенда скрывает серию, но не удаляет её из таблицы. Tooltip сравнивает видимые значения одного месяца.`,demo:(0,o.jsx)(l,{}),code:u},{id:`bar-horizontal`,title:`Горизонтальные столбцы`,description:`orientation="horizontal" удобен для сравнения направлений с текстовыми названиями. В примере значения — часы. Tab выбирает столбец, Up/Down переходят между ними, Escape закрывает Tooltip. График подстраивается под ширину контейнера.`,demo:(0,o.jsx)(p,{}),code:m},{id:`bar-balance`,title:`Отрицательное значение, ноль и пропуск`,description:`Понедельник: +12 единиц, вторник: −8, среда: 0, четверг: null. Отрицательный столбец идёт от нулевой оси в обратную сторону, ноль остаётся отметкой на оси, null не создаёт столбец. Таблица различает 0 и прочерк. На узком экране прокрутите график вправо, чтобы увидеть остальные дни.`,demo:(0,o.jsx)(_,{}),code:v},{id:`bar-composition`,title:`Свой рисунок столбцов и порядок частей`,description:`Столбцы скруглены, ноль остаётся линией. Подписи кнопок легенды заменены, Tooltip дополнен. Кнопка «Следующие строки» и нижняя пагинация листают одну таблицу; график остаётся полным. ←/→ и Home/End работают как у стандартных столбцов.`,demo:(0,o.jsx)(S,{}),code:C}]};function T(){return(0,o.jsx)(t,{component:`barchart`,doc:w})}export{T as BarChartPage,w as barChartDoc};