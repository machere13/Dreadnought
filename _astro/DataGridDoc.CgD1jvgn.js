import{n as e,t}from"./ComponentPage.Bl6v3xK0.js";import{t as n}from"./jsx-runtime.BzgyUtJl.js";import{t as r}from"./DataGrid.d-gaCDCu.js";var i=n(),a=[{id:1,name:`Анна`,city:`Пермь`},{id:2,name:`Борис`,city:`Казань`},{id:3,name:`Ирина`,city:`Пермь`}];function o(){return(0,i.jsx)(r,{"aria-label":`Участники`,dataSource:a,rowKey:`id`,searchBy:[`name`,`city`],filterBar:{placeholder:`Имя или город`},rowSelection:{},pagination:{pageSize:2},scroll:{x:`100%`},columns:[{key:`name`,title:`Имя`,dataIndex:`name`,sorter:(e,t)=>e.name.localeCompare(t.name)},{key:`city`,title:`Город`,dataIndex:`city`}]})}var s=`import { DataGrid } from '@dreadnought/ui/react';\r
const rows = [\r
  { id: 1, name: 'Анна', city: 'Пермь' },\r
  { id: 2, name: 'Борис', city: 'Казань' },\r
  { id: 3, name: 'Ирина', city: 'Пермь' },\r
];\r
export function DataGridBasicDemo() {\r
  return (\r
    <DataGrid\r
      aria-label="Участники"\r
      dataSource={rows}\r
      rowKey="id"\r
      searchBy={['name', 'city']}\r
      filterBar={{ placeholder: 'Имя или город' }}\r
      rowSelection={{}}\r
      pagination={{ pageSize: 2 }}\r
      scroll={{ x: '100%' }}\r
      columns={[\r
        {\r
          key: 'name',\r
          title: 'Имя',\r
          dataIndex: 'name',\r
          sorter: (a, b) => a.name.localeCompare(b.name),\r
        },\r
        { key: 'city', title: 'Город', dataIndex: 'city' },\r
      ]}\r
    />\r
  );\r
}\r
`,c=[{id:34,buyer:`Иван`,paid:!1},{id:35,buyer:`Иван`,paid:!0},{id:36,buyer:`Мария`,paid:!0}];function l(){return(0,i.jsx)(r,{"aria-label":`Заказы`,dataSource:c,rowKey:`id`,searchBy:[`buyer`],pagination:!1,filters:[{key:`paid`,label:`Статус`,options:[{label:`Оплачен`,value:`true`},{label:`Ожидает`,value:`false`}]}],columns:[{key:`id`,title:`№`,dataIndex:`id`},{key:`buyer`,title:`Клиент`,dataIndex:`buyer`},{key:`paid`,title:`Статус`,render:(e,t)=>t.paid?`Оплачен`:`Ожидает`}]})}var u=`import { DataGrid } from '@dreadnought/ui/react';\r
const orders = [\r
  { id: 34, buyer: 'Иван', paid: false },\r
  { id: 35, buyer: 'Иван', paid: true },\r
  { id: 36, buyer: 'Мария', paid: true },\r
];\r
export function DataGridFiltersDemo() {\r
  return (\r
    <DataGrid\r
      aria-label="Заказы"\r
      dataSource={orders}\r
      rowKey="id"\r
      searchBy={['buyer']}\r
      pagination={false}\r
      filters={[\r
        {\r
          key: 'paid',\r
          label: 'Статус',\r
          options: [\r
            { label: 'Оплачен', value: 'true' },\r
            { label: 'Ожидает', value: 'false' },\r
          ],\r
        },\r
      ]}\r
      columns={[\r
        { key: 'id', title: '№', dataIndex: 'id' },\r
        { key: 'buyer', title: 'Клиент', dataIndex: 'buyer' },\r
        { key: 'paid', title: 'Статус', render: (_, row) => (row.paid ? 'Оплачен' : 'Ожидает') },\r
      ]}\r
    />\r
  );\r
}\r
`,d={...e(`datagrid`),title:`DataGrid`,description:`Таблица с поиском, фильтрами и выбором строк.`,usage:`Подходит для справочника с общей строкой поиска. Для таблицы без панели используйте Table.`,adapterDescription:`useDataGrid возвращает строки, свойства FilterBar и параметры пагинации. В DataGridAdapter можно заменить панель и таблицу через renderFilters и renderTable.`,notes:[`Поиск проверяет только поля из searchBy. Фильтры и текст применяются вместе. При смене условий панель запрашивает первую страницу.`,`Для серверного поиска задайте processing="manual", передайте filterBar.onValueChange и pagination.total либо pagination={false}. Загрузкой управляет приложение.`,`Для выбора строк задайте постоянный rowKey. Сортировку и выделение настраивайте так же, как в Table.`],primaryProps:[`searchBy`,`filters`,`filterBar`,`actions`,`pagination`],examples:[{id:`basic`,title:`Поиск участников`,description:`Введите «пермь», выберите имя в заголовке для сортировки. Выделите строку и очистите поиск.`,demo:(0,i.jsx)(o,{}),code:s},{id:`filters`,title:`Заказы по статусу`,description:`Выберите «Оплачен» и введите «Иван». Останется только заказ №35.`,demo:(0,i.jsx)(l,{}),code:u}]};function f(){return(0,i.jsx)(t,{component:`datagrid`,doc:d})}export{f as DataGridPage};