import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.BAf5U5Ar.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{r as a,t as o}from"./FilterBar.CygNGWWJ.js";import{t as s}from"./Table.C_x5tq-3.js";import{t as c}from"./List.G9xbhOgg.js";var l=e(t(),1),u=i(),d=[{id:101,customer:`Анна`,status:`paid`,city:`Москва`},{id:102,customer:`Марк`,status:`new`,city:`Пермь`},{id:103,customer:`Анна`,status:`new`,city:`Москва`}],f=[{value:`paid`,label:`Оплачен`},{value:`new`,label:`Новый`}];function p(){let[e,t]=(0,l.useState)({query:``,filters:{}}),n=a(d,e,{getSearchText:e=>e.customer,filters:{status:e=>e.status,city:e=>e.city}});return(0,u.jsxs)(`div`,{style:{display:`grid`,gap:16,gridTemplateColumns:`minmax(0, 1fr)`},children:[(0,u.jsx)(o,{searchLabel:`Имя клиента`,value:e,onValueChange:t,filters:[{key:`status`,label:`Статус`,options:f},{key:`city`,label:`Город`,options:[`Москва`,`Пермь`].map(e=>({value:e,label:e}))}]}),(0,u.jsxs)(`span`,{role:`status`,children:[`Заказов: `,n.length]}),(0,u.jsx)(s,{"aria-label":`Заказы`,bordered:!0,size:`small`,rowKey:`id`,dataSource:n,pagination:!1,scroll:{x:`100%`},locale:{emptyText:`Заказов не найдено`},columns:[{key:`id`,title:`№`,dataIndex:`id`},{key:`customer`,title:`Клиент`,dataIndex:`customer`},{key:`city`,title:`Город`,dataIndex:`city`},{key:`status`,title:`Статус`,render:(e,t)=>f.find(e=>e.value===t.status)?.label}]})]})}var m=`import { useState } from 'react';\r
import { getFilterBarItems } from '@dreadnought/core';\r
import { FilterBar, Table, type FilterBarValue } from '@dreadnought/ui/react';\r
\r
const orders = [\r
  { id: 101, customer: 'Анна', status: 'paid', city: 'Москва' },\r
  { id: 102, customer: 'Марк', status: 'new', city: 'Пермь' },\r
  { id: 103, customer: 'Анна', status: 'new', city: 'Москва' },\r
];\r
const statuses = [\r
  { value: 'paid', label: 'Оплачен' },\r
  { value: 'new', label: 'Новый' },\r
];\r
\r
export function FilterBarTableDemo() {\r
  const [value, setValue] = useState<FilterBarValue>({ query: '', filters: {} });\r
  const rows = getFilterBarItems(orders, value, {\r
    getSearchText: (order) => order.customer,\r
    filters: { status: (order) => order.status, city: (order) => order.city },\r
  });\r
  return (\r
    <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'minmax(0, 1fr)' }}>\r
      <FilterBar\r
        searchLabel="Имя клиента"\r
        value={value}\r
        onValueChange={setValue}\r
        filters={[\r
          { key: 'status', label: 'Статус', options: statuses },\r
          {\r
            key: 'city',\r
            label: 'Город',\r
            options: ['Москва', 'Пермь'].map((city) => ({ value: city, label: city })),\r
          },\r
        ]}\r
      />\r
      <span role="status">Заказов: {rows.length}</span>\r
      <Table\r
        aria-label="Заказы"\r
        bordered\r
        size="small"\r
        rowKey="id"\r
        dataSource={rows}\r
        pagination={false}\r
        scroll={{ x: '100%' }}\r
        locale={{ emptyText: 'Заказов не найдено' }}\r
        columns={[\r
          { key: 'id', title: '№', dataIndex: 'id' },\r
          { key: 'customer', title: 'Клиент', dataIndex: 'customer' },\r
          { key: 'city', title: 'Город', dataIndex: 'city' },\r
          {\r
            key: 'status',\r
            title: 'Статус',\r
            render: (_, order) => statuses.find((item) => item.value === order.status)?.label,\r
          },\r
        ]}\r
      />\r
    </div>\r
  );\r
}\r
`,h=[{name:`Макет.fig`,kind:`Дизайн`},{name:`Макет.pdf`,kind:`Документы`},{name:`Отчёт.pdf`,kind:`Документы`}];function g(){let[e,t]=(0,l.useState)({query:``,filters:{kind:`Документы`}}),n=a(h,e,{getSearchText:e=>e.name,filters:{kind:e=>e.kind}});return(0,u.jsxs)(`div`,{style:{display:`grid`,gap:16,gridTemplateColumns:`minmax(0, 1fr)`},children:[(0,u.jsx)(o,{value:e,onValueChange:t,searchLabel:`Имя файла`,filters:[{key:`kind`,label:`Тип`,options:[`Дизайн`,`Документы`].map(e=>({value:e,label:e}))}]}),(0,u.jsx)(c,{"aria-label":`Файлы`,items:n,bordered:!0,getKey:e=>e.name,renderItem:e=>e.name,renderDescription:e=>e.kind,emptyContent:`Нет подходящих файлов`})]})}var _=`import { useState } from 'react';\r
import { getFilterBarItems } from '@dreadnought/core';\r
import { FilterBar, List, type FilterBarValue } from '@dreadnought/ui/react';\r
\r
const files = [\r
  { name: 'Макет.fig', kind: 'Дизайн' },\r
  { name: 'Макет.pdf', kind: 'Документы' },\r
  { name: 'Отчёт.pdf', kind: 'Документы' },\r
];\r
\r
export function FilterBarListDemo() {\r
  const [value, setValue] = useState<FilterBarValue>({ query: '', filters: { kind: 'Документы' } });\r
  const visible = getFilterBarItems(files, value, {\r
    getSearchText: (file) => file.name,\r
    filters: { kind: (file) => file.kind },\r
  });\r
  return (\r
    <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'minmax(0, 1fr)' }}>\r
      <FilterBar\r
        value={value}\r
        onValueChange={setValue}\r
        searchLabel="Имя файла"\r
        filters={[\r
          {\r
            key: 'kind',\r
            label: 'Тип',\r
            options: ['Дизайн', 'Документы'].map((kind) => ({ value: kind, label: kind })),\r
          },\r
        ]}\r
      />\r
      <List\r
        aria-label="Файлы"\r
        items={visible}\r
        bordered\r
        getKey={(file) => file.name}\r
        renderItem={(file) => file.name}\r
        renderDescription={(file) => file.kind}\r
        emptyContent="Нет подходящих файлов"\r
      />\r
    </div>\r
  );\r
}\r
`,v={...n(`filterbar`),title:`FilterBar`,description:`Поиск и фильтры над таблицей или списком. Каждое условие можно снять отдельно.`,usage:`Используйте панель, когда нужно сузить список сразу по нескольким признакам. Для одного текстового запроса достаточно Input с type="search".`,primaryProps:[`filters`,`value`,`onValueChange`,`searchLabel`,`defaultValue`],adapterDescription:`FilterBarAdapter собирает панель из полей и кнопок. Для собственной разметки используйте useFilterBar из @dreadnought/react/logic.`,notes:[`В value.query хранится текст поиска, в value.filters — выбранные значения по ключам. Сброс очищает оба поля, включая начальные условия.`,`Для локальных данных передайте getFilterBarItems функцию getSearchText и по одной функции на ключ фильтра. Запись должна подходить под все условия.`,`Для серверного поиска передавайте value в запрос и возвращайте пагинацию на первую страницу при смене условий.`],examples:[{id:`table`,title:`Заказы в таблице`,description:`Введите «Анна» и выберите статус «Оплачен». Останется заказ №101. Добавьте город «Пермь», чтобы увидеть пустую таблицу. Снимите только город и проверьте, что имя и статус сохранились.`,demo:(0,u.jsx)(p,{}),code:m},{id:`list`,title:`Файлы в списке`,description:`Сначала видны только документы. Введите «макет» и снимите фильтр типа. Появятся оба файла с этим именем. Нажмите «Сбросить», чтобы вернуть весь список.`,demo:(0,u.jsx)(g,{}),code:_}]};function y(){return(0,u.jsx)(r,{component:`filterbar`,doc:v})}export{y as FilterBarPage};