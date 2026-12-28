import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.BAf5U5Ar.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{t as a}from"./Button.CgnZ9k1z.js";import{t as o}from"./Input.sRCprvWo.js";import{t as s}from"./Table.C_x5tq-3.js";var c=i();function l(){return(0,c.jsx)(s,{"aria-label":`Пример таблицы`,rowKey:`id`,dataSource:[{id:1,name:`Борис`,role:`Разработчик`},{id:2,name:`Анна`,role:`Дизайнер`}],columns:[{key:`name`,title:`Имя`,dataIndex:`name`,sorter:(e,t)=>e.name.localeCompare(t.name,`ru`)},{key:`role`,title:`Роль`,dataIndex:`role`}],pagination:!1,bordered:!0})}var u=`import { Table } from '@dreadnought/ui/react';\r
\r
export function TableBasicDemo() {\r
  return (\r
    <Table\r
      aria-label="Пример таблицы"\r
      rowKey="id"\r
      dataSource={[\r
        { id: 1, name: 'Борис', role: 'Разработчик' },\r
        { id: 2, name: 'Анна', role: 'Дизайнер' },\r
      ]}\r
      columns={[\r
        {\r
          key: 'name',\r
          title: 'Имя',\r
          dataIndex: 'name',\r
          sorter: (a, b) => a.name.localeCompare(b.name, 'ru'),\r
        },\r
        { key: 'role', title: 'Роль', dataIndex: 'role' },\r
      ]}\r
      pagination={false}\r
      bordered\r
    />\r
  );\r
}\r
`,d=e(t(),1),f=[{key:1,name:`Анна`,city:`Москва`,team:`Платформа`,role:`Дизайнер`},{key:2,name:`Марк`,city:`Казань`,team:`Продукт`,role:`Редактор`},{key:3,name:`Нина`,city:`Москва`,team:`Продукт`,role:`Аналитик`}];function p(){let[e,t]=(0,d.useState)([1]);return(0,c.jsxs)(`div`,{children:[(0,c.jsx)(s,{"aria-label":`Выбор участников`,bordered:!0,pagination:!1,size:`small`,scroll:{x:420},dataSource:f,columns:[{key:`name`,title:`Участник`,dataIndex:`name`,fixed:`left`,width:100},{key:`city`,title:`Город`,dataIndex:`city`,width:100},{key:`team`,title:`Команда`,dataIndex:`team`,width:120},{key:`role`,title:`Роль`,dataIndex:`role`,width:100}],rowSelection:{selectedRowKeys:e,onChange:t}}),(0,c.jsxs)(`p`,{role:`status`,children:[`Выбраны:`,` `,f.filter(t=>e.includes(t.key)).map(e=>e.name).join(`, `)||`никого`]})]})}var m=`import { useState } from 'react';\r
import { Table } from '@dreadnought/ui/react';\r
\r
const people = [\r
  { key: 1, name: 'Анна', city: 'Москва', team: 'Платформа', role: 'Дизайнер' },\r
  { key: 2, name: 'Марк', city: 'Казань', team: 'Продукт', role: 'Редактор' },\r
  { key: 3, name: 'Нина', city: 'Москва', team: 'Продукт', role: 'Аналитик' },\r
];\r
\r
export function TableSelectionDemo() {\r
  const [selected, setSelected] = useState<(string | number)[]>([1]);\r
  return (\r
    <div>\r
      <Table\r
        aria-label="Выбор участников"\r
        bordered\r
        pagination={false}\r
        size="small"\r
        scroll={{ x: 420 }}\r
        dataSource={people}\r
        columns={[\r
          { key: 'name', title: 'Участник', dataIndex: 'name', fixed: 'left', width: 100 },\r
          { key: 'city', title: 'Город', dataIndex: 'city', width: 100 },\r
          { key: 'team', title: 'Команда', dataIndex: 'team', width: 120 },\r
          { key: 'role', title: 'Роль', dataIndex: 'role', width: 100 },\r
        ]}\r
        rowSelection={{ selectedRowKeys: selected, onChange: setSelected }}\r
      />\r
      <p role="status">\r
        Выбраны:{' '}\r
        {people\r
          .filter((person) => selected.includes(person.key))\r
          .map((person) => person.name)\r
          .join(', ') || 'никого'}\r
      </p>\r
    </div>\r
  );\r
}\r
`,h=[{key:1,name:`Анна`,city:`Москва`,age:29},{key:2,name:`Марк`,city:`Казань`,age:32},{key:3,name:`Нина`,city:`Москва`,age:25},{key:4,name:`Лев`,city:`Санкт-Петербург`,age:27}],g=[{key:`name`,title:`Участник`,dataIndex:`name`},{key:`city`,title:`Город`,dataIndex:`city`,filterSearch:!0,filters:[`Москва`,`Казань`,`Санкт-Петербург`].map(e=>({text:e,value:e})),onFilter:(e,t)=>t.city===e},{key:`age`,title:`Возраст`,dataIndex:`age`,onFilter:(e,t)=>t.age>=Number(e),filterDropdown:({selectedKeys:e,setSelectedKeys:t,confirm:n,clearFilters:r})=>(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(o,{type:`number`,"aria-label":`Минимальный возраст`,min:0,value:String(e[0]??``),onChange:e=>t(e.target.value?[e.target.value]:[]),onKeyDown:e=>{e.key===`Enter`&&!e.nativeEvent.isComposing&&n()}}),(0,c.jsxs)(`div`,{style:{display:`flex`,gap:`var(--dreadnought-spacing-x1)`},children:[(0,c.jsx)(a,{size:`compact`,variant:`secondary`,onClick:()=>r(),children:`Сбросить`}),(0,c.jsx)(a,{size:`compact`,onClick:()=>n(),children:`Применить`})]})]})}];function _(){return(0,c.jsx)(`div`,{children:(0,c.jsx)(s,{"aria-label":`Расширенные фильтры`,bordered:!0,size:`small`,columns:g,dataSource:h,pagination:!1})})}var v=`import { Button, Input, Table } from '@dreadnought/ui/react';\r
import type { TableColumn } from '@dreadnought/ui/react';\r
\r
const people = [\r
  { key: 1, name: 'Анна', city: 'Москва', age: 29 },\r
  { key: 2, name: 'Марк', city: 'Казань', age: 32 },\r
  { key: 3, name: 'Нина', city: 'Москва', age: 25 },\r
  { key: 4, name: 'Лев', city: 'Санкт-Петербург', age: 27 },\r
];\r
const columns: TableColumn<(typeof people)[number]>[] = [\r
  { key: 'name', title: 'Участник', dataIndex: 'name' },\r
  {\r
    key: 'city',\r
    title: 'Город',\r
    dataIndex: 'city',\r
    filterSearch: true,\r
    filters: ['Москва', 'Казань', 'Санкт-Петербург'].map((city) => ({ text: city, value: city })),\r
    onFilter: (value, row) => row.city === value,\r
  },\r
  {\r
    key: 'age',\r
    title: 'Возраст',\r
    dataIndex: 'age',\r
    onFilter: (value, row) => row.age >= Number(value),\r
    filterDropdown: ({ selectedKeys, setSelectedKeys, confirm, clearFilters }) => (\r
      <>\r
        <Input\r
          type="number"\r
          aria-label="Минимальный возраст"\r
          min={0}\r
          value={String(selectedKeys[0] ?? '')}\r
          onChange={(event) => setSelectedKeys(event.target.value ? [event.target.value] : [])}\r
          onKeyDown={(event) => {\r
            if (event.key === 'Enter' && !event.nativeEvent.isComposing) confirm();\r
          }}\r
        />\r
        <div style={{ display: 'flex', gap: 'var(--dreadnought-spacing-x1)' }}>\r
          <Button size="compact" variant="secondary" onClick={() => clearFilters()}>\r
            Сбросить\r
          </Button>\r
          <Button size="compact" onClick={() => confirm()}>\r
            Применить\r
          </Button>\r
        </div>\r
      </>\r
    ),\r
  },\r
];\r
\r
export function TableFiltersDemo() {\r
  return (\r
    <div>\r
      <Table\r
        aria-label="Расширенные фильтры"\r
        bordered\r
        size="small"\r
        columns={columns}\r
        dataSource={people}\r
        pagination={false}\r
      />\r
    </div>\r
  );\r
}\r
`;function y(){return(0,c.jsx)(s,{"aria-label":`Множественная сортировка`,bordered:!0,pagination:!1,dataSource:[{key:1,team:`Разработка`,name:`Марк`},{key:2,team:`Дизайн`,name:`Нина`},{key:3,team:`Разработка`,name:`Анна`},{key:4,team:`Дизайн`,name:`Лев`}],columns:[{key:`team`,title:`Команда`,dataIndex:`team`,sorter:{compare:(e,t)=>e.team.localeCompare(t.team,`ru`),multiple:2}},{key:`name`,title:`Участник`,dataIndex:`name`,sorter:{compare:(e,t)=>e.name.localeCompare(t.name,`ru`),multiple:1}}]})}var b=`import { Table } from '@dreadnought/ui/react';\r
\r
export function TableSortDemo() {\r
  return (\r
    <Table\r
      aria-label="Множественная сортировка"\r
      bordered\r
      pagination={false}\r
      dataSource={[\r
        { key: 1, team: 'Разработка', name: 'Марк' },\r
        { key: 2, team: 'Дизайн', name: 'Нина' },\r
        { key: 3, team: 'Разработка', name: 'Анна' },\r
        { key: 4, team: 'Дизайн', name: 'Лев' },\r
      ]}\r
      columns={[\r
        {\r
          key: 'team',\r
          title: 'Команда',\r
          dataIndex: 'team',\r
          sorter: { compare: (a, b) => a.team.localeCompare(b.team, 'ru'), multiple: 2 },\r
        },\r
        {\r
          key: 'name',\r
          title: 'Участник',\r
          dataIndex: 'name',\r
          sorter: { compare: (a, b) => a.name.localeCompare(b.name, 'ru'), multiple: 1 },\r
        },\r
      ]}\r
    />\r
  );\r
}\r
`;function x(){return(0,c.jsx)(s,{"aria-label":`Итоги страницы`,bordered:!0,pagination:{pageSize:2},dataSource:[{key:1,item:`Дизайн`,amount:120},{key:2,item:`Разработка`,amount:240},{key:3,item:`Тестирование`,amount:80}],columns:[{key:`item`,title:`Работа`,dataIndex:`item`},{key:`amount`,title:`Часы`,dataIndex:`amount`,align:`right`,sorter:(e,t)=>e.amount-t.amount}],summary:e=>(0,c.jsxs)(s.Row,{children:[(0,c.jsx)(s.HeaderCell,{scope:`row`,children:`Итого на странице`}),(0,c.jsx)(s.Cell,{style:{textAlign:`right`},children:e.reduce((e,t)=>e+t.amount,0)})]})})}var S=`import { Table } from '@dreadnought/ui/react';\r
\r
export function TableSummaryDemo() {\r
  return (\r
    <Table\r
      aria-label="Итоги страницы"\r
      bordered\r
      pagination={{ pageSize: 2 }}\r
      dataSource={[\r
        { key: 1, item: 'Дизайн', amount: 120 },\r
        { key: 2, item: 'Разработка', amount: 240 },\r
        { key: 3, item: 'Тестирование', amount: 80 },\r
      ]}\r
      columns={[\r
        { key: 'item', title: 'Работа', dataIndex: 'item' },\r
        {\r
          key: 'amount',\r
          title: 'Часы',\r
          dataIndex: 'amount',\r
          align: 'right',\r
          sorter: (a, b) => a.amount - b.amount,\r
        },\r
      ]}\r
      summary={(rows) => (\r
        <Table.Row>\r
          <Table.HeaderCell scope="row">Итого на странице</Table.HeaderCell>\r
          <Table.Cell style={{ textAlign: 'right' }}>\r
            {rows.reduce((sum, row) => sum + row.amount, 0)}\r
          </Table.Cell>\r
        </Table.Row>\r
      )}\r
    />\r
  );\r
}\r
`;function C(){return(0,c.jsx)(s,{"aria-label":`Раскрываемые строки`,bordered:!0,rowKey:`id`,pagination:!1,dataSource:[{id:1,name:`Анна`,city:`Москва`},{id:2,name:`Марк`,city:`Казань`}],columns:[{key:`name`,title:`Участник`,dataIndex:`name`}],expandable:{defaultExpandedRowKeys:[1],expandedRowRender:e=>(0,c.jsxs)(`p`,{children:[`Город: `,e.city]})}})}var w=`import { Table } from '@dreadnought/ui/react';\r
\r
export function TableExpandDemo() {\r
  return (\r
    <Table\r
      aria-label="Раскрываемые строки"\r
      bordered\r
      rowKey="id"\r
      pagination={false}\r
      dataSource={[\r
        { id: 1, name: 'Анна', city: 'Москва' },\r
        { id: 2, name: 'Марк', city: 'Казань' },\r
      ]}\r
      columns={[{ key: 'name', title: 'Участник', dataIndex: 'name' }]}\r
      expandable={{\r
        defaultExpandedRowKeys: [1],\r
        expandedRowRender: (record) => <p>Город: {record.city}</p>,\r
      }}\r
    />\r
  );\r
}\r
`,T=Array.from({length:12},(e,t)=>({key:t+1,name:`Участник ${t+1}`,email:`participant.${t+1}.long.address@example.com`,city:t%2?`Казань`:`Москва`}));function E(){let[e,t]=(0,d.useState)(!1);return(0,c.jsxs)(`div`,{style:{display:`grid`,gap:16,minWidth:0},children:[(0,c.jsx)(`div`,{children:(0,c.jsx)(a,{variant:`secondary`,size:`compact`,onClick:()=>t(!e),children:e?`Показать город`:`Скрыть город`})}),(0,c.jsx)(s,{"aria-label":`Многоуровневая шапка`,bordered:!0,sticky:!0,scroll:{x:700,y:240},pagination:!1,dataSource:T,columns:[{key:`name`,title:`Участник`,dataIndex:`name`,width:160,fixed:`left`},{key:`contacts`,title:`Контакты`,children:[{key:`email`,title:`Почта`,dataIndex:`email`,width:260,ellipsis:!0},{key:`address`,title:`Адрес`,children:[{key:`city`,title:`Город`,dataIndex:`city`,width:180,align:`center`,hidden:e}]}]}]})]})}var D=`import { useState } from 'react';\r
import { Button, Table } from '@dreadnought/ui/react';\r
\r
const people = Array.from({ length: 12 }, (_, index) => ({\r
  key: index + 1,\r
  name: \`Участник \${index + 1}\`,\r
  email: \`participant.\${index + 1}.long.address@example.com\`,\r
  city: index % 2 ? 'Казань' : 'Москва',\r
}));\r
\r
export function TableLayoutDemo() {\r
  const [hideCity, setHideCity] = useState(false);\r
  return (\r
    <div style={{ display: 'grid', gap: 16, minWidth: 0 }}>\r
      <div>\r
        <Button variant="secondary" size="compact" onClick={() => setHideCity(!hideCity)}>\r
          {hideCity ? 'Показать город' : 'Скрыть город'}\r
        </Button>\r
      </div>\r
      <Table\r
        aria-label="Многоуровневая шапка"\r
        bordered\r
        sticky\r
        scroll={{ x: 700, y: 240 }}\r
        pagination={false}\r
        dataSource={people}\r
        columns={[\r
          { key: 'name', title: 'Участник', dataIndex: 'name', width: 160, fixed: 'left' },\r
          {\r
            key: 'contacts',\r
            title: 'Контакты',\r
            children: [\r
              { key: 'email', title: 'Почта', dataIndex: 'email', width: 260, ellipsis: true },\r
              {\r
                key: 'address',\r
                title: 'Адрес',\r
                children: [\r
                  {\r
                    key: 'city',\r
                    title: 'Город',\r
                    dataIndex: 'city',\r
                    width: 180,\r
                    align: 'center',\r
                    hidden: hideCity,\r
                  },\r
                ],\r
              },\r
            ],\r
          },\r
        ]}\r
      />\r
    </div>\r
  );\r
}\r
`;function O(){return(0,c.jsx)(s,{"aria-label":`Объединённые ячейки`,rowKey:`id`,pagination:!1,bordered:!0,dataSource:[{id:1,team:`Дизайн`,name:`Анна`},{id:2,team:`Дизайн`,name:`Нина`},{id:3,team:`Разработка`,name:`Марк`}],onRow:e=>({title:`Участник: ${e.name}`}),columns:[{key:`team`,title:`Команда`,dataIndex:`team`,onCell:(e,t)=>({rowSpan:t===0?2:t===1?0:1})},{key:`name`,title:`Участник`,dataIndex:`name`,onHeaderCell:()=>({title:`Имя участника`})}]})}var k=`import { Table } from '@dreadnought/ui/react';\r
\r
type Member = { id: number; team: string; name: string };\r
\r
export function TableSpanDemo() {\r
  return (\r
    <Table<Member>\r
      aria-label="Объединённые ячейки"\r
      rowKey="id"\r
      pagination={false}\r
      bordered\r
      dataSource={[\r
        { id: 1, team: 'Дизайн', name: 'Анна' },\r
        { id: 2, team: 'Дизайн', name: 'Нина' },\r
        { id: 3, team: 'Разработка', name: 'Марк' },\r
      ]}\r
      onRow={(record) => ({ title: \`Участник: \${record.name}\` })}\r
      columns={[\r
        {\r
          key: 'team',\r
          title: 'Команда',\r
          dataIndex: 'team',\r
          onCell: (_record, index) => ({ rowSpan: index === 0 ? 2 : index === 1 ? 0 : 1 }),\r
        },\r
        {\r
          key: 'name',\r
          title: 'Участник',\r
          dataIndex: 'name',\r
          onHeaderCell: () => ({ title: 'Имя участника' }),\r
        },\r
      ]}\r
    />\r
  );\r
}\r
`,A=Array.from({length:12},(e,t)=>({key:t+1,name:`Участник ${t+1}`})),j=[{key:`name`,title:`Участник`,dataIndex:`name`,sorter:!0}];function M(){let[e,t]=(0,d.useState)({current:1,order:null}),[n,r]=(0,d.useState)({current:1,rows:A.slice(0,3)}),[i,a]=(0,d.useState)(!1);return(0,d.useEffect)(()=>{let t=setTimeout(()=>{let t=e.order?[...A].sort((t,n)=>t.name.localeCompare(n.name,`ru`,{numeric:!0})*(e.order===`ascend`?1:-1)):A;r({current:e.current,rows:t.slice((e.current-1)*3,e.current*3)}),a(!1)},700);return()=>clearTimeout(t)},[e]),(0,c.jsx)(`div`,{children:(0,c.jsx)(s,{"aria-label":`Серверная таблица`,processing:`manual`,loading:i,bordered:!0,columns:j,dataSource:n.rows,pagination:{current:n.current,pageSize:3,total:A.length},onChange:(e,n,r)=>{a(!0),t({current:e.current,order:r.order})}})})}var N=`import { useEffect, useState } from 'react';\r
import { Table } from '@dreadnought/ui/react';\r
import type { TableColumn } from '@dreadnought/ui/react';\r
\r
const records = Array.from({ length: 12 }, (_, index) => ({\r
  key: index + 1,\r
  name: \`Участник \${index + 1}\`,\r
}));\r
const columns: TableColumn<(typeof records)[number]>[] = [\r
  { key: 'name', title: 'Участник', dataIndex: 'name', sorter: true },\r
];\r
\r
export function TableManualDemo() {\r
  const [request, setRequest] = useState({\r
    current: 1,\r
    order: null as 'ascend' | 'descend' | null,\r
  });\r
  const [response, setResponse] = useState({ current: 1, rows: records.slice(0, 3) });\r
  const [loading, setLoading] = useState(false);\r
  useEffect(() => {\r
    const timer = setTimeout(() => {\r
      const sorted = request.order\r
        ? [...records].sort(\r
            (a, b) =>\r
              a.name.localeCompare(b.name, 'ru', { numeric: true }) *\r
              (request.order === 'ascend' ? 1 : -1),\r
          )\r
        : records;\r
      setResponse({\r
        current: request.current,\r
        rows: sorted.slice((request.current - 1) * 3, request.current * 3),\r
      });\r
      setLoading(false);\r
    }, 700);\r
    return () => clearTimeout(timer);\r
  }, [request]);\r
  return (\r
    <div>\r
      <Table\r
        aria-label="Серверная таблица"\r
        processing="manual"\r
        loading={loading}\r
        bordered\r
        columns={columns}\r
        dataSource={response.rows}\r
        pagination={{ current: response.current, pageSize: 3, total: records.length }}\r
        onChange={(page, _filters, sorter) => {\r
          setLoading(true);\r
          setRequest({ current: page.current, order: sorter.order });\r
        }}\r
      />\r
    </div>\r
  );\r
}\r
`,P={...n(`table`),title:`Table`,usage:`Для сравнения записей по одинаковым полям, сортировки и выбора строк. Для свободного содержимого без колонок используйте Card.`,primaryProps:[`dataSource`,`columns`,`rowKey`,`pagination`,`rowSelection`,`onChange`,`loading`,`scroll`,`sticky`],description:`Таблица данных с сортировкой, фильтрацией, выбором и деталями строк.`,adapterDescription:`Адаптер сохраняет семантику и поведение таблицы без оформления.`,logicDescription:`Ядро рассчитывает шапку, сортирует и фильтрует строки независимо от фреймворка.`,notes:[`Для выбора и раскрытия строк нужен уникальный rowKey или record.key.`,`Обработчики строк и ячеек получают индекс текущей страницы и возвращают нативные свойства.`,`Для закреплённых колонок задавайте width; ручные объединения ячеек не должны пересекать закреплённые области.`],examples:[{id:`basic`,title:`Таблица и простая сортировка`,description:`Две строки и две колонки. Нажмите «Имя», чтобы отсортировать участников; повторные нажатия меняют направление и сбрасывают сортировку. Данные обрабатываются локально, пагинация отключена.`,demo:(0,c.jsx)(l,{}),code:u},{id:`selection`,title:`Выбор строк`,description:`Анна уже выбрана. Отметьте других участников или нажмите чекбокс в шапке. Наведите на выбранную и обычную строки: их состояния различаются. На узком экране колонка «Участник» остаётся закреплённой при прокрутке.`,demo:(0,c.jsx)(p,{}),code:m},{id:`filters`,title:`Фильтры`,description:`Откройте фильтр «Город», выберите Москву и подтвердите выбор. В фильтре «Возраст» введите 30 и нажмите «Применить»: останется Марк. Ввод и выбор не применяют фильтр до подтверждения; «Сбросить» очищает его.`,demo:(0,c.jsx)(_,{}),code:v},{id:`sort`,title:`Сортировка по нескольким колонкам`,description:`Нажмите «Команда», затем «Участник»: сначала строки группируются по команде, затем сортируются по имени. Приоритет задаёт multiple: большее число важнее. Третье нажатие сбрасывает сортировку только этой колонки.`,demo:(0,c.jsx)(y,{}),code:b},{id:`summary`,title:`Пагинация и итог страницы`,description:`На странице две записи. Перейдите на следующую: итог изменится с 360 до 80 часов. summary получает только строки текущей страницы; без пагинации — все подходящие строки.`,demo:(0,c.jsx)(x,{}),code:S},{id:`expand`,title:`Детали строки`,description:`У Анны уже раскрыт город. Закройте её детали или откройте строку Марка кнопкой в первой колонке. Ключ строки связывает раскрытие с записью.`,demo:(0,c.jsx)(C,{}),code:w},{id:`layout`,title:`Группы колонок и закрепление`,description:`Прокрутите таблицу вниз: шапка останется видимой. На узком экране прокрутите вправо: колонка «Участник» останется слева. Кнопка скрывает город и перестраивает группы шапки; наведите на сокращённую почту, чтобы прочитать её полностью.`,demo:(0,c.jsx)(E,{}),code:D},{id:`span`,title:`Объединение ячеек`,description:`Первые два участника относятся к дизайну — их команда отображается одной ячейкой. rowSpan: 2 объединяет строки, rowSpan: 0 скрывает повтор. При изменении порядка данных эти значения нужно пересчитать.`,demo:(0,c.jsx)(O,{}),code:k},{id:`manual`,title:`Серверная пагинация и загрузка`,description:`Измените страницу или сортировку: после имитации запроса в 700 мс появятся новые строки. processing="manual" не обрабатывает страницу повторно. Настоящие запросы, ошибки и отмену устаревших ответов реализует приложение.`,demo:(0,c.jsx)(M,{}),code:N}]};function F(){return(0,c.jsx)(r,{component:`table`,doc:P})}export{F as TablePage,P as tableDoc};