import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.Bl6v3xK0.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{t as a}from"./Select.Ci1Ana00.js";import{t as o}from"./Button.CgnZ9k1z.js";import{n as s,t as c}from"./Toolbar.0lxlr4xZ.js";import{t as l}from"./Input.sRCprvWo.js";var u=e(t(),1),d=i();function f({value:e,children:t,pressed:n,onClick:r}){let{itemProps:i}=s({value:e});return(0,d.jsx)(o,{...i,type:`button`,size:`compact`,variant:n===void 0?`ghosted`:n?`primary`:`secondary`,"aria-pressed":n,onClick:r,children:t})}function p(){let[e,t]=(0,u.useState)(!1),[n,r]=(0,u.useState)(!1),i=[e&&`жирное`,n&&`курсив`].filter(Boolean).join(`, `)||`обычное`;return(0,d.jsxs)(`div`,{children:[(0,d.jsxs)(c,{"aria-label":`Форматирование текста`,style:{flexWrap:`wrap`},children:[(0,d.jsx)(f,{value:`bold`,pressed:e,onClick:()=>t(e=>!e),children:`Жирный`}),(0,d.jsx)(f,{value:`italic`,pressed:n,onClick:()=>r(e=>!e),children:`Курсив`}),(0,d.jsx)(f,{value:`reset`,onClick:()=>{t(!1),r(!1)},children:`Сбросить формат`})]}),(0,d.jsx)(`p`,{style:{fontWeight:e?700:400,fontStyle:n?`italic`:`normal`},children:`Этот текст меняется после нажатия кнопок.`}),(0,d.jsxs)(`p`,{role:`status`,children:[`Начертание: `,i]})]})}var m=`import { useState } from 'react';\r
import { useToolbarItem } from '@dreadnought/react/logic';\r
import { Button, Toolbar } from '@dreadnought/ui/react';\r
\r
function FormatButton({\r
  value,\r
  children,\r
  pressed,\r
  onClick,\r
}: {\r
  value: string;\r
  children: string;\r
  pressed?: boolean;\r
  onClick: () => void;\r
}) {\r
  const { itemProps } = useToolbarItem<HTMLButtonElement>({ value });\r
  return (\r
    <Button\r
      {...itemProps}\r
      type="button"\r
      size="compact"\r
      variant={pressed === undefined ? 'ghosted' : pressed ? 'primary' : 'secondary'}\r
      aria-pressed={pressed}\r
      onClick={onClick}\r
    >\r
      {children}\r
    </Button>\r
  );\r
}\r
\r
export function ToolbarFormatDemo() {\r
  const [bold, setBold] = useState(false);\r
  const [italic, setItalic] = useState(false);\r
  const format = [bold && 'жирное', italic && 'курсив'].filter(Boolean).join(', ') || 'обычное';\r
  return (\r
    <div>\r
      <Toolbar aria-label="Форматирование текста" style={{ flexWrap: 'wrap' }}>\r
        <FormatButton value="bold" pressed={bold} onClick={() => setBold((value) => !value)}>\r
          Жирный\r
        </FormatButton>\r
        <FormatButton value="italic" pressed={italic} onClick={() => setItalic((value) => !value)}>\r
          Курсив\r
        </FormatButton>\r
        <FormatButton\r
          value="reset"\r
          onClick={() => {\r
            setBold(false);\r
            setItalic(false);\r
          }}\r
        >\r
          Сбросить формат\r
        </FormatButton>\r
      </Toolbar>\r
      <p style={{ fontWeight: bold ? 700 : 400, fontStyle: italic ? 'italic' : 'normal' }}>\r
        Этот текст меняется после нажатия кнопок.\r
      </p>\r
      <p role="status">Начертание: {format}</p>\r
    </div>\r
  );\r
}\r
`,h=[{title:`План проекта`,status:`active`},{title:`Макет интерфейса`,status:`active`},{title:`План прошлого года`,status:`archived`}];function g(){let[e,t]=(0,u.useState)(``),[n,r]=(0,u.useState)(null),[i,s]=(0,u.useState)({query:``,status:null}),f=h.filter(e=>e.title.toLocaleLowerCase(`ru`).includes(i.query.trim().toLocaleLowerCase(`ru`))&&(!i.status||e.status===i.status));return(0,d.jsxs)(`div`,{children:[(0,d.jsxs)(c,{navigation:`native`,"aria-label":`Фильтры документа`,style:{flexWrap:`wrap`},children:[(0,d.jsxs)(`div`,{children:[(0,d.jsx)(`p`,{id:`toolbar-search-label`,children:`Название документа`}),(0,d.jsx)(l,{"aria-labelledby":`toolbar-search-label`,placeholder:`Введите План`,value:e,onChange:e=>t(e.target.value)})]}),(0,d.jsxs)(`div`,{children:[(0,d.jsx)(`p`,{id:`toolbar-status-label`,children:`Статус документа`}),(0,d.jsx)(a,{"aria-labelledby":`toolbar-status-label`,placeholder:`Все статусы`,value:n,onValueChange:r,allowClear:!0,options:[{value:`active`,label:`Активные`},{value:`archived`,label:`Архив`}]})]}),(0,d.jsx)(o,{size:`compact`,onClick:()=>s({query:e,status:n}),children:`Применить`}),(0,d.jsx)(o,{size:`compact`,variant:`secondary`,onClick:()=>{t(``),r(null),s({query:``,status:null})},children:`Сбросить фильтры`})]}),(0,d.jsx)(`ul`,{"aria-label":`Найденные документы`,children:f.map(e=>(0,d.jsxs)(`li`,{children:[e.title,` — `,e.status===`active`?`Активный`:`Архив`]},e.title))}),(0,d.jsx)(`p`,{role:`status`,children:f.length?`Найдено документов: ${f.length}`:`Ничего не найдено`})]})}var _=`import { useState } from 'react';\r
import { Button, Input, Select, Toolbar } from '@dreadnought/ui/react';\r
\r
const documents = [\r
  { title: 'План проекта', status: 'active' },\r
  { title: 'Макет интерфейса', status: 'active' },\r
  { title: 'План прошлого года', status: 'archived' },\r
];\r
\r
export function ToolbarFiltersDemo() {\r
  const [query, setQuery] = useState('');\r
  const [status, setStatus] = useState<string | null>(null);\r
  const [applied, setApplied] = useState({ query: '', status: null as string | null });\r
  const visible = documents.filter(\r
    (document) =>\r
      document.title\r
        .toLocaleLowerCase('ru')\r
        .includes(applied.query.trim().toLocaleLowerCase('ru')) &&\r
      (!applied.status || document.status === applied.status),\r
  );\r
  return (\r
    <div>\r
      <Toolbar navigation="native" aria-label="Фильтры документа" style={{ flexWrap: 'wrap' }}>\r
        <div>\r
          <p id="toolbar-search-label">Название документа</p>\r
          <Input\r
            aria-labelledby="toolbar-search-label"\r
            placeholder="Введите План"\r
            value={query}\r
            onChange={(event) => setQuery(event.target.value)}\r
          />\r
        </div>\r
        <div>\r
          <p id="toolbar-status-label">Статус документа</p>\r
          <Select\r
            aria-labelledby="toolbar-status-label"\r
            placeholder="Все статусы"\r
            value={status}\r
            onValueChange={setStatus}\r
            allowClear\r
            options={[\r
              { value: 'active', label: 'Активные' },\r
              { value: 'archived', label: 'Архив' },\r
            ]}\r
          />\r
        </div>\r
        <Button size="compact" onClick={() => setApplied({ query, status })}>\r
          Применить\r
        </Button>\r
        <Button\r
          size="compact"\r
          variant="secondary"\r
          onClick={() => {\r
            setQuery('');\r
            setStatus(null);\r
            setApplied({ query: '', status: null });\r
          }}\r
        >\r
          Сбросить фильтры\r
        </Button>\r
      </Toolbar>\r
      <ul aria-label="Найденные документы">\r
        {visible.map((document) => (\r
          <li key={document.title}>\r
            {document.title} — {document.status === 'active' ? 'Активный' : 'Архив'}\r
          </li>\r
        ))}\r
      </ul>\r
      <p role="status">\r
        {visible.length ? \`Найдено документов: \${visible.length}\` : 'Ничего не найдено'}\r
      </p>\r
    </div>\r
  );\r
}\r
`;function v({value:e,children:t,disabled:n,onClick:r}){let{itemProps:i}=s({value:e,disabled:n});return(0,d.jsx)(o,{...i,type:`button`,size:`compact`,variant:`secondary`,disabled:n,onClick:r,children:t})}function y(){let[e,t]=(0,u.useState)(100);return(0,d.jsxs)(`div`,{style:{display:`flex`,gap:24,flexWrap:`wrap`,alignItems:`flex-start`},children:[(0,d.jsxs)(c,{orientation:`vertical`,loop:!1,"aria-label":`Масштаб текста`,children:[(0,d.jsx)(v,{value:`increase`,disabled:e>=150,onClick:()=>t(e=>Math.min(150,e+25)),children:`Увеличить`}),(0,d.jsx)(v,{value:`decrease`,disabled:e<=75,onClick:()=>t(e=>Math.max(75,e-25)),children:`Уменьшить`}),(0,d.jsx)(v,{value:`reset`,onClick:()=>t(100),children:`Сбросить масштаб`})]}),(0,d.jsxs)(`div`,{children:[(0,d.jsx)(`p`,{style:{fontSize:`${e}%`},children:`Образец текста`}),(0,d.jsxs)(`p`,{role:`status`,children:[`Масштаб: `,e,`%`]})]})]})}var b=`import { useState } from 'react';\r
import { useToolbarItem } from '@dreadnought/react/logic';\r
import { Button, Toolbar } from '@dreadnought/ui/react';\r
\r
function ZoomButton({\r
  value,\r
  children,\r
  disabled,\r
  onClick,\r
}: {\r
  value: string;\r
  children: string;\r
  disabled?: boolean;\r
  onClick: () => void;\r
}) {\r
  const { itemProps } = useToolbarItem<HTMLButtonElement>({ value, disabled });\r
  return (\r
    <Button\r
      {...itemProps}\r
      type="button"\r
      size="compact"\r
      variant="secondary"\r
      disabled={disabled}\r
      onClick={onClick}\r
    >\r
      {children}\r
    </Button>\r
  );\r
}\r
\r
export function ToolbarVerticalDemo() {\r
  const [zoom, setZoom] = useState(100);\r
  return (\r
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-start' }}>\r
      <Toolbar orientation="vertical" loop={false} aria-label="Масштаб текста">\r
        <ZoomButton\r
          value="increase"\r
          disabled={zoom >= 150}\r
          onClick={() => setZoom((value) => Math.min(150, value + 25))}\r
        >\r
          Увеличить\r
        </ZoomButton>\r
        <ZoomButton\r
          value="decrease"\r
          disabled={zoom <= 75}\r
          onClick={() => setZoom((value) => Math.max(75, value - 25))}\r
        >\r
          Уменьшить\r
        </ZoomButton>\r
        <ZoomButton value="reset" onClick={() => setZoom(100)}>\r
          Сбросить масштаб\r
        </ZoomButton>\r
      </Toolbar>\r
      <div>\r
        <p style={{ fontSize: \`\${zoom}%\` }}>Образец текста</p>\r
        <p role="status">Масштаб: {zoom}%</p>\r
      </div>\r
    </div>\r
  );\r
}\r
`,x={...n(`toolbar`),title:`Toolbar`,usage:`Для связанных команд редактора, фильтров или управления масштабом. Toolbar организует переходы между контролами, но не выполняет их действия.`,primaryProps:[`orientation`,`navigation`,`loop`,`aria-label`],description:`Панель связанных элементов управления с общей клавиатурной навигацией.`,adapterDescription:`ToolbarAdapter сохраняет группировку и навигацию без оформления. Для кнопок подключайте useToolbarItem в дочернем компоненте и передавайте itemProps на фокусируемый элемент.`,notes:[`По умолчанию Tab входит в панель один раз, стрелки переключают её кнопки, Home/End переходят к первой/последней.`,`Это navigation="roving".`,`Для полей с собственной клавиатурой задайте navigation="native": Tab проходит по каждому полю, стрелки работают внутри него.`,`disabled нужно передавать и в useToolbarItem, и в кнопку.`,`aria-label или aria-labelledby задают доступное название панели.`,`RTL-навигация пока не поддерживается.`],examples:[{id:`format`,title:`Форматирование текста`,description:`Нажмите «Жирный» или «Курсив»: изменится текст под панелью, а кнопка покажет включённое состояние. Можно включить оба варианта. «Сбросить формат» возвращает обычное начертание. Попробуйте Tab, затем стрелки влево и вправо.`,demo:(0,d.jsx)(p,{}),code:m},{id:`filters`,title:`Панель с поиском и выбором статуса`,description:`Введите «План», выберите «Архив» и нажмите «Применить»: останется «План прошлого года». До применения список не меняется. «Сбросить фильтры» возвращает все документы. В этой панели Tab проходит по полям, а стрелки не перехватываются.`,demo:(0,d.jsx)(g,{}),code:_},{id:`vertical`,title:`Вертикальные действия и границы переходов`,description:`Кнопки меняют размер образца от 75% до 150%. На границе соответствующая кнопка недоступна и пропускается при навигации. Стрелки вверх/вниз переключают команды; loop=false не позволяет перейти с последней на первую.`,demo:(0,d.jsx)(y,{}),code:b}]};function S(){return(0,d.jsx)(r,{component:`toolbar`,doc:x})}export{S as ToolbarPage,x as toolbarDoc};