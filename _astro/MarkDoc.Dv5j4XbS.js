import{n as e,t}from"./ComponentPage.Bl6v3xK0.js";import{t as n}from"./jsx-runtime.BzgyUtJl.js";import{t as r}from"./Badge.6m6d5A4M.js";import{t as i}from"./Mark.PrWAmUgG.js";var a=n();function o(){return(0,a.jsxs)(`ul`,{"aria-label":`Формы маркера`,style:{display:`grid`,gap:12,listStyle:`none`,padding:0},children:[(0,a.jsxs)(`li`,{style:{display:`flex`,gap:8,alignItems:`center`},children:[(0,a.jsx)(i,{shape:`circle`}),(0,a.jsx)(`span`,{children:`Ожидает проверки`})]}),(0,a.jsxs)(`li`,{style:{display:`flex`,gap:8,alignItems:`center`},children:[(0,a.jsx)(i,{shape:`square`,color:`var(--dreadnought-color-status-success)`}),(0,a.jsx)(`span`,{children:`Проверено`})]})]})}var s=`import { Mark } from '@dreadnought/ui/react';\r
\r
export function MarkShapesDemo() {\r
  return (\r
    <ul\r
      aria-label="Формы маркера"\r
      style={{ display: 'grid', gap: 12, listStyle: 'none', padding: 0 }}\r
    >\r
      <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}>\r
        <Mark shape="circle" />\r
        <span>Ожидает проверки</span>\r
      </li>\r
      <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}>\r
        <Mark shape="square" color="var(--dreadnought-color-status-success)" />\r
        <span>Проверено</span>\r
      </li>\r
    </ul>\r
  );\r
}\r
`;function c(){return(0,a.jsxs)(`div`,{style:{display:`flex`,gap:16,flexWrap:`wrap`,alignItems:`center`},children:[(0,a.jsx)(r,{appearance:`ghosted`,icon:(0,a.jsx)(i,{color:`var(--dreadnought-color-status-success)`}),children:`Готово`}),(0,a.jsxs)(`span`,{style:{display:`inline-flex`,gap:8,alignItems:`center`},children:[(0,a.jsx)(i,{shape:`square`,color:`var(--dreadnought-color-status-warning)`}),`В очереди`]})]})}var l=`import { Badge, Mark } from '@dreadnought/ui/react';\r
\r
export function MarkStatusDemo() {\r
  return (\r
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>\r
      <Badge appearance="ghosted" icon={<Mark color="var(--dreadnought-color-status-success)" />}>\r
        Готово\r
      </Badge>\r
      <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>\r
        <Mark shape="square" color="var(--dreadnought-color-status-warning)" />В очереди\r
      </span>\r
    </div>\r
  );\r
}\r
`,u={...e(`mark`),title:`Mark`,usage:`Для небольшого цветного маркера рядом со статусом или в легенде. Смысл статуса должен быть понятен и без цвета — по тексту рядом.`,primaryProps:[`shape`,`color`],description:`Небольшой декоративный маркер с заданными формой и цветом.`,adapterDescription:`Адаптер выводит декоративный элемент с выбранной формой; размер и цвет задаются вашими стилями.`,notes:[(0,a.jsx)(a.Fragment,{children:`Mark всегда скрыт от скринридера.`}),(0,a.jsx)(a.Fragment,{children:`Если цвет или форма передают смысл, продублируйте его текстом рядом.`}),(0,a.jsxs)(a.Fragment,{children:[`Без `,(0,a.jsx)(`code`,{children:`color`}),` используется компонентный токен темы.`]})],examples:[{id:`mark-shapes`,title:`Форма и локальный цвет`,description:`shape выбирает circle или square; по умолчанию circle. Без color используется цвет темы, с color — CSS-цвет конкретного маркера. Здесь квадрат получает цвет через токен статуса success.`,demo:(0,a.jsx)(o,{}),code:s},{id:`mark-status`,title:`Статус рядом с текстом`,description:`Mark можно передать в icon у Badge или поставить рядом с обычным текстом. «Готово» и «В очереди» поясняют значение цвета: маркер всегда декоративный и не имеет собственного доступного имени.`,demo:(0,a.jsx)(c,{}),code:l}]};function d(){return(0,a.jsx)(t,{component:`mark`,doc:u})}export{d as MarkPage,u as markDoc};