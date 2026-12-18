import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.DY2cLGcz.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{n as a}from"./modalPresentation.CgzwLrDr.js";import{t as o}from"./Button.COqypZuO.js";import{t as s}from"./Input.CXL5dkuH.js";import{t as c}from"./FormField.CFZt6foZ.js";import{t as l}from"./Drawer.Dpd3Oo1-.js";var u=e(t(),1),d=i();function f(){let[e,t]=(0,u.useState)(!1),[n,r]=(0,u.useState)(``),[i,f]=(0,u.useState)(``);return(0,d.jsxs)(`div`,{children:[(0,d.jsx)(l,{open:e,mountPolicy:`unmount`,"aria-label":`Настройки профиля`,onOpenChange:e=>{e&&f(n),t(e)},content:({close:e})=>(0,d.jsxs)(a,{id:`drawer-profile-form`,onSubmit:t=>{t.preventDefault(),i.trim()&&(r(i.trim()),e())},style:{display:`grid`,gap:16},children:[(0,d.jsx)(`h2`,{children:`Профиль`}),(0,d.jsx)(c,{label:`Имя профиля`,required:!0,children:e=>(0,d.jsx)(s,{...e,required:!0,value:i,onChange:e=>f(e.target.value),placeholder:`Ваше имя`})}),(0,d.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,d.jsx)(o,{variant:`secondary`,onClick:e,children:`Отмена`}),(0,d.jsx)(o,{type:`submit`,disabled:!i.trim(),children:`Сохранить профиль`})]})]}),children:e=>(0,d.jsx)(o,{...e,children:`Настроить профиль`})}),(0,d.jsxs)(`p`,{role:`status`,children:[`Сохранённое имя: `,n||`не задано`]})]})}var p=`import { useState } from 'react';\r
import { Button, Input, Drawer, Form, FormField } from '@dreadnought/ui/react';\r
\r
export function DrawerProfileDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [savedName, setSavedName] = useState('');\r
  const [draft, setDraft] = useState('');\r
  return (\r
    <div>\r
      <Drawer\r
        open={open}\r
        mountPolicy="unmount"\r
\r
        aria-label="Настройки профиля"\r
        onOpenChange={(next) => {\r
          if (next) setDraft(savedName);\r
          setOpen(next);\r
        }}\r
        content={({ close }) => (\r
          <Form\r
            id="drawer-profile-form"\r
            onSubmit={(event) => {\r
              event.preventDefault();\r
              if (!draft.trim()) return;\r
              setSavedName(draft.trim());\r
              close();\r
            }}\r
            style={{ display: 'grid', gap: 16 }}\r
          >\r
            <h2>Профиль</h2>\r
            <FormField label="Имя профиля" required>\r
              {(props) => (\r
                <Input\r
                  {...props}\r
                  required\r
                  value={draft}\r
                  onChange={(event) => setDraft(event.target.value)}\r
                  placeholder="Ваше имя"\r
                />\r
              )}\r
            </FormField>\r
            <div style={{ display: 'flex', gap: 8 }}>\r
              <Button variant="secondary" onClick={close}>\r
                Отмена\r
              </Button>\r
              <Button type="submit" disabled={!draft.trim()}>\r
                Сохранить профиль\r
              </Button>\r
            </div>\r
          </Form>\r
        )}\r
      >\r
        {(trigger) => <Button {...trigger}>Настроить профиль</Button>}\r
      </Drawer>\r
      <p role="status">Сохранённое имя: {savedName || 'не задано'}</p>\r
    </div>\r
  );\r
}\r
`,m=[{placement:`right`,label:`Справа`,size:360},{placement:`left`,label:`Слева`,size:400},{placement:`top`,label:`Сверху`,size:`35vh`},{placement:`bottom`,label:`Снизу`,size:320}];function h(){return(0,d.jsx)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`},children:m.map(({placement:e,label:t,size:n})=>(0,d.jsx)(l,{placement:e,size:n,"aria-label":`Панель: ${t}`,content:({close:e})=>(0,d.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,d.jsx)(`h3`,{children:t}),(0,d.jsxs)(`p`,{children:[`Размер панели: `,n,typeof n==`number`?` px`:``,`.`]}),(0,d.jsx)(o,{onClick:e,children:`Закрыть панель`})]}),children:e=>(0,d.jsx)(o,{...e,children:t})},e))})}var g=`import { Button, Drawer } from '@dreadnought/ui/react';\r
\r
const panels = [\r
  { placement: 'right', label: 'Справа', size: 360 },\r
  { placement: 'left', label: 'Слева', size: 400 },\r
  { placement: 'top', label: 'Сверху', size: '35vh' },\r
  { placement: 'bottom', label: 'Снизу', size: 320 },\r
] as const;\r
\r
export function DrawerPlacementDemo() {\r
  return (\r
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>\r
      {panels.map(({ placement, label, size }) => (\r
        <Drawer\r
          key={placement}\r
          placement={placement}\r
          size={size}\r
          aria-label={\`Панель: \${label}\`}\r
          content={({ close }) => (\r
            <div style={{ display: 'grid', gap: 16 }}>\r
              <h3>{label}</h3>\r
              <p>\r
                Размер панели: {size}\r
                {typeof size === 'number' ? ' px' : ''}.\r
              </p>\r
              <Button onClick={close}>Закрыть панель</Button>\r
            </div>\r
          )}\r
        >\r
          {(trigger) => <Button {...trigger}>{label}</Button>}\r
        </Drawer>\r
      ))}\r
    </div>\r
  );\r
}\r
`;function _(){let[e,t]=(0,u.useState)(!1);return(0,d.jsxs)(`div`,{style:{display:`grid`,gap:16,justifyItems:`start`},children:[(0,d.jsxs)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`},children:[(0,d.jsx)(l,{"aria-label":`Управляемая панель Drawer`,open:e,onOpenChange:t,content:({close:e})=>(0,d.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,d.jsx)(`h3`,{children:`Управляемая панель`}),(0,d.jsx)(`p`,{children:`Открытие и закрытие подтверждает приложение через open.`}),(0,d.jsx)(o,{onClick:e,children:`Закрыть панель`})]}),children:e=>(0,d.jsx)(o,{...e,children:`Открыть управляемую панель`})}),(0,d.jsx)(o,{variant:`secondary`,onClick:()=>t(!0),children:`Открыть Drawer извне`})]}),(0,d.jsxs)(`span`,{role:`status`,children:[`Панель `,e?`открыта`:`закрыта`]})]})}var v=`import { useState } from 'react';\r
import { Button, Drawer } from '@dreadnought/ui/react';\r
\r
export function DrawerControlledDemo() {\r
  const [open, setOpen] = useState(false);\r
  return (\r
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>\r
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>\r
        <Drawer\r
          aria-label="Управляемая панель Drawer"\r
          open={open}\r
          onOpenChange={setOpen}\r
          content={({ close }) => (\r
            <div style={{ display: 'grid', gap: 16 }}>\r
              <h3>Управляемая панель</h3>\r
              <p>Открытие и закрытие подтверждает приложение через open.</p>\r
              <Button onClick={close}>Закрыть панель</Button>\r
            </div>\r
          )}\r
        >\r
          {(trigger) => <Button {...trigger}>Открыть управляемую панель</Button>}\r
        </Drawer>\r
        <Button variant="secondary" onClick={() => setOpen(true)}>\r
          Открыть Drawer извне\r
        </Button>\r
      </div>\r
      <span role="status">Панель {open ? 'открыта' : 'закрыта'}</span>\r
    </div>\r
  );\r
}\r
`,y={...n(`drawer`),title:`Drawer`,usage:`Для формы или подробностей в панели у края экрана с заблокированным фоном. Если работа со страницей должна продолжаться, используйте FloatingPanel.`,primaryProps:[`open`,`defaultOpen`,`onOpenChange`,`content`,`placement`,`size`,`closeOnEscape`,`closeOnBackdrop`],description:`Модальная панель у края экрана, блокирующая взаимодействие с фоном.`,adapterDescription:`Адаптер сохраняет разметку и поведение без оформления темы.`,notes:[`Заголовок и кнопку закрытия Drawer задаёт приложение в content; автоматической шапки и footer нет.`,`Передайте свойства триггера целиком в Button.`,`mountPolicy работает как у Modal.`,`Нужна поддержка dialog.showModal() в браузере.`,`Открытие без анимации.`],examples:[{id:`profile`,title:`Настройки профиля`,description:`Откройте панель справа, введите имя и сохраните. Результат появится под кнопкой и останется при повторном открытии. «Отмена» и Escape закрывают панель без сохранения черновика. Данные хранятся в памяти этого примера, без сервера.`,demo:(0,d.jsx)(f,{}),code:p},{id:`drawer-placement`,title:`Четыре стороны и размер`,description:`Откройте панели по очереди. placement выбирает right, left, top или bottom. size — ширина боковых панелей и высота верхней/нижней: справа 360 px, слева 400 px, сверху 35vh, снизу 320 px. Число означает пиксели, строка — CSS-размер.`,demo:(0,d.jsx)(h,{}),code:g},{id:`drawer-controlled`,title:`Управление из приложения`,description:`«Открыть Drawer извне» меняет open. Кнопка внутри и Escape запрашивают закрытие через onOpenChange, родитель обновляет open. Статус под кнопками отражает фактическое состояние панели.`,demo:(0,d.jsx)(_,{}),code:v}]};function b(){return(0,d.jsx)(r,{component:`drawer`,doc:y})}export{b as DrawerPage,y as drawerDoc};