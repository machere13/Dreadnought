import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.CXtsTB8d.js";import{i}from"./Documentation.module.B65P84lz.js";import{t as a}from"./jsx-runtime.BzgyUtJl.js";import{t as o}from"./Button.COqypZuO.js";var s=e(t(),1),c=a(),l=[{value:`files`,label:`Открыть файлы`,group:`Навигация`,keywords:[`документы`]},{value:`archive`,label:`Открыть архив`,group:`Навигация`,disabled:!0},{value:`invite`,label:`Пригласить участника`,group:`Команда`}];function u(){let[e,t]=(0,s.useState)(``);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Команды проекта`,placeholder:`Найти действие`,items:l,onSelect:e=>t(e.label),children:e=>(0,c.jsx)(o,{...e,children:`Открыть команды`})}),e&&(0,c.jsx)(`p`,{role:`status`,children:e})]})}var d=`import { useState } from 'react';\r
import { Button, CommandPalette } from '@dreadnought/ui/react';\r
\r
const items = [\r
  { value: 'files', label: 'Открыть файлы', group: 'Навигация', keywords: ['документы'] },\r
  { value: 'archive', label: 'Открыть архив', group: 'Навигация', disabled: true },\r
  { value: 'invite', label: 'Пригласить участника', group: 'Команда' },\r
];\r
\r
export function CommandPaletteBasicDemo() {\r
  const [selected, setSelected] = useState('');\r
  return (\r
    <>\r
      <CommandPalette\r
        title="Команды проекта"\r
        placeholder="Найти действие"\r
        items={items}\r
        onSelect={(item) => setSelected(item.label)}\r
      >\r
        {(trigger) => <Button {...trigger}>Открыть команды</Button>}\r
      </CommandPalette>\r
      {selected && <p role="status">{selected}</p>}\r
    </>\r
  );\r
}\r
`,f=[{value:`/Dreadnought/components/table/`,label:`Table`,description:`Сортировка и выбор строк`},{value:`/Dreadnought/components/select/`,label:`Select`,description:`Одиночный и множественный выбор`}];function p(){let[e,t]=(0,s.useState)(``),[n,r]=(0,s.useState)(``),a=e.trim().toLowerCase(),l=f.filter(({label:e,description:t})=>`${e} ${t}`.toLowerCase().includes(a));return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Найти страницу`,query:e,onQueryChange:t,filter:!1,items:l,onSelect:e=>r(e.value),children:e=>(0,c.jsx)(o,{...e,children:`Найти страницу`})}),n&&(0,c.jsxs)(`p`,{role:`status`,children:[`Адрес страницы `,n]})]})}var m=`import { useState } from 'react';\r
import { Button, CommandPalette } from '@dreadnought/ui/react';\r
\r
const pages = [\r
  { value: '/Dreadnought/components/table/', label: 'Table', description: 'Сортировка и выбор строк' },\r
  { value: '/Dreadnought/components/select/', label: 'Select', description: 'Одиночный и множественный выбор' },\r
];\r
\r
export function CommandPaletteResultsDemo() {\r
  const [query, setQuery] = useState('');\r
  const [selected, setSelected] = useState('');\r
  const term = query.trim().toLowerCase();\r
  const results = pages.filter(({ label, description }) =>\r
    \`\${label} \${description}\`.toLowerCase().includes(term),\r
  );\r
\r
  return (\r
    <>\r
      <CommandPalette\r
        title="Найти страницу"\r
        query={query}\r
        onQueryChange={setQuery}\r
        filter={false}\r
        items={results}\r
        onSelect={(item) => setSelected(item.value)}\r
      >\r
        {(trigger) => <Button {...trigger}>Найти страницу</Button>}\r
      </CommandPalette>\r
      {selected && <p role="status">Адрес страницы {selected}</p>}\r
    </>\r
  );\r
}\r
`,h={...n(`commandpalette`),title:`CommandPalette`,description:`Модальное окно для поиска страницы или запуска действия.`,usage:`Когда пользователю нужно быстро найти действие или перейти в другой раздел. Поиск этой документации использует CommandPalette.`,primaryProps:[`items`,`onSelect`,`shortcut`,`query`,`onQueryChange`,`filter`,`loading`],adapterDescription:`CommandPaletteAdapter связывает поле поиска со списком команд и использует Modal для управления фокусом.`,logicDescription:`getCommandPaletteState фильтрует команды, группирует видимые результаты и вычисляет следующий доступный пункт.`,notes:[`Передавайте свойства триггера на кнопку целиком, включая ref.`,`Стрелки меняют активную команду, Enter запускает её, Escape закрывает окно.`,`Для Ctrl+K и ⌘K передайте shortcut. Включайте одно глобальное сочетание на документ.`,`Для внешнего поиска передавайте query, onQueryChange и filter={false}. Сохраняйте уникальные value.`],examples:[{id:`basic`,title:`Найти и выполнить команду`,description:`Введите «документы», чтобы найти команду по ключевому слову. Стрелка пропускает недоступный архив.`,demo:(0,c.jsx)(u,{}),code:d},{id:`results`,title:`Показать результаты своего поиска`,description:`Введите «сортировка». Приложение отфильтрует страницы, а палитра покажет результат. При выборе пример выводит адрес.`,demo:(0,c.jsx)(p,{}),code:m}]};function g(){return(0,c.jsx)(r,{component:`commandpalette`,doc:h})}export{g as CommandPalettePage,h as commandPaletteDoc};