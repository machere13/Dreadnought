import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.DjsrwVlv.js";import{s as i}from"./Documentation.module.DT1gzaXo.js";import{t as a}from"./jsx-runtime.BzgyUtJl.js";import{r as o}from"./menuPresentation.m9t7rN1X.js";import{t as s}from"./Button.COqypZuO.js";var c=e(t(),1),l=a(),u=[{value:`copy`,label:`Копировать`},{value:`export`,label:`Экспорт`,children:[{value:`pdf`,label:`PDF`},{value:`csv`,label:`CSV`}]},{value:`delete`,label:`Удалить`,disabled:!0}];function d(){let[e,t]=(0,c.useState)(``);return(0,l.jsxs)(`div`,{style:{display:`grid`,gap:12,maxWidth:`20rem`},children:[(0,l.jsx)(i,{"aria-label":`Действия примера`,items:u,onAction:t}),(0,l.jsx)(`p`,{role:`status`,children:e?`Действие: ${e}`:`Выберите действие`})]})}var f=`import { useState } from 'react';\r
import { Menu } from '@dreadnought/ui/react';\r
\r
const items = [\r
  { value: 'copy', label: 'Копировать' },\r
  {\r
    value: 'export',\r
    label: 'Экспорт',\r
    children: [\r
      { value: 'pdf', label: 'PDF' },\r
      { value: 'csv', label: 'CSV' },\r
    ],\r
  },\r
  { value: 'delete', label: 'Удалить', disabled: true },\r
];\r
\r
export function MenuActionsDemo() {\r
  const [action, setAction] = useState('');\r
  return (\r
    <div style={{ display: 'grid', gap: 12, maxWidth: '20rem' }}>\r
      <Menu aria-label="Действия примера" items={items} onAction={setAction} />\r
      <p role="status">{action ? \`Действие: \${action}\` : 'Выберите действие'}</p>\r
    </div>\r
  );\r
}\r
`,p=[{value:`document`,type:`group`,label:`Документ`,children:[{value:`save`,label:`Сохранить`},{value:`rename`,label:`Переименовать`}]},{value:`divider`,type:`divider`},{value:`settings`,type:`group`,label:`Настройки`,children:[{value:`preferences`,label:`Параметры`},{value:`permissions`,label:`Права доступа`,disabled:!0}]}];function m(){let[e,t]=(0,c.useState)(``);return(0,l.jsxs)(`div`,{style:{display:`grid`,gap:12,maxWidth:`20rem`},children:[(0,l.jsx)(i,{"aria-label":`Сгруппированные действия`,items:p,selectedValue:e,onAction:t}),(0,l.jsx)(`p`,{role:`status`,children:e?`Действие: ${e}`:`Выберите действие`})]})}var h=`import { useState } from 'react';\r
import { Menu } from '@dreadnought/ui/react';\r
\r
const items = [\r
  {\r
    value: 'document',\r
    type: 'group',\r
    label: 'Документ',\r
    children: [\r
      { value: 'save', label: 'Сохранить' },\r
      { value: 'rename', label: 'Переименовать' },\r
    ],\r
  },\r
  { value: 'divider', type: 'divider' },\r
  {\r
    value: 'settings',\r
    type: 'group',\r
    label: 'Настройки',\r
    children: [\r
      { value: 'preferences', label: 'Параметры' },\r
      { value: 'permissions', label: 'Права доступа', disabled: true },\r
    ],\r
  },\r
] as const;\r
\r
export function MenuGroupsDemo() {\r
  const [action, setAction] = useState('');\r
  return (\r
    <div style={{ display: 'grid', gap: 12, maxWidth: '20rem' }}>\r
      <Menu\r
        aria-label="Сгруппированные действия"\r
        items={items}\r
        selectedValue={action}\r
        onAction={setAction}\r
      />\r
      <p role="status">{action ? \`Действие: \${action}\` : 'Выберите действие'}</p>\r
    </div>\r
  );\r
}\r
`;function g(){let e=(0,c.useId)(),[t,n]=(0,c.useState)(`overview`),r=[{value:`overview`,label:`Описание примера`,href:`#${e}-overview`},{value:`usage`,label:`Использование примера`,href:`#${e}-usage`}];return(0,l.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,l.jsx)(i,{mode:`navigation`,"aria-label":`Навигация примера`,items:r,selectedValue:t,onAction:n}),(0,l.jsxs)(`section`,{id:`${e}-overview`,children:[(0,l.jsx)(`h4`,{children:`Описание примера`}),(0,l.jsx)(`p`,{children:`Пункты меню ведут к разделам на этой странице.`})]}),(0,l.jsxs)(`section`,{id:`${e}-usage`,children:[(0,l.jsx)(`h4`,{children:`Использование примера`}),(0,l.jsx)(`p`,{children:`Выберите ссылку: адрес получит якорь, а текущий пункт — aria-current="page".`})]})]})}var _=`import { useId, useState } from 'react';\r
import { Menu } from '@dreadnought/ui/react';\r
\r
export function MenuNavigationDemo() {\r
  const id = useId();\r
  const [selected, setSelected] = useState('overview');\r
  const items = [\r
    { value: 'overview', label: 'Описание примера', href: \`#\${id}-overview\` },\r
    { value: 'usage', label: 'Использование примера', href: \`#\${id}-usage\` },\r
  ];\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <Menu\r
        mode="navigation"\r
        aria-label="Навигация примера"\r
        items={items}\r
        selectedValue={selected}\r
        onAction={setSelected}\r
      />\r
      <section id={\`\${id}-overview\`}>\r
        <h4>Описание примера</h4>\r
        <p>Пункты меню ведут к разделам на этой странице.</p>\r
      </section>\r
      <section id={\`\${id}-usage\`}>\r
        <h4>Использование примера</h4>\r
        <p>Выберите ссылку: адрес получит якорь, а текущий пункт — aria-current="page".</p>\r
      </section>\r
    </div>\r
  );\r
}\r
`,v=[{value:`save`,label:`Сохранить`},{value:`delete`,label:`Удалить`,disabled:!0},{value:`copy`,label:`Копировать`}];function y(){let[e,t]=(0,c.useState)(`—`),n=o({items:v,onAction:t,"aria-label":`Свои команды`,style:{display:`flex`,gap:8,flexWrap:`wrap`}});return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(`div`,{...n.rootProps,children:n.rows.map(e=>(0,l.jsx)(s,{...n.getItemProps(e.key),variant:`outlined`,children:(0,l.jsx)(`strong`,{children:e.record.label})},e.key))}),(0,l.jsxs)(`p`,{children:[`Последняя команда: `,e]})]})}var b=`import { useState } from 'react';\r
import { useMenu } from '@dreadnought/react/logic';\r
import { Button } from '@dreadnought/ui/react';\r
\r
const items = [\r
  { value: 'save', label: 'Сохранить' },\r
  { value: 'delete', label: 'Удалить', disabled: true },\r
  { value: 'copy', label: 'Копировать' },\r
];\r
\r
export function MenuCompositionDemo() {\r
  const [action, setAction] = useState('—');\r
  const menu = useMenu({\r
    items,\r
    onAction: setAction,\r
    'aria-label': 'Свои команды',\r
    style: { display: 'flex', gap: 8, flexWrap: 'wrap' },\r
  });\r
  return (\r
    <>\r
      <div {...menu.rootProps}>\r
        {menu.rows.map((row) => (\r
          <Button key={row.key} {...menu.getItemProps(row.key)} variant="outlined">\r
            <strong>{row.record.label}</strong>\r
          </Button>\r
        ))}\r
      </div>\r
      <p>Последняя команда: {action}</p>\r
    </>\r
  );\r
}\r
`,x={...n(`menu`),title:`Menu`,usage:`Для навигации или списка команд с группами и подменю. Если список нужно открыть поверх страницы по кнопке, используйте Dropdown.`,primaryProps:[`items`,`mode`,`onAction`,`selectedValue`,`openKeys`,`onOpenKeysChange`],description:`Список команд или навигационных ссылок с группами и подменю.`,adapterDescription:`MenuAdapter задаёт разметку, выбор и клавиатурную навигацию без оформления.`,logicDescription:`getVisibleMenuRows рассчитывает видимость и ограничения пунктов; getTreeKeyAction, getNextEnabledValue и getTypeaheadValue задают клавиатурные правила.`,examples:[{id:`actions`,title:`Действия и вложенное меню`,description:`Нажмите «Копировать» — результат покажет ключ copy. Откройте «Экспорт» и выберите PDF или CSV: onAction получит ключ конечного пункта. Само раскрытие не запускает действие, «Удалить» недоступен. Это демонстрация callback: копирование и экспорт файлов здесь не выполняются.`,demo:(0,l.jsx)(d,{}),code:f},{id:`groups`,title:`Группы и разделитель`,description:`«Документ» и «Настройки» — подписи групп, не действия. Стрелки перемещают фокус между доступными пунктами, пропуская подписи, разделитель и «Права доступа». Выбранный пункт хранится через selectedValue, его ключ появляется под меню.`,demo:(0,l.jsx)(m,{}),code:h},{id:`navigation`,title:`Навигация настоящими ссылками`,description:`Выберите «Использование примера»: ссылка ведёт к разделу ниже и меняет якорь страницы. mode="navigation" создаёт ссылки с href, выбранная получает aria-current="page". В этом примере selectedValue обновляет onAction; в приложении его обычно берут из текущего маршрута.`,demo:(0,l.jsx)(g,{}),code:_},{id:`composition`,title:`Свои элементы с готовым поведением`,description:`useMenu даёт rootProps и getItemProps для своих кнопок. Стрелки, поиск по буквам, пропуск disabled и onAction работают как в Menu. Для ссылок используйте getLinkProps; для вложенности — getSubmenuProps, getGroupProps и getGroupLabelProps.`,demo:(0,l.jsx)(y,{}),code:b}],notes:[`В режиме действий стрелки, Home/End и поиск по буквам меняют фокус.`,`ArrowRight раскрывает подменю, ArrowLeft возвращает к родителю.`,`Группы и разделители не фокусируются.`,`openKeys/onOpenKeysChange управляют раскрытием, defaultOpenKeys задаёт начальное состояние.`,`Подменю раскрываются внутри списка, не в боковом всплывающем окне.`]};function S(){return(0,l.jsx)(r,{component:`menu`,doc:x})}export{S as MenuPage,x as menuDoc};