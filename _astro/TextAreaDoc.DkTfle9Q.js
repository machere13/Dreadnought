import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.CXtsTB8d.js";import{f as i}from"./Documentation.module.B65P84lz.js";import{t as a}from"./jsx-runtime.BzgyUtJl.js";var o=e(t(),1),s=a();function c(){let e=(0,o.useId)();return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,s.jsx)(`label`,{htmlFor:e,children:`Заметки`}),(0,s.jsx)(i,{id:e,name:`notes`,rows:3,autoSize:!0,maxRows:8,allowClear:!0,showCount:!0,maxLength:200,clearLabel:`Очистить заметки`,placeholder:`Введите текст…`})]})}var l=`import { useId } from 'react';\r
import { TextArea } from '@dreadnought/ui/react';\r
\r
export function TextAreaAutoSizeDemo() {\r
  const id = useId();\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <label htmlFor={id}>Заметки</label>\r
      <TextArea\r
        id={id}\r
        name="notes"\r
        rows={3}\r
        autoSize\r
        maxRows={8}\r
        allowClear\r
        showCount\r
        maxLength={200}\r
        clearLabel="Очистить заметки"\r
        placeholder="Введите текст…"\r
      />\r
    </div>\r
  );\r
}\r
`;function u(){let e=(0,o.useId)();return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,s.jsx)(`label`,{htmlFor:e,children:`Комментарий`}),(0,s.jsx)(i,{id:e,rows:3,minRows:2,maxRows:6,placeholder:`Высоту можно изменить вручную`})]})}var d=`import { useId } from 'react';\r
import { TextArea } from '@dreadnought/ui/react';\r
\r
export function TextAreaResizeDemo() {\r
  const id = useId();\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <label htmlFor={id}>Комментарий</label>\r
      <TextArea\r
        id={id}\r
        rows={3}\r
        minRows={2}\r
        maxRows={6}\r
        placeholder="Высоту можно изменить вручную"\r
      />\r
    </div>\r
  );\r
}\r
`;function f(){let e=(0,o.useId)();return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,s.jsx)(`label`,{htmlFor:`${e}-filled`,children:`Компактные заметки`}),(0,s.jsx)(i,{id:`${e}-filled`,controlSize:`compact`,variant:`filled`,autoSize:!0,maxRows:4,allowClear:!0,showCount:!0,placeholder:`Компактное заполненное поле`}),(0,s.jsx)(`label`,{htmlFor:`${e}-borderless`,children:`Заметки без рамки`}),(0,s.jsx)(i,{id:`${e}-borderless`,variant:`borderless`,rows:2,placeholder:`Без рамки`})]})}var p=`import { useId } from 'react';\r
import { TextArea } from '@dreadnought/ui/react';\r
\r
export function TextAreaAppearanceDemo() {\r
  const id = useId();\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <label htmlFor={\`\${id}-filled\`}>Компактные заметки</label>\r
      <TextArea\r
        id={\`\${id}-filled\`}\r
        controlSize="compact"\r
        variant="filled"\r
        autoSize\r
        maxRows={4}\r
        allowClear\r
        showCount\r
        placeholder="Компактное заполненное поле"\r
      />\r
      <label htmlFor={\`\${id}-borderless\`}>Заметки без рамки</label>\r
      <TextArea id={\`\${id}-borderless\`} variant="borderless" rows={2} placeholder="Без рамки" />\r
    </div>\r
  );\r
}\r
`,m={...n(`textarea`),title:`TextArea`,usage:`Для заметок, комментариев и другого многострочного текста. Для форматированного документа с предпросмотром используйте MarkdownEditor.`,primaryProps:[`rows`,`autoSize`,`minRows`,`maxRows`,`allowClear`,`showCount`,`disabled`,`readOnly`],description:`Многострочное текстовое поле с автоматической или ручной настройкой высоты.`,adapterDescription:`Адаптер сохраняет нативное поле и управление высотой, но не задаёт оформление.`,logicDescription:`При своей разметке передайте textAreaRef нативному textarea, чтобы работал autoSize.`,examples:[{id:`auto-size`,title:`Заметки с автоматической высотой`,description:`Введите несколько строк: autoSize увеличит высоту поля до восьми строк, затем появится внутренний скролл. Начальная высота — три строки. maxLength ограничивает ввод 200 символами, showCount показывает длину, крестик очищает заметку и возвращает фокус.`,demo:(0,s.jsx)(c,{}),code:l},{id:`resize`,title:`Ручное изменение высоты`,description:`Потяните за нижний угол поля. Без autoSize высоту можно менять вручную: rows задаёт начальные три строки, minRows и maxRows ограничивают её двумя и шестью строками. Сам ввод текста высоту не увеличивает.`,demo:(0,s.jsx)(u,{}),code:d},{id:`appearance`,title:`Компактное поле и поле без рамки`,description:`Первое поле сочетает compact, filled и авторазмер до четырёх строк. Второе использует borderless и начальную высоту две строки. Это те же многострочные поля с разным оформлением, не отдельные типы данных.`,demo:(0,s.jsx)(f,{}),code:p}],notes:[`autoSize отключает ручное растягивание.`,`rows, minRows и maxRows задаются положительными целыми числами; minRows не должен превышать maxRows.`,`className, style и ref относятся к самому textarea.`,`Счётчик использует длину UTF-16, как нативный maxLength.`]};function h(){return(0,s.jsx)(r,{component:`textarea`,doc:m})}export{h as TextAreaPage,m as textareaDoc};