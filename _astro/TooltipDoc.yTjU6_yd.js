import{n as e,t}from"./ComponentPage.CXtsTB8d.js";import{t as n}from"./jsx-runtime.BzgyUtJl.js";import{t as r}from"./Button.COqypZuO.js";import{t as i}from"./Tooltip.DV8hNm5v.js";var a=n();function o(){return(0,a.jsx)(i,{content:`Открывает настройки приложения`,children:e=>(0,a.jsx)(r,{...e,children:`Настройки`})})}var s=`import { Button, Tooltip } from '@dreadnought/ui/react';\r
\r
export function TooltipBasicDemo() {\r
  return (\r
    <Tooltip content="Открывает настройки приложения">\r
      {(trigger) => <Button {...trigger}>Настройки</Button>}\r
    </Tooltip>\r
  );\r
}\r
`;function c(){return(0,a.jsxs)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`},children:[(0,a.jsx)(i,{content:`Подсказка сверху`,placement:`top`,children:e=>(0,a.jsx)(r,{...e,children:`Сверху`})}),(0,a.jsx)(i,{content:`Подсказка справа`,placement:`right`,children:e=>(0,a.jsx)(r,{...e,children:`Справа`})}),(0,a.jsx)(i,{content:`Подсказка без стрелки`,arrow:!1,children:e=>(0,a.jsx)(r,{...e,children:`Без стрелки`})})]})}var l=`import { Button, Tooltip } from '@dreadnought/ui/react';\r
\r
export function TooltipPlacementDemo() {\r
  return (\r
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>\r
      <Tooltip content="Подсказка сверху" placement="top">\r
        {(trigger) => <Button {...trigger}>Сверху</Button>}\r
      </Tooltip>\r
      <Tooltip content="Подсказка справа" placement="right">\r
        {(trigger) => <Button {...trigger}>Справа</Button>}\r
      </Tooltip>\r
      <Tooltip content="Подсказка без стрелки" arrow={false}>\r
        {(trigger) => <Button {...trigger}>Без стрелки</Button>}\r
      </Tooltip>\r
    </div>\r
  );\r
}\r
`;function u(){return(0,a.jsxs)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`},children:[(0,a.jsx)(i,{content:`Появляется через 500 мс, скрывается через 300 мс`,openDelay:500,closeDelay:300,children:e=>(0,a.jsx)(r,{...e,children:`С задержкой`})}),(0,a.jsx)(i,{content:`Появляется и скрывается мгновенно`,openDelay:0,closeDelay:0,children:e=>(0,a.jsx)(r,{...e,children:`Без задержки`})})]})}var d=`import { Button, Tooltip } from '@dreadnought/ui/react';\r
\r
export function TooltipDelayDemo() {\r
  return (\r
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>\r
      <Tooltip\r
        content="Появляется через 500 мс, скрывается через 300 мс"\r
        openDelay={500}\r
        closeDelay={300}\r
      >\r
        {(trigger) => <Button {...trigger}>С задержкой</Button>}\r
      </Tooltip>\r
      <Tooltip content="Появляется и скрывается мгновенно" openDelay={0} closeDelay={0}>\r
        {(trigger) => <Button {...trigger}>Без задержки</Button>}\r
      </Tooltip>\r
    </div>\r
  );\r
}\r
`,f={...e(`tooltip`),title:`Tooltip`,usage:`Для короткого дополнительного пояснения при наведении или фокусе. Важные инструкции оставляйте видимыми; для панели с кнопками и полями используйте Popover.`,primaryProps:[`content`,`placement`,`openDelay`,`closeDelay`,`arrow`,`disabled`],description:`Короткая текстовая подсказка при наведении или фокусе.`,adapterDescription:`TooltipAdapter содержит то же поведение и позиционирование без готового оформления. Render-функция позволяет использовать HTML или SVG без дополнительной обёртки.`,logicDescription:`useTooltip возвращает свойства целевого элемента и подсказки. getTooltipState из core формирует доступную связь aria-describedby независимо от фреймворка.`,notes:[(0,a.jsx)(a.Fragment,{children:`Целевой элемент должен быть доступен с клавиатуры и иметь собственное доступное имя.`}),(0,a.jsx)(a.Fragment,{children:`Подсказка дополняет его, но не заменяет.`}),(0,a.jsx)(a.Fragment,{children:`Не размещайте внутри кнопки, ссылки и поля.`}),(0,a.jsx)(a.Fragment,{children:`Передайте свойства render-функции одному целевому элементу.`}),(0,a.jsx)(a.Fragment,{children:`Оформление меняется через --dreadnought-tooltip-*.`})],examples:[{id:`tooltip-basic`,title:`Наведение и фокус`,description:`Наведите мышь на «Настройки» или перейдите к кнопке клавишей Tab. Подсказка поясняет действие; сама кнопка в примере настройки не открывает. Фокус показывает подсказку сразу, Escape закрывает её.`,demo:(0,a.jsx)(o,{}),code:s},{id:`tooltip-placement`,title:`Расположение и стрелка`,description:`Сравните подсказки сверху, справа и без стрелки. placement задаёт предпочтительную сторону; у края экрана она может измениться автоматически. arrow={false} убирает стрелку.`,demo:(0,a.jsx)(c,{}),code:l},{id:`tooltip-delay`,title:`С задержкой и без неё`,description:`Наведите мышь на первую кнопку: подсказка появится через 500 мс и исчезнет через 300 мс после ухода. Вторая работает мгновенно. openDelay и closeDelay задаются отдельно в миллисекундах; по умолчанию оба равны 100. Задержки относятся к наведению, не к клавиатурному фокусу.`,demo:(0,a.jsx)(u,{}),code:d}]};function p(){return(0,a.jsx)(t,{component:`tooltip`,doc:f})}export{p as TooltipPage,f as tooltipDoc};