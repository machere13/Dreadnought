import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.DY2cLGcz.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{t as a}from"./Button.COqypZuO.js";import{t as o}from"./Card.CFBvW3Mw.js";var s=e(t(),1),c=i();function l(){let[e,t]=(0,s.useState)(!1);return(0,c.jsxs)(o,{title:`Содержимое и действие в шапке`,extra:(0,c.jsx)(a,{size:`compact`,variant:`ghosted`,onClick:()=>t(e=>!e),children:e?`Скрыть`:`Подробнее`}),children:[(0,c.jsx)(`p`,{children:`Карточка объединяет содержимое и действия.`}),e&&(0,c.jsx)(`p`,{children:`В карточку можно вложить любые компоненты.`})]})}var u=`import { useState } from 'react';\r
import { Button, Card } from '@dreadnought/ui/react';\r
\r
export function CardHeaderDemo() {\r
  const [expanded, setExpanded] = useState(false);\r
  return (\r
    <Card\r
      title="Содержимое и действие в шапке"\r
      extra={\r
        <Button size="compact" variant="ghosted" onClick={() => setExpanded((value) => !value)}>\r
          {expanded ? 'Скрыть' : 'Подробнее'}\r
        </Button>\r
      }\r
    >\r
      <p>Карточка объединяет содержимое и действия.</p>\r
      {expanded && <p>В карточку можно вложить любые компоненты.</p>}\r
    </Card>\r
  );\r
}\r
`;function d(){return(0,c.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,c.jsx)(o,{title:`Обычная карточка`,variant:`outlined`,children:(0,c.jsx)(`p`,{children:`Стандартные отступы и рамка.`})}),(0,c.jsx)(o,{title:`Компактная карточка`,size:`compact`,children:(0,c.jsx)(`p`,{children:`Уменьшенные отступы для плотных интерфейсов.`})}),(0,c.jsxs)(o,{variant:`borderless`,children:[(0,c.jsx)(`strong`,{children:`Без шапки и рамки`}),(0,c.jsx)(`p`,{children:`Нет title или extra — нет шапки. borderless убирает рамку, но сохраняет поверхность.`})]})]})}var f=`import { Card } from '@dreadnought/ui/react';\r
\r
export function CardAppearanceDemo() {\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <Card title="Обычная карточка" variant="outlined">\r
        <p>Стандартные отступы и рамка.</p>\r
      </Card>\r
      <Card title="Компактная карточка" size="compact">\r
        <p>Уменьшенные отступы для плотных интерфейсов.</p>\r
      </Card>\r
      <Card variant="borderless">\r
        <strong>Без шапки и рамки</strong>\r
        <p>Нет title или extra — нет шапки. borderless убирает рамку, но сохраняет поверхность.</p>\r
      </Card>\r
    </div>\r
  );\r
}\r
`;function p(){let[e,t]=(0,s.useState)(!1);return(0,c.jsx)(o,{title:`Карточка проекта`,cover:(0,c.jsx)(`img`,{src:`/Dreadnought/markdown-upload-demo.svg`,alt:`Обложка проекта Dreadnought`,style:{display:`block`,width:`100%`}}),footer:(0,c.jsx)(`small`,{role:`status`,children:e?`Только что обновлено`:`Обновлено сегодня`}),actions:[(0,c.jsx)(a,{size:`compact`,onClick:()=>t(!0),children:`Обновить`},`update`),(0,c.jsx)(a,{size:`compact`,variant:`ghosted`,href:`/Dreadnought/getting-started/`,children:`Документация`},`docs`)],children:(0,c.jsx)(`p`,{children:`Обложка, содержимое, подвал и действия — отдельные зоны одной карточки.`})})}var m=`import { useState } from 'react';\r
import { Button, Card } from '@dreadnought/ui/react';\r
\r
export function CardActionsDemo() {\r
  const [updated, setUpdated] = useState(false);\r
  return (\r
    <Card\r
      title="Карточка проекта"\r
      cover={\r
        <img\r
          src="/Dreadnought/markdown-upload-demo.svg"\r
          alt="Обложка проекта Dreadnought"\r
          style={{ display: 'block', width: '100%' }}\r
        />\r
      }\r
      footer={<small role="status">{updated ? 'Только что обновлено' : 'Обновлено сегодня'}</small>}\r
      actions={[\r
        <Button key="update" size="compact" onClick={() => setUpdated(true)}>\r
          Обновить\r
        </Button>,\r
        <Button key="docs" size="compact" variant="ghosted" href="/Dreadnought/getting-started/">\r
          Документация\r
        </Button>,\r
      ]}\r
    >\r
      <p>Обложка, содержимое, подвал и действия — отдельные зоны одной карточки.</p>\r
    </Card>\r
  );\r
}\r
`,h={...n(`card`),title:`Card`,usage:`Для объединения связанного содержимого: карточки проекта, настроек или итогов. Действия внутри задавайте отдельными кнопками и ссылками.`,primaryProps:[`title`,`children`,`extra`,`footer`,`cover`,`actions`,`variant`,`size`],description:`Оформленный контейнер для произвольного содержимого: текста, элементов управления и вложенных компонентов.`,adapterDescription:`Адаптер даёт контейнер без темы. Card не требует отдельной логики или состояния в core.`,notes:[(0,c.jsxs)(c.Fragment,{children:[`Без `,(0,c.jsx)(`code`,{children:`title/extra`}),` шапка не создаётся.`]}),(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`code`,{children:`cover`}),` расположен сверху, `,(0,c.jsx)(`code`,{children:`footer`}),` — под содержимым,`,` `,(0,c.jsx)(`code`,{children:`actions`}),` — последним рядом.`]}),(0,c.jsxs)(c.Fragment,{children:[`Для действий используйте кнопки или ссылки со стабильными `,(0,c.jsx)(`code`,{children:`key`}),`.`]}),(0,c.jsx)(c.Fragment,{children:`Карточка сама не является кнопкой.`}),(0,c.jsx)(c.Fragment,{children:`Без дополнительных зон разметка содержимого не меняется.`})],examples:[{id:`card-header`,title:`Заголовок и действие`,description:`title задаёт заголовок, extra — действие рядом с ним. «Подробнее» раскрывает дополнительный текст, «Скрыть» убирает его. Это состояние приложения: Card сама не раскрывается и не является кнопкой.`,demo:(0,c.jsx)(l,{}),code:u},{id:`card-appearance`,title:`Размер, рамка и отсутствие шапки`,description:`Сравните обычные и компактные отступы. variant="borderless" убирает рамку, но не фон. У третьей карточки нет title и extra, поэтому её содержимое начинается без шапки.`,demo:(0,c.jsx)(d,{}),code:f},{id:`card-actions`,title:`Обложка, подвал и действия`,description:`cover находится сверху, footer — под содержимым, actions — последним рядом. «Обновить» меняет только статус примера; «Документация» открывает раздел начала работы. Обложка — файл /markdown-upload-demo.svg из public документации: при переносе замените src своим изображением.`,demo:(0,c.jsx)(p,{}),code:m}]};function g(){return(0,c.jsx)(r,{component:`card`,doc:h})}export{g as CardPage,h as cardDoc};