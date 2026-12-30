import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.Bl6v3xK0.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{t as a}from"./CodeBlock.D-0kCMkd.js";var o=e(t(),1),s=i();function c(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,s.jsx)(a,{code:`const answer = 42;
`,language:`ts`,copyLabels:{copy:`Копировать пример`,copied:`Пример скопирован`,error:`Не удалось скопировать пример`},onCopy:()=>t(!1),onCopyError:()=>t(!0)}),e&&(0,s.jsx)(`p`,{role:`alert`,children:`Не удалось скопировать. Повторите попытку или выделите код и скопируйте вручную.`})]})}var l=`import { useState } from 'react';\r
import { CodeBlock } from '@dreadnought/ui/react';\r
\r
export function CodeBlockCopyDemo() {\r
  const [error, setError] = useState(false);\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <CodeBlock\r
        code={'const answer = 42;\\n'}\r
        language="ts"\r
        copyLabels={{\r
          copy: 'Копировать пример',\r
          copied: 'Пример скопирован',\r
          error: 'Не удалось скопировать пример',\r
        }}\r
        onCopy={() => setError(false)}\r
        onCopyError={() => setError(true)}\r
      />\r
      {error && (\r
        <p role="alert">\r
          Не удалось скопировать. Повторите попытку или выделите код и скопируйте вручную.\r
        </p>\r
      )}\r
    </div>\r
  );\r
}\r
`;function u(){return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,s.jsx)(a,{code:`def greet(name):
    return f"Hello, {name}"
`,language:`python`,copyable:!1}),(0,s.jsx)(a,{code:`npm install @dreadnought/ui`,copyable:!1})]})}var d=`import { CodeBlock } from '@dreadnought/ui/react';\r
\r
export function CodeBlockDisplayDemo() {\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <CodeBlock\r
        code={'def greet(name):\\n    return f"Hello, {name}"\\n'}\r
        language="python"\r
        copyable={false}\r
      />\r
      <CodeBlock code="npm install @dreadnought/ui" copyable={false} />\r
    </div>\r
  );\r
}\r
`,f={...n(`codeblock`),title:`CodeBlock`,usage:`Для исходного кода, команды или конфигурации, которую нужно прочитать и скопировать. Для редактирования текста используйте TextArea или MarkdownEditor.`,primaryProps:[`code`,`language`,`copyable`,`onCopy`,`onCopyError`],description:`Исходный код с сохранением форматирования и кнопкой копирования.`,adapterDescription:`Адаптер сохраняет структуру блока, действие копирования и доступные подписи, но не подключает оформление.`,logicDescription:`Для полностью своей разметки используйте действие copy из core и самостоятельно показывайте состояние копирования.`,notes:[(0,s.jsx)(s.Fragment,{children:`Подтверждение копирования исчезает автоматически.`}),(0,s.jsxs)(s.Fragment,{children:[`Если `,(0,s.jsx)(`code`,{children:`copyable=false`}),` и язык не указан, заголовок блока не создаётся.`]}),(0,s.jsx)(s.Fragment,{children:`Подсветка синтаксиса пока не предусмотрена.`})],examples:[{id:`codeblock-copy`,title:`Копирование и обработка ошибки`,description:`Нажмите значок копирования — в буфер попадёт код с переводами строк. Подтверждение исчезнет автоматически. При ошибке доступа к буферу пример покажет сообщение; успешная повторная попытка его уберёт.`,demo:(0,s.jsx)(c,{}),code:l},{id:`codeblock-display`,title:`Текст без кнопки копирования`,description:`copyable={false} скрывает кнопку. language="python" оставляет подпись языка; без language исчезает и шапка. Отступы и переводы строк сохраняются, но код не выполняется и не подсвечивается.`,demo:(0,s.jsx)(u,{}),code:d}]};function p(){return(0,s.jsx)(r,{component:`codeblock`,doc:f})}export{p as CodeBlockPage,f as codeBlockDoc};