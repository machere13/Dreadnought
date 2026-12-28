import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.BAf5U5Ar.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{i as a}from"./menuPresentation.C8N_NPik.js";import{n as o}from"./iconGeometry.CadTUZab.js";import{n as s}from"./Select.Ci1Ana00.js";import{t as c}from"./Icon.DlaAMtAM.js";import{t as l}from"./Button.CgnZ9k1z.js";import{t as u}from"./PopoverAdapter.BreOcMEd.js";import{t as d}from"./usePickerForm.CfdGu2TA.js";import{t as f}from"./popoverPresentation.C13tD55v.js";function p(e,t=[]){let n=[e],r=[];for(let e=0;e<n.length;e++){let i=n[e];if(new Set(i.map(e=>e.value)).size!==i.length)throw RangeError(`Cascader values must be unique within a column`);if(e>=t.length)break;let a=i.find(n=>n.value===t[e]);if(!a||a.disabled)break;r.push(a),a.children?.length&&n.push(a.children)}return{columns:n,path:r,complete:r.length===t.length&&r.length>0&&!r.at(-1)?.children?.length}}var m=e(t(),1);function h({options:e,value:t,defaultValue:n=[],onValueChange:r,disabled:i=!1}){let[a,o]=(0,m.useState)(n),s=t??a,c=p(e,s),[l,u]=(0,m.useState)(null),d=l===null?c:p(e,l);function f(){u(null)}function h(e){f(),t===void 0&&o(e),r?.(e)}function g(e,t){if(i)return!1;let n=d.columns[e]?.find(e=>e.value===t);if(!n||n.disabled)return!1;let r=d.path.slice(0,e).map(e=>e.value);return r.push(t),n.children?.length?(u(r),!1):(h(r),!0)}function _(){!i&&s.length&&h([])}function v(){f(),t===void 0&&o(n)}return{value:s,selected:c.complete?c.path:[],columns:d.columns,path:d.path,choose:g,clear:_,cancel:f,reset:v}}var g=i();function _({model:e,close:t,optionRender:n,renderSelectionMark:r,nextIndicator:i,emptyContent:o}){let s=(0,m.useRef)(null),[c,l]=(0,m.useState)([]),u=(0,m.useRef)(null);function d(e,t){let n=s.current?.children[e];n&&(t===void 0?n.querySelector(`button[tabindex="0"]`):n.querySelectorAll(`button`)[t])?.focus({preventScroll:!0})}(0,m.useLayoutEffect)(()=>{u.current!==null&&(d(u.current),u.current=null)});function f(n,r){l(e=>[...e.slice(0,n),r.value]),e.choose(n,r.value)?t():r.children?.length&&(u.current=n+1)}function p(t,n,r){if(t.defaultPrevented||t.nativeEvent.isComposing||t.altKey||t.metaKey||t.ctrlKey||t.shiftKey)return;if(t.key===`ArrowLeft`&&n>0){t.preventDefault(),d(n-1);return}if(t.key===`ArrowRight`&&r.children?.length){t.preventDefault(),f(n,r);return}let i=e.columns[n],o=a(i,r.value,t.key);o!==void 0&&(t.preventDefault(),d(n,i.findIndex(e=>e.value===o)))}return e.columns[0].length?(0,g.jsx)(`div`,{ref:s,"data-slot":`columns`,children:e.columns.map((t,a)=>{let o=e.path[a],s=t.find(e=>!e.disabled&&e.value===c[a])??o??t.find(e=>!e.disabled);return(0,g.jsx)(`div`,{role:`listbox`,"aria-label":e.path[a-1]?.label??`Первый уровень`,children:t.map(e=>(0,g.jsxs)(`button`,{type:`button`,role:`option`,tabIndex:e===s?0:-1,"aria-selected":o===e,disabled:e.disabled,"aria-label":e.label,onFocus:t=>{t.currentTarget.scrollIntoView?.({block:`nearest`,inline:`nearest`}),l(t=>{let n=t.slice();return n[a]=e.value,n})},onKeyDown:t=>p(t,a,e),onClick:()=>f(a,e),children:[(0,g.jsx)(`span`,{children:n?n(e,a):e.label}),e.children?.length?(0,g.jsx)(`span`,{"data-slot":`next`,"aria-hidden":`true`,children:i}):r?.(o===e)]},e.value))},JSON.stringify(e.path.slice(0,a).map(e=>e.value)))})}):(0,g.jsx)(`div`,{role:`status`,children:o})}function v({options:e,value:t,defaultValue:n,onValueChange:r,disabled:i,open:a,defaultOpen:o,onOpenChange:s,placement:c=`bottomLeft`,autoAdjustOverflow:l,className:f,style:p,popupClassName:v,id:y,name:b,form:x,invalid:S,"aria-label":C,"aria-labelledby":w,placeholder:T=`Выберите значение`,allowClear:E=!0,clearLabel:D=`Очистить выбор`,emptyContent:O=`Нет вариантов`,indicator:k=`▾`,renderSelectionMark:A,nextIndicator:j=`›`,clearContent:M=`×`,optionRender:N,displayRender:P}){let F=h({options:e,value:t,defaultValue:n,onValueChange:r,disabled:i}),I=(0,m.useRef)(null),[L,R]=(0,m.useState)();(0,m.useLayoutEffect)(()=>{let e=I.current;if(!e)return;let t=()=>R(e.offsetWidth);if(t(),typeof ResizeObserver>`u`)return;let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]);let z=(0,m.useRef)(null),B=F.selected.length?F.selected.map(e=>e.label).join(` / `):F.value.join(` / `);return d(z,I,{form:x,isDirty:()=>!1,confirm:()=>{},reset:F.reset}),(0,m.useLayoutEffect)(()=>{(a===!1||i)&&F.cancel()},[a,i]),(0,g.jsxs)(`div`,{ref:I,className:f,style:p,"data-ui":`cascader`,"data-disabled":i||void 0,"data-invalid":S||void 0,children:[(0,g.jsx)(u,{open:a,defaultOpen:o,disabled:i,onOpenChange:e=>{!e&&a===void 0&&F.cancel(),s?.(e)},placement:c,autoAdjustOverflow:l,arrow:!1,className:v,style:L?{"--cascader-field-width":`${L}px`}:void 0,"aria-label":C??T,content:({close:e})=>(0,g.jsx)(_,{model:F,close:e,optionRender:N,nextIndicator:j,renderSelectionMark:A,emptyContent:O}),children:e=>(0,g.jsxs)(`button`,{...e,type:`button`,id:y??e.id,disabled:i,"data-slot":`trigger`,"aria-invalid":S,"aria-label":C,"aria-labelledby":w,"aria-description":B||T,onKeyDown:t=>{t.key===`ArrowDown`&&!e[`aria-expanded`]&&!t.nativeEvent.isComposing&&(t.preventDefault(),t.currentTarget.click())},children:[(0,g.jsx)(`span`,{"data-slot":`value`,"data-empty":!F.value.length||void 0,children:F.selected.length&&P?P(F.selected):B||T}),(0,g.jsx)(`span`,{"data-slot":`indicator`,"aria-hidden":`true`,children:k})]})}),E&&F.value.length>0&&(0,g.jsx)(`button`,{type:`button`,"data-slot":`clear`,disabled:i,"aria-label":D,onClick:()=>{I.current?.querySelector(`[data-slot="trigger"]`)?.focus({preventScroll:!0}),F.clear()},children:M}),(0,g.jsx)(`input`,{ref:z,type:`hidden`,form:x}),b&&F.selected.map((e,t)=>(0,g.jsx)(`input`,{type:`hidden`,form:x,name:b,disabled:i,value:e.value},t))]})}var y={root:`_root_dsxvx_3`,popup:`_popup_dsxvx_21`};function b({className:e,popupClassName:t,indicator:n,nextIndicator:r,clearContent:i,...a}){return(0,g.jsx)(v,{renderSelectionMark:o,...a,className:[s.root,s.variants.filled,y.root,e].filter(Boolean).join(` `),popupClassName:[f.root,y.popup,t].filter(Boolean).join(` `),indicator:n??(0,g.jsx)(c,{name:`down`}),nextIndicator:r??(0,g.jsx)(c,{name:`right`}),clearContent:i??(0,g.jsx)(c,{name:`close`})})}var x=[{value:`ru`,label:`Россия`,children:[{value:`perm`,label:`Пермь`,children:[{value:`center`,label:`Центр`},{value:`station`,label:`Вокзал`,disabled:!0},{value:`park`,label:`Парк`}]},{value:`kazan`,label:`Казань`,children:[{value:`center`,label:`Центр`}]}]},{value:`kz`,label:`Казахстан`,children:[{value:`almaty`,label:`Алматы`,children:[{value:`center`,label:`Центр`}]}]}];function S(){let[e,t]=(0,m.useState)([]);return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:12,minWidth:0},children:[(0,g.jsx)(b,{"aria-label":`Пункт выдачи`,placeholder:`Пункт выдачи`,options:x,value:e,onValueChange:t}),(0,g.jsx)(`span`,{role:`status`,children:e.length?`Код пункта: `+e.join(` / `):`Пункт не выбран`})]})}var C=`import { useState } from 'react';\r
import { Cascader } from '@dreadnought/ui/react';\r
\r
const options = [\r
  {\r
    value: 'ru',\r
    label: 'Россия',\r
    children: [\r
      {\r
        value: 'perm',\r
        label: 'Пермь',\r
        children: [\r
          { value: 'center', label: 'Центр' },\r
          { value: 'station', label: 'Вокзал', disabled: true },\r
          { value: 'park', label: 'Парк' },\r
        ],\r
      },\r
      { value: 'kazan', label: 'Казань', children: [{ value: 'center', label: 'Центр' }] },\r
    ],\r
  },\r
  {\r
    value: 'kz',\r
    label: 'Казахстан',\r
    children: [\r
      { value: 'almaty', label: 'Алматы', children: [{ value: 'center', label: 'Центр' }] },\r
    ],\r
  },\r
];\r
\r
export function CascaderBasicDemo() {\r
  const [path, setPath] = useState<string[]>([]);\r
  return (\r
    <div style={{ display: 'grid', gap: 12, minWidth: 0 }}>\r
      <Cascader\r
        aria-label="Пункт выдачи"\r
        placeholder="Пункт выдачи"\r
        options={options}\r
        value={path}\r
        onValueChange={setPath}\r
      />\r
      <span role="status">\r
        {path.length ? 'Код пункта: ' + path.join(' / ') : 'Пункт не выбран'}\r
      </span>\r
    </div>\r
  );\r
}\r
`,w=[{value:`design`,label:`Дизайн`,children:[{value:`ui`,label:`Интерфейсы`},{value:`brand`,label:`Айдентика`}]},{value:`dev`,label:`Разработка`,children:[{value:`web`,label:`Сайты`},{value:`mobile`,label:`Приложения`}]}];function T(){let[e,t]=(0,m.useState)(``);return(0,g.jsxs)(`form`,{style:{display:`grid`,gap:12,justifyItems:`start`},onReset:()=>t(``),onSubmit:e=>{e.preventDefault();let n=new FormData(e.currentTarget);t(n.getAll(`category`).join(` / `)||`Категория не выбрана`)},children:[(0,g.jsx)(b,{name:`category`,"aria-label":`Категория проекта`,options:w,defaultValue:[`design`,`ui`],displayRender:e=>e.at(-1)?.label,optionRender:(e,t)=>t===0?(0,g.jsx)(`strong`,{children:e.label}):e.label}),(0,g.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:8},children:[(0,g.jsx)(l,{type:`submit`,children:`Сохранить`}),(0,g.jsx)(l,{type:`reset`,variant:`outlined`,children:`Сбросить`})]}),e&&(0,g.jsxs)(`span`,{role:`status`,children:[`Результат: `,e]})]})}var E=`import { useState } from 'react';\r
import { Button, Cascader } from '@dreadnought/ui/react';\r
\r
const options = [\r
  {\r
    value: 'design',\r
    label: 'Дизайн',\r
    children: [\r
      { value: 'ui', label: 'Интерфейсы' },\r
      { value: 'brand', label: 'Айдентика' },\r
    ],\r
  },\r
  {\r
    value: 'dev',\r
    label: 'Разработка',\r
    children: [\r
      { value: 'web', label: 'Сайты' },\r
      { value: 'mobile', label: 'Приложения' },\r
    ],\r
  },\r
];\r
\r
export function CascaderFormDemo() {\r
  const [result, setResult] = useState('');\r
  return (\r
    <form\r
      style={{ display: 'grid', gap: 12, justifyItems: 'start' }}\r
      onReset={() => setResult('')}\r
      onSubmit={(event) => {\r
        event.preventDefault();\r
        const data = new FormData(event.currentTarget);\r
        setResult(data.getAll('category').join(' / ') || 'Категория не выбрана');\r
      }}\r
    >\r
      <Cascader\r
        name="category"\r
        aria-label="Категория проекта"\r
        options={options}\r
        defaultValue={['design', 'ui']}\r
        displayRender={(path) => path.at(-1)?.label}\r
        optionRender={(item, level) => (level === 0 ? <strong>{item.label}</strong> : item.label)}\r
      />\r
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>\r
        <Button type="submit">Сохранить</Button>\r
        <Button type="reset" variant="outlined">\r
          Сбросить\r
        </Button>\r
      </div>\r
      {result && <span role="status">Результат: {result}</span>}\r
    </form>\r
  );\r
}\r
`,D={...n(`cascader`),title:`Cascader`,description:`Последовательный выбор одного пути в иерархии. Каждый уровень открывается в соседней колонке.`,usage:`Подходит для адреса, категории товара или подразделения. Если нужно видеть несколько раскрытых веток одновременно или отметить несколько узлов, используйте TreeSelect.`,primaryProps:[`options`,`value`,`defaultValue`,`onValueChange`,`allowClear`,`displayRender`],adapterDescription:`CascaderAdapter управляет колонками и фокусом через Popover. Для своей разметки используйте useCascader из @dreadnought/react/logic. Метод choose принимает номер уровня с нуля и ключ пункта, возвращает true при выборе конечного пункта.`,notes:[`Ключи уникальны внутри одной колонки. Два города могут иметь пункт с одинаковым ключом, потому что в значении хранится весь путь.`,`Стрелки вверх и вниз перемещают фокус, Home и End переходят к краям списка. Стрелка вправо открывает ветку, влево возвращает фокус к родителю. Enter выбирает пункт. Escape закрывает панель без изменения значения.`,`При очистке onValueChange получает пустой массив. Если путь недоступен, поле показывает ключи и не отправляет их с формой.`],examples:[{id:`basic`,title:`Пункт выдачи`,description:`Выберите «Россия», затем «Пермь». Код появится после выбора «Центр» или «Парк». Откройте другую ветку и нажмите Escape, чтобы сохранить прежний пункт.`,demo:(0,g.jsx)(S,{}),code:C},{id:`form`,title:`Категория проекта в форме`,description:`Выберите «Разработка» → «Сайты» и нажмите «Сохранить». В поле виден последний уровень, а FormData.getAll возвращает оба ключа. «Сбросить» вернёт исходную категорию.`,demo:(0,g.jsx)(T,{}),code:E}]};function O(){return(0,g.jsx)(r,{component:`cascader`,doc:D})}export{O as CascaderPage};