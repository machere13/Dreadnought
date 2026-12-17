import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.CXtsTB8d.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{n as a}from"./modalPresentation.5HgXty_e.js";import{n as o}from"./SelectionMark.BS-7_h0W.js";import{t as s}from"./Button.COqypZuO.js";import{t as c}from"./Input.ByrbPZIJ.js";import{t as l}from"./FormField.SJODev6s.js";var u=e(t(),1),d=i();function f(){let[e,t]=(0,u.useState)(0),n=()=>t(e=>e+1);return(0,d.jsxs)(`div`,{children:[(0,d.jsxs)(`div`,{style:{display:`flex`,gap:16,flexWrap:`wrap`},children:[(0,d.jsx)(s,{onClick:n,children:`Нажать`}),(0,d.jsx)(s,{variant:`secondary`,onClick:n,children:`Вторичная`}),(0,d.jsx)(s,{variant:`outlined`,onClick:n,children:`С рамкой`}),(0,d.jsx)(s,{variant:`ghosted`,onClick:n,children:`Без фона`})]}),(0,d.jsxs)(`p`,{role:`status`,children:[`Нажатий: `,e]})]})}var p=`import { useState } from 'react';\r
import { Button } from '@dreadnought/ui/react';\r
\r
export function ButtonVariantsDemo() {\r
  const [count, setCount] = useState(0);\r
  const increment = () => setCount((value) => value + 1);\r
  return (\r
    <div>\r
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>\r
        <Button onClick={increment}>Нажать</Button>\r
        <Button variant="secondary" onClick={increment}>\r
          Вторичная\r
        </Button>\r
        <Button variant="outlined" onClick={increment}>\r
          С рамкой\r
        </Button>\r
        <Button variant="ghosted" onClick={increment}>\r
          Без фона\r
        </Button>\r
      </div>\r
      <p role="status">Нажатий: {count}</p>\r
    </div>\r
  );\r
}\r
`;function m(){let[e,t]=(0,u.useState)(`не выбрана`);return(0,d.jsxs)(`div`,{children:[(0,d.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:16,flexWrap:`wrap`},children:[(0,d.jsx)(s,{onClick:()=>t(`обычная`),children:`Обычная кнопка`}),(0,d.jsx)(s,{size:`compact`,onClick:()=>t(`компактная`),children:`Компактная кнопка`})]}),(0,d.jsxs)(`p`,{role:`status`,children:[`Последняя кнопка: `,e]})]})}var h=`import { useState } from 'react';\r
import { Button } from '@dreadnought/ui/react';\r
\r
export function ButtonSizesDemo() {\r
  const [size, setSize] = useState('не выбрана');\r
  return (\r
    <div>\r
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>\r
        <Button onClick={() => setSize('обычная')}>Обычная кнопка</Button>\r
        <Button size="compact" onClick={() => setSize('компактная')}>\r
          Компактная кнопка\r
        </Button>\r
      </div>\r
      <p role="status">Последняя кнопка: {size}</p>\r
    </div>\r
  );\r
}\r
`;function g(){let[e,t]=(0,u.useState)(!1);return(0,d.jsxs)(`div`,{children:[(0,d.jsxs)(`div`,{style:{display:`flex`,gap:16,flexWrap:`wrap`},children:[(0,d.jsx)(s,{size:`compact`,variant:e?`primary`:`outlined`,"aria-label":`Закладка документа`,"aria-pressed":e,icon:(0,d.jsx)(o,{name:`check`}),onClick:()=>t(e=>!e)}),(0,d.jsx)(s,{variant:`secondary`,icon:(0,d.jsx)(o,{name:`check`}),disabled:e,onClick:()=>t(!0),children:`Добавить закладку`}),(0,d.jsx)(s,{variant:`outlined`,icon:(0,d.jsx)(o,{name:`close`}),iconPosition:`end`,disabled:!e,onClick:()=>t(!1),children:`Удалить закладку`})]}),(0,d.jsx)(`p`,{role:`status`,children:e?`Документ в закладках`:`Документ без закладки`})]})}var _=`import { useState } from 'react';\r
import { Button, Icon } from '@dreadnought/ui/react';\r
\r
export function ButtonIconsDemo() {\r
  const [marked, setMarked] = useState(false);\r
  return (\r
    <div>\r
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>\r
        <Button\r
          size="compact"\r
          variant={marked ? 'primary' : 'outlined'}\r
          aria-label="Закладка документа"\r
          aria-pressed={marked}\r
          icon={<Icon name="check" />}\r
          onClick={() => setMarked((value) => !value)}\r
        />\r
        <Button\r
          variant="secondary"\r
          icon={<Icon name="check" />}\r
          disabled={marked}\r
          onClick={() => setMarked(true)}\r
        >\r
          Добавить закладку\r
        </Button>\r
        <Button\r
          variant="outlined"\r
          icon={<Icon name="close" />}\r
          iconPosition="end"\r
          disabled={!marked}\r
          onClick={() => setMarked(false)}\r
        >\r
          Удалить закладку\r
        </Button>\r
      </div>\r
      <p role="status">{marked ? 'Документ в закладках' : 'Документ без закладки'}</p>\r
    </div>\r
  );\r
}\r
`;function v(){let[e,t]=(0,u.useState)(!1),[n,r]=(0,u.useState)(0);return(0,u.useEffect)(()=>{if(!e)return;let n=setTimeout(()=>{r(e=>e+1),t(!1)},1e3);return()=>clearTimeout(n)},[e]),(0,d.jsxs)(`div`,{children:[(0,d.jsxs)(`div`,{style:{display:`flex`,gap:16,flexWrap:`wrap`},children:[(0,d.jsx)(s,{loading:e,onClick:()=>t(!0),children:`Сохранить изменения`}),(0,d.jsx)(s,{disabled:!0,variant:`secondary`,children:`Недоступное действие`})]}),(0,d.jsx)(`p`,{role:`status`,children:e?`Сохраняем…`:`Успешных сохранений: ${n}`})]})}var y=`import { useEffect, useState } from 'react';\r
import { Button } from '@dreadnought/ui/react';\r
\r
export function ButtonLoadingDemo() {\r
  const [loading, setLoading] = useState(false);\r
  const [saved, setSaved] = useState(0);\r
  useEffect(() => {\r
    if (!loading) return;\r
    const timer = setTimeout(() => {\r
      setSaved((value) => value + 1);\r
      setLoading(false);\r
    }, 1000);\r
    return () => clearTimeout(timer);\r
  }, [loading]);\r
  return (\r
    <div>\r
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>\r
        <Button loading={loading} onClick={() => setLoading(true)}>\r
          Сохранить изменения\r
        </Button>\r
        <Button disabled variant="secondary">\r
          Недоступное действие\r
        </Button>\r
      </div>\r
      <p role="status">{loading ? 'Сохраняем…' : \`Успешных сохранений: \${saved}\`}</p>\r
    </div>\r
  );\r
}\r
`;function b(){let[e,t]=(0,u.useState)(``);return(0,d.jsxs)(`div`,{children:[(0,d.jsxs)(a,{style:{display:`grid`,gap:16},onSubmit:e=>{e.preventDefault();let n=String(new FormData(e.currentTarget).get(`name`)??``).trim();n&&t(n)},onReset:()=>t(``),children:[(0,d.jsx)(l,{label:`Имя для отправки`,required:!0,children:e=>(0,d.jsx)(c,{...e,name:`name`,required:!0,placeholder:`Например, Анна`})}),(0,d.jsxs)(`div`,{style:{display:`flex`,gap:16,flexWrap:`wrap`},children:[(0,d.jsx)(s,{type:`submit`,children:`Отправить форму`}),(0,d.jsx)(s,{type:`reset`,variant:`secondary`,children:`Очистить форму`})]})]}),(0,d.jsx)(`p`,{role:`status`,children:e?`Отправлено имя: ${e}`:`Форма ещё не отправлена`})]})}var x=`import { useState } from 'react';\r
import { Button, Form, FormField, Input } from '@dreadnought/ui/react';\r
\r
export function ButtonFormDemo() {\r
  const [name, setName] = useState('');\r
  return (\r
    <div>\r
      <Form\r
        style={{ display: 'grid', gap: 16 }}\r
        onSubmit={(event) => {\r
          event.preventDefault();\r
          const nextName = String(new FormData(event.currentTarget).get('name') ?? '').trim();\r
          if (nextName) setName(nextName);\r
        }}\r
        onReset={() => setName('')}\r
      >\r
        <FormField label="Имя для отправки" required>\r
          {(props) => <Input {...props} name="name" required placeholder="Например, Анна" />}\r
        </FormField>\r
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>\r
          <Button type="submit">Отправить форму</Button>\r
          <Button type="reset" variant="secondary">\r
            Очистить форму\r
          </Button>\r
        </div>\r
      </Form>\r
      <p role="status">{name ? \`Отправлено имя: \${name}\` : 'Форма ещё не отправлена'}</p>\r
    </div>\r
  );\r
}\r
`;function S(){return(0,d.jsxs)(`div`,{children:[(0,d.jsx)(s,{href:`#button-link-target`,variant:`outlined`,icon:(0,d.jsx)(o,{name:`link`}),children:`Перейти к цели ссылки`}),(0,d.jsx)(`p`,{id:`button-link-target`,children:`Цель ссылки. В адресе страницы появится #button-link-target.`})]})}var C=`import { Button, Icon } from '@dreadnought/ui/react';\r
\r
export function ButtonLinkDemo() {\r
  return (\r
    <div>\r
      <Button href="#button-link-target" variant="outlined" icon={<Icon name="link" />}>\r
        Перейти к цели ссылки\r
      </Button>\r
      <p id="button-link-target">Цель ссылки. В адресе страницы появится #button-link-target.</p>\r
    </div>\r
  );\r
}\r
`,w={...n(`button`),title:`Button`,usage:`Для действия, отправки формы или перехода по ссылке. Если нужно выбрать значение, используйте Checkbox, Radio или Select.`,primaryProps:[`variant`,`size`,`icon`,`iconPosition`,`loading`,`disabled`,`href`],description:`Кнопка действия, отправки формы или перехода по ссылке.`,adapterDescription:`Адаптер создаёт нативный button или a и сохраняет поведение без оформления темы.`,notes:[`Без href поддерживаются нативные свойства button, включая type="submit" и type="reset".`,`С href создаётся ссылка; type для неё не задавайте.`,`loading блокирует активацию с сохранением фокуса, disabled отключает контроль.`,`Для кнопки без текста задавайте aria-label.`],examples:[{id:`variants`,title:`Варианты оформления`,description:`Все четыре кнопки увеличивают один счётчик. variant меняет только оформление: primary — основное действие, secondary — вторичное, outlined — с рамкой, ghosted — без фона.`,demo:(0,d.jsx)(f,{}),code:p},{id:`sizes`,title:`Обычная и компактная кнопка`,description:`Сравните высоту и отступы двух кнопок. Нажмите любую: под ними появится выбранный размер. size="compact" подходит для плотных панелей и небольших действий.`,demo:(0,d.jsx)(m,{}),code:h},{id:`icons`,title:`Иконка с текстом или без него`,description:`Переключите закладку кнопкой только с иконкой либо добавьте/удалите её подписанными кнопками. aria-label даёт имя кнопке без текста; iconPosition="end" помещает иконку после надписи.`,demo:(0,d.jsx)(g,{}),code:_},{id:`loading`,title:`Загрузка и недоступность`,description:`Нажмите «Сохранить изменения»: операция имитируется в течение секунды, затем счётчик сохранений увеличится. Повторные нажатия во время loading блокируются, но фокус остаётся на кнопке. disabled-кнопка недоступна и для Tab.`,demo:(0,d.jsx)(v,{}),code:y},{id:`form`,title:`Отправка и сброс формы`,description:`Введите имя и нажмите «Отправить форму» либо Enter в поле. Отправленное имя появится под формой; пустое поле блокирует отправку. «Очистить форму» сбрасывает поле и результат. Здесь нет запроса к серверу.`,demo:(0,d.jsx)(b,{}),code:x},{id:`link`,title:`Кнопка как ссылка`,description:`Нажмите ссылку: адрес страницы изменится на #button-link-target и браузер перейдёт к тексту ниже. href создаёт нативный <a>, а не кнопку с обработчиком перехода.`,demo:(0,d.jsx)(S,{}),code:C}]};function T(){return(0,d.jsx)(r,{component:`button`,doc:w})}export{T as ButtonPage,w as buttonDoc};