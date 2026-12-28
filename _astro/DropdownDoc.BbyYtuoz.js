import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.BAf5U5Ar.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{t as a}from"./Icon.DlaAMtAM.js";import{t as o}from"./Button.CgnZ9k1z.js";import{t as s}from"./Dropdown.te9bWb9O.js";var c=e(t(),1),l=i(),u=[{value:`edit`,label:`Редактировать`},{value:`download`,label:`Скачать`},{value:`delete`,label:`Удалить`,disabled:!0}];function d(){let[e,t]=(0,c.useState)(``);return(0,l.jsxs)(`div`,{style:{display:`grid`,gap:16,justifyItems:`start`},children:[(0,l.jsx)(s,{items:u,onAction:e=>t(u.find(t=>t.value===e)?.label??``),children:e=>(0,l.jsx)(o,{...e,icon:(0,l.jsx)(a,{name:`down`}),iconPosition:`end`,children:`Действия с файлом`})}),(0,l.jsx)(`span`,{role:`status`,children:e?`Выбрано: ${e}`:`Выберите действие`})]})}var f=`import { useState } from 'react';\r
import { Button, Dropdown, Icon } from '@dreadnought/ui/react';\r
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
        {(trigger) => <Button {...trigger} icon={<Icon name="down" />} iconPosition="end">Действия с файлом</Button>}\r
      </Dropdown>\r
      <span role="status">{chosen ? \`Выбрано: \${chosen}\` : 'Выберите действие'}</span>\r
    </div>\r
  );\r
}\r
`,p=[{value:`pdf`,label:`PDF`},{value:`csv`,label:`CSV`}];function m(){let[e,t]=(0,c.useState)(!1),[n,r]=(0,c.useState)(`pdf`);return(0,l.jsxs)(`div`,{style:{display:`grid`,gap:16,justifyItems:`start`},children:[(0,l.jsxs)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`},children:[(0,l.jsx)(s,{items:p,open:e,onOpenChange:t,selectedValue:n,onAction:r,children:e=>(0,l.jsx)(o,{...e,children:`Формат экспорта`})}),(0,l.jsx)(o,{variant:`secondary`,onClick:()=>t(!0),children:`Открыть извне`})]}),(0,l.jsxs)(`span`,{role:`status`,children:[`Формат: `,n.toUpperCase(),`. Меню `,e?`открыто`:`закрыто`,`.`]})]})}var h=`import { useState } from 'react';\r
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
`,g=[{value:`confirm`,label:`Подтвердить`}];function _(){let[e,t]=(0,c.useState)(``);return(0,l.jsxs)(`div`,{style:{display:`grid`,gap:16,justifyItems:`start`},children:[(0,l.jsxs)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`},children:[(0,l.jsx)(s,{items:g,placement:`topRight`,arrow:!0,onAction:()=>t(`Сверху справа`),children:e=>(0,l.jsx)(o,{...e,children:`Сверху справа`})}),(0,l.jsx)(s,{items:g,placement:`bottomLeft`,arrow:!0,onAction:()=>t(`Снизу слева`),children:e=>(0,l.jsx)(o,{...e,children:`Снизу слева`})})]}),(0,l.jsx)(`span`,{role:`status`,children:e?`Подтверждено: ${e}`:`Откройте любое меню`})]})}var v=`import { useState } from 'react';\r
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
`,y={...n(`dropdown`),title:`Dropdown`,usage:`Для списка команд под кнопкой, например «Ещё». Для выбора значения формы используйте Select, для произвольного содержимого — Popover.`,primaryProps:[`items`,`onAction`,`selectedValue`,`open`,`onOpenChange`,`placement`,`disabled`],description:`Меню команд, открывающееся по нажатию на кнопку.`,adapterDescription:`DropdownAdapter связывает MenuAdapter и usePopover без оформления. Отдельные core и useDropdown не нужны: для собственной композиции используйте существующие behaviors, MenuAdapter и usePopover.`,notes:[(0,l.jsx)(l.Fragment,{children:`Передайте все свойства trigger одной кнопке.`}),(0,l.jsx)(l.Fragment,{children:`ArrowDown открывает меню с первого доступного пункта, ArrowUp — с последнего; Escape закрывает его и возвращает фокус.`}),(0,l.jsx)(l.Fragment,{children:`Открытие по наведению и вложенные подменю не поддерживаются.`}),(0,l.jsx)(l.Fragment,{children:`Для произвольного содержимого используйте Popover.`})],examples:[{id:`dropdown-actions`,title:`Действия с файлом`,description:`Откройте меню и выберите команду. «Удалить» недоступно. Пример показывает вызов onAction и закрытие меню: файл не скачивается и не изменяется.`,demo:(0,l.jsx)(d,{}),code:f},{id:`dropdown-controlled`,title:`Управление открытием и выбором`,description:`Кнопка «Открыть извне» меняет open из приложения. Выберите PDF или CSV: selectedValue отмечает текущий формат, onAction обновляет его, а onOpenChange закрывает меню. Экспорт здесь не запускается.`,demo:(0,l.jsx)(m,{}),code:h},{id:`dropdown-placement`,title:`Расположение и стрелка`,description:`Откройте оба меню по очереди. placement задаёт предпочтительное расположение, arrow добавляет стрелку. Если у края экрана места недостаточно, меню может изменить положение автоматически.`,demo:(0,l.jsx)(_,{}),code:v}]};function b(){return(0,l.jsx)(r,{component:`dropdown`,doc:y})}export{b as DropdownPage,y as dropdownDoc};