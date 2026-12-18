import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.DY2cLGcz.js";import{u as i}from"./Documentation.module.Be7j6Vj6.js";import{t as a}from"./jsx-runtime.BzgyUtJl.js";import{t as o}from"./Button.COqypZuO.js";var s=a();function c(){return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,s.jsx)(i,{type:`info`,title:`Плановое обслуживание`,description:`Сегодня с 22:00 до 23:00 загрузка файлов будет недоступна.`,showIcon:!0}),(0,s.jsx)(i,{type:`success`,title:`Профиль обновлён`,description:`Новые контактные данные сохранены.`,showIcon:!0}),(0,s.jsx)(i,{type:`warning`,title:`Мало свободного места`,description:`Освободите место перед загрузкой следующего файла.`,showIcon:!0}),(0,s.jsx)(i,{type:`error`,title:`Файл не загружен`,description:`Проверьте соединение и повторите попытку.`,showIcon:!0})]})}var l=`import { Alert } from '@dreadnought/ui/react';\r
\r
export function AlertTypesDemo() {\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <Alert\r
        type="info"\r
        title="Плановое обслуживание"\r
        description="Сегодня с 22:00 до 23:00 загрузка файлов будет недоступна."\r
        showIcon\r
      />\r
      <Alert\r
        type="success"\r
        title="Профиль обновлён"\r
        description="Новые контактные данные сохранены."\r
        showIcon\r
      />\r
      <Alert\r
        type="warning"\r
        title="Мало свободного места"\r
        description="Освободите место перед загрузкой следующего файла."\r
        showIcon\r
      />\r
      <Alert\r
        type="error"\r
        title="Файл не загружен"\r
        description="Проверьте соединение и повторите попытку."\r
        showIcon\r
      />\r
    </div>\r
  );\r
}\r
`,u=e(t(),1);function d(){let[e,t]=(0,u.useState)(0),[n,r]=(0,u.useState)(!1);return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,s.jsx)(i,{title:`Полезная подсказка`,description:`Это сообщение можно закрыть.`,showIcon:!0,closable:{"aria-label":`Закрыть подсказку`,onClose:()=>r(!0)}},e),(0,s.jsx)(`div`,{children:(0,s.jsx)(o,{size:`compact`,variant:`secondary`,disabled:!n,onClick:()=>{t(e=>e+1),r(!1)},children:`Показать подсказку снова`})})]})}var f=`import { useState } from 'react';\r
import { Alert, Button } from '@dreadnought/ui/react';\r
\r
export function AlertCloseDemo() {\r
  const [revision, setRevision] = useState(0);\r
  const [closed, setClosed] = useState(false);\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <Alert\r
        key={revision}\r
        title="Полезная подсказка"\r
        description="Это сообщение можно закрыть."\r
        showIcon\r
        closable={{ 'aria-label': 'Закрыть подсказку', onClose: () => setClosed(true) }}\r
      />\r
      <div>\r
        <Button\r
          size="compact"\r
          variant="secondary"\r
          disabled={!closed}\r
          onClick={() => {\r
            setRevision((value) => value + 1);\r
            setClosed(false);\r
          }}\r
        >\r
          Показать подсказку снова\r
        </Button>\r
      </div>\r
    </div>\r
  );\r
}\r
`;function p(){let[e,t]=(0,u.useState)(!1);return e?(0,s.jsx)(i,{type:`success`,variant:`filled`,title:`Данные получены`,description:`Повторное действие завершено в локальном примере.`,showIcon:!0,action:(0,s.jsx)(o,{size:`compact`,variant:`secondary`,onClick:()=>t(!1),children:`Вернуть ошибку`})}):(0,s.jsx)(i,{type:`error`,variant:`filled`,title:`Не удалось получить ответ`,description:`Нажмите «Повторить», чтобы показать успешное состояние.`,showIcon:!0,action:(0,s.jsx)(o,{size:`compact`,onClick:()=>t(!0),children:`Повторить`})})}var m=`import { useState } from 'react';\r
import { Alert, Button } from '@dreadnought/ui/react';\r
\r
export function AlertRetryDemo() {\r
  const [received, setReceived] = useState(false);\r
  return received ? (\r
    <Alert\r
      type="success"\r
      variant="filled"\r
      title="Данные получены"\r
      description="Повторное действие завершено в локальном примере."\r
      showIcon\r
      action={\r
        <Button size="compact" variant="secondary" onClick={() => setReceived(false)}>\r
          Вернуть ошибку\r
        </Button>\r
      }\r
    />\r
  ) : (\r
    <Alert\r
      type="error"\r
      variant="filled"\r
      title="Не удалось получить ответ"\r
      description="Нажмите «Повторить», чтобы показать успешное состояние."\r
      showIcon\r
      action={\r
        <Button size="compact" onClick={() => setReceived(true)}>\r
          Повторить\r
        </Button>\r
      }\r
    />\r
  );\r
}\r
`,h={...n(`alert`),title:`Alert`,usage:`Для сообщения, которое должно оставаться рядом с содержимым: ошибки формы, предупреждения или пояснения. Для временного результата действия используйте Toast.`,primaryProps:[`type`,`title`,`description`,`action`,`closable`,`variant`],description:`Информационное сообщение, предупреждение или ошибка внутри страницы.`,adapterDescription:`Адаптер сохраняет семантику, структуру и локальное закрытие, но не подключает тему и стандартные иконки.`,notes:[(0,s.jsxs)(s.Fragment,{children:[`Нужен хотя бы `,(0,s.jsx)(`code`,{children:`title`}),` или `,(0,s.jsx)(`code`,{children:`description`}),`.`]}),(0,s.jsxs)(s.Fragment,{children:[`Warning и error имеют роль `,(0,s.jsx)(`code`,{children:`alert`}),`, info и success — `,(0,s.jsx)(`code`,{children:`status`}),`.`]}),(0,s.jsx)(s.Fragment,{children:`Закрытое сообщение можно показать снова только повторно смонтировав компонент.`})],examples:[{id:`types`,title:`Информация, успех, предупреждение и ошибка`,description:`type меняет смысл сообщения и стандартную иконку. showIcon включает её. Здесь все сообщения имеют outlined-оформление; filled показан в примере с повторным действием.`,demo:(0,s.jsx)(c,{}),code:l},{id:`close`,title:`Закрытие и повторный показ`,description:`Закройте подсказку крестиком, затем нажмите «Показать подсказку снова». Alert закрывается локально; новое значение key создаёт его заново. onClose сообщает приложению о закрытии.`,demo:(0,s.jsx)(d,{}),code:f},{id:`retry`,title:`Действие рядом с сообщением`,description:`Нажмите «Повторить»: ошибка сменится успешным сообщением. «Вернуть ошибку» позволяет повторить пример. Это локальное переключение состояния, а не сетевой запрос; реальную операцию добавляет приложение.`,demo:(0,s.jsx)(p,{}),code:m}]};function g(){return(0,s.jsx)(r,{component:`alert`,doc:h})}export{g as AlertPage,h as alertDoc};