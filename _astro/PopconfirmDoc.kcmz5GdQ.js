import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.BAf5U5Ar.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{t as a}from"./Button.CgnZ9k1z.js";import{t as o}from"./Table.C_x5tq-3.js";import{t as s}from"./PopoverAdapter.BreOcMEd.js";import{n as c,t as l}from"./popoverPresentation.C13tD55v.js";function u(e,t){switch(t){case`open`:case`dismiss`:return{open:t===`open`,status:e.status===`pending`?`pending`:`idle`};case`confirm`:return e.open?{open:!0,status:`pending`}:e;case`resolve`:return e.status===`pending`?{open:!1,status:`idle`}:e;case`reject`:return e.status===`pending`?{open:e.open,status:e.open?`error`:`idle`}:e}}var d=i(),f=e(t(),1);function p({title:e,description:t,confirmLabel:n=`Подтвердить`,cancelLabel:r=`Отмена`,pendingLabel:i=`Выполняется…`,errorMessage:a=`Не удалось выполнить действие. Попробуйте ещё раз.`,onConfirm:o,renderAction:c=(e,t)=>(0,d.jsx)(`button`,{...t}),children:l,...p}){let m=(0,f.useId)(),h=(0,f.useId)(),[g,_]=(0,f.useReducer)(u,{open:!1,status:`idle`}),v=(0,f.useRef)(!1),y=g.status===`pending`;(0,f.useLayoutEffect)(()=>{p.disabled&&g.open&&_(`dismiss`)},[p.disabled,g.open]);async function b(){if(!v.current){v.current=!0,_(`confirm`);try{await o(),_(`resolve`)}catch{_(`reject`)}finally{v.current=!1}}}return(0,d.jsx)(s,{...p,"aria-labelledby":m,"aria-describedby":t?h:void 0,open:g.open,onOpenChange:e=>_(e?`open`:`dismiss`),content:({close:o})=>(0,d.jsxs)(`div`,{"data-ui":`popconfirm`,children:[(0,d.jsx)(`strong`,{id:m,children:e}),t&&(0,d.jsx)(`div`,{id:h,children:t}),g.status===`error`&&(0,d.jsx)(`div`,{role:`alert`,children:a}),(0,d.jsxs)(`div`,{"data-slot":`actions`,children:[c(`cancel`,{type:`button`,children:r,onClick:o,disabled:y}),c(`confirm`,{type:`button`,children:y?i:n,onClick:b,"aria-disabled":y||void 0})]})]}),children:l})}function m({className:e,...t}){return(0,d.jsx)(p,{...t,className:[l.root,c.panel,e].filter(Boolean).join(` `),renderAction:(e,t)=>(0,d.jsx)(a,{...t,loading:t[`aria-disabled`]===!0,size:`compact`,variant:e===`cancel`?`secondary`:`primary`})})}function h(){let[e,t]=(0,f.useState)(!1);return(0,d.jsxs)(`div`,{children:[(0,d.jsx)(m,{title:e?`Вернуть проект в работу?`:`Переместить проект в архив?`,confirmLabel:e?`Вернуть`:`В архив`,onConfirm:()=>t(!e),children:t=>(0,d.jsx)(a,{...t,children:e?`Восстановить`:`Архивировать`})}),(0,d.jsx)(`p`,{role:`status`,children:e?`Проект в архиве`:`Проект в работе`})]})}var g=`import { useState } from 'react';\r
import { Button, Popconfirm } from '@dreadnought/ui/react';\r
\r
export function PopconfirmBasicDemo() {\r
  const [archived, setArchived] = useState(false);\r
  return (\r
    <div>\r
      <Popconfirm\r
        title={archived ? 'Вернуть проект в работу?' : 'Переместить проект в архив?'}\r
        confirmLabel={archived ? 'Вернуть' : 'В архив'}\r
        onConfirm={() => setArchived(!archived)}\r
      >\r
        {(trigger) => <Button {...trigger}>{archived ? 'Восстановить' : 'Архивировать'}</Button>}\r
      </Popconfirm>\r
      <p role="status">{archived ? 'Проект в архиве' : 'Проект в работе'}</p>\r
    </div>\r
  );\r
}\r
`,_=[{id:1042},{id:1043},{id:1044}];function v(){let[e,t]=(0,f.useState)(_),n=(0,f.useRef)(null),r=(0,f.useRef)(new Map),i=(0,f.useRef)(new Map),s=(0,f.useRef)(!0);function c(e){let t=r.current.get(e);if(!t?.element.contains(t.element.ownerDocument.activeElement))return;let a=Array.from(r.current.entries()),o=a.find(([,e])=>e.index===t.index+1),s=a.find(([,e])=>e.index===t.index-1),c=o??s;((c&&i.current.get(c[0]))??n.current)?.focus()}async function l(e){if(await new Promise(e=>setTimeout(e,350)),e===1042&&s.current)throw s.current=!1,Error(`Временная ошибка сохранения`);c(e),t(t=>t.filter(t=>t.id!==e))}return(0,d.jsxs)(`div`,{children:[(0,d.jsx)(`h3`,{ref:n,tabIndex:-1,children:`Заказы`}),(0,d.jsx)(o,{"aria-label":`Заказы`,rowKey:`id`,bordered:!0,pagination:!1,dataSource:e,onRow:({id:e},t)=>({ref(n){n?r.current.set(e,{element:n,index:t}):r.current.delete(e)}}),columns:[{key:`id`,title:`Номер заказа`,dataIndex:`id`,sorter:(e,t)=>e.id-t.id},{key:`actions`,title:`Действия`,render:(e,t)=>(0,d.jsx)(m,{title:`Удалить заказ №${t.id}?`,confirmLabel:`Удалить`,errorMessage:`Не удалось удалить заказ. Попробуйте ещё раз.`,onConfirm:()=>l(t.id),children:e=>(0,d.jsx)(a,{...e,ref:n=>{e.ref(n),n?i.current.set(t.id,n):i.current.delete(t.id)},"aria-label":`Удалить заказ №${t.id}`,variant:`outlined`,size:`compact`,children:`Удалить`})})}]})]})}var y=`import { useRef, useState } from 'react';\r
import { Button, Popconfirm, Table } from '@dreadnought/ui/react';\r
\r
const orders = [{ id: 1042 }, { id: 1043 }, { id: 1044 }];\r
\r
export function PopconfirmTableDemo() {\r
  const [rows, setRows] = useState(orders);\r
  const heading = useRef<HTMLHeadingElement>(null);\r
  const rowRefs = useRef(new Map<number, { element: HTMLTableRowElement; index: number }>());\r
  const buttons = useRef(new Map<number, HTMLButtonElement>());\r
  const failFirst = useRef(true);\r
\r
  function moveFocusBeforeRemoval(id: number) {\r
    const row = rowRefs.current.get(id);\r
    if (!row?.element.contains(row.element.ownerDocument.activeElement)) return;\r
\r
    const visible = Array.from(rowRefs.current.entries());\r
    const next = visible.find(([, item]) => item.index === row.index + 1);\r
    const previous = visible.find(([, item]) => item.index === row.index - 1);\r
    const neighbor = next ?? previous;\r
    const target = neighbor && buttons.current.get(neighbor[0]);\r
    (target ?? heading.current)?.focus();\r
  }\r
\r
  async function removeOrder(id: number) {\r
    await new Promise<void>((resolve) => setTimeout(resolve, 350));\r
    if (id === 1042 && failFirst.current) {\r
      failFirst.current = false;\r
      throw new Error('Временная ошибка сохранения');\r
    }\r
    moveFocusBeforeRemoval(id);\r
    setRows((current) => current.filter((row) => row.id !== id));\r
  }\r
\r
  return (\r
    <div>\r
      <h3 ref={heading} tabIndex={-1}>\r
        Заказы\r
      </h3>\r
      <Table\r
        aria-label="Заказы"\r
        rowKey="id"\r
        bordered\r
        pagination={false}\r
        dataSource={rows}\r
        onRow={({ id }, index) => ({\r
          ref(element) {\r
            if (element) rowRefs.current.set(id, { element, index });\r
            else rowRefs.current.delete(id);\r
          },\r
        })}\r
        columns={[\r
          { key: 'id', title: 'Номер заказа', dataIndex: 'id', sorter: (a, b) => a.id - b.id },\r
          {\r
            key: 'actions',\r
            title: 'Действия',\r
            render: (_, order) => (\r
              <Popconfirm\r
                title={\`Удалить заказ №\${order.id}?\`}\r
                confirmLabel="Удалить"\r
                errorMessage="Не удалось удалить заказ. Попробуйте ещё раз."\r
                onConfirm={() => removeOrder(order.id)}\r
              >\r
                {(trigger) => (\r
                  <Button\r
                    {...trigger}\r
                    ref={(button: HTMLButtonElement | null) => {\r
                      trigger.ref(button);\r
                      if (button) buttons.current.set(order.id, button);\r
                      else buttons.current.delete(order.id);\r
                    }}\r
                    aria-label={\`Удалить заказ №\${order.id}\`}\r
                    variant="outlined"\r
                    size="compact"\r
                  >\r
                    Удалить\r
                  </Button>\r
                )}\r
              </Popconfirm>\r
            ),\r
          },\r
        ]}\r
      />\r
    </div>\r
  );\r
}\r
`,b={...n(`popconfirm`),title:`Popconfirm`,description:`Подтверждение одного действия рядом с кнопкой, которая его запускает.`,usage:`Подходит для удаления строки или архивирования проекта. В заголовке назовите объект, на кнопке — действие.`,primaryProps:[`title`,`onConfirm`,`confirmLabel`,`errorMessage`,`children`],adapterDescription:`PopconfirmAdapter управляет запросом и повтором. Открытие панели, положение и фокус обеспечивает Popover.`,notes:[`При открытии фокус на «Отмена». Tab переводит его на подтверждение, Escape возвращает на исходную кнопку.`,`Верните Promise из onConfirm. Пока он выполняется, повторная отправка заблокирована. Закрытие панели не прерывает начатый запрос.`,`Если исходная кнопка удаляется, экран выбирает следующее место для фокуса. Пример с заказами показывает этот случай.`],examples:[{id:`basic`,title:`Архивирование проекта`,description:`Откройте панель с клавиатуры. Попробуйте отменить действие, затем подтвердите его.`,demo:(0,d.jsx)(h,{}),code:g},{id:`table`,title:`Удаление заказа из таблицы`,description:`Данные локальные. Первая попытка удалить заказ №1042 покажет ошибку. Повторите действие в той же панели. Фокус перейдёт к следующей строке в текущей сортировке или к предыдущей, если удалена нижняя строка. Когда заказов не останется, фокус получит заголовок «Заказы». Если вы уже перешли к другой кнопке, фокус останется на ней.`,demo:(0,d.jsx)(v,{}),code:y}]};function x(){return(0,d.jsx)(r,{component:`popconfirm`,doc:b})}export{x as PopconfirmPage};