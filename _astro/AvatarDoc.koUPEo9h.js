import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.DjsrwVlv.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{t as a}from"./Button.COqypZuO.js";import{t as o}from"./Table.C0UYSQtf.js";import{t as s}from"./List.VFNB5SJ8.js";import{t as c}from"./Avatar.DsPTIJ03.js";var l=i(),u=[{id:1,name:`Анна Волкова`},{id:2,name:`Марк Соколов`},{id:3,name:`Нина Белова`},{id:4,name:`Денис Ким`},{id:5,name:`Яна Орлова`},{id:6,name:`Кирилл Серов`},{id:7,name:`Вера Ларина`},{id:8,name:`Павел Юдин`}];function d(){return(0,l.jsx)(c.Group,{label:`Рецензенты`,items:u,maxCount:3})}var f=`import { Avatar } from '@dreadnought/ui/react';\r
\r
const reviewers = [\r
  { id: 1, name: 'Анна Волкова' },\r
  { id: 2, name: 'Марк Соколов' },\r
  { id: 3, name: 'Нина Белова' },\r
  { id: 4, name: 'Денис Ким' },\r
  { id: 5, name: 'Яна Орлова' },\r
  { id: 6, name: 'Кирилл Серов' },\r
  { id: 7, name: 'Вера Ларина' },\r
  { id: 8, name: 'Павел Юдин' },\r
];\r
\r
export function AvatarGroupDemo() {\r
  return <Avatar.Group label="Рецензенты" items={reviewers} maxCount={3} />;\r
}\r
`,p=[`Анна Волкова`,`Марк Соколов`,`Нина`];function m(){return(0,l.jsx)(s,{"aria-label":`Команда`,bordered:!0,items:p,getKey:e=>e,renderItem:e=>(0,l.jsxs)(`span`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,l.jsx)(c,{name:e,decorative:!0}),e]})})}var h=`import { Avatar, List } from '@dreadnought/ui/react';\r
\r
const members = ['Анна Волкова', 'Марк Соколов', 'Нина'];\r
\r
export function AvatarListDemo() {\r
  return (\r
    <List\r
      aria-label="Команда"\r
      bordered\r
      items={members}\r
      getKey={(name) => name}\r
      renderItem={(name) => (\r
        <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>\r
          <Avatar name={name} decorative />\r
          {name}\r
        </span>\r
      )}\r
    />\r
  );\r
}\r
`,g=e(t(),1);function _(){let[e,t]=(0,g.useState)(!1);return(0,l.jsxs)(`div`,{style:{display:`grid`,gap:16,justifyItems:`start`},children:[(0,l.jsx)(a,{variant:`secondary`,onClick:()=>t(!e),children:e?`Вернуть изображение`:`Показать ошибку загрузки`}),(0,l.jsx)(o,{"aria-label":`Команды проекта`,rowKey:`id`,pagination:!1,bordered:!0,dataSource:[{id:1,name:`Горный клуб`}],columns:[{key:`team`,title:`Команда`,render:(t,n)=>(0,l.jsxs)(`span`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,l.jsx)(c,{decorative:!0,shape:`square`,size:`compact`,name:n.name,src:e?`data:image/png;base64,AA==`:`/Dreadnought/markdown-upload-demo.svg`}),n.name]})}]})]})}var v=`import { useState } from 'react';\r
import { Avatar, Button, Table } from '@dreadnought/ui/react';\r
\r
export function AvatarTableDemo() {\r
  const [broken, setBroken] = useState(false);\r
  return (\r
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>\r
      <Button variant="secondary" onClick={() => setBroken(!broken)}>\r
        {broken ? 'Вернуть изображение' : 'Показать ошибку загрузки'}\r
      </Button>\r
      <Table\r
        aria-label="Команды проекта"\r
        rowKey="id"\r
        pagination={false}\r
        bordered\r
        dataSource={[{ id: 1, name: 'Горный клуб' }]}\r
        columns={[\r
          {\r
            key: 'team',\r
            title: 'Команда',\r
            render: (_, team) => (\r
              <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>\r
                <Avatar\r
                  decorative\r
                  shape="square"\r
                  size="compact"\r
                  name={team.name}\r
                  src={broken ? 'data:image/png;base64,AA==' : '/Dreadnought/markdown-upload-demo.svg'}\r
                />\r
                {team.name}\r
              </span>\r
            ),\r
          },\r
        ]}\r
      />\r
    </div>\r
  );\r
}\r
`,y={...n(`avatar`),title:`Avatar`,description:`Фотография, эмблема или инициалы участника.`,usage:`Используйте аватар, чтобы быстрее находить человека в списке или узнавать команду в таблице.`,primaryProps:[`name`,`src`,`decorative`,`size`,`shape`,`fallback`],adapterDescription:`AvatarAdapter показывает запасное содержимое при ошибке и повторяет загрузку при смене src.`,notes:[`Для самостоятельного аватара скринридер читает name. Если имя видно рядом, добавьте decorative, чтобы избежать повтора.`,`Для инициалов берутся первые буквы первого и последнего слова. Своё сокращение можно передать в fallback.`],examples:[{id:`group`,title:`Группа рецензентов`,description:`Avatar.Group показывает первые три аватара. Нажмите +5 или откройте список клавишей Enter. Escape вернёт фокус на счётчик. При maxCount={0} виден только счётчик.`,demo:(0,l.jsx)(d,{}),code:f},{id:`list`,title:`Участники без фотографии`,description:`В списке у Анны Волковой появятся две буквы, у Нины — одна.`,demo:(0,l.jsx)(m,{}),code:h},{id:`table`,title:`Ошибка загрузки в таблице`,description:`Подставьте повреждённое изображение. Вместо эмблемы появятся инициалы ГК. Верните изображение той же кнопкой.`,demo:(0,l.jsx)(_,{}),code:v}]};function b(){return(0,l.jsx)(r,{component:`avatar`,doc:y})}export{b as AvatarPage};