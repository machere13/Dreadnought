import{i as e,t}from"./react.DB-4Zxce.js";import{t as n}from"./react-dom.BUrlqAcn.js";import{n as r,t as i}from"./ComponentPage.DY2cLGcz.js";import{t as a}from"./jsx-runtime.BzgyUtJl.js";import{n as o}from"./modalPresentation.CgzwLrDr.js";import{a as s,i as c}from"./Select.B39pdvlS.js";import{t as l}from"./Button.COqypZuO.js";import{t as u}from"./Input.CXL5dkuH.js";import{t as d}from"./FormField.CFZt6foZ.js";import{t as f}from"./PopoverAdapter.BZTm-g0E.js";import{t as p}from"./popoverPresentation.DkazIyXx.js";var m=a();function h({className:e,...t}){return(0,m.jsx)(f,{...t,className:[p.root,e].filter(Boolean).join(` `)})}var g=e(t(),1);function _(){let[e,t]=(0,g.useState)(`Анна`),[n,r]=(0,g.useState)(e);return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:16,justifyItems:`start`},children:[(0,m.jsx)(h,{"aria-label":`Настройки профиля`,onOpenChange:t=>{t&&r(e)},content:({close:e})=>(0,m.jsxs)(o,{style:{display:`grid`,gap:12},onSubmit:r=>{r.preventDefault(),t(n),e()},children:[(0,m.jsx)(d,{label:`Имя профиля`,required:!0,children:e=>(0,m.jsx)(u,{...e,value:n,onChange:e=>r(e.target.value),required:!0})}),(0,m.jsx)(l,{type:`submit`,children:`Готово`})]}),children:e=>(0,m.jsx)(l,{...e,children:`Настройки профиля`})}),(0,m.jsxs)(`span`,{role:`status`,children:[`Имя профиля: `,e]})]})}var v=`import { useState } from 'react';\r
import { Button, Form, FormField, Input, Popover } from '@dreadnought/ui/react';\r
\r
export function PopoverProfileDemo() {\r
  const [name, setName] = useState('Анна');\r
  const [draft, setDraft] = useState(name);\r
  return (\r
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>\r
      <Popover\r
        aria-label="Настройки профиля"\r
        onOpenChange={(open) => {\r
          if (open) setDraft(name);\r
        }}\r
        content={({ close }) => (\r
          <Form\r
            style={{ display: 'grid', gap: 12 }}\r
            onSubmit={(event) => {\r
              event.preventDefault();\r
              setName(draft);\r
              close();\r
            }}\r
          >\r
            <FormField label="Имя профиля" required>\r
              {(props) => (\r
                <Input\r
                  {...props}\r
                  value={draft}\r
                  onChange={(event) => setDraft(event.target.value)}\r
                  required\r
                />\r
              )}\r
            </FormField>\r
            <Button type="submit">Готово</Button>\r
          </Form>\r
        )}\r
      >\r
        {(trigger) => <Button {...trigger}>Настройки профиля</Button>}\r
      </Popover>\r
      <span role="status">Имя профиля: {name}</span>\r
    </div>\r
  );\r
}\r
`;function y(){let[e,t]=(0,g.useState)(!1);return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:16,justifyItems:`start`},children:[(0,m.jsxs)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`},children:[(0,m.jsx)(h,{"aria-label":`Управляемая панель`,open:e,onOpenChange:t,content:({close:e})=>(0,m.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,m.jsx)(`p`,{children:`Состоянием открытия управляет приложение.`}),(0,m.jsx)(l,{onClick:e,children:`Закрыть панель`})]}),children:e=>(0,m.jsx)(l,{...e,children:`Управляемая панель`})}),(0,m.jsx)(l,{variant:`secondary`,onClick:()=>t(!0),children:`Открыть извне`})]}),(0,m.jsxs)(`span`,{role:`status`,children:[`Панель `,e?`открыта`:`закрыта`]})]})}var b=`import { useState } from 'react';\r
import { Button, Popover } from '@dreadnought/ui/react';\r
\r
export function PopoverControlledDemo() {\r
  const [open, setOpen] = useState(false);\r
  return (\r
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>\r
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>\r
        <Popover\r
          aria-label="Управляемая панель"\r
          open={open}\r
          onOpenChange={setOpen}\r
          content={({ close }) => (\r
            <div style={{ display: 'grid', gap: 12 }}>\r
              <p>Состоянием открытия управляет приложение.</p>\r
              <Button onClick={close}>Закрыть панель</Button>\r
            </div>\r
          )}\r
        >\r
          {(trigger) => <Button {...trigger}>Управляемая панель</Button>}\r
        </Popover>\r
        <Button variant="secondary" onClick={() => setOpen(true)}>\r
          Открыть извне\r
        </Button>\r
      </div>\r
      <span role="status">Панель {open ? 'открыта' : 'закрыта'}</span>\r
    </div>\r
  );\r
}\r
`;function x(){return(0,m.jsxs)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`},children:[(0,m.jsx)(h,{"aria-label":`Сверху справа`,placement:`topRight`,arrow:!0,content:`Панель предпочитает положение сверху справа.`,children:e=>(0,m.jsx)(l,{...e,children:`Сверху справа`})}),(0,m.jsx)(h,{"aria-label":`Без стрелки`,placement:`right`,arrow:!1,content:`Панель может содержать и обычный текст.`,children:e=>(0,m.jsx)(l,{...e,children:`Без стрелки`})})]})}var S=`import { Button, Popover } from '@dreadnought/ui/react';\r
\r
export function PopoverPlacementDemo() {\r
  return (\r
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>\r
      <Popover\r
        aria-label="Сверху справа"\r
        placement="topRight"\r
        arrow\r
        content="Панель предпочитает положение сверху справа."\r
      >\r
        {(trigger) => <Button {...trigger}>Сверху справа</Button>}\r
      </Popover>\r
      <Popover\r
        aria-label="Без стрелки"\r
        placement="right"\r
        arrow={false}\r
        content="Панель может содержать и обычный текст."\r
      >\r
        {(trigger) => <Button {...trigger}>Без стрелки</Button>}\r
      </Popover>\r
    </div>\r
  );\r
}\r
`,C=n(),w=[{value:`anna`,label:`Анна`},{value:`boris`,label:`Борис`,disabled:!0},{value:`nina`,label:`Нина`}];function T(){let e=s({options:w,showSearch:!0,name:`assignee`,"aria-label":`Участник в панели`,slotProps:{popup:{style:{position:`fixed`,inset:`auto`,margin:0,padding:8,maxWidth:`calc(100vw - 16px)`,border:`1px solid var(--dreadnought-select-border)`,borderRadius:`var(--dreadnought-select-radius)`,background:`var(--dreadnought-select-popup-bg)`,color:`var(--dreadnought-select-text)`,backdropFilter:`var(--dreadnought-popup-backdrop-filter)`}}}});return(0,m.jsxs)(`div`,{...e.rootProps,children:[(0,m.jsx)(u,{...e.controlProps,placeholder:`Найдите участника`}),(0,m.jsxs)(`select`,{...e.nativeProps,children:[(0,m.jsx)(`option`,{value:``}),w.map(e=>(0,m.jsx)(`option`,{value:e.value,disabled:e.disabled,children:e.label},e.value))]}),e.open&&(0,C.createPortal)((0,m.jsxs)(`div`,{...e.popupProps,children:[(0,m.jsx)(c,{select:e,optionRender:(e,{active:t})=>(0,m.jsx)(`span`,{style:{display:`block`,padding:8,opacity:e.disabled?.4:1,background:t?`var(--dreadnought-select-hover)`:void 0},children:e.label})}),e.state.filteredOptions.length===0&&(0,m.jsx)(`p`,{children:`Никого не нашли`})]}),document.body)]})}function E(){return(0,m.jsx)(h,{"aria-label":`Выбор участника`,content:(0,m.jsx)(T,{}),children:e=>(0,m.jsx)(l,{...e,children:`Выбрать участника`})})}var D=`import { createPortal } from 'react-dom';\r
import { useSelect } from '@dreadnought/react/logic';\r
import { SelectOptionsAdapter } from '@dreadnought/react/unstyled';\r
import { Button, Input, Popover } from '@dreadnought/ui/react';\r
\r
const options = [\r
  { value: 'anna', label: 'Анна' },\r
  { value: 'boris', label: 'Борис', disabled: true },\r
  { value: 'nina', label: 'Нина' },\r
];\r
\r
export function PortaledCombobox() {\r
  const select = useSelect({\r
    options,\r
    showSearch: true,\r
    name: 'assignee',\r
    'aria-label': 'Участник в панели',\r
    slotProps: {\r
      popup: {\r
        style: {\r
          position: 'fixed',\r
          inset: 'auto',\r
          margin: 0,\r
          padding: 8,\r
          maxWidth: 'calc(100vw - 16px)',\r
          border: '1px solid var(--dreadnought-select-border)',\r
          borderRadius: 'var(--dreadnought-select-radius)',\r
          background: 'var(--dreadnought-select-popup-bg)',\r
          color: 'var(--dreadnought-select-text)',\r
          backdropFilter: 'var(--dreadnought-popup-backdrop-filter)',\r
        },\r
      },\r
    },\r
  });\r
  return (\r
    <div {...select.rootProps}>\r
      <Input {...select.controlProps} placeholder="Найдите участника" />\r
      <select {...select.nativeProps}>\r
        <option value="" />\r
        {options.map((option) => (\r
          <option key={option.value} value={option.value} disabled={option.disabled}>\r
            {option.label}\r
          </option>\r
        ))}\r
      </select>\r
      {select.open &&\r
        createPortal(\r
          <div {...select.popupProps}>\r
            <SelectOptionsAdapter\r
              select={select}\r
              optionRender={(option, { active }) => (\r
                <span\r
                  style={{\r
                    display: 'block',\r
                    padding: 8,\r
                    opacity: option.disabled ? 0.4 : 1,\r
                    background: active ? 'var(--dreadnought-select-hover)' : undefined,\r
                  }}\r
                >\r
                  {option.label}\r
                </span>\r
              )}\r
            />\r
            {select.state.filteredOptions.length === 0 && <p>Никого не нашли</p>}\r
          </div>,\r
          document.body,\r
        )}\r
    </div>\r
  );\r
}\r
\r
export function PopoverComboboxDemo() {\r
  return (\r
    <Popover aria-label="Выбор участника" content={<PortaledCombobox />}>\r
      {(trigger) => <Button {...trigger}>Выбрать участника</Button>}\r
    </Popover>\r
  );\r
}\r
`,O={...r(`popover`),title:`Popover`,usage:`Для небольшой панели с полями или действиями рядом с кнопкой. Для короткого неинтерактивного пояснения используйте Tooltip, для меню команд — Dropdown.`,primaryProps:[`content`,`open`,`defaultOpen`,`onOpenChange`,`placement`,`arrow`],description:`Всплывающая панель с содержимым и действиями, привязанная к кнопке.`,adapterDescription:`PopoverAdapter управляет раскрытием, позиционированием и фокусом без оформления. Использует native Popover API для верхнего слоя; контролируемое open остаётся решением родителя.`,logicDescription:`usePopover возвращает triggerProps, contentProps, open, show() и close(). Для своей панели доступны useAnchoredPopover (положение и native top layer) и useDismissableLayer (клик снаружи, уход фокуса, Escape и вложенность). Передайте anchor/popup refs обоим хукам, popover="manual" и position: fixed; onDismiss запрашивает закрытие, а возврат фокуса остаётся задачей вашей композиции. При переопределении onBlur вызывайте полученный обработчик после своего. Для готового Combobox используйте useSelect: он сохраняет фокус в поле, поиск и форму. Портал через createPortal необязателен: native top layer уже выводит панель поверх контейнеров.`,notes:[(0,m.jsx)(m.Fragment,{children:`При открытии фокус переходит на первый доступный элемент или саму панель.`}),(0,m.jsx)(m.Fragment,{children:`Escape и close() возвращают его на кнопку; Tab свободно выходит наружу.`}),(0,m.jsx)(m.Fragment,{children:`Если родитель закрывает панель с фокусом внутри, он также возвращается на кнопку; фокус снаружи не перехватывается.`}),(0,m.jsx)(m.Fragment,{children:`Задайте aria-label для собственного имени панели.`}),(0,m.jsx)(m.Fragment,{children:`Для неинтерактивной подсказки используйте Tooltip, для меню — Menu.`}),(0,m.jsx)(m.Fragment,{children:`Оформление меняется через --dreadnought-popover-*.`})],examples:[{id:`popover-profile`,title:`Редактирование в панели`,description:`Откройте настройки, измените имя и нажмите «Готово» или Enter. Результат появится под кнопкой. Escape или закрытие без сохранения отменяет черновик. Данные хранятся только в состоянии примера, без запроса на сервер.`,demo:(0,m.jsx)(_,{}),code:v},{id:`popover-controlled`,title:`Управление открытием`,description:`«Открыть извне» меняет open из приложения. Панель запрашивает закрытие через onOpenChange, а родитель подтверждает его обновлением open. Кнопка внутри использует close из render-функции content.`,demo:(0,m.jsx)(y,{}),code:b},{id:`popover-placement`,title:`Расположение и стрелка`,description:`Откройте панель сверху справа или вариант справа без стрелки. placement задаёт предпочтительное положение; при нехватке места оно корректируется автоматически. Закройте панель повторным нажатием или Escape.`,demo:(0,m.jsx)(x,{}),code:S},{id:`popover-combobox`,title:`Свой Combobox внутри панели`,description:`Откройте панель и найдите участника. Список рендерится через createPortal вне панели; выбор не закрывает родителя. Стрелки пропускают Бориса. Первый Escape закрывает список, второй — панель и возвращает фокус на кнопку. Input, список, поиск, клавиатура и форма собраны через публичные импорты без копирования обработчиков.`,demo:(0,m.jsx)(E,{}),code:D}]};function k(){return(0,m.jsx)(i,{component:`popover`,doc:O})}export{k as PopoverPage,O as popoverDoc};