import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.CXtsTB8d.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{n as a}from"./SelectionMark.BS-7_h0W.js";import{t as o}from"./Button.COqypZuO.js";var s=i(),c=`code.link.menu.search.table.close.copy.filter.bold.check.left.right.undo.redo.warning.italic.strikethrough.quote.heading.image.ellipsis.calendar.clock.columns.code-block.eye.eye-off.down.info-circle.check-circle.close-circle.unordered-list.ordered-list`.split(`.`);function l(){return(0,s.jsx)(`ul`,{"aria-label":`Набор иконок`,style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(min(100%, 10rem), 1fr))`,gap:16,listStyle:`none`,padding:0},children:c.map(e=>(0,s.jsxs)(`li`,{style:{display:`flex`,gap:8,alignItems:`center`},children:[(0,s.jsx)(a,{name:e}),(0,s.jsx)(`code`,{children:e})]},e))})}var u=`import { Icon } from '@dreadnought/ui/react';\r
import type { IconProps } from '@dreadnought/ui/react';\r
\r
const names: readonly IconProps['name'][] = [\r
  'code',\r
  'link',\r
  'menu',\r
  'search',\r
  'table',\r
  'close',\r
  'copy',\r
  'filter',\r
  'bold',\r
  'check',\r
  'left',\r
  'right',\r
  'undo',\r
  'redo',\r
  'warning',\r
  'italic',\r
  'strikethrough',\r
  'quote',\r
  'heading',\r
  'image',\r
  'ellipsis',\r
  'calendar',\r
  'clock',\r
  'columns',\r
  'code-block',\r
  'eye',\r
  'eye-off',\r
  'down',\r
  'info-circle',\r
  'check-circle',\r
  'close-circle',\r
  'unordered-list',\r
  'ordered-list',\r
];\r
\r
export function IconNamesDemo() {\r
  return (\r
    <ul\r
      aria-label="Набор иконок"\r
      style={{\r
        display: 'grid',\r
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 10rem), 1fr))',\r
        gap: 16,\r
        listStyle: 'none',\r
        padding: 0,\r
      }}\r
    >\r
      {names.map((name) => (\r
        <li key={name} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>\r
          <Icon name={name} />\r
          <code>{name}</code>\r
        </li>\r
      ))}\r
    </ul>\r
  );\r
}\r
`,d=e(t(),1);function f(){let[e,t]=(0,d.useState)(!1),n=(0,d.useId)();return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:16,justifyItems:`start`},children:[(0,s.jsxs)(`span`,{style:{display:`inline-flex`,gap:8,alignItems:`center`},children:[(0,s.jsx)(a,{name:`check`}),`Готово — иконка декоративная`]}),(0,s.jsxs)(`span`,{style:{display:`inline-flex`,gap:8,alignItems:`center`},children:[`Самостоятельная смысловая иконка: `,(0,s.jsx)(a,{name:`check`,"aria-label":`Успешно`})]}),(0,s.jsx)(o,{icon:(0,s.jsx)(a,{name:e?`eye-off`:`eye`}),"aria-label":e?`Скрыть подробности`:`Показать подробности`,"aria-expanded":e,"aria-controls":n,onClick:()=>t(e=>!e)}),(0,s.jsx)(`p`,{id:n,hidden:!e,children:`Подробности доступны по нажатию на кнопку, а не на саму иконку.`})]})}var p=`import { useId, useState } from 'react';\r
import { Button, Icon } from '@dreadnought/ui/react';\r
\r
export function IconAccessibilityDemo() {\r
  const [expanded, setExpanded] = useState(false);\r
  const detailsId = useId();\r
  return (\r
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>\r
      <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>\r
        <Icon name="check" />\r
        Готово — иконка декоративная\r
      </span>\r
      <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>\r
        Самостоятельная смысловая иконка: <Icon name="check" aria-label="Успешно" />\r
      </span>\r
      <Button\r
        icon={<Icon name={expanded ? 'eye-off' : 'eye'} />}\r
        aria-label={expanded ? 'Скрыть подробности' : 'Показать подробности'}\r
        aria-expanded={expanded}\r
        aria-controls={detailsId}\r
        onClick={() => setExpanded((value) => !value)}\r
      />\r
      <p id={detailsId} hidden={!expanded}>\r
        Подробности доступны по нажатию на кнопку, а не на саму иконку.\r
      </p>\r
    </div>\r
  );\r
}\r
`,m={...n(`icon`),title:`Icon`,usage:`Для визуального обозначения действия или объекта. Иконка не заменяет кнопку: используйте её внутри Button, если нужно действие.`,primaryProps:[`name`,`aria-label`],description:`Иконка из набора библиотеки, выбранная по стабильному имени.`,adapterDescription:`Адаптер принимает вашу графику. Без aria-label он скрывает её от скринридера; с подписью показывает как изображение.`,notes:[`Набор графики можно заменить внутри библиотеки, сохранив имена иконок в коде приложения.`,(0,s.jsx)(s.Fragment,{children:`Если иконка стоит рядом с понятным текстом, оставьте её декоративной.`}),(0,s.jsxs)(s.Fragment,{children:[`Для одной иконки без текста задайте `,(0,s.jsx)(`code`,{children:`aria-label`}),` самому элементу или доступное имя содержащей её кнопке.`]})],examples:[{id:`icon-names`,title:`Доступные имена`,description:`Под каждой иконкой указано значение для name. Здесь показан весь текущий набор, не произвольные имена из Ant Design. Иконки декоративные: имя рядом с графикой уже объясняет образец.`,demo:(0,s.jsx)(l,{}),code:u},{id:`icon-accessibility`,title:`Иконка, подпись и кнопка без текста`,description:`Рядом с текстом Icon остаётся декоративной. Самостоятельной смысловой иконке задайте aria-label. У кнопки без текста доступное имя задаётся Button: нажмите глаз, чтобы показать или скрыть подробности. Сама Icon не добавляет поведения кнопки.`,demo:(0,s.jsx)(f,{}),code:p}]};function h(){return(0,s.jsx)(r,{component:`icon`,doc:m})}export{h as IconPage,m as iconDoc};