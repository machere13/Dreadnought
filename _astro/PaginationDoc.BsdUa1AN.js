import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.DY2cLGcz.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{t as a}from"./Pagination.DYqv4zws.js";import{t as o}from"./Table.CblKc_qk.js";var s=e(t(),1),c=i(),l=Array.from({length:120},(e,t)=>`Запись ${t+1}`);function u(){let[e,t]=(0,s.useState)(1),[n,r]=(0,s.useState)(5),i=(e-1)*n;return(0,c.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,c.jsx)(`ol`,{"aria-label":`Записи текущей страницы`,start:i+1,children:l.slice(i,i+n).map(e=>(0,c.jsx)(`li`,{children:e},e))}),(0,c.jsx)(a,{total:l.length,current:e,pageSize:n,showSizeChanger:!0,pageSizeOptions:[5,10,20],showQuickJumper:!0,showTotal:!0,onChange:(e,n)=>{t(e),r(n)}})]})}var d=`import { useState } from 'react';\r
import { Pagination } from '@dreadnought/ui/react';\r
\r
const records = Array.from({ length: 120 }, (_, index) => \`Запись \${index + 1}\`);\r
\r
export function PaginationListDemo() {\r
  const [current, setCurrent] = useState(1);\r
  const [pageSize, setPageSize] = useState(5);\r
  const offset = (current - 1) * pageSize;\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <ol aria-label="Записи текущей страницы" start={offset + 1}>\r
        {records.slice(offset, offset + pageSize).map((record) => (\r
          <li key={record}>{record}</li>\r
        ))}\r
      </ol>\r
      <Pagination\r
        total={records.length}\r
        current={current}\r
        pageSize={pageSize}\r
        showSizeChanger\r
        pageSizeOptions={[5, 10, 20]}\r
        showQuickJumper\r
        showTotal\r
        onChange={(page, size) => {\r
          setCurrent(page);\r
          setPageSize(size);\r
        }}\r
      />\r
    </div>\r
  );\r
}\r
`,f=Array.from({length:12},(e,t)=>`Запись ${t+1}`),p=5;function m(){let[e,t]=(0,s.useState)(1),n=(e-1)*p;return(0,c.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,c.jsx)(`ol`,{"aria-label":`Записи простого режима`,start:n+1,children:f.slice(n,n+p).map(e=>(0,c.jsx)(`li`,{children:e},e))}),(0,c.jsx)(a,{simple:!0,total:f.length,current:e,pageSize:p,onChange:t})]})}var h=`import { useState } from 'react';\r
import { Pagination } from '@dreadnought/ui/react';\r
\r
const records = Array.from({ length: 12 }, (_, index) => \`Запись \${index + 1}\`);\r
const pageSize = 5;\r
\r
export function PaginationSimpleDemo() {\r
  const [current, setCurrent] = useState(1);\r
  const offset = (current - 1) * pageSize;\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <ol aria-label="Записи простого режима" start={offset + 1}>\r
        {records.slice(offset, offset + pageSize).map((record) => (\r
          <li key={record}>{record}</li>\r
        ))}\r
      </ol>\r
      <Pagination\r
        simple\r
        total={records.length}\r
        current={current}\r
        pageSize={pageSize}\r
        onChange={setCurrent}\r
      />\r
    </div>\r
  );\r
}\r
`,g=Array.from({length:12},(e,t)=>({key:t,name:`Запись ${t+1}`}));function _(){return(0,c.jsx)(o,{bordered:!0,columns:[{key:`name`,title:`Имя`,dataIndex:`name`}],dataSource:g,pagination:{defaultPageSize:5,pageSizeOptions:[5,10,20],showSizeChanger:!0,showQuickJumper:!0,showTotal:!0}})}var v=`import { Table } from '@dreadnought/ui/react';\r
\r
const records = Array.from({ length: 12 }, (_, key) => ({ key, name: \`Запись \${key + 1}\` }));\r
\r
export function PaginationTableDemo() {\r
  return (\r
    <Table\r
      bordered\r
      columns={[{ key: 'name', title: 'Имя', dataIndex: 'name' }]}\r
      dataSource={records}\r
      pagination={{\r
        defaultPageSize: 5,\r
        pageSizeOptions: [5, 10, 20],\r
        showSizeChanger: true,\r
        showQuickJumper: true,\r
        showTotal: true,\r
      }}\r
    />\r
  );\r
}\r
`,y={...n(`pagination`),title:`Pagination`,usage:`Для просмотра длинного списка по страницам. Pagination сообщает выбранную страницу, а приложение выбирает или загружает её данные.`,primaryProps:[`total`,`current`,`pageSize`,`onChange`,`showSizeChanger`,`showQuickJumper`,`simple`],description:`Переключает страницы любого списка. Данными и загрузкой управляет приложение.`,adapterDescription:`Доступный nav, кнопки, Select и Input без темы; полный и простой режимы.`,logicDescription:(0,c.jsx)(c.Fragment,{children:`Core возвращает ограниченное окно номеров, offset/end и доступные переходы. usePagination добавляет владение состоянием React.`}),examples:[{id:`pagination-list`,title:`Страницы реального списка`,description:`Переключите страницу или измените её размер — список выше обновится. Быстрый переход применяется по Enter, новый размер возвращает на страницу 1. Все 120 записей находятся в памяти, без сетевых запросов.`,demo:(0,c.jsx)(u,{}),code:d},{id:`pagination-simple`,title:`Простой режим и последняя страница`,description:`simple оставляет компактное управление без ряда номеров. Перейдите вперёд дважды: из 12 записей по 5 на странице в конце останутся только записи 11 и 12. Дальше перейти нельзя. Выбор отображаемых записей по-прежнему делает приложение.`,demo:(0,c.jsx)(m,{}),code:h},{id:`pagination-table`,title:`Пагинация внутри Table`,description:`Переключайте страницы стрелками под таблицей: здесь 12 записей по 5 на странице. Table.pagination сам выбирает строки из полного массива; отдельный Pagination не нужен. Серверную загрузку реализует приложение.`,demo:(0,c.jsx)(_,{}),code:v}],notes:[(0,c.jsx)(c.Fragment,{children:`onChange(page, pageSize) вызывается один раз на действие.`}),(0,c.jsx)(c.Fragment,{children:`current и pageSize управляются независимо; defaultCurrent и defaultPageSize задают начальные значения.`}),(0,c.jsx)(c.Fragment,{children:`Выбор нового размера запрашивает страницу 1.`}),(0,c.jsx)(c.Fragment,{children:`Быстрый переход применяется по Enter.`}),(0,c.jsx)(c.Fragment,{children:`Те же настройки доступны в Table.pagination.`})]};function b(){return(0,c.jsx)(r,{component:`pagination`,doc:y})}export{b as PaginationPage,y as paginationDoc};