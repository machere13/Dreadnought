import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.CXtsTB8d.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{r as a}from"./Table.CPOr8wDW.js";var o=e(t(),1),s=i();function c(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(`div`,{children:[(0,s.jsx)(a,{checked:e,onChange:e=>t(e.currentTarget.checked),children:`Получать уведомления`}),(0,s.jsxs)(`p`,{role:`status`,children:[`Уведомления `,e?`включены`:`выключены`]})]})}var l=`import { useState } from 'react';\r
import { Checkbox } from '@dreadnought/ui/react';\r
\r
export function CheckboxBasicDemo() {\r
  const [checked, setChecked] = useState(false);\r
  return (\r
    <div>\r
      <Checkbox checked={checked} onChange={(event) => setChecked(event.currentTarget.checked)}>\r
        Получать уведомления\r
      </Checkbox>\r
      <p role="status">Уведомления {checked ? 'включены' : 'выключены'}</p>\r
    </div>\r
  );\r
}\r
`,u=[{value:`email`,label:`Почта`},{value:`push`,label:`Push`},{value:`sms`,label:`SMS`,disabled:!0}];function d(){let[e,t]=(0,o.useState)([`email`]);return(0,s.jsxs)(`div`,{children:[(0,s.jsx)(a.Group,{label:`Каналы уведомлений`,name:`channels`,options:u,value:e,onValueChange:t}),(0,s.jsxs)(`p`,{role:`status`,children:[`Выбраны каналы: `,e.length?e.join(`, `):`нет`]})]})}var f=`import { useState } from 'react';\r
import { Checkbox } from '@dreadnought/ui/react';\r
\r
const options = [\r
  { value: 'email', label: 'Почта' },\r
  { value: 'push', label: 'Push' },\r
  { value: 'sms', label: 'SMS', disabled: true },\r
];\r
\r
export function CheckboxGroupDemo() {\r
  const [channels, setChannels] = useState<string[]>(['email']);\r
  return (\r
    <div>\r
      <Checkbox.Group\r
        label="Каналы уведомлений"\r
        name="channels"\r
        options={options}\r
        value={channels}\r
        onValueChange={setChannels}\r
      />\r
      <p role="status">Выбраны каналы: {channels.length ? channels.join(', ') : 'нет'}</p>\r
    </div>\r
  );\r
}\r
`,p=[{value:`email`,label:`Почта`},{value:`push`,label:`Push`}];function m(){let[e,t]=(0,o.useState)([`email`]),n=e.length===p.length,r=e.length>0&&!n,i=p.filter(t=>e.includes(t.value)).map(e=>e.label);return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,s.jsx)(a,{checked:n,indeterminate:r,onChange:e=>t(e.currentTarget.checked?p.map(e=>e.value):[]),children:`Все каналы`}),(0,s.jsx)(a.Group,{label:`Выбор каналов`,options:p,value:e,onValueChange:t}),(0,s.jsxs)(`p`,{role:`status`,children:[`Выбраны каналы: `,i.length?i.join(`, `):`нет`]})]})}var h=`import { useState } from 'react';\r
import { Checkbox } from '@dreadnought/ui/react';\r
\r
const options = [\r
  { value: 'email', label: 'Почта' },\r
  { value: 'push', label: 'Push' },\r
];\r
\r
export function CheckboxSelectAllDemo() {\r
  const [channels, setChannels] = useState<string[]>(['email']);\r
  const allChecked = channels.length === options.length;\r
  const partiallyChecked = channels.length > 0 && !allChecked;\r
  const labels = options\r
    .filter((option) => channels.includes(option.value))\r
    .map((option) => option.label);\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <Checkbox\r
        checked={allChecked}\r
        indeterminate={partiallyChecked}\r
        onChange={(event) =>\r
          setChannels(event.currentTarget.checked ? options.map((option) => option.value) : [])\r
        }\r
      >\r
        Все каналы\r
      </Checkbox>\r
      <Checkbox.Group\r
        label="Выбор каналов"\r
        options={options}\r
        value={channels}\r
        onValueChange={setChannels}\r
      />\r
      <p role="status">Выбраны каналы: {labels.length ? labels.join(', ') : 'нет'}</p>\r
    </div>\r
  );\r
}\r
`;function g(){return(0,s.jsxs)(`div`,{style:{display:`flex`,gap:16,flexWrap:`wrap`},children:[(0,s.jsx)(a,{disabled:!0,children:`Недоступный пункт`}),(0,s.jsx)(a,{disabled:!0,defaultChecked:!0,children:`Выбранный недоступный пункт`})]})}var _=`import { Checkbox } from '@dreadnought/ui/react';\r
\r
export function CheckboxStatesDemo() {\r
  return (\r
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>\r
      <Checkbox disabled>Недоступный пункт</Checkbox>\r
      <Checkbox disabled defaultChecked>\r
        Выбранный недоступный пункт\r
      </Checkbox>\r
    </div>\r
  );\r
}\r
`,v={...n(`checkbox`),title:`Checkbox`,usage:`Для независимых пунктов и множественного выбора, например каналов уведомлений. Для одного варианта из нескольких используйте Radio.`,primaryProps:[`checked`,`defaultChecked`,`disabled`,`indeterminate`,`required`,`Checkbox.Group.options`,`Checkbox.Group.value`,`Checkbox.Group.onValueChange`],description:`Флажок или группа для выбора независимых пунктов.`,adapterDescription:`Адаптер предоставляет разметку и поведение без оформления. Токены и CSS Modules подключает готовый компонент.`,notes:[`checked управляет отдельным флажком; value группы — массив строк.`,`ref отдельного компонента указывает на input, группы — на fieldset.`],examples:[{id:`basic`,title:`Один флажок`,description:`Нажмите на флажок или его подпись: строка ниже покажет состояние уведомлений. checked хранится в React, а onChange обновляет его. С клавиатуры используйте Tab и Space.`,demo:(0,s.jsx)(c,{}),code:l},{id:`group`,title:`Несколько каналов уведомлений`,description:`Выберите «Почта» и «Push» независимо друг от друга. Checkbox.Group возвращает массив значений email и push; пустой массив означает отсутствие выбора. SMS недоступен и не добавляется в результат.`,demo:(0,s.jsx)(d,{}),code:f},{id:`select-all`,title:`Выбрать всё и промежуточное состояние`,description:`Изначально выбрана только почта, поэтому «Все каналы» показывает черту. Нажмите его, чтобы выбрать оба канала; повторное нажатие снимет все отметки. При выборе части пунктов indeterminate вычисляется из массива — это не отдельное значение выбора.`,demo:(0,s.jsx)(m,{}),code:h},{id:`disabled`,title:`Недоступные пункты`,description:`disabled блокирует изменение и исключает флажок из обхода Tab. Он может быть как отмеченным, так и пустым. Попробуйте нажать на подписи: значения не изменятся.`,demo:(0,s.jsx)(g,{}),code:_}]};function y(){return(0,s.jsx)(r,{component:`checkbox`,doc:v})}export{y as CheckboxPage,v as checkboxDoc};