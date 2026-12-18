import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.DY2cLGcz.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{t as a}from"./Input.CXL5dkuH.js";import{t as o}from"./Tabs.O9StAoqz.js";var s=e(t(),1),c=i();function l(){let[e,t]=(0,s.useState)(`ready`);return(0,c.jsxs)(o,{value:e,onValueChange:t,children:[(0,c.jsxs)(o.List,{"aria-label":`Уровень библиотеки`,children:[(0,c.jsx)(o.Tab,{value:`ready`,children:`Компонент`}),(0,c.jsx)(o.Tab,{value:`adapter`,children:`Адаптер`}),(0,c.jsx)(o.Tab,{value:`logic`,children:`Логика`})]}),(0,c.jsx)(o.Panel,{value:`ready`,children:`Готовый компонент с темой.`}),(0,c.jsx)(o.Panel,{value:`adapter`,children:`Разметка и поведение без готовых стилей.`}),(0,c.jsx)(o.Panel,{value:`logic`,children:`Состояние и функции для своего компонента.`})]})}var u=`import { useState } from 'react';\r
import { Tabs } from '@dreadnought/ui/react';\r
\r
export function TabsBasicDemo() {\r
  const [value, setValue] = useState('ready');\r
  return (\r
    <Tabs value={value} onValueChange={setValue}>\r
      <Tabs.List aria-label="Уровень библиотеки">\r
        <Tabs.Tab value="ready">Компонент</Tabs.Tab>\r
        <Tabs.Tab value="adapter">Адаптер</Tabs.Tab>\r
        <Tabs.Tab value="logic">Логика</Tabs.Tab>\r
      </Tabs.List>\r
      <Tabs.Panel value="ready">Готовый компонент с темой.</Tabs.Panel>\r
      <Tabs.Panel value="adapter">Разметка и поведение без готовых стилей.</Tabs.Panel>\r
      <Tabs.Panel value="logic">Состояние и функции для своего компонента.</Tabs.Panel>\r
    </Tabs>\r
  );\r
}\r
`;function d(){return(0,c.jsxs)(o,{defaultValue:`ready`,orientation:`vertical`,children:[(0,c.jsxs)(o.List,{"aria-label":`Вертикальные разделы`,children:[(0,c.jsx)(o.Tab,{value:`ready`,children:`Компонент`}),(0,c.jsx)(o.Tab,{value:`adapter`,children:`Адаптер`}),(0,c.jsx)(o.Tab,{value:`logic`,children:`Логика`})]}),(0,c.jsx)(o.Panel,{value:`ready`,children:`Готовый компонент с темой.`}),(0,c.jsx)(o.Panel,{value:`adapter`,children:`Разметка и поведение без готовых стилей.`}),(0,c.jsx)(o.Panel,{value:`logic`,children:`Состояние и функции для своего компонента.`})]})}var f=`import { Tabs } from '@dreadnought/ui/react';\r
\r
export function TabsVerticalDemo() {\r
  return (\r
    <Tabs defaultValue="ready" orientation="vertical">\r
      <Tabs.List aria-label="Вертикальные разделы">\r
        <Tabs.Tab value="ready">Компонент</Tabs.Tab>\r
        <Tabs.Tab value="adapter">Адаптер</Tabs.Tab>\r
        <Tabs.Tab value="logic">Логика</Tabs.Tab>\r
      </Tabs.List>\r
      <Tabs.Panel value="ready">Готовый компонент с темой.</Tabs.Panel>\r
      <Tabs.Panel value="adapter">Разметка и поведение без готовых стилей.</Tabs.Panel>\r
      <Tabs.Panel value="logic">Состояние и функции для своего компонента.</Tabs.Panel>\r
    </Tabs>\r
  );\r
}\r
`,p=[{value:`overview`,label:`Обзор`},{value:`getting-started`,label:`Начало работы`},{value:`components`,label:`Компоненты`},{value:`theming`,label:`Оформление`},{value:`accessibility`,label:`Доступность`},{value:`api`,label:`API`},{value:`examples`,label:`Примеры`},{value:`faq`,label:`Вопросы`}];function m(){return(0,c.jsx)(`div`,{style:{width:`100%`,maxWidth:`24rem`},children:(0,c.jsxs)(o,{defaultValue:`overview`,children:[(0,c.jsx)(o.List,{"aria-label":`Разделы документа`,moreLabel:`Остальные разделы`,children:p.map(e=>(0,c.jsx)(o.Tab,{value:e.value,children:e.label},e.value))}),p.map(e=>(0,c.jsxs)(o.Panel,{value:e.value,children:[`Раздел: `,e.label]},e.value))]})})}var h=`import { Tabs } from '@dreadnought/ui/react';\r
\r
const sections = [\r
  { value: 'overview', label: 'Обзор' },\r
  { value: 'getting-started', label: 'Начало работы' },\r
  { value: 'components', label: 'Компоненты' },\r
  { value: 'theming', label: 'Оформление' },\r
  { value: 'accessibility', label: 'Доступность' },\r
  { value: 'api', label: 'API' },\r
  { value: 'examples', label: 'Примеры' },\r
  { value: 'faq', label: 'Вопросы' },\r
];\r
\r
export function TabsOverflowDemo() {\r
  return (\r
    <div style={{ width: '100%', maxWidth: '24rem' }}>\r
      <Tabs defaultValue="overview">\r
        <Tabs.List aria-label="Разделы документа" moreLabel="Остальные разделы">\r
          {sections.map((section) => (\r
            <Tabs.Tab key={section.value} value={section.value}>\r
              {section.label}\r
            </Tabs.Tab>\r
          ))}\r
        </Tabs.List>\r
        {sections.map((section) => (\r
          <Tabs.Panel key={section.value} value={section.value}>\r
            Раздел: {section.label}\r
          </Tabs.Panel>\r
        ))}\r
      </Tabs>\r
    </div>\r
  );\r
}\r
`,g=[`eager`,`lazy`,`unmount`];function _(){return(0,c.jsxs)(o,{defaultValue:`eager`,children:[(0,c.jsx)(o.List,{"aria-label":`Режим содержимого`,children:g.map(e=>(0,c.jsx)(o.Tab,{value:e,children:e},e))}),g.map(e=>(0,c.jsx)(o.Panel,{value:e,mountPolicy:e,children:(0,c.jsx)(a,{"aria-label":`Текст ${e}`,placeholder:`Введите текст`})},e))]})}var v=`import { Input, Tabs } from '@dreadnought/ui/react';\r
\r
const policies = ['eager', 'lazy', 'unmount'] as const;\r
\r
export function TabsLifecycleDemo() {\r
  return (\r
    <Tabs defaultValue="eager">\r
      <Tabs.List aria-label="Режим содержимого">\r
        {policies.map((policy) => (\r
          <Tabs.Tab key={policy} value={policy}>\r
            {policy}\r
          </Tabs.Tab>\r
        ))}\r
      </Tabs.List>\r
      {policies.map((policy) => (\r
        <Tabs.Panel key={policy} value={policy} mountPolicy={policy}>\r
          <Input aria-label={\`Текст \${policy}\`} placeholder="Введите текст" />\r
        </Tabs.Panel>\r
      ))}\r
    </Tabs>\r
  );\r
}\r
`,y={...n(`tabs`),title:`Tabs`,usage:`Для переключения связанных разделов внутри одной страницы. Для переходов на отдельные страницы используйте ссылки или Menu.`,primaryProps:[`value`,`defaultValue`,`onValueChange`,`orientation`,`Tabs.List.aria-label`,`Tabs.Tab.value`,`Tabs.Panel.value`,`Tabs.Panel.mountPolicy`],description:`Вкладки для переключения разделов внутри одной страницы.`,adapterDescription:`Составной адаптер сохраняет связи вкладок и панелей, управление фокусом и клавиатурой, но не подключает тему.`,logicDescription:`Хук управляет выбранным значением; при собственной разметке семантику и клавиатурное поведение нужно реализовать самостоятельно.`,examples:[{id:`basic`,title:`Переключение разделов`,description:`Нажмите «Адаптер» или «Логика»: под вкладками изменится содержимое. value хранит выбранный раздел в React, onValueChange обновляет его. Стрелки влево/вправо, Home и End переключают вкладки с клавиатуры.`,demo:(0,c.jsx)(l,{}),code:u},{id:`vertical`,title:`Вертикальные вкладки`,description:`orientation="vertical" располагает список слева от панели. ArrowUp и ArrowDown переключают разделы, а не горизонтальные стрелки. Здесь defaultValue задаёт начальный раздел, дальнейший выбор хранится внутри Tabs.`,demo:(0,c.jsx)(d,{}),code:f},{id:`overflow`,title:`Меню вкладок, которые не помещаются`,description:`Откройте «Остальные разделы» кнопкой с тремя точками и выберите скрытую вкладку — появится её панель. В примере ширина ограничена 24rem; Tabs сам определяет, какие вкладки не помещаются.`,demo:(0,c.jsx)(m,{}),code:h},{id:`lifecycle`,title:`Сохранение и сброс состояния панели`,description:`Введите текст в каждой вкладке, переключитесь и вернитесь. eager создаёт поле сразу, lazy — при первом открытии; оба сохраняют введённый текст. unmount удаляет поле при закрытии, поэтому текст сбросится. mountPolicy управляет содержимым панели, не внешним состоянием приложения.`,demo:(0,c.jsx)(_,{}),code:v}],notes:[`Скрытие панели не приостанавливает эффекты её сохранённого содержимого.`,`unmount очищает эффекты и локальное состояние.`,`Меню переполнения требует Popover API браузера.`,`Для переполнения вертикального списка ограничьте высоту через Tabs.List slotProps.container.style.maxHeight.`,`При динамическом списке используйте стабильные keys.`]};function b(){return(0,c.jsx)(r,{component:`tabs`,doc:y})}export{b as TabsPage,y as tabsDoc};