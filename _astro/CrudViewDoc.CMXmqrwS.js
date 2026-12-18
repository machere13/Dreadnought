import{n as e,t}from"./ComponentPage.DjsrwVlv.js";import{t as n}from"./jsx-runtime.BzgyUtJl.js";import{t as r}from"./Button.COqypZuO.js";import{t as i}from"./CrudView.BsO3_iMI.js";var a=n(),o=[{id:`one`,name:`Анна`,email:`anna@example.org`},{id:`two`,name:`Иван`,email:`ivan@example.org`}];function s(){return(0,a.jsx)(i,{title:`Контакты`,defaultRows:o,rowKey:e=>e.id,fields:[{key:`name`,label:`Имя`,required:!0,defaultSortOrder:`ascend`},{key:`email`,label:`Почта`,type:`email`,required:!0}],onSave:({name:e=``,email:t=``},n)=>({id:n?.id??crypto.randomUUID(),name:e.trim(),email:t})})}var c=`import { CrudView } from '@dreadnought/ui/react';\r
const contacts = [\r
  { id: 'one', name: 'Анна', email: 'anna@example.org' },\r
  { id: 'two', name: 'Иван', email: 'ivan@example.org' },\r
];\r
export function CrudViewBasicDemo() {\r
  return (\r
    <CrudView\r
      title="Контакты"\r
      defaultRows={contacts}\r
      rowKey={(person) => person.id}\r
      fields={[\r
        { key: 'name', label: 'Имя', required: true, defaultSortOrder: 'ascend' },\r
        { key: 'email', label: 'Почта', type: 'email', required: true },\r
      ]}\r
      onSave={({ name = '', email = '' }, person) => ({\r
        id: person?.id ?? crypto.randomUUID(),\r
        name: name.trim(),\r
        email,\r
      })}\r
    />\r
  );\r
}\r
`,l=[{id:`library`,name:`Библиотека`}];function u(){return(0,a.jsx)(i,{title:`Проекты`,rowKey:e=>e.id,load:async()=>l,fields:[{key:`name`,label:`Проект`,required:!0}],actions:({reload:e})=>(0,a.jsx)(r,{variant:`outlined`,onClick:e,children:`Вернуть исходные данные`}),onSave:async({name:e=``},t)=>{if(e.trim()===`Архив`)throw Error(`Это название занято`);return{id:t?.id??crypto.randomUUID(),name:e.trim()}}})}var d=`import { CrudView, Button } from '@dreadnought/ui/react';\r
const projects = [{ id: 'library', name: 'Библиотека' }];\r
export function CrudViewRetryDemo() {\r
  return (\r
    <CrudView\r
      title="Проекты"\r
      rowKey={(row) => row.id}\r
      load={async () => projects}\r
      fields={[{ key: 'name', label: 'Проект', required: true }]}\r
      actions={({ reload }) => (\r
        <Button variant="outlined" onClick={reload}>\r
          Вернуть исходные данные\r
        </Button>\r
      )}\r
      onSave={async ({ name = '' }, record) => {\r
        if (name.trim() === 'Архив') throw Error('Это название занято');\r
        return { id: record?.id ?? crypto.randomUUID(), name: name.trim() };\r
      }}\r
    />\r
  );\r
}\r
`,f=[{id:`1`,name:`Анна`,city:`Москва`},{id:`2`,name:`Марк`,city:`Казань`},{id:`3`,name:`Нина`,city:`Москва`}];function p(){return(0,a.jsx)(i,{title:`Участники`,defaultRows:f,rowKey:e=>e.id,fields:[{key:`name`,label:`Имя`,required:!0},{key:`city`,label:`Город`,required:!0,filter:!0}],onSave:({name:e=``,city:t=``},n)=>({id:n?.id??crypto.randomUUID(),name:e.trim(),city:t.trim()})})}var m=`import { CrudView } from '@dreadnought/ui/react';\r
\r
const members = [\r
  { id: '1', name: 'Анна', city: 'Москва' },\r
  { id: '2', name: 'Марк', city: 'Казань' },\r
  { id: '3', name: 'Нина', city: 'Москва' },\r
];\r
\r
export function CrudViewFilterDemo() {\r
  return (\r
    <CrudView\r
      title="Участники"\r
      defaultRows={members}\r
      rowKey={(row) => row.id}\r
      fields={[\r
        { key: 'name', label: 'Имя', required: true },\r
        { key: 'city', label: 'Город', required: true, filter: true },\r
      ]}\r
      onSave={({ name = '', city = '' }, row) => ({\r
        id: row?.id ?? crypto.randomUUID(),\r
        name: name.trim(),\r
        city: city.trim(),\r
      })}\r
    />\r
  );\r
}\r
`,h={...e(`crudview`),title:`CrudView`,description:`Справочник с поиском, созданием, изменением и удалением записей.`,usage:`Подходит для небольших справочников с текстовыми полями. Для серверной пагинации и отдельных страниц редактирования используйте DataGrid.`,adapterDescription:`useCrudView управляет записью, черновиком и запросами. CrudViewAdapter объединяет DataGrid, Form и Modal. Для собственной разметки доступны renderGrid, renderFields и renderDialog.`,notes:[`Укажите поля в fields и стабильный rowKey. По умолчанию поиск охватывает все поля, заголовки позволяют сортировать строки.`,`onSave получает строковые значения полей, исходную запись или undefined и AbortSignal. Верните полную запись с уникальным ключом. При ошибке черновик остаётся в диалоге.`,`defaultRows задаёт начальные записи. load вызывается при открытии и через reload. Если onDelete не задан, удаление действует только в локальном списке. При работе с сервером передайте onDelete и используйте сигнал отмены.`],primaryProps:[`title`,`fields`,`rowKey`,`onSave`,`onDelete`],examples:[{id:`basic`,title:`Контакты`,description:`Добавьте контакт или измените почту. Для проверки отмены закройте окно клавишей Escape.`,demo:(0,a.jsx)(s,{}),code:c},{id:`filter`,title:`Поиск и фильтр по городу`,description:`Выберите Москву и введите «Нина». Сбросьте фильтры, измените город участника и откройте список снова. Варианты берутся из текущих записей.`,demo:(0,a.jsx)(p,{}),code:m},{id:`retry`,title:`Ошибка сохранения`,description:`Попробуйте сохранить название «Архив». Исправьте его в открытом диалоге и сохраните ещё раз.`,demo:(0,a.jsx)(u,{}),code:d}]};function g(){return(0,a.jsx)(t,{component:`crudview`,doc:h})}export{g as CrudViewPage};