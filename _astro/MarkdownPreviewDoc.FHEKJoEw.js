import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.CXtsTB8d.js";import{f as i}from"./Documentation.module.B65P84lz.js";import{t as a}from"./jsx-runtime.BzgyUtJl.js";import{t as o}from"./MarkdownPreview.D6C5lBZ8.js";var s=a(),c=`## План выпуска

Проверяем **готовность** новой версии и ~~старый план~~.

- [x] Компоненты проверены
- [ ] Документация обновлена

| Раздел | Статус |
| --- | --- |
| Компоненты | Готово |
| Документация | В работе |

> Выпуск состоится после обновления документации.

\`\`\`ts
const ready = false;
\`\`\`
`;function l(){return(0,s.jsx)(o,{value:c,"aria-label":`План выпуска в Markdown`})}var u=`import { MarkdownPreview } from '@dreadnought/ui/react';\r
\r
const value = \`## План выпуска\r
\r
Проверяем **готовность** новой версии и ~~старый план~~.\r
\r
- [x] Компоненты проверены\r
- [ ] Документация обновлена\r
\r
| Раздел | Статус |\r
| --- | --- |\r
| Компоненты | Готово |\r
| Документация | В работе |\r
\r
> Выпуск состоится после обновления документации.\r
\r
\\\`\\\`\\\`ts\r
const ready = false;\r
\\\`\\\`\\\`\r
\`;\r
\r
export function MarkdownPreviewDocumentDemo() {\r
  return <MarkdownPreview value={value} aria-label="План выпуска в Markdown" />;\r
}\r
`,d=e(t(),1);function f(){let[e,t]=(0,d.useState)(`## Заметки

Напишите **свой текст**.`);return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,s.jsx)(i,{"aria-label":`Исходный Markdown`,value:e,onChange:e=>t(e.target.value),rows:5}),(0,s.jsx)(`section`,{"aria-label":`Результат Markdown`,children:(0,s.jsx)(o,{value:e})})]})}var p=`import { useState } from 'react';\r
import { MarkdownPreview, TextArea } from '@dreadnought/ui/react';\r
\r
export function MarkdownPreviewLiveDemo() {\r
  const [value, setValue] = useState('## Заметки\\n\\nНапишите **свой текст**.');\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <TextArea\r
        aria-label="Исходный Markdown"\r
        value={value}\r
        onChange={(event) => setValue(event.target.value)}\r
        rows={5}\r
      />\r
      <section aria-label="Результат Markdown">\r
        <MarkdownPreview value={value} />\r
      </section>\r
    </div>\r
  );\r
}\r
`,m={...n(`markdownpreview`),title:`MarkdownPreview`,usage:`Для чтения описаний и документов в Markdown. Если текст нужно менять, используйте MarkdownEditor.`,primaryProps:[`value`],description:`Отображение Markdown с типографикой библиотеки: заголовки, списки, таблицы, ссылки и блоки кода.`,adapterDescription:`MarkdownPreviewAdapter разбирает CommonMark и GFM без оформления, пропускает сырой HTML и удаляет опасные URL.`,logicDescription:`Отображение относится к адаптеру, не к core. Для редактирования используйте MarkdownEditor и applyMarkdownCommand.`,notes:[`Не MDX: HTML, скрипты и код не выполняются.`,`Произвольные плагины не подключаются.`,`Внешние изображения могут загружаться из сети.`,`Длинные таблицы и блоки кода прокручиваются внутри компонента.`],examples:[{id:`document`,title:`Документ с таблицей и списком задач`,description:`Строка value превращается в оформленный документ: заголовок, выделение, список задач, таблицу, цитату и блок кода. Отметки задач здесь только отображаются — редактируйте исходный Markdown, чтобы их изменить.`,demo:(0,s.jsx)(l,{}),code:u},{id:`live`,title:`Просмотр изменяемого текста`,description:`Измените текст в поле: результат под ним обновится сразу. TextArea и MarkdownPreview получают одно состояние value. Для готового редактора с командами и переключением режимов используйте MarkdownEditor.`,demo:(0,s.jsx)(f,{}),code:p}]};function h(){return(0,s.jsx)(r,{component:`markdownpreview`,doc:m})}export{h as MarkdownPreviewPage,m as markdownPreviewDoc};