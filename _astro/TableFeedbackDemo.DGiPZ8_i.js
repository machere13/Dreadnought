import{i as e,t}from"./react.DB-4Zxce.js";import{t as n}from"./jsx-runtime.BzgyUtJl.js";import{t as r}from"./Icon.DlaAMtAM.js";import{t as i}from"./Button.CgnZ9k1z.js";import{t as a}from"./Table.C_x5tq-3.js";import{t as o}from"./List.G9xbhOgg.js";function s({reason:e=`empty`,announce:t=!1}={}){return{reason:e,messageProps:{role:t?`status`:void 0}}}function c({variant:e=`text`,count:t=1}={}){return{variant:e,count:Number.isFinite(t)?Math.min(100,Math.max(1,Math.trunc(t))):1,shapeProps:{"aria-hidden":!0}}}var l=n(),u={empty:`Нет данных`,"no-results":`Ничего не найдено`};function d({title:e,description:t,icon:n,action:r,reason:i,announce:a,...o}){let c=s({reason:i,announce:a});return(0,l.jsxs)(`div`,{...o,"data-ui":`empty`,"data-reason":c.reason,children:[n&&(0,l.jsx)(`div`,{"data-slot":`icon`,"aria-hidden":`true`,children:n}),(0,l.jsxs)(`div`,{...c.messageProps,"data-slot":`message`,children:[(0,l.jsx)(`div`,{"data-slot":`title`,children:e??u[c.reason]}),t&&(0,l.jsx)(`div`,{"data-slot":`description`,children:t})]}),r&&(0,l.jsx)(`div`,{"data-slot":`action`,children:r})]})}function f({label:e,variant:t,count:n,width:r,height:i,...a}){let o=c({variant:t,count:n}),s={inlineSize:r,blockSize:i};return(0,l.jsxs)(`div`,{...a,"data-ui":`skeleton`,"data-variant":o.variant,children:[e&&(0,l.jsx)(`div`,{"data-slot":`label`,role:`status`,children:e}),Array.from({length:o.count},(e,t)=>(0,l.jsx)(`div`,{...o.shapeProps,"data-slot":`shape`,style:s},t))]})}var p={root:`_root_1kuvx_3`};function m({className:e,...t}){return(0,l.jsx)(d,{...t,className:[p.root,e].filter(Boolean).join(` `)})}var h={root:`_root_1med0_3`,"skeleton-sweep":`_skeleton-sweep_1med0_1`};function g({className:e,...t}){return(0,l.jsx)(f,{...t,className:[h.root,e].filter(Boolean).join(` `)})}var _=e(t(),1),v=[{value:`loading`,label:`Загрузка`},{value:`empty`,label:`Нет данных`},{value:`ready`,label:`Есть данные`}],y=[{id:`notes`,name:`Заметки к встрече`},{id:`brief`,name:`Бриф проекта`},{id:`checklist`,name:`Чек-лист запуска`}];function b({initialStatus:e=`empty`}){let[t,n]=(0,_.useState)(e);return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(`div`,{role:`group`,"aria-label":`Состояние списка`,style:{display:`flex`,flexWrap:`wrap`,gap:8,marginBlockEnd:16},children:v.map(({value:e,label:r})=>(0,l.jsx)(i,{variant:t===e?`primary`:`outlined`,size:`compact`,"aria-pressed":t===e,onClick:()=>n(e),children:r},e))}),(0,l.jsx)(o,{"aria-label":`Файлы проекта`,bordered:!0,items:t===`ready`?y:[],getKey:e=>e.id,renderItem:e=>e.name,loading:t===`loading`,loadingContent:(0,l.jsxs)(`div`,{style:{display:`grid`,gap:12,textAlign:`start`},children:[(0,l.jsx)(`span`,{children:`Загружаем файлы…`}),y.map((e,t)=>(0,l.jsx)(`div`,{style:{display:`grid`,alignItems:`center`,minHeight:`2rem`},children:(0,l.jsx)(g,{width:[`62%`,`43%`,`55%`][t]})},e.id))]}),emptyContent:(0,l.jsx)(m,{title:`В папке пока нет файлов`,description:`Здесь появятся материалы проекта.`,icon:(0,l.jsx)(r,{name:`code-block`})})})]})}var x=`import { useState } from 'react';\r
import { Button, Empty, Icon, List, Skeleton } from '@dreadnought/ui/react';\r
\r
type Status = 'loading' | 'empty' | 'ready';\r
const statuses: { value: Status; label: string }[] = [\r
  { value: 'loading', label: 'Загрузка' },\r
  { value: 'empty', label: 'Нет данных' },\r
  { value: 'ready', label: 'Есть данные' },\r
];\r
const files = [\r
  { id: 'notes', name: 'Заметки к встрече' },\r
  { id: 'brief', name: 'Бриф проекта' },\r
  { id: 'checklist', name: 'Чек-лист запуска' },\r
];\r
\r
export function ListFeedbackDemo({ initialStatus = 'empty' }: { initialStatus?: Status }) {\r
  const [status, setStatus] = useState(initialStatus);\r
  return (\r
    <>\r
      <div\r
        role="group"\r
        aria-label="Состояние списка"\r
        style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBlockEnd: 16 }}\r
      >\r
        {statuses.map(({ value, label }) => (\r
          <Button\r
            key={value}\r
            variant={status === value ? 'primary' : 'outlined'}\r
            size="compact"\r
            aria-pressed={status === value}\r
            onClick={() => setStatus(value)}\r
          >\r
            {label}\r
          </Button>\r
        ))}\r
      </div>\r
      <List\r
        aria-label="Файлы проекта"\r
        bordered\r
        items={status === 'ready' ? files : []}\r
        getKey={(file) => file.id}\r
        renderItem={(file) => file.name}\r
        loading={status === 'loading'}\r
        loadingContent={\r
          <div style={{ display: 'grid', gap: 12, textAlign: 'start' }}>\r
            <span>Загружаем файлы…</span>\r
            {files.map((file, index) => (\r
              <div key={file.id} style={{ display: 'grid', alignItems: 'center', minHeight: '2rem' }}>\r
                <Skeleton width={['62%', '43%', '55%'][index]} />\r
              </div>\r
            ))}\r
          </div>\r
        }\r
        emptyContent={\r
          <Empty\r
            title="В папке пока нет файлов"\r
            description="Здесь появятся материалы проекта."\r
            icon={<Icon name="code-block" />}\r
          />\r
        }\r
      />\r
    </>\r
  );\r
}\r
`,S=[{value:`loading`,label:`Загрузка`},{value:`empty`,label:`Нет данных`},{value:`ready`,label:`Есть данные`}],C=[{id:`1042`,customer:`Анна Волкова`,status:`В работе`},{id:`1043`,customer:`Марк Соколов`,status:`Доставлен`},{id:`1044`,customer:`Нина Лебедева`,status:`Доставлен`}];function w({initialStatus:e=`empty`}){let[t,n]=(0,_.useState)(e),o=(0,_.useRef)(null);return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(`div`,{role:`group`,"aria-label":`Состояние таблицы`,style:{display:`flex`,flexWrap:`wrap`,gap:8,marginBlockEnd:16},children:S.map(({value:e,label:r})=>(0,l.jsx)(i,{ref:e===`ready`?o:void 0,variant:t===e?`primary`:`outlined`,size:`compact`,"aria-pressed":t===e,onClick:()=>n(e),children:r},e))}),(0,l.jsx)(a,{"aria-label":`Заказы`,bordered:!0,rowKey:`id`,pagination:!1,columns:[{key:`id`,title:`Заказ`,dataIndex:`id`},{key:`customer`,title:`Клиент`,dataIndex:`customer`},{key:`status`,title:`Статус`,dataIndex:`status`}],dataSource:t===`ready`?C:[],locale:{emptyText:t===`loading`?(0,l.jsx)(g,{count:3,variant:`block`,height:28,label:`Загружаем заказы…`}):(0,l.jsx)(m,{reason:`no-results`,description:`Измените фильтры, чтобы увидеть больше заказов.`,icon:(0,l.jsx)(r,{name:`search`}),announce:!0,action:(0,l.jsx)(i,{variant:`outlined`,size:`compact`,onClick:()=>{n(`ready`),o.current?.focus()},children:`Сбросить фильтры`})})}})]})}var T=`import { useRef, useState } from 'react';\r
import { Button, Empty, Icon, Skeleton, Table } from '@dreadnought/ui/react';\r
\r
type Status = 'loading' | 'empty' | 'ready';\r
const statuses: { value: Status; label: string }[] = [\r
  { value: 'loading', label: 'Загрузка' },\r
  { value: 'empty', label: 'Нет данных' },\r
  { value: 'ready', label: 'Есть данные' },\r
];\r
const orders = [\r
  { id: '1042', customer: 'Анна Волкова', status: 'В работе' },\r
  { id: '1043', customer: 'Марк Соколов', status: 'Доставлен' },\r
  { id: '1044', customer: 'Нина Лебедева', status: 'Доставлен' },\r
];\r
\r
export function TableFeedbackDemo({ initialStatus = 'empty' }: { initialStatus?: Status }) {\r
  const [status, setStatus] = useState(initialStatus);\r
  const readyButton = useRef<HTMLButtonElement>(null);\r
  return (\r
    <>\r
      <div\r
        role="group"\r
        aria-label="Состояние таблицы"\r
        style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBlockEnd: 16 }}\r
      >\r
        {statuses.map(({ value, label }) => (\r
          <Button\r
            key={value}\r
            ref={value === 'ready' ? readyButton : undefined}\r
            variant={status === value ? 'primary' : 'outlined'}\r
            size="compact"\r
            aria-pressed={status === value}\r
            onClick={() => setStatus(value)}\r
          >\r
            {label}\r
          </Button>\r
        ))}\r
      </div>\r
      <Table\r
        aria-label="Заказы"\r
        bordered\r
        rowKey="id"\r
        pagination={false}\r
        columns={[\r
          { key: 'id', title: 'Заказ', dataIndex: 'id' },\r
          { key: 'customer', title: 'Клиент', dataIndex: 'customer' },\r
          { key: 'status', title: 'Статус', dataIndex: 'status' },\r
        ]}\r
        dataSource={status === 'ready' ? orders : []}\r
        locale={{\r
          emptyText:\r
            status === 'loading' ? (\r
              <Skeleton count={3} variant="block" height={28} label="Загружаем заказы…" />\r
            ) : (\r
              <Empty\r
                reason="no-results"\r
                description="Измените фильтры, чтобы увидеть больше заказов."\r
                icon={<Icon name="search" />}\r
                announce\r
                action={\r
                  <Button\r
                    variant="outlined"\r
                    size="compact"\r
                    onClick={() => {\r
                      setStatus('ready');\r
                      readyButton.current?.focus();\r
                    }}\r
                  >\r
                    Сбросить фильтры\r
                  </Button>\r
                }\r
              />\r
            ),\r
        }}\r
      />\r
    </>\r
  );\r
}\r
`;export{b as i,w as n,x as r,T as t};