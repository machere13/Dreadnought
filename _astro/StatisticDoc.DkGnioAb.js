import{n as e,t}from"./ComponentPage.CXtsTB8d.js";import{t as n}from"./jsx-runtime.BzgyUtJl.js";import{t as r}from"./LineChart.tC-n10Tv.js";function i({value:e,locale:t=`ru-RU`,formatOptions:n,change:r}){if(e==null||!Number.isFinite(e))return{value:null,change:null};let i=new Intl.NumberFormat(t,n).format(e),a=r?.value;return a==null||!Number.isFinite(a)?{value:i,change:null}:{value:i,change:{text:new Intl.NumberFormat(t,{signDisplay:`exceptZero`,...r?.formatOptions}).format(a),direction:a>0?`up`:a<0?`down`:`flat`}}}var a=n(),o={up:`positive`,down:`negative`,flat:`neutral`};function s({value:e,locale:t,formatOptions:n,change:r,label:s,unit:c,emptyText:l=`—`,...u}){let d=i({value:e,locale:t,formatOptions:n,change:r});return(0,a.jsxs)(`dl`,{...u,"data-ui":`statistic`,children:[(0,a.jsx)(`dt`,{"data-slot":`label`,children:s}),(0,a.jsxs)(`dd`,{"data-slot":`value`,children:[(0,a.jsx)(`span`,{"data-slot":`number`,children:d.value??l}),d.value!==null&&c!=null&&c!==!1&&(0,a.jsx)(`span`,{"data-slot":`unit`,children:c})]}),d.change&&(0,a.jsxs)(`dd`,{"data-slot":`change`,"data-direction":d.change.direction,"data-tone":r?.tone??o[d.change.direction],children:[(0,a.jsx)(`span`,{"data-slot":`delta`,children:d.change.text}),r?.label!=null&&r.label!==!1&&(0,a.jsx)(`span`,{"data-slot":`change-label`,children:r.label})]})]})}var c={root:`_root_1sk8b_3`};function l({variant:e=`outlined`,className:t,...n}){return(0,a.jsx)(s,{...n,className:[c.root,t].filter(Boolean).join(` `),"data-variant":e})}var u=[{revenue:45e3,orders:30},{revenue:48e3,orders:32},{revenue:42e3,orders:28},{revenue:54e3,orders:36},{revenue:56e3,orders:39},{revenue:59e3,orders:39},{revenue:61e3,orders:41}],d=[{revenue:39e3,orders:23},{revenue:46e3,orders:27},{revenue:4e4,orders:24},{revenue:49e3,orders:29},{revenue:53e3,orders:30},{revenue:5e4,orders:30},{revenue:55e3,orders:33}],f=`ru-RU`,p={style:`currency`,currency:`RUB`,maximumFractionDigits:0},m={style:`percent`,maximumFractionDigits:1},h=new Intl.NumberFormat(f,{...p,notation:`compact`}).format,g=[`Пн`,`Вт`,`Ср`,`Чт`,`Пт`,`Сб`,`Вс`];function _(e){let t=e.reduce((e,t)=>e+t.revenue,0),n=e.reduce((e,t)=>e+t.orders,0);return{revenue:t,orders:n,average:n?t/n:null}}function v(e,t){return{value:e!==null&&t?(e-t)/t:null,formatOptions:m,label:`к прошлой неделе`}}var y=_(u),b=_(d),x=[{id:`previous`,label:`Прошлая неделя`,data:d.map(({revenue:e},t)=>({x:t+1,y:e}))},{id:`current`,label:`Эта неделя`,data:u.map(({revenue:e},t)=>({x:t+1,y:e}))}];function S(){return(0,a.jsxs)(`div`,{style:{display:`grid`,gap:16,minWidth:0},children:[(0,a.jsxs)(`div`,{role:`group`,"aria-label":`Сводка магазина за неделю`,style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(min(100%, 12rem), 1fr))`,gap:12},children:[(0,a.jsx)(l,{label:`Выручка`,value:y.revenue,locale:f,formatOptions:p,change:v(y.revenue,b.revenue)}),(0,a.jsx)(l,{label:`Заказы`,value:y.orders,locale:f,unit:`шт.`,change:v(y.orders,b.orders)}),(0,a.jsx)(l,{label:`Средний чек`,value:y.average,locale:f,formatOptions:p,change:v(y.average,b.average)})]}),(0,a.jsx)(r,{label:`Выручка по дням`,description:`Сравнение двух недель по одинаковым дням.`,series:x,xDomain:[1,7],yDomain:[0,7e4],xLabel:`День недели`,yLabel:`Выручка`,formatX:e=>g[e-1]??``,formatY:h,zoom:!1})]})}var C=`import { LineChart, Statistic } from '@dreadnought/ui/react';\r
\r
type DailySales = { revenue: number; orders: number };\r
\r
const currentWeek: DailySales[] = [\r
  { revenue: 45000, orders: 30 },\r
  { revenue: 48000, orders: 32 },\r
  { revenue: 42000, orders: 28 },\r
  { revenue: 54000, orders: 36 },\r
  { revenue: 56000, orders: 39 },\r
  { revenue: 59000, orders: 39 },\r
  { revenue: 61000, orders: 41 },\r
];\r
const previousWeek: DailySales[] = [\r
  { revenue: 39000, orders: 23 },\r
  { revenue: 46000, orders: 27 },\r
  { revenue: 40000, orders: 24 },\r
  { revenue: 49000, orders: 29 },\r
  { revenue: 53000, orders: 30 },\r
  { revenue: 50000, orders: 30 },\r
  { revenue: 55000, orders: 33 },\r
];\r
\r
const locale = 'ru-RU';\r
const currency: Intl.NumberFormatOptions = {\r
  style: 'currency',\r
  currency: 'RUB',\r
  maximumFractionDigits: 0,\r
};\r
const percent: Intl.NumberFormatOptions = { style: 'percent', maximumFractionDigits: 1 };\r
const formatRevenue = new Intl.NumberFormat(locale, { ...currency, notation: 'compact' }).format;\r
const dayNames = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];\r
\r
function aggregate(week: DailySales[]) {\r
  const revenue = week.reduce((total, day) => total + day.revenue, 0);\r
  const orders = week.reduce((total, day) => total + day.orders, 0);\r
  return { revenue, orders, average: orders ? revenue / orders : null };\r
}\r
\r
function compare(value: number | null, previous: number | null) {\r
  return {\r
    value: value !== null && previous ? (value - previous) / previous : null,\r
    formatOptions: percent,\r
    label: 'к прошлой неделе',\r
  };\r
}\r
\r
const current = aggregate(currentWeek);\r
const previous = aggregate(previousWeek);\r
const series = [\r
  {\r
    id: 'previous',\r
    label: 'Прошлая неделя',\r
    data: previousWeek.map(({ revenue }, index) => ({ x: index + 1, y: revenue })),\r
  },\r
  {\r
    id: 'current',\r
    label: 'Эта неделя',\r
    data: currentWeek.map(({ revenue }, index) => ({ x: index + 1, y: revenue })),\r
  },\r
];\r
\r
export function StatisticShopDemo() {\r
  return (\r
    <div style={{ display: 'grid', gap: 16, minWidth: 0 }}>\r
      <div\r
        role="group"\r
        aria-label="Сводка магазина за неделю"\r
        style={{\r
          display: 'grid',\r
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 12rem), 1fr))',\r
          gap: 12,\r
        }}\r
      >\r
        <Statistic\r
          label="Выручка"\r
          value={current.revenue}\r
          locale={locale}\r
          formatOptions={currency}\r
          change={compare(current.revenue, previous.revenue)}\r
        />\r
        <Statistic\r
          label="Заказы"\r
          value={current.orders}\r
          locale={locale}\r
          unit="шт."\r
          change={compare(current.orders, previous.orders)}\r
        />\r
        <Statistic\r
          label="Средний чек"\r
          value={current.average}\r
          locale={locale}\r
          formatOptions={currency}\r
          change={compare(current.average, previous.average)}\r
        />\r
      </div>\r
      <LineChart\r
        label="Выручка по дням"\r
        description="Сравнение двух недель по одинаковым дням."\r
        series={series}\r
        xDomain={[1, 7]}\r
        yDomain={[0, 70000]}\r
        xLabel="День недели"\r
        yLabel="Выручка"\r
        formatX={(day) => dayNames[day - 1] ?? ''}\r
        formatY={formatRevenue}\r
        zoom={false}\r
      />\r
    </div>\r
  );\r
}\r
`,w={...e(`statistic`),title:`Statistic`,description:`Показывает числовой показатель и его изменение за период.`,usage:`Используйте Statistic для сводных чисел на дашборде. Несколько показателей можно разместить над графиком, который раскрывает динамику по дням.`,primaryProps:[`label`,`value`,`formatOptions`,`locale`,`unit`,`change`,`emptyText`,`variant`],adapterDescription:`StatisticAdapter связывает название, значение и изменение в нативном списке описаний.`,logicDescription:`getStatisticState форматирует значения через Intl.NumberFormat и определяет направление изменения.`,notes:[`Передавайте числовое значение. Для валюты, единиц и точности используйте formatOptions из Intl.NumberFormat.`,`Для процентов передавайте долю. Например, change.value = 0.125 в формате percent означает +12,5%.`,`Используйте change.tone, когда снижение показателя считается улучшением, например для времени ответа.`,`При отсутствующем значении отображается emptyText. Ноль остаётся числом.`],examples:[{id:`shop`,title:`Выручка и заказы интернет-магазина`,description:`Сводные показатели рассчитаны по данным двух недель. На графике можно сравнить выручку по дням, а над ним видны итоговая выручка, число заказов и средний чек.`,demo:(0,a.jsx)(S,{}),code:C}]};function T(){return(0,a.jsx)(t,{component:`statistic`,doc:w})}export{T as StatisticPage,w as statisticDoc};