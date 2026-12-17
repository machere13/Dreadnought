import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.CXtsTB8d.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{n as a}from"./SelectionMark.BS-7_h0W.js";import{t as o}from"./Button.COqypZuO.js";import{t as s}from"./Badge.CgWBjV_h.js";import{t as c}from"./Mark.DERoFHqy.js";var l=i();function u(){return(0,l.jsxs)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`},children:[(0,l.jsx)(s,{appearance:`solid`,children:`Solid`}),(0,l.jsx)(s,{appearance:`outline`,children:`Outline`}),(0,l.jsx)(s,{appearance:`ghosted`,children:`Ghosted`})]})}var d=`import { Badge } from '@dreadnought/ui/react';\r
\r
export function BadgeAppearanceDemo() {\r
  return (\r
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>\r
      <Badge appearance="solid">Solid</Badge>\r
      <Badge appearance="outline">Outline</Badge>\r
      <Badge appearance="ghosted">Ghosted</Badge>\r
    </div>\r
  );\r
}\r
`;function f(){return(0,l.jsxs)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`},children:[(0,l.jsx)(s,{children:`Без маркера`}),(0,l.jsx)(s,{icon:(0,l.jsx)(c,{color:`var(--dreadnought-color-status-success)`}),children:`В сети`}),(0,l.jsx)(s,{appearance:`ghosted`,icon:(0,l.jsx)(a,{name:`check`}),iconPosition:`end`,children:`Готово`})]})}var p=`import { Badge, Icon, Mark } from '@dreadnought/ui/react';\r
\r
export function BadgeDecorationDemo() {\r
  return (\r
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>\r
      <Badge>Без маркера</Badge>\r
      <Badge icon={<Mark color="var(--dreadnought-color-status-success)" />}>В сети</Badge>\r
      <Badge appearance="ghosted" icon={<Icon name="check" />} iconPosition="end">\r
        Готово\r
      </Badge>\r
    </div>\r
  );\r
}\r
`,m=e(t(),1);function h(){let[e,t]=(0,m.useState)(2);return(0,l.jsxs)(`div`,{style:{display:`flex`,gap:16,flexWrap:`wrap`,alignItems:`center`},children:[(0,l.jsx)(s,{target:(0,l.jsx)(o,{variant:`secondary`,"aria-label":`Уведомления, ${e} новых`,onClick:()=>t(e=>e+1),children:`Уведомления`}),children:e}),(0,l.jsx)(o,{variant:`ghosted`,onClick:()=>t(0),children:`Отметить прочитанными`})]})}var g=`import { useState } from 'react';\r
import { Badge, Button } from '@dreadnought/ui/react';\r
\r
export function BadgeCounterDemo() {\r
  const [count, setCount] = useState(2);\r
  return (\r
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>\r
      <Badge\r
        target={\r
          <Button\r
            variant="secondary"\r
            aria-label={\`Уведомления, \${count} новых\`}\r
            onClick={() => setCount((value) => value + 1)}\r
          >\r
            Уведомления\r
          </Button>\r
        }\r
      >\r
        {count}\r
      </Badge>\r
      <Button variant="ghosted" onClick={() => setCount(0)}>\r
        Отметить прочитанными\r
      </Button>\r
    </div>\r
  );\r
}\r
`,_={...n(`badge`),title:`Badge`,usage:`Для короткого статуса рядом с названием или счётчика на кнопке. Для развёрнутого сообщения используйте Alert.`,primaryProps:[`children`,`appearance`,`icon`,`target`],description:`Короткая метка или счётчик с необязательным маркером или иконкой.`,adapterDescription:`Адаптер собирает метку и расположение иконки без оформления. Отдельной логики в core для Badge нет.`,notes:[(0,l.jsxs)(l.Fragment,{children:[`Метка поверх `,(0,l.jsx)(`code`,{children:`target`}),` скрыта от скринридера.`]}),(0,l.jsx)(l.Fragment,{children:`Включайте значение счётчика в доступное имя самого целевого элемента.`})],examples:[{id:`badge-appearance`,title:`Три варианта оформления`,description:`solid — метка с заливкой, outline — с рамкой, ghosted — только содержимое без заливки и рамки. Смысл метки задаёт её текст; Badge сама не является кнопкой.`,demo:(0,l.jsx)(u,{}),code:d},{id:`badge-decoration`,title:`Без маркера, с маркером или иконкой`,description:`Без icon метка содержит только текст. В один пропс icon можно передать Mark с цветом или Icon по имени. iconPosition="end" ставит его после текста. Цвет маркера задаёт Mark, а не Badge.`,demo:(0,l.jsx)(f,{}),code:p},{id:`badge-counter`,title:`Счётчик поверх кнопки`,description:`Нажатие «Уведомления» добавляет единицу к счётчику, «Отметить прочитанными» сбрасывает его. Это демонстрация состояния, не открытие списка уведомлений. Значение включено в aria-label кнопки, потому что метка поверх target скрыта от скринридера. Ноль здесь тоже отображается.`,demo:(0,l.jsx)(h,{}),code:g}]};function v(){return(0,l.jsx)(r,{component:`badge`,doc:_})}export{v as BadgePage,_ as badgeDoc};