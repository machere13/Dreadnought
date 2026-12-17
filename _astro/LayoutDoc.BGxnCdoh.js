import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.CXtsTB8d.js";import{s as i}from"./Documentation.module.B65P84lz.js";import{t as a}from"./jsx-runtime.BzgyUtJl.js";import{t as o}from"./Button.COqypZuO.js";var s=a();function c(){return(0,s.jsxs)(i,{style:{minHeight:`18rem`},children:[(0,s.jsx)(i.Header,{children:`Шапка`}),(0,s.jsxs)(i,{direction:`horizontal`,children:[(0,s.jsx)(i.Sidebar,{"aria-label":`Пример боковой области`,expandLabel:`Открыть пример меню`,collapseLabel:`Свернуть пример меню`,children:(0,s.jsx)(`nav`,{"aria-label":`Разделы примера`,children:(0,s.jsx)(o,{href:`/Dreadnought/getting-started/`,variant:`ghosted`,size:`compact`,children:`Начало работы`})})}),(0,s.jsx)(i.Content,{children:`Основное содержимое`})]}),(0,s.jsx)(i.Footer,{children:`Подвал на всю ширину`})]})}var l=`import { Button, Layout } from '@dreadnought/ui/react';\r
\r
export function LayoutFullFooterDemo() {\r
  return (\r
    <Layout style={{ minHeight: '18rem' }}>\r
      <Layout.Header>Шапка</Layout.Header>\r
      <Layout direction="horizontal">\r
        <Layout.Sidebar\r
          aria-label="Пример боковой области"\r
          expandLabel="Открыть пример меню"\r
          collapseLabel="Свернуть пример меню"\r
        >\r
          <nav aria-label="Разделы примера">\r
            <Button href="/Dreadnought/getting-started/" variant="ghosted" size="compact">\r
              Начало работы\r
            </Button>\r
          </nav>\r
        </Layout.Sidebar>\r
        <Layout.Content>Основное содержимое</Layout.Content>\r
      </Layout>\r
      <Layout.Footer>Подвал на всю ширину</Layout.Footer>\r
    </Layout>\r
  );\r
}\r
`;function u(){return(0,s.jsxs)(i,{style:{minHeight:`18rem`},children:[(0,s.jsx)(i.Header,{children:`Шапка`}),(0,s.jsxs)(i,{direction:`horizontal`,children:[(0,s.jsx)(i.Sidebar,{"aria-label":`Боковая область второго макета`,expandLabel:`Открыть второе меню`,collapseLabel:`Свернуть второе меню`,children:`Боковая область`}),(0,s.jsxs)(i,{children:[(0,s.jsx)(i.Content,{children:`Основное содержимое`}),(0,s.jsx)(i.Footer,{children:`Подвал в колонке содержимого`})]})]})]})}var d=`import { Layout } from '@dreadnought/ui/react';\r
\r
export function LayoutContentFooterDemo() {\r
  return (\r
    <Layout style={{ minHeight: '18rem' }}>\r
      <Layout.Header>Шапка</Layout.Header>\r
      <Layout direction="horizontal">\r
        <Layout.Sidebar\r
          aria-label="Боковая область второго макета"\r
          expandLabel="Открыть второе меню"\r
          collapseLabel="Свернуть второе меню"\r
        >\r
          Боковая область\r
        </Layout.Sidebar>\r
        <Layout>\r
          <Layout.Content>Основное содержимое</Layout.Content>\r
          <Layout.Footer>Подвал в колонке содержимого</Layout.Footer>\r
        </Layout>\r
      </Layout>\r
    </Layout>\r
  );\r
}\r
`,f=e(t(),1);function p(){let[e,t]=(0,f.useState)(!0);return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:16,justifyItems:`start`},children:[(0,s.jsx)(o,{onClick:()=>t(e=>!e),children:e?`Развернуть панель извне`:`Свернуть панель извне`}),(0,s.jsxs)(i,{direction:`horizontal`,style:{minHeight:`12rem`,width:`100%`},children:[(0,s.jsx)(i.Sidebar,{"aria-label":`Управляемая боковая область`,collapsed:e,onCollapsedChange:t,expandLabel:`Открыть управляемое меню`,collapseLabel:`Свернуть управляемое меню`,children:`Содержимое боковой области`}),(0,s.jsx)(i.Content,{children:`Основное содержимое остаётся смонтированным.`})]}),(0,s.jsxs)(`span`,{role:`status`,children:[`Панель `,e?`свёрнута`:`развёрнута`]})]})}var m=`import { useState } from 'react';\r
import { Button, Layout } from '@dreadnought/ui/react';\r
\r
export function LayoutControlledDemo() {\r
  const [collapsed, setCollapsed] = useState(true);\r
  return (\r
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>\r
      <Button onClick={() => setCollapsed((value) => !value)}>\r
        {collapsed ? 'Развернуть панель извне' : 'Свернуть панель извне'}\r
      </Button>\r
      <Layout direction="horizontal" style={{ minHeight: '12rem', width: '100%' }}>\r
        <Layout.Sidebar\r
          aria-label="Управляемая боковая область"\r
          collapsed={collapsed}\r
          onCollapsedChange={setCollapsed}\r
          expandLabel="Открыть управляемое меню"\r
          collapseLabel="Свернуть управляемое меню"\r
        >\r
          Содержимое боковой области\r
        </Layout.Sidebar>\r
        <Layout.Content>Основное содержимое остаётся смонтированным.</Layout.Content>\r
      </Layout>\r
      <span role="status">Панель {collapsed ? 'свёрнута' : 'развёрнута'}</span>\r
    </div>\r
  );\r
}\r
`,h={...n(`layout`),title:`Layout`,usage:`Для каркаса страницы с шапкой, боковой навигацией и подвалом. Для небольшого блока содержимого используйте обычную раскладку или Card.`,primaryProps:[`direction`,`Layout.Header.children`,`Layout.Sidebar.collapsed`,`Layout.Sidebar.defaultCollapsed`,`Layout.Sidebar.onCollapsedChange`,`Layout.Content.children`,`Layout.Footer.children`],description:`Каркас страницы: шапка, сворачиваемая боковая область, содержимое и подвал.`,adapterDescription:`Адаптеры сохраняют семантические области и переключение боковой панели, но не подключают оформление. Раскладку задайте своими стилями.`,notes:[(0,s.jsxs)(s.Fragment,{children:[`Для кнопки боковой панели можно задать `,(0,s.jsx)(`code`,{children:`expandLabel`}),` и `,(0,s.jsx)(`code`,{children:`collapseLabel`}),`.`]}),(0,s.jsx)(s.Fragment,{children:`На экранах до 40rem оформленный Sidebar по умолчанию свёрнут и раскрывается поверх содержимого.`})],examples:[{id:`layout-full-footer`,title:`Подвал на всю ширину`,description:`Внешний Layout располагает Header, горизонтальную строку Sidebar + Content и Footer друг под другом. Поэтому подвал находится под обеими колонками. Кнопка боковой области сворачивает меню; ссылка внутри ведёт в начало работы документации.`,demo:(0,s.jsx)(c,{}),code:l},{id:`layout-content-footer`,title:`Подвал только под содержимым`,description:`Здесь Footer вложен во второй вертикальный Layout вместе с Content. Sidebar остаётся соседней колонкой, а подвал занимает только область содержимого. Расположение меняется вложенностью, отдельный пропс для этого не нужен.`,demo:(0,s.jsx)(u,{}),code:d},{id:`layout-controlled`,title:`Управляемая боковая область`,description:`Панель начинается свёрнутой. Кнопка снаружи меняет collapsed; внутренняя кнопка запрашивает изменение через onCollapsedChange, а приложение подтверждает его. Явный collapsed имеет приоритет над адаптивным поведением Sidebar.`,demo:(0,s.jsx)(p,{}),code:m}]};function g(){return(0,s.jsx)(r,{component:`layout`,doc:h})}export{g as LayoutPage,h as layoutDoc};