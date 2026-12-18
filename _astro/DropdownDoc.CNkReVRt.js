import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.DjsrwVlv.js";import{c as i}from"./Documentation.module.DT1gzaXo.js";import{t as a}from"./jsx-runtime.BzgyUtJl.js";import{t as o}from"./menuPresentation.m9t7rN1X.js";import{t as s}from"./Icon.BT0ltgzJ.js";import{t as c}from"./Button.COqypZuO.js";import{t as l}from"./DropdownAdapter.CH92InXW.js";import{t as u}from"./popoverPresentation.DkazIyXx.js";var d={root:`_root_l4hhm_3`,menu:`_menu_l4hhm_9`},f={root:`${u.root} ${d.root}`,menu:`${o.root} ${d.menu}`,item:o.item},p=a();function m({className:e,menuProps:t={},...n}){return(0,p.jsx)(l,{...n,className:[f.root,e].filter(Boolean).join(` `),menuProps:{...t,className:[f.menu,t.className].filter(Boolean).join(` `),renderIndicator:t.renderIndicator??(()=>(0,p.jsx)(s,{name:`down`})),slotProps:i(t.slotProps)}})}var h=e(t(),1),g=[{value:`edit`,label:`Редактировать`},{value:`download`,label:`Скачать`},{value:`delete`,label:`Удалить`,disabled:!0}];function _(){let[e,t]=(0,h.useState)(``);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:16,justifyItems:`start`},children:[(0,p.jsx)(m,{items:g,onAction:e=>t(g.find(t=>t.value===e)?.label??``),children:e=>(0,p.jsx)(c,{...e,children:`Действия с файлом`})}),(0,p.jsx)(`span`,{role:`status`,children:e?`Выбрано: ${e}`:`Выберите действие`})]})}var v=`import { useState } from 'react';\r
import { Button, Dropdown } from '@dreadnought/ui/react';\r
\r
const items = [\r
  { value: 'edit', label: 'Редактировать' },\r
  { value: 'download', label: 'Скачать' },\r
  { value: 'delete', label: 'Удалить', disabled: true },\r
];\r
\r
export function DropdownActionsDemo() {\r
  const [chosen, setChosen] = useState('');\r
  return (\r
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>\r
      <Dropdown\r
        items={items}\r
        onAction={(value) => setChosen(items.find((item) => item.value === value)?.label ?? '')}\r
      >\r
        {(trigger) => <Button {...trigger}>Действия с файлом</Button>}\r
      </Dropdown>\r
      <span role="status">{chosen ? \`Выбрано: \${chosen}\` : 'Выберите действие'}</span>\r
    </div>\r
  );\r
}\r
`,y=[{value:`pdf`,label:`PDF`},{value:`csv`,label:`CSV`}];function b(){let[e,t]=(0,h.useState)(!1),[n,r]=(0,h.useState)(`pdf`);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:16,justifyItems:`start`},children:[(0,p.jsxs)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`},children:[(0,p.jsx)(m,{items:y,open:e,onOpenChange:t,selectedValue:n,onAction:r,children:e=>(0,p.jsx)(c,{...e,children:`Формат экспорта`})}),(0,p.jsx)(c,{variant:`secondary`,onClick:()=>t(!0),children:`Открыть извне`})]}),(0,p.jsxs)(`span`,{role:`status`,children:[`Формат: `,n.toUpperCase(),`. Меню `,e?`открыто`:`закрыто`,`.`]})]})}var x=`import { useState } from 'react';\r
import { Button, Dropdown } from '@dreadnought/ui/react';\r
\r
const items = [\r
  { value: 'pdf', label: 'PDF' },\r
  { value: 'csv', label: 'CSV' },\r
];\r
\r
export function DropdownControlledDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [format, setFormat] = useState('pdf');\r
  return (\r
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>\r
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>\r
        <Dropdown\r
          items={items}\r
          open={open}\r
          onOpenChange={setOpen}\r
          selectedValue={format}\r
          onAction={setFormat}\r
        >\r
          {(trigger) => <Button {...trigger}>Формат экспорта</Button>}\r
        </Dropdown>\r
        <Button variant="secondary" onClick={() => setOpen(true)}>\r
          Открыть извне\r
        </Button>\r
      </div>\r
      <span role="status">\r
        Формат: {format.toUpperCase()}. Меню {open ? 'открыто' : 'закрыто'}.\r
      </span>\r
    </div>\r
  );\r
}\r
`,S=[{value:`confirm`,label:`Подтвердить`}];function C(){let[e,t]=(0,h.useState)(``);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:16,justifyItems:`start`},children:[(0,p.jsxs)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`},children:[(0,p.jsx)(m,{items:S,placement:`topRight`,arrow:!0,onAction:()=>t(`Сверху справа`),children:e=>(0,p.jsx)(c,{...e,children:`Сверху справа`})}),(0,p.jsx)(m,{items:S,placement:`bottomLeft`,arrow:!0,onAction:()=>t(`Снизу слева`),children:e=>(0,p.jsx)(c,{...e,children:`Снизу слева`})})]}),(0,p.jsx)(`span`,{role:`status`,children:e?`Подтверждено: ${e}`:`Откройте любое меню`})]})}var w=`import { useState } from 'react';\r
import { Button, Dropdown } from '@dreadnought/ui/react';\r
\r
const items = [{ value: 'confirm', label: 'Подтвердить' }];\r
\r
export function DropdownPlacementDemo() {\r
  const [chosen, setChosen] = useState('');\r
  return (\r
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>\r
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>\r
        <Dropdown\r
          items={items}\r
          placement="topRight"\r
          arrow\r
          onAction={() => setChosen('Сверху справа')}\r
        >\r
          {(trigger) => <Button {...trigger}>Сверху справа</Button>}\r
        </Dropdown>\r
        <Dropdown\r
          items={items}\r
          placement="bottomLeft"\r
          arrow\r
          onAction={() => setChosen('Снизу слева')}\r
        >\r
          {(trigger) => <Button {...trigger}>Снизу слева</Button>}\r
        </Dropdown>\r
      </div>\r
      <span role="status">{chosen ? \`Подтверждено: \${chosen}\` : 'Откройте любое меню'}</span>\r
    </div>\r
  );\r
}\r
`,T={...n(`dropdown`),title:`Dropdown`,usage:`Для списка команд под кнопкой, например «Ещё». Для выбора значения формы используйте Select, для произвольного содержимого — Popover.`,primaryProps:[`items`,`onAction`,`selectedValue`,`open`,`onOpenChange`,`placement`,`disabled`],description:`Меню команд, открывающееся по нажатию на кнопку.`,adapterDescription:`DropdownAdapter связывает MenuAdapter и usePopover без оформления. Отдельные core и useDropdown не нужны: для собственной композиции используйте существующие behaviors, MenuAdapter и usePopover.`,notes:[(0,p.jsx)(p.Fragment,{children:`Передайте все свойства trigger одной кнопке.`}),(0,p.jsx)(p.Fragment,{children:`ArrowDown открывает меню с первого доступного пункта, ArrowUp — с последнего; Escape закрывает его и возвращает фокус.`}),(0,p.jsx)(p.Fragment,{children:`Открытие по наведению и вложенные подменю не поддерживаются.`}),(0,p.jsx)(p.Fragment,{children:`Для произвольного содержимого используйте Popover.`})],examples:[{id:`dropdown-actions`,title:`Действия с файлом`,description:`Откройте меню и выберите команду. «Удалить» недоступно. Пример показывает вызов onAction и закрытие меню: файл не скачивается и не изменяется.`,demo:(0,p.jsx)(_,{}),code:v},{id:`dropdown-controlled`,title:`Управление открытием и выбором`,description:`Кнопка «Открыть извне» меняет open из приложения. Выберите PDF или CSV: selectedValue отмечает текущий формат, onAction обновляет его, а onOpenChange закрывает меню. Экспорт здесь не запускается.`,demo:(0,p.jsx)(b,{}),code:x},{id:`dropdown-placement`,title:`Расположение и стрелка`,description:`Откройте оба меню по очереди. placement задаёт предпочтительное расположение, arrow добавляет стрелку. Если у края экрана места недостаточно, меню может изменить положение автоматически.`,demo:(0,p.jsx)(C,{}),code:w}]};function E(){return(0,p.jsx)(r,{component:`dropdown`,doc:T})}export{E as DropdownPage,T as dropdownDoc};