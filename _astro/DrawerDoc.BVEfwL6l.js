import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.BAf5U5Ar.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{t as a}from"./Icon.DlaAMtAM.js";import{t as o}from"./Button.CgnZ9k1z.js";import{t as s}from"./Input.sRCprvWo.js";import{t as c}from"./Form.DhVutE2L.js";import{t as l}from"./FormField.BO7OC6ni.js";import{t as u}from"./Drawer.DfsP-Cj0.js";var d=e(t(),1),f=i();function p(){let e=(0,d.useId)(),[t,n]=(0,d.useState)(!1),[r,i]=(0,d.useState)(``),[p,m]=(0,d.useState)(``);return(0,f.jsxs)(`div`,{children:[(0,f.jsx)(u,{open:t,mountPolicy:`unmount`,"aria-label":`Настройки профиля`,onOpenChange:e=>{e&&m(r),n(e)},content:({close:t})=>(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(`div`,{"data-slot":`drawer-header`,children:[(0,f.jsx)(`h2`,{children:`Профиль`}),(0,f.jsx)(o,{type:`button`,"aria-label":`Закрыть`,variant:`ghosted`,size:`compact`,icon:(0,f.jsx)(a,{name:`close`}),onClick:t})]}),(0,f.jsx)(c,{"data-slot":`drawer-body`,id:e,onSubmit:e=>{e.preventDefault(),p.trim()&&(i(p.trim()),t())},style:{display:`grid`,alignContent:`start`,gap:16},children:(0,f.jsx)(l,{label:`Имя профиля`,required:!0,children:e=>(0,f.jsx)(s,{...e,required:!0,value:p,onChange:e=>m(e.target.value),placeholder:`Ваше имя`})})}),(0,f.jsxs)(`div`,{"data-slot":`drawer-footer`,children:[(0,f.jsx)(o,{variant:`secondary`,onClick:t,children:`Отмена`}),(0,f.jsx)(o,{type:`submit`,form:e,disabled:!p.trim(),children:`Сохранить профиль`})]})]}),children:e=>(0,f.jsx)(o,{...e,children:`Настроить профиль`})}),(0,f.jsxs)(`p`,{role:`status`,children:[`Сохранённое имя: `,r||`не задано`]})]})}var m=`import { useId, useState } from 'react';\r
import { Button, Input, Drawer, Form, FormField, Icon } from '@dreadnought/ui/react';\r
\r
export function DrawerProfileDemo() {\r
  const formId = useId();\r
  const [open, setOpen] = useState(false);\r
  const [savedName, setSavedName] = useState('');\r
  const [draft, setDraft] = useState('');\r
  return (\r
    <div>\r
      <Drawer\r
        open={open}\r
        mountPolicy="unmount"\r
        aria-label="Настройки профиля"\r
        onOpenChange={(next) => {\r
          if (next) setDraft(savedName);\r
          setOpen(next);\r
        }}\r
        content={({ close }) => (\r
          <>\r
            <div data-slot="drawer-header">\r
              <h2>Профиль</h2>\r
              <Button\r
                type="button"\r
                aria-label="Закрыть"\r
                variant="ghosted"\r
                size="compact"\r
                icon={<Icon name="close" />}\r
                onClick={close}\r
              />\r
            </div>\r
            <Form\r
              data-slot="drawer-body"\r
              id={formId}\r
              onSubmit={(event) => {\r
                event.preventDefault();\r
                if (!draft.trim()) return;\r
                setSavedName(draft.trim());\r
                close();\r
              }}\r
              style={{ display: 'grid', alignContent: 'start', gap: 16 }}\r
            >\r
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
            </Form>\r
            <div data-slot="drawer-footer">\r
              <Button variant="secondary" onClick={close}>\r
                Отмена\r
              </Button>\r
              <Button type="submit" form={formId} disabled={!draft.trim()}>\r
                Сохранить профиль\r
              </Button>\r
            </div>\r
          </>\r
        )}\r
      >\r
        {(trigger) => <Button {...trigger}>Настроить профиль</Button>}\r
      </Drawer>\r
      <p role="status">Сохранённое имя: {savedName || 'не задано'}</p>\r
    </div>\r
  );\r
}\r
`,h=[{placement:`right`,label:`Справа`,size:360},{placement:`left`,label:`Слева`,size:400},{placement:`top`,label:`Сверху`,size:`35vh`},{placement:`bottom`,label:`Снизу`,size:320}];function g(){return(0,f.jsx)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`},children:h.map(({placement:e,label:t,size:n})=>(0,f.jsx)(u,{placement:e,size:n,"aria-label":`Панель: ${t}`,content:({close:e})=>(0,f.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,f.jsx)(`h3`,{children:t}),(0,f.jsxs)(`p`,{children:[`Размер панели: `,n,typeof n==`number`?` px`:``,`.`]}),(0,f.jsx)(o,{onClick:e,children:`Закрыть панель`})]}),children:e=>(0,f.jsx)(o,{...e,children:t})},e))})}var _=`import { Button, Drawer } from '@dreadnought/ui/react';\r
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
`;function v(){let[e,t]=(0,d.useState)(!1);return(0,f.jsxs)(`div`,{style:{display:`grid`,gap:16,justifyItems:`start`},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`},children:[(0,f.jsx)(u,{"aria-label":`Управляемая панель Drawer`,open:e,onOpenChange:t,content:({close:e})=>(0,f.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,f.jsx)(`h3`,{children:`Управляемая панель`}),(0,f.jsx)(`p`,{children:`Открытие и закрытие подтверждает приложение через open.`}),(0,f.jsx)(o,{onClick:e,children:`Закрыть панель`})]}),children:e=>(0,f.jsx)(o,{...e,children:`Открыть управляемую панель`})}),(0,f.jsx)(o,{variant:`secondary`,onClick:()=>t(!0),children:`Открыть Drawer извне`})]}),(0,f.jsxs)(`span`,{role:`status`,children:[`Панель `,e?`открыта`:`закрыта`]})]})}var y=`import { useState } from 'react';\r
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
`,b={...n(`drawer`),title:`Drawer`,usage:`Для формы или подробностей в панели у края экрана с заблокированным фоном. Если работа со страницей должна продолжаться, используйте FloatingPanel.`,primaryProps:[`open`,`defaultOpen`,`onOpenChange`,`content`,`placement`,`size`,`closeOnEscape`,`closeOnBackdrop`],description:`Модальная панель у края экрана, блокирующая взаимодействие с фоном.`,adapterDescription:`Адаптер сохраняет разметку и поведение без оформления темы.`,notes:[`Заголовок и кнопку закрытия Drawer задаёт приложение в content; автоматической шапки и footer нет.`,`Передайте свойства триггера целиком в Button.`,`mountPolicy работает как у Modal.`,`Нужна поддержка dialog.showModal() в браузере.`,`Открытие без анимации.`],examples:[{id:`profile`,title:`Настройки профиля`,description:`Откройте панель справа, введите имя и сохраните. Результат появится под кнопкой и останется при повторном открытии. «Отмена» и Escape закрывают панель без сохранения черновика. Данные хранятся в памяти этого примера, без сервера.`,demo:(0,f.jsx)(p,{}),code:m},{id:`drawer-placement`,title:`Четыре стороны и размер`,description:`Откройте панели по очереди. placement выбирает right, left, top или bottom. size — ширина боковых панелей и высота верхней/нижней: справа 360 px, слева 400 px, сверху 35vh, снизу 320 px. Число означает пиксели, строка — CSS-размер.`,demo:(0,f.jsx)(g,{}),code:_},{id:`drawer-controlled`,title:`Управление из приложения`,description:`«Открыть Drawer извне» меняет open. Кнопка внутри и Escape запрашивают закрытие через onOpenChange, родитель обновляет open. Статус под кнопками отражает фактическое состояние панели.`,demo:(0,f.jsx)(v,{}),code:y}]};function x(){return(0,f.jsx)(r,{component:`drawer`,doc:b})}export{x as DrawerPage,b as drawerDoc};