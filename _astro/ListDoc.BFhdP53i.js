import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.CXtsTB8d.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{t as a}from"./Button.COqypZuO.js";import{t as o}from"./List.VFNB5SJ8.js";var s=i(),c=[{id:`anna`,name:`Анна Волкова`,role:`Дизайнер интерфейсов`},{id:`mark`,name:`Марк Соколов`,role:`Frontend-разработчик`},{id:`nina`,name:`Нина Белова`,role:`Редактор документации`}];function l(){return(0,s.jsx)(o,{"aria-label":`Участники проекта`,bordered:!0,items:c,getKey:e=>e.id,renderItem:e=>(0,s.jsx)(`strong`,{children:e.name}),renderDescription:e=>e.role})}var u=`import { List } from '@dreadnought/ui/react';\r
\r
const members = [\r
  { id: 'anna', name: 'Анна Волкова', role: 'Дизайнер интерфейсов' },\r
  { id: 'mark', name: 'Марк Соколов', role: 'Frontend-разработчик' },\r
  { id: 'nina', name: 'Нина Белова', role: 'Редактор документации' },\r
];\r
\r
export function ListMembersDemo() {\r
  return (\r
    <List\r
      aria-label="Участники проекта"\r
      bordered\r
      items={members}\r
      getKey={(member) => member.id}\r
      renderItem={(member) => <strong>{member.name}</strong>}\r
      renderDescription={(member) => member.role}\r
    />\r
  );\r
}\r
`,d=e(t(),1),f=[{id:`spec`,name:`Требования.md`,folder:`Проект`,size:`12 КБ`},{id:`layout`,name:`Макет.fig`,folder:`Проект`,size:`1,4 МБ`},{id:`notes`,name:`Заметки.txt`,folder:`Архив`,size:`3 КБ`}];function p(){let[e,t]=(0,d.useState)(!0),[n,r]=(0,d.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{size:`compact`,variant:`ghosted`,onClick:()=>{t(e=>!e),r(``)},children:e?`Очистить список`:`Восстановить список`}),(0,s.jsx)(o,{"aria-label":`Файлы проекта`,bordered:!0,size:`compact`,items:e?f:[],getKey:e=>e.id,getGroup:e=>e.folder,renderItem:e=>e.name,renderDescription:e=>e.size,renderActions:e=>(0,s.jsx)(a,{size:`compact`,variant:`outlined`,"aria-label":`Открыть `+e.name,onClick:()=>r(e.name),children:`Открыть`}),emptyContent:`В списке больше нет файлов.`}),n&&(0,s.jsxs)(`p`,{role:`status`,children:[`Выбран файл `,n]})]})}var m=`import { useState } from 'react';\r
import { Button, List } from '@dreadnought/ui/react';\r
\r
const initialFiles = [\r
  { id: 'spec', name: 'Требования.md', folder: 'Проект', size: '12 КБ' },\r
  { id: 'layout', name: 'Макет.fig', folder: 'Проект', size: '1,4 МБ' },\r
  { id: 'notes', name: 'Заметки.txt', folder: 'Архив', size: '3 КБ' },\r
];\r
\r
export function ListFilesDemo() {\r
  const [showFiles, setShowFiles] = useState(true);\r
  const [preview, setPreview] = useState('');\r
  return (\r
    <>\r
      <Button\r
        size="compact"\r
        variant="ghosted"\r
        onClick={() => {\r
          setShowFiles((visible) => !visible);\r
          setPreview('');\r
        }}\r
      >\r
        {showFiles ? 'Очистить список' : 'Восстановить список'}\r
      </Button>\r
      <List\r
        aria-label="Файлы проекта"\r
        bordered\r
        size="compact"\r
        items={showFiles ? initialFiles : []}\r
        getKey={(file) => file.id}\r
        getGroup={(file) => file.folder}\r
        renderItem={(file) => file.name}\r
        renderDescription={(file) => file.size}\r
        renderActions={(file) => (\r
          <Button\r
            size="compact"\r
            variant="outlined"\r
            aria-label={'Открыть ' + file.name}\r
            onClick={() => setPreview(file.name)}\r
          >\r
            Открыть\r
          </Button>\r
        )}\r
        emptyContent="В списке больше нет файлов."\r
      />\r
      {preview && <p role="status">Выбран файл {preview}</p>}\r
    </>\r
  );\r
}\r
`,h={...n(`list`),title:`List`,description:`Список с описаниями, группами и действиями в строках.`,usage:`Для участников, файлов или результатов поиска, когда у каждой строки есть основное содержимое и короткое описание. Для сравнения данных по колонкам используйте Table.`,primaryProps:[`items`,`getKey`,`renderItem`,`renderDescription`,`renderActions`,`getGroup`,`loading`,`emptyContent`],adapterDescription:`ListAdapter создаёт нативные списки и оставляет кнопки и ссылки в обычном порядке Tab.`,logicDescription:`getListState группирует строки, сохраняет их исходные индексы и определяет пустое состояние.`,notes:[`getKey должен возвращать устойчивый уникальный ключ. Ключи нужны и между группами.`,`renderActions выводит элементы управления рядом с содержимым строки.`,`При загрузке переданные строки остаются видимыми. Данные и обработчики действий передаёт приложение.`],examples:[{id:`members`,title:`Список участников`,description:`Имя находится в основной строке, роль — в описании.`,demo:(0,s.jsx)(l,{}),code:u},{id:`files`,title:`Файлы по папкам`,description:`Нажмите «Открыть» для файла. Пример покажет его имя. «Очистить список» покажет пустое состояние.`,demo:(0,s.jsx)(p,{}),code:m}]};function g(){return(0,s.jsx)(r,{component:`list`,doc:h})}export{g as ListPage,h as listDoc};