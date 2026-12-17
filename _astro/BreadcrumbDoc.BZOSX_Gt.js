import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.CXtsTB8d.js";import{c as i}from"./Documentation.module.B65P84lz.js";import{t as a}from"./jsx-runtime.BzgyUtJl.js";var o=a();function s(){return(0,o.jsx)(i,{"aria-label":`Пример пути`,items:[{label:`Главная`,href:`/Dreadnought/docs/`},{label:`Компоненты`},{label:`Button`}]})}var c=`import { Breadcrumb } from '@dreadnought/ui/react';\r
\r
export function BreadcrumbBasicDemo() {\r
  return (\r
    <Breadcrumb\r
      aria-label="Пример пути"\r
      items={[{ label: 'Главная', href: '/' }, { label: 'Компоненты' }, { label: 'Button' }]}\r
    />\r
  );\r
}\r
`,l=e(t(),1);function u(){let e=(0,l.useId)(),t=`${e}-overview`,n=`${e}-sections`;return(0,o.jsxs)(`div`,{style:{display:`grid`,gap:24},children:[(0,o.jsx)(i,{"aria-label":`Путь по разделам примера`,items:[{label:`Обзор проекта`,href:`#${t}`},{label:`Разделы проекта`,href:`#${n}`},{label:`Текущий пример`}]}),(0,o.jsxs)(`section`,{id:t,children:[(0,o.jsx)(`h4`,{children:`Обзор проекта`}),(0,o.jsx)(`p`,{children:`Назначение и возможности проекта.`})]}),(0,o.jsxs)(`section`,{id:n,children:[(0,o.jsx)(`h4`,{children:`Разделы проекта`}),(0,o.jsx)(`p`,{children:`Ссылки в пути ведут к этим разделам на той же странице.`})]})]})}var d=`import { useId } from 'react';\r
import { Breadcrumb } from '@dreadnought/ui/react';\r
\r
export function BreadcrumbAnchorsDemo() {\r
  const id = useId();\r
  const overviewId = \`\${id}-overview\`;\r
  const sectionsId = \`\${id}-sections\`;\r
  return (\r
    <div style={{ display: 'grid', gap: 24 }}>\r
      <Breadcrumb\r
        aria-label="Путь по разделам примера"\r
        items={[\r
          { label: 'Обзор проекта', href: \`#\${overviewId}\` },\r
          { label: 'Разделы проекта', href: \`#\${sectionsId}\` },\r
          { label: 'Текущий пример' },\r
        ]}\r
      />\r
      <section id={overviewId}>\r
        <h4>Обзор проекта</h4>\r
        <p>Назначение и возможности проекта.</p>\r
      </section>\r
      <section id={sectionsId}>\r
        <h4>Разделы проекта</h4>\r
        <p>Ссылки в пути ведут к этим разделам на той же странице.</p>\r
      </section>\r
    </div>\r
  );\r
}\r
`,f={...n(`breadcrumb`),title:`Breadcrumb`,usage:`Для пути по вложенным страницам и возврата на уровень выше. Breadcrumb дополняет основную навигацию, а не заменяет её.`,primaryProps:[`items`,`aria-label`],description:`Навигационный путь от родительских разделов до текущей страницы.`,adapterDescription:`Адаптер создаёт навигационный список со ссылками и обозначением текущей страницы, но оставляет оформление вам.`,notes:[(0,o.jsxs)(o.Fragment,{children:[`Последний элемент получает `,(0,o.jsx)(`code`,{children:`aria-current="page"`}),`.`]}),(0,o.jsxs)(o.Fragment,{children:[`Без `,(0,o.jsx)(`code`,{children:`href`}),` элемент выводится текстом; пустой список не создаёт навигационную область.`]})],examples:[{id:`breadcrumb-basic`,title:`Ссылки и текущая страница`,description:`Пример пути к странице Button: «Главная» ведёт на главную документации. У «Компоненты» нет href, поэтому это текст. Последний пункт обозначает текущую страницу примера, а не страницу этой документации.`,demo:(0,o.jsx)(s,{}),code:c},{id:`breadcrumb-anchors`,title:`Рабочие переходы по разделам`,description:`Первые два пункта ведут к разделам ниже. Их href совпадают с id разделов; useId позволяет размещать несколько таких примеров без конфликтов. Breadcrumb не создаёт маршруты — адреса задаёт приложение.`,demo:(0,o.jsx)(u,{}),code:d}]};function p(){return(0,o.jsx)(r,{component:`breadcrumb`,doc:f})}export{p as BreadcrumbPage,f as breadcrumbDoc};