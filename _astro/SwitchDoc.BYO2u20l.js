import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.DjsrwVlv.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{t as a}from"./Switch.DM1CwpGN.js";var o=e(t(),1),s=i();function c(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(`div`,{children:[(0,s.jsx)(a,{checked:e,onChange:e=>t(e.currentTarget.checked),children:`Получать уведомления`}),(0,s.jsxs)(`p`,{role:`status`,children:[`Уведомления `,e?`включены`:`выключены`]})]})}var l=`import { useState } from 'react';\r
import { Switch } from '@dreadnought/ui/react';\r
\r
export function SwitchBasicDemo() {\r
  const [checked, setChecked] = useState(false);\r
  return (\r
    <div>\r
      <Switch checked={checked} onChange={(event) => setChecked(event.currentTarget.checked)}>\r
        Получать уведомления\r
      </Switch>\r
      <p role="status">Уведомления {checked ? 'включены' : 'выключены'}</p>\r
    </div>\r
  );\r
}\r
`;function u(){let[e,t]=(0,o.useState)(!1),[n,r]=(0,o.useState)(null);return(0,o.useEffect)(()=>{if(n===null)return;let e=setTimeout(()=>{t(n),r(null)},1e3);return()=>clearTimeout(e)},[n]),(0,s.jsxs)(`div`,{children:[(0,s.jsx)(a,{checked:e,loading:n!==null,onChange:e=>r(e.currentTarget.checked),children:`Автосохранение`}),(0,s.jsx)(`p`,{role:`status`,children:n===null?`Автосохранение ${e?`включено`:`выключено`}`:`Сохраняем настройку…`})]})}var d=`import { useEffect, useState } from 'react';\r
import { Switch } from '@dreadnought/ui/react';\r
\r
export function SwitchLoadingDemo() {\r
  const [checked, setChecked] = useState(false);\r
  const [pending, setPending] = useState<boolean | null>(null);\r
  useEffect(() => {\r
    if (pending === null) return;\r
    const timer = setTimeout(() => {\r
      setChecked(pending);\r
      setPending(null);\r
    }, 1000);\r
    return () => clearTimeout(timer);\r
  }, [pending]);\r
  return (\r
    <div>\r
      <Switch\r
        checked={checked}\r
        loading={pending !== null}\r
        onChange={(event) => setPending(event.currentTarget.checked)}\r
      >\r
        Автосохранение\r
      </Switch>\r
      <p role="status">\r
        {pending !== null\r
          ? 'Сохраняем настройку…'\r
          : \`Автосохранение \${checked ? 'включено' : 'выключено'}\`}\r
      </p>\r
    </div>\r
  );\r
}\r
`;function f(){return(0,s.jsxs)(`div`,{style:{display:`flex`,gap:16,flexWrap:`wrap`},children:[(0,s.jsx)(a,{disabled:!0,children:`Недоступная настройка`}),(0,s.jsx)(a,{disabled:!0,defaultChecked:!0,children:`Включённая недоступная настройка`})]})}var p=`import { Switch } from '@dreadnought/ui/react';\r
\r
export function SwitchStatesDemo() {\r
  return (\r
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>\r
      <Switch disabled>Недоступная настройка</Switch>\r
      <Switch disabled defaultChecked>\r
        Включённая недоступная настройка\r
      </Switch>\r
    </div>\r
  );\r
}\r
`,m={...n(`switch`),title:`Switch`,usage:`Для настройки, которая включается и выключается сразу. Если изменение нужно подтвердить отправкой формы, используйте Checkbox.`,primaryProps:[`checked`,`defaultChecked`,`onChange`,`disabled`,`loading`],description:`Переключатель настройки между включённым и выключенным состояниями.`,adapterDescription:`Адаптер использует общее поведение getCheckableState и нативный input с ролью switch. Оформление подключает только готовый компонент.`,notes:[`Space переключает значение.`,`onChange получает событие поля; новое состояние — event.currentTarget.checked.`,`name, value, form и reset работают как у checkbox.`,`ref указывает на input.`],examples:[{id:`basic`,title:`Мгновенное переключение`,description:`Нажмите переключатель или подпись: настройка и результат ниже изменятся сразу. checked управляется состоянием React, onChange передаёт новое значение через event.currentTarget.checked. Tab переводит фокус, Space переключает настройку.`,demo:(0,s.jsx)(c,{}),code:l},{id:`loading`,title:`Сохранение настройки с загрузкой`,description:`Переключите автосохранение: запрос имитируется в течение секунды. loading блокирует повторные клики и Space, но сохраняет фокус. После завершения меняются checked и результат. Здесь нет обращения к серверу; таймер отменяется при удалении примера со страницы.`,demo:(0,s.jsx)(u,{}),code:d},{id:`disabled`,title:`Недоступная настройка`,description:`Два переключателя показывают выключенное и включённое состояние. disabled не позволяет менять их и пропускает при обходе Tab. В отличие от временного loading, эти настройки постоянно недоступны.`,demo:(0,s.jsx)(f,{}),code:p}]};function h(){return(0,s.jsx)(r,{component:`switch`,doc:m})}export{h as SwitchPage,m as switchDoc};