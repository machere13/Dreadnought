import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.BAf5U5Ar.js";import{a as i,u as a}from"./Documentation.module.D29mqj4p.js";import{t as o}from"./jsx-runtime.BzgyUtJl.js";import{t as s}from"./Select.Ci1Ana00.js";import{t as c}from"./Button.CgnZ9k1z.js";import{t as l}from"./FormField.BO7OC6ni.js";var u=o();function d(){return(0,u.jsx)(i,{title:`Обратная связь`,rootStyle:{bottom:96,maxHeight:`calc(100dvh - 96px - var(--dreadnought-floating-panel-offset))`},content:(0,u.jsx)(`div`,{style:{display:`grid`},children:(0,u.jsx)(a,{rows:4,"aria-label":`Сообщение`,placeholder:`Ваше сообщение`,style:{maxHeight:`clamp(3.25rem, 100dvh - 17rem, 12rem)`}})}),footer:({close:e})=>(0,u.jsx)(c,{onClick:e,children:`Готово`}),children:e=>(0,u.jsx)(c,{...e,children:`Обратная связь`})})}var f=`import { Button, FloatingPanel, TextArea } from '@dreadnought/ui/react';\r
\r
export function FloatingPanelDraftDemo() {\r
  return (\r
    <FloatingPanel\r
      title="Обратная связь"\r
      rootStyle={{\r
        bottom: 96,\r
        maxHeight: 'calc(100dvh - 96px - var(--dreadnought-floating-panel-offset))',\r
      }}\r
      content={\r
        <div style={{ display: 'grid' }}>\r
          <TextArea\r
            rows={4}\r
            aria-label="Сообщение"\r
            placeholder="Ваше сообщение"\r
            style={{ maxHeight: 'clamp(3.25rem, 100dvh - 17rem, 12rem)' }}\r
          />\r
        </div>\r
      }\r
      footer={({ close }) => <Button onClick={close}>Готово</Button>}\r
    >\r
      {(trigger) => <Button {...trigger}>Обратная связь</Button>}\r
    </FloatingPanel>\r
  );\r
}\r
`,p=e(t(),1),m=[`bottom-right`,`bottom-left`,`top-right`,`top-left`],h=[`Снизу справа`,`Снизу слева`,`Сверху справа`,`Сверху слева`];function g(){let[e,t]=(0,p.useState)(!1),[n,r]=(0,p.useState)(`top-left`),a=n.startsWith(`bottom`)?`bottom`:`top`,o=a===`bottom`?160:80;return(0,u.jsxs)(`div`,{style:{display:`grid`,gap:16,justifyItems:`start`},children:[(0,u.jsx)(l,{label:`Положение панели`,children:e=>(0,u.jsx)(s,{...e,value:n,options:m.map((e,t)=>({value:e,label:h[t]})),onValueChange:e=>{let t=m.find(t=>t===e);t&&r(t)}})}),(0,u.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:12},children:[(0,u.jsx)(c,{size:`compact`,onClick:()=>t(!0),children:`Открыть извне`}),(0,u.jsx)(c,{size:`compact`,variant:`secondary`,disabled:!e,onClick:()=>t(!1),children:`Закрыть извне`})]}),(0,u.jsx)(i,{title:`Вспомогательная панель`,open:e,onOpenChange:t,placement:n,rootStyle:{[a]:o,maxHeight:`calc(100dvh - ${o}px - var(--dreadnought-floating-panel-offset))`},content:(0,u.jsx)(`p`,{children:`Панель не блокирует страницу. Измените её положение или закройте кнопкой в примере.`}),children:e=>(0,u.jsx)(c,{...e,children:`Вспомогательная панель`})})]})}var _=`import { useState } from 'react';\r
import { Button, FloatingPanel, FormField, Select } from '@dreadnought/ui/react';\r
\r
const placements = ['bottom-right', 'bottom-left', 'top-right', 'top-left'] as const;\r
const labels = ['Снизу справа', 'Снизу слева', 'Сверху справа', 'Сверху слева'];\r
\r
export function FloatingPanelControlledDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [placement, setPlacement] = useState<(typeof placements)[number]>('top-left');\r
  const side = placement.startsWith('bottom') ? 'bottom' : 'top';\r
  const offset = side === 'bottom' ? 160 : 80;\r
  return (\r
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>\r
      <FormField label="Положение панели">\r
        {(props) => (\r
          <Select\r
            {...props}\r
            value={placement}\r
            options={placements.map((value, index) => ({ value, label: labels[index] }))}\r
            onValueChange={(value) => {\r
              const next = placements.find((placement) => placement === value);\r
              if (next) setPlacement(next);\r
            }}\r
          />\r
        )}\r
      </FormField>\r
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>\r
        <Button size="compact" onClick={() => setOpen(true)}>\r
          Открыть извне\r
        </Button>\r
        <Button size="compact" variant="secondary" disabled={!open} onClick={() => setOpen(false)}>\r
          Закрыть извне\r
        </Button>\r
      </div>\r
      <FloatingPanel\r
        title="Вспомогательная панель"\r
        open={open}\r
        onOpenChange={setOpen}\r
        placement={placement}\r
        rootStyle={{\r
          [side]: offset,\r
          maxHeight: \`calc(100dvh - \${offset}px - var(--dreadnought-floating-panel-offset))\`,\r
        }}\r
        content={\r
          <p>Панель не блокирует страницу. Измените её положение или закройте кнопкой в примере.</p>\r
        }\r
      >\r
        {(trigger) => <Button {...trigger}>Вспомогательная панель</Button>}\r
      </FloatingPanel>\r
    </div>\r
  );\r
}\r
`,v={...n(`floatingpanel`),title:`FloatingPanel`,usage:`Для чата, обратной связи или помощника, пока остальная страница остаётся доступной. Для обязательного подтверждения действия используйте Modal.`,primaryProps:[`open`,`onOpenChange`,`title`,`content`,`footer`,`placement`,`closable`],description:`Вспомогательное окно у края экрана, не блокирующее страницу.`,adapterDescription:`FloatingPanelAdapter управляет раскрытием, portal и фокусом без оформления. Содержимое сохраняется после закрытия. children возвращает кнопку с triggerProps, включая ref.`,logicDescription:`useFloatingPanel возвращает triggerProps, contentProps, open, show() и close(). getFloatingPanelState переиспользует немодальное состояние disclosure из core.`,notes:[`Передавайте triggerProps на кнопку целиком, включая ref.`,`Escape внутри, крестик или close() запрашивают закрытие.`,`Фокус возвращается на кнопку, если оставался внутри.`,`Tab может выйти на страницу.`,`rootStyle задаёт положение контейнера и публичные токены размера.`,`В примерах увеличены отступы, чтобы кнопки не перекрывали помощника документации.`,`Отправка данных и логика чата относятся к приложению.`],examples:[{id:`draft`,title:`Панель с сохраняемым черновиком`,description:`Откройте «Обратная связь» кнопкой в нижнем правом углу, введите сообщение и нажмите «Готово». При повторном открытии текст останется. «Готово» только закрывает панель и ничего не отправляет. Клик по странице не закрывает её.`,demo:(0,u.jsx)(d,{}),code:f},{id:`controlled`,title:`Положение и управление из приложения`,description:`Выберите один из четырёх углов и нажмите «Открыть извне». Положение можно менять и при открытой панели. «Закрыть извне» меняет open в родителе; крестик и Escape передают запрос через onOpenChange. Страница остаётся доступной.`,demo:(0,u.jsx)(g,{}),code:_}]};function y(){return(0,u.jsx)(r,{component:`floatingpanel`,doc:v})}export{y as FloatingPanelPage,v as floatingPanelDoc};