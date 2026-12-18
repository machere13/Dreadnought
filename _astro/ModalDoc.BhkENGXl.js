import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.DjsrwVlv.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{n as a}from"./modalPresentation.BGNqaKcj.js";import{t as o}from"./Button.COqypZuO.js";import{t as s}from"./Input.CXL5dkuH.js";import{t as c}from"./FormField.CnK_oE_G.js";import{t as l}from"./Modal.DSuxCcss.js";var u=e(t(),1),d=i();function f(){let[e,t]=(0,u.useState)(!1),[n,r]=(0,u.useState)(``),[i,f]=(0,u.useState)(``);return(0,d.jsxs)(`div`,{children:[(0,d.jsx)(l,{open:e,mountPolicy:`unmount`,title:`Профиль`,"aria-label":`Редактирование профиля`,onOpenChange:e=>{e&&f(n),t(e)},content:({close:e})=>(0,d.jsx)(a,{id:`modal-profile-form`,onSubmit:t=>{t.preventDefault(),i.trim()&&(r(i.trim()),e())},style:{display:`grid`,gap:16},children:(0,d.jsx)(c,{label:`Имя профиля`,required:!0,children:e=>(0,d.jsx)(s,{...e,required:!0,value:i,onChange:e=>f(e.target.value),placeholder:`Ваше имя`})})}),footer:({close:e})=>(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(o,{variant:`secondary`,onClick:e,children:`Отмена`}),(0,d.jsx)(o,{type:`submit`,form:`modal-profile-form`,disabled:!i.trim(),children:`Сохранить профиль`})]}),children:e=>(0,d.jsx)(o,{...e,children:`Редактировать профиль`})}),(0,d.jsxs)(`p`,{role:`status`,children:[`Сохранённое имя: `,n||`не задано`]})]})}var p=`import { useState } from 'react';\r
import { Button, Form, FormField, Input, Modal } from '@dreadnought/ui/react';\r
\r
export function ModalProfileDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [savedName, setSavedName] = useState('');\r
  const [draft, setDraft] = useState('');\r
  return (\r
    <div>\r
      <Modal\r
        open={open}\r
        mountPolicy="unmount"\r
        title="Профиль"\r
        aria-label="Редактирование профиля"\r
        onOpenChange={(next) => {\r
          if (next) setDraft(savedName);\r
          setOpen(next);\r
        }}\r
        content={({ close }) => (\r
          <Form\r
            id="modal-profile-form"\r
            onSubmit={(event) => {\r
              event.preventDefault();\r
              if (!draft.trim()) return;\r
              setSavedName(draft.trim());\r
              close();\r
            }}\r
            style={{ display: 'grid', gap: 16 }}\r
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
        )}\r
        footer={({ close }) => (\r
          <>\r
            <Button variant="secondary" onClick={close}>\r
              Отмена\r
            </Button>\r
            <Button type="submit" form="modal-profile-form" disabled={!draft.trim()}>\r
              Сохранить профиль\r
            </Button>\r
          </>\r
        )}\r
      >\r
        {(trigger) => <Button {...trigger}>Редактировать профиль</Button>}\r
      </Modal>\r
      <p role="status">Сохранённое имя: {savedName || 'не задано'}</p>\r
    </div>\r
  );\r
}\r
`;function m(){let[e,t]=(0,u.useState)(!1);return(0,d.jsxs)(`div`,{style:{display:`grid`,gap:16,justifyItems:`start`},children:[(0,d.jsxs)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`},children:[(0,d.jsx)(l,{title:`Управляемое окно`,open:e,onOpenChange:t,closable:!1,closeOnBackdrop:!1,closeOnEscape:!1,content:(0,d.jsx)(`p`,{children:`В этом примере окно закрывается только кнопкой «Завершить».`}),footer:({close:e})=>(0,d.jsx)(o,{onClick:e,children:`Завершить`}),children:e=>(0,d.jsx)(o,{...e,children:`Открыть управляемое окно`})}),(0,d.jsx)(o,{variant:`secondary`,onClick:()=>t(!0),children:`Открыть окно извне`})]}),(0,d.jsxs)(`span`,{role:`status`,children:[`Окно `,e?`открыто`:`закрыто`]})]})}var h=`import { useState } from 'react';\r
import { Button, Modal } from '@dreadnought/ui/react';\r
\r
export function ModalControlledDemo() {\r
  const [open, setOpen] = useState(false);\r
  return (\r
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>\r
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>\r
        <Modal\r
          title="Управляемое окно"\r
          open={open}\r
          onOpenChange={setOpen}\r
          closable={false}\r
          closeOnBackdrop={false}\r
          closeOnEscape={false}\r
          content={<p>В этом примере окно закрывается только кнопкой «Завершить».</p>}\r
          footer={({ close }) => <Button onClick={close}>Завершить</Button>}\r
        >\r
          {(trigger) => <Button {...trigger}>Открыть управляемое окно</Button>}\r
        </Modal>\r
        <Button variant="secondary" onClick={() => setOpen(true)}>\r
          Открыть окно извне\r
        </Button>\r
      </div>\r
      <span role="status">Окно {open ? 'открыто' : 'закрыто'}</span>\r
    </div>\r
  );\r
}\r
`,g=[`eager`,`lazy`,`unmount`];function _(){return(0,d.jsx)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`},children:g.map(e=>(0,d.jsx)(l,{title:`Режим ${e}`,mountPolicy:e,content:(0,d.jsx)(s,{"aria-label":`Черновик ${e}`,placeholder:`Введите черновик`}),footer:({close:e})=>(0,d.jsx)(o,{onClick:e,children:`Закрыть пример`}),children:t=>(0,d.jsxs)(o,{...t,children:[`Открыть `,e]})},e))})}var v=`import { Button, Input, Modal } from '@dreadnought/ui/react';\r
\r
const policies = ['eager', 'lazy', 'unmount'] as const;\r
\r
export function ModalMountDemo() {\r
  return (\r
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>\r
      {policies.map((policy) => (\r
        <Modal\r
          key={policy}\r
          title={\`Режим \${policy}\`}\r
          mountPolicy={policy}\r
          content={<Input aria-label={\`Черновик \${policy}\`} placeholder="Введите черновик" />}\r
          footer={({ close }) => <Button onClick={close}>Закрыть пример</Button>}\r
        >\r
          {(trigger) => <Button {...trigger}>Открыть {policy}</Button>}\r
        </Modal>\r
      ))}\r
    </div>\r
  );\r
}\r
`,y={...n(`modal`),title:`Modal`,usage:`Когда нужно завершить или отменить отдельное действие перед возвратом к странице. Для необязательной вспомогательной панели используйте FloatingPanel.`,primaryProps:[`open`,`defaultOpen`,`onOpenChange`,`title`,`content`,`footer`,`closable`],description:`Модальное окно с шапкой, содержимым и необязательным футером.`,adapterDescription:`Адаптер сохраняет разметку и поведение без оформления темы.`,notes:[`title задаёт шапку, content — содержимое, footer — действия.`,`Передайте свойства триггера целиком в Button.`,`closable=false скрывает только крестик; Escape и фон отключаются отдельно.`,`Нужна поддержка dialog.showModal() в браузере.`],examples:[{id:`profile`,title:`Редактирование профиля`,description:`Откройте окно, введите имя и нажмите «Сохранить профиль»: результат появится под кнопкой. При повторном открытии показано сохранённое имя. «Отмена», крестик и Escape не сохраняют изменения. Данные хранятся в памяти этого примера, без сервера.`,demo:(0,d.jsx)(f,{}),code:p},{id:`modal-controlled`,title:`Открытие извне и явное закрытие`,description:`«Открыть окно извне» меняет open в приложении. onOpenChange подтверждает запросы окна. Здесь крестик, Escape и закрытие по фону отключены разными пропсами; доступный выход остаётся через «Завершить» в footer.`,demo:(0,d.jsx)(m,{}),code:h},{id:`modal-mount`,title:`Сохранять или сбрасывать черновик`,description:`Откройте каждый вариант, введите текст, закройте и откройте снова. eager создаёт поле сразу, lazy — при первом открытии; оба сохраняют ввод. unmount удаляет поле при закрытии и сбрасывает ввод. Это не сохранение данных: состояние приложения снаружи окна не сбрасывается.`,demo:(0,d.jsx)(_,{}),code:v}]};function b(){return(0,d.jsx)(r,{component:`modal`,doc:y})}export{b as ModalPage,y as modalDoc};