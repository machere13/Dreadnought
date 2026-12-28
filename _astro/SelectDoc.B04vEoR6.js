import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.BAf5U5Ar.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{a,i as o,t as s}from"./Select.Ci1Ana00.js";import{t as c}from"./Icon.DlaAMtAM.js";import{t as l}from"./Button.CgnZ9k1z.js";import{t as u}from"./Input.sRCprvWo.js";import{t as d}from"./Badge.6m6d5A4M.js";import{t as f}from"./Mark.PrWAmUgG.js";var p=e(t(),1),m=i(),h=[{value:`anna`,label:`Анна`},{value:`boris`,label:`Борис`,disabled:!0},{value:`vera`,label:`Вера`}];function g(){let[e,t]=(0,p.useState)(null);return(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{id:`select-owner-label`,children:`Исполнитель`}),(0,m.jsx)(s,{"aria-labelledby":`select-owner-label`,name:`owner`,options:h,placeholder:`Выберите исполнителя`,showSearch:!0,allowClear:!0,value:e,onValueChange:t}),(0,m.jsxs)(`p`,{role:`status`,children:[`Исполнитель: `,h.find(t=>t.value===e)?.label??`не выбран`]})]})}var _=`import { useState } from 'react';\r
import { Select } from '@dreadnought/ui/react';\r
\r
const options = [\r
  { value: 'anna', label: 'Анна' },\r
  { value: 'boris', label: 'Борис', disabled: true },\r
  { value: 'vera', label: 'Вера' },\r
];\r
\r
export function SelectBasicDemo() {\r
  const [value, setValue] = useState<string | null>(null);\r
  return (\r
    <div>\r
      <p id="select-owner-label">Исполнитель</p>\r
      <Select\r
        aria-labelledby="select-owner-label"\r
        name="owner"\r
        options={options}\r
        placeholder="Выберите исполнителя"\r
        showSearch\r
        allowClear\r
        value={value}\r
        onValueChange={setValue}\r
      />\r
      <p role="status">\r
        Исполнитель: {options.find((option) => option.value === value)?.label ?? 'не выбран'}\r
      </p>\r
    </div>\r
  );\r
}\r
`,v=[{value:`anna`,label:`Анна`},{value:`boris`,label:`Борис`,disabled:!0},{value:`vera`,label:`Вера`}];function y(){let[e,t]=(0,p.useState)([`anna`,`vera`]);return(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{id:`select-members-label`,children:`Участники`}),(0,m.jsx)(s,{multiple:!0,"aria-labelledby":`select-members-label`,options:v,showSearch:!0,allowClear:!0,value:e,onValueChange:t,placeholder:`Выберите участников`}),(0,m.jsxs)(`p`,{role:`status`,children:[`Выбрано:`,` `,v.filter(t=>e.includes(t.value)).map(e=>e.label).join(`, `)||`никого`]})]})}var b=`import { useState } from 'react';\r
import { Select } from '@dreadnought/ui/react';\r
\r
const options = [\r
  { value: 'anna', label: 'Анна' },\r
  { value: 'boris', label: 'Борис', disabled: true },\r
  { value: 'vera', label: 'Вера' },\r
];\r
\r
export function SelectMultipleDemo() {\r
  const [value, setValue] = useState<string[]>(['anna', 'vera']);\r
  return (\r
    <div>\r
      <p id="select-members-label">Участники</p>\r
      <Select\r
        multiple\r
        aria-labelledby="select-members-label"\r
        options={options}\r
        showSearch\r
        allowClear\r
        value={value}\r
        onValueChange={setValue}\r
        placeholder="Выберите участников"\r
      />\r
      <p role="status">\r
        Выбрано:{' '}\r
        {options\r
          .filter((option) => value.includes(option.value))\r
          .map((option) => option.label)\r
          .join(', ') || 'никого'}\r
      </p>\r
    </div>\r
  );\r
}\r
`,x=[{value:`anna`,label:`Анна`},{value:`boris`,label:`Борис`,disabled:!0},{value:`vera`,label:`Вера`}];function S(){return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{id:`select-visible-tags-label`,children:`Одна видимая метка — остальные в счётчике`}),(0,m.jsx)(s,{multiple:!0,"aria-labelledby":`select-visible-tags-label`,options:x,showSearch:!0,maxTagCount:1,defaultValue:[`anna`,`vera`]})]}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{id:`select-max-members-label`,children:`Можно выбрать не больше двух участников`}),(0,m.jsx)(s,{multiple:!0,"aria-labelledby":`select-max-members-label`,options:[...x,{value:`guest`,label:`Даша`}],showSearch:!0,allowClear:!0,maxCount:2,defaultValue:[`anna`,`vera`]})]})]})}var C=`import { Select } from '@dreadnought/ui/react';\r
\r
const options = [\r
  { value: 'anna', label: 'Анна' },\r
  { value: 'boris', label: 'Борис', disabled: true },\r
  { value: 'vera', label: 'Вера' },\r
];\r
\r
export function SelectLimitsDemo() {\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <div>\r
        <p id="select-visible-tags-label">Одна видимая метка — остальные в счётчике</p>\r
        <Select\r
          multiple\r
          aria-labelledby="select-visible-tags-label"\r
          options={options}\r
          showSearch\r
          maxTagCount={1}\r
          defaultValue={['anna', 'vera']}\r
        />\r
      </div>\r
      <div>\r
        <p id="select-max-members-label">Можно выбрать не больше двух участников</p>\r
        <Select\r
          multiple\r
          aria-labelledby="select-max-members-label"\r
          options={[...options, { value: 'guest', label: 'Даша' }]}\r
          showSearch\r
          allowClear\r
          maxCount={2}\r
          defaultValue={['anna', 'vera']}\r
        />\r
      </div>\r
    </div>\r
  );\r
}\r
`,w=[{value:`anna`,label:`Анна`},{value:`boris`,label:`Борис`,disabled:!0},{value:`vera`,label:`Вера`}];function T(){return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{id:`select-code-search-label`,children:`Поиск по имени или коду`}),(0,m.jsx)(s,{"aria-labelledby":`select-code-search-label`,options:w,placeholder:`Введите Анна или anna`,allowClear:!0,showSearch:{optionFilterProp:[`label`,`value`],filterSort:(e,t)=>e.label.localeCompare(t.label,`ru`)},optionRender:e=>(0,m.jsxs)(`span`,{children:[e.label,` `,(0,m.jsxs)(`small`,{children:[`— `,e.value]})]})})]}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{id:`select-groups-label`,children:`Варианты, разделённые на команды`}),(0,m.jsx)(s,{"aria-labelledby":`select-groups-label`,showSearch:!0,placeholder:`Выберите участника`,options:[{label:`Команда`,options:w},{label:`Гости`,options:[{value:`guest`,label:`Даша`}]}]})]})]})}var E=`import { Select } from '@dreadnought/ui/react';\r
\r
const options = [\r
  { value: 'anna', label: 'Анна' },\r
  { value: 'boris', label: 'Борис', disabled: true },\r
  { value: 'vera', label: 'Вера' },\r
];\r
\r
export function SelectSearchDemo() {\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <div>\r
        <p id="select-code-search-label">Поиск по имени или коду</p>\r
        <Select\r
          aria-labelledby="select-code-search-label"\r
          options={options}\r
          placeholder="Введите Анна или anna"\r
          allowClear\r
          showSearch={{\r
            optionFilterProp: ['label', 'value'],\r
            filterSort: (a, b) => a.label.localeCompare(b.label, 'ru'),\r
          }}\r
          optionRender={(option) => (\r
            <span>\r
              {option.label} <small>— {option.value}</small>\r
            </span>\r
          )}\r
        />\r
      </div>\r
      <div>\r
        <p id="select-groups-label">Варианты, разделённые на команды</p>\r
        <Select\r
          aria-labelledby="select-groups-label"\r
          showSearch\r
          placeholder="Выберите участника"\r
          options={[\r
            { label: 'Команда', options },\r
            { label: 'Гости', options: [{ value: 'guest', label: 'Даша' }] },\r
          ]}\r
        />\r
      </div>\r
    </div>\r
  );\r
}\r
`,D=[{value:`anna`,label:`Анна`},{value:`boris`,label:`Борис`,disabled:!0},{value:`vera`,label:`Вера`}];function O(){return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{id:`select-compact-label`,children:`Компактное заполненное поле`}),(0,m.jsx)(s,{"aria-labelledby":`select-compact-label`,controlSize:`compact`,variant:`filled`,options:D,placeholder:`Выберите исполнителя`,allowClear:!0})]}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{id:`select-borderless-label`,children:`Поле без рамки`}),(0,m.jsx)(s,{"aria-labelledby":`select-borderless-label`,variant:`borderless`,options:D,placeholder:`Выберите исполнителя`})]})]})}var k=`import { Select } from '@dreadnought/ui/react';\r
\r
const options = [\r
  { value: 'anna', label: 'Анна' },\r
  { value: 'boris', label: 'Борис', disabled: true },\r
  { value: 'vera', label: 'Вера' },\r
];\r
\r
export function SelectAppearanceDemo() {\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <div>\r
        <p id="select-compact-label">Компактное заполненное поле</p>\r
        <Select\r
          aria-labelledby="select-compact-label"\r
          controlSize="compact"\r
          variant="filled"\r
          options={options}\r
          placeholder="Выберите исполнителя"\r
          allowClear\r
        />\r
      </div>\r
      <div>\r
        <p id="select-borderless-label">Поле без рамки</p>\r
        <Select\r
          aria-labelledby="select-borderless-label"\r
          variant="borderless"\r
          options={options}\r
          placeholder="Выберите исполнителя"\r
        />\r
      </div>\r
    </div>\r
  );\r
}\r
`,A=[{value:`anna`,label:`Анна`},{value:`boris`,label:`Борис`,disabled:!0},{value:`vera`,label:`Вера`}];function j(){return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{id:`select-disabled-label`,children:`Выбор недоступен`}),(0,m.jsx)(s,{"aria-labelledby":`select-disabled-label`,options:A,disabled:!0,defaultValue:`anna`})]}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{id:`select-loading-label`,children:`Варианты ещё загружаются`}),(0,m.jsx)(s,{"aria-labelledby":`select-loading-label`,options:[],loading:!0,loadingContent:`Загружаем варианты…`,placeholder:`Откройте список`})]})]})}var M=`import { Select } from '@dreadnought/ui/react';\r
\r
const options = [\r
  { value: 'anna', label: 'Анна' },\r
  { value: 'boris', label: 'Борис', disabled: true },\r
  { value: 'vera', label: 'Вера' },\r
];\r
\r
export function SelectStatesDemo() {\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <div>\r
        <p id="select-disabled-label">Выбор недоступен</p>\r
        <Select\r
          aria-labelledby="select-disabled-label"\r
          options={options}\r
          disabled\r
          defaultValue="anna"\r
        />\r
      </div>\r
      <div>\r
        <p id="select-loading-label">Варианты ещё загружаются</p>\r
        <Select\r
          aria-labelledby="select-loading-label"\r
          options={[]}\r
          loading\r
          loadingContent="Загружаем варианты…"\r
          placeholder="Откройте список"\r
        />\r
      </div>\r
    </div>\r
  );\r
}\r
`,N=[{value:`anna`,label:`Анна`},{value:`boris`,label:`Борис`,disabled:!0},{value:`vera`,label:`Вера`}];function P(){return(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{id:`select-custom-tags-label`,children:`Участники с цветными маркерами`}),(0,m.jsx)(s,{multiple:!0,"aria-labelledby":`select-custom-tags-label`,options:N,showSearch:!0,defaultValue:[`anna`,`vera`],tagRender:(e,{disabled:t,removeLabel:n,onRemove:r})=>(0,m.jsxs)(d,{appearance:`outline`,icon:(0,m.jsx)(f,{color:e.value===`anna`?`#73c991`:`#86a9ff`}),children:[e.label,(0,m.jsx)(l,{type:`button`,variant:`ghosted`,size:`compact`,disabled:t,"aria-label":n,icon:(0,m.jsx)(c,{name:`close`}),onClick:r})]})})]})}var F=`import { Badge, Button, Icon, Mark, Select } from '@dreadnought/ui/react';\r
\r
const options = [\r
  { value: 'anna', label: 'Анна' },\r
  { value: 'boris', label: 'Борис', disabled: true },\r
  { value: 'vera', label: 'Вера' },\r
];\r
\r
export function SelectTagsDemo() {\r
  return (\r
    <div>\r
      <p id="select-custom-tags-label">Участники с цветными маркерами</p>\r
      <Select\r
        multiple\r
        aria-labelledby="select-custom-tags-label"\r
        options={options}\r
        showSearch\r
        defaultValue={['anna', 'vera']}\r
        tagRender={(option, { disabled, removeLabel, onRemove }) => (\r
          <Badge\r
            appearance="outline"\r
            icon={<Mark color={option.value === 'anna' ? '#73c991' : '#86a9ff'} />}\r
          >\r
            {option.label}\r
            <Button\r
              type="button"\r
              variant="ghosted"\r
              size="compact"\r
              disabled={disabled}\r
              aria-label={removeLabel}\r
              icon={<Icon name="close" />}\r
              onClick={onRemove}\r
            />\r
          </Badge>\r
        )}\r
      />\r
    </div>\r
  );\r
}\r
`,I=[{value:`anna`,label:`Анна`},{value:`boris`,label:`Борис`,disabled:!0},{value:`vera`,label:`Вера`}];function L(){return(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{id:`select-placement-label`,children:`Список над полем, по правому краю`}),(0,m.jsx)(s,{"aria-labelledby":`select-placement-label`,options:I,placement:`topRight`,autoAdjustOverflow:!1,placeholder:`Откройте список`})]})}var R=`import { Select } from '@dreadnought/ui/react';\r
\r
const options = [\r
  { value: 'anna', label: 'Анна' },\r
  { value: 'boris', label: 'Борис', disabled: true },\r
  { value: 'vera', label: 'Вера' },\r
];\r
\r
export function SelectPlacementDemo() {\r
  return (\r
    <div>\r
      <p id="select-placement-label">Список над полем, по правому краю</p>\r
      <Select\r
        aria-labelledby="select-placement-label"\r
        options={options}\r
        placement="topRight"\r
        autoAdjustOverflow={false}\r
        placeholder="Откройте список"\r
      />\r
    </div>\r
  );\r
}\r
`,z=Array.from({length:1e4},(e,t)=>({value:String(t),label:`Участник ${t+1}`}));function B(){return(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{id:`select-large-label`,children:`Поиск среди 10 000 участников`}),(0,m.jsx)(s,{"aria-labelledby":`select-large-label`,options:z,showSearch:!0,allowClear:!0,placeholder:`Введите Участник 9999`})]})}var V=`import { Select } from '@dreadnought/ui/react';\r
\r
const options = Array.from({ length: 10000 }, (_, index) => ({\r
  value: String(index),\r
  label: \`Участник \${index + 1}\`,\r
}));\r
\r
export function SelectLargeDemo() {\r
  return (\r
    <div>\r
      <p id="select-large-label">Поиск среди 10 000 участников</p>\r
      <Select\r
        aria-labelledby="select-large-label"\r
        options={options}\r
        showSearch\r
        allowClear\r
        placeholder="Введите Участник 9999"\r
      />\r
    </div>\r
  );\r
}\r
`,H=[{value:`anna`,label:`Анна`},{value:`boris`,label:`Борис`,disabled:!0},{value:`nina`,label:`Нина`}];function U({multiple:e}){let t=a({options:H,multiple:e,showSearch:e,name:`assignee`,"aria-label":e?`Участники команды`:`Исполнитель`,slotProps:{popup:{style:{position:`fixed`,inset:`auto`,margin:0,padding:`var(--dreadnought-select-popup-padding)`,maxWidth:`calc(100vw - 16px)`,border:`1px solid var(--dreadnought-select-border)`,borderRadius:`var(--dreadnought-select-radius)`,background:`var(--dreadnought-select-popup-bg)`,color:`var(--dreadnought-select-text)`,backdropFilter:`var(--dreadnought-popup-backdrop-filter)`}}}});return(0,m.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:8},children:[(0,m.jsxs)(`div`,{...t.rootProps,style:{width:`min(100%, 16rem)`},children:[(0,m.jsx)(u,{...t.controlProps,style:{width:`100%`},placeholder:e?`Найти участника`:`Выберите исполнителя`}),(0,m.jsxs)(`select`,{...t.nativeProps,children:[!e&&(0,m.jsx)(`option`,{value:``}),H.map(e=>(0,m.jsx)(`option`,{value:e.value,disabled:e.disabled,children:e.label},e.value))]}),(0,m.jsxs)(`div`,{...t.popupProps,children:[t.state.filteredOptions.length===0&&(0,m.jsx)(`div`,{role:`status`,children:`Нет вариантов`}),(0,m.jsx)(o,{select:t,optionRender:(e,{active:t,selected:n})=>(0,m.jsxs)(`span`,{style:{display:`block`,padding:`8px 12px`,borderRadius:`var(--dreadnought-select-option-radius)`,background:t?`var(--dreadnought-select-hover)`:void 0,opacity:e.disabled?.4:1,cursor:e.disabled?`not-allowed`:`pointer`},children:[n?`✓ `:``,e.label]})})]})]}),(0,m.jsx)(l,{...t.clearProps,variant:`secondary`,children:`Очистить`}),(0,m.jsxs)(`p`,{role:`status`,style:{width:`100%`,margin:0},children:[`Выбрано: `,t.state.selectedOptions.map(e=>e.label).join(`, `)||`никого`]})]})}function W(){return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,m.jsxs)(`section`,{children:[(0,m.jsx)(`h4`,{children:`Один исполнитель`}),(0,m.jsx)(U,{multiple:!1})]}),(0,m.jsxs)(`section`,{children:[(0,m.jsx)(`h4`,{children:`Команда с поиском`}),(0,m.jsx)(U,{multiple:!0})]})]})}var G=`import { useSelect } from '@dreadnought/react/logic';\r
import { SelectOptionsAdapter } from '@dreadnought/react/unstyled';\r
import { Button, Input } from '@dreadnought/ui/react';\r
\r
const options = [\r
  { value: 'anna', label: 'Анна' },\r
  { value: 'boris', label: 'Борис', disabled: true },\r
  { value: 'nina', label: 'Нина' },\r
];\r
\r
function SelectCollection({ multiple }: { multiple: boolean }) {\r
  const select = useSelect({\r
    options,\r
    multiple,\r
    showSearch: multiple,\r
    name: 'assignee',\r
    'aria-label': multiple ? 'Участники команды' : 'Исполнитель',\r
    slotProps: {\r
      popup: {\r
        style: {\r
          position: 'fixed',\r
          inset: 'auto',\r
          margin: 0,\r
          padding: 'var(--dreadnought-select-popup-padding)',\r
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
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>\r
      <div {...select.rootProps} style={{ width: 'min(100%, 16rem)' }}>\r
        <Input\r
          {...select.controlProps}\r
          style={{ width: '100%' }}\r
          placeholder={multiple ? 'Найти участника' : 'Выберите исполнителя'}\r
        />\r
        <select {...select.nativeProps}>\r
          {!multiple && <option value="" />}\r
          {options.map((option) => (\r
            <option key={option.value} value={option.value} disabled={option.disabled}>\r
              {option.label}\r
            </option>\r
          ))}\r
        </select>\r
        <div {...select.popupProps}>\r
          {select.state.filteredOptions.length === 0 && <div role="status">Нет вариантов</div>}\r
          <SelectOptionsAdapter\r
            select={select}\r
            optionRender={(option, { active, selected }) => (\r
              <span\r
                style={{\r
                  display: 'block',\r
                  padding: '8px 12px',\r
                  borderRadius: 'var(--dreadnought-select-option-radius)',\r
                  background: active ? 'var(--dreadnought-select-hover)' : undefined,\r
                  opacity: option.disabled ? 0.4 : 1,\r
                  cursor: option.disabled ? 'not-allowed' : 'pointer',\r
                }}\r
              >\r
                {selected ? '✓ ' : ''}\r
                {option.label}\r
              </span>\r
            )}\r
          />\r
        </div>\r
      </div>\r
      <Button {...select.clearProps} variant="secondary">\r
        Очистить\r
      </Button>\r
      <p role="status" style={{ width: '100%', margin: 0 }}>\r
        Выбрано: {select.state.selectedOptions.map((option) => option.label).join(', ') || 'никого'}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function SelectCompositionDemo() {\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <section>\r
        <h4>Один исполнитель</h4>\r
        <SelectCollection multiple={false} />\r
      </section>\r
      <section>\r
        <h4>Команда с поиском</h4>\r
        <SelectCollection multiple />\r
      </section>\r
    </div>\r
  );\r
}\r
`,K=Array.from({length:1e4},(e,t)=>({value:String(t),label:`Участник ${t+1}`,disabled:t===9999}));function q(){let e=a({options:K,name:`virtual-assignee`,"aria-label":`Исполнитель из 10 000`,virtual:{itemHeight:32,height:128,overscan:1},slotProps:{popup:{style:{position:`fixed`,inset:`auto`,margin:0,padding:8,maxWidth:`calc(100vw - 16px)`,border:`1px solid var(--dreadnought-select-border)`,borderRadius:`var(--dreadnought-select-radius)`,background:`var(--dreadnought-select-popup-bg)`,color:`var(--dreadnought-select-text)`,backdropFilter:`var(--dreadnought-popup-backdrop-filter)`}}}});return(0,m.jsxs)(`form`,{onSubmit:e=>e.preventDefault(),style:{maxWidth:`32rem`,display:`grid`,gap:8,gridTemplateColumns:`minmax(0, 1fr)`},children:[(0,m.jsxs)(`div`,{...e.rootProps,children:[(0,m.jsx)(u,{...e.controlProps,style:{width:`100%`},placeholder:`Выберите участника`}),(0,m.jsxs)(`select`,{...e.nativeProps,children:[(0,m.jsx)(`option`,{value:``}),[...e.nativeOptions.selected,...e.nativeOptions.additional].map(e=>(0,m.jsx)(`option`,{value:e.value,disabled:e.disabled,children:e.label},e.value))]}),(0,m.jsx)(`div`,{...e.popupProps,children:(0,m.jsx)(o,{select:e,optionRender:(e,{active:t,selected:n})=>(0,m.jsxs)(`span`,{style:{display:`block`,padding:`4px 8px`,lineHeight:`24px`,boxSizing:`border-box`,opacity:e.disabled?.4:1,background:t?`var(--dreadnought-select-hover)`:void 0},children:[n?`✓ `:``,e.label]})})})]}),(0,m.jsx)(l,{...e.clearProps,style:{justifySelf:`start`},variant:`secondary`,children:`Очистить выбор`}),(0,m.jsxs)(`p`,{role:`status`,children:[`Выбрано: `,e.state.selectedOptions[0]?.label??`никого`]})]})}var J=`import { useSelect } from '@dreadnought/react/logic';\r
import { SelectOptionsAdapter } from '@dreadnought/react/unstyled';\r
import { Button, Input } from '@dreadnought/ui/react';\r
\r
const options = Array.from({ length: 10000 }, (_, index) => ({\r
  value: String(index),\r
  label: \`Участник \${index + 1}\`,\r
  disabled: index === 9999,\r
}));\r
\r
export function SelectVirtualCompositionDemo() {\r
  const select = useSelect({\r
    options,\r
    name: 'virtual-assignee',\r
    'aria-label': 'Исполнитель из 10 000',\r
    virtual: { itemHeight: 32, height: 128, overscan: 1 },\r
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
    <form\r
      onSubmit={(event) => event.preventDefault()}\r
      style={{ maxWidth: '32rem', display: 'grid', gap: 8, gridTemplateColumns: 'minmax(0, 1fr)' }}\r
    >\r
      <div {...select.rootProps}>\r
        <Input\r
          {...select.controlProps}\r
          style={{ width: '100%' }}\r
          placeholder="Выберите участника"\r
        />\r
        <select {...select.nativeProps}>\r
          <option value="" />\r
          {[...select.nativeOptions.selected, ...select.nativeOptions.additional].map((option) => (\r
            <option key={option.value} value={option.value} disabled={option.disabled}>\r
              {option.label}\r
            </option>\r
          ))}\r
        </select>\r
        <div {...select.popupProps}>\r
          <SelectOptionsAdapter\r
            select={select}\r
            optionRender={(option, { active, selected }) => (\r
              <span\r
                style={{\r
                  display: 'block',\r
                  padding: '4px 8px',\r
                  lineHeight: '24px',\r
                  boxSizing: 'border-box',\r
                  opacity: option.disabled ? 0.4 : 1,\r
                  background: active ? 'var(--dreadnought-select-hover)' : undefined,\r
                }}\r
              >\r
                {selected ? '✓ ' : ''}\r
                {option.label}\r
              </span>\r
            )}\r
          />\r
        </div>\r
      </div>\r
      <Button {...select.clearProps} style={{ justifySelf: 'start' }} variant="secondary">\r
        Очистить выбор\r
      </Button>\r
      <p role="status">Выбрано: {select.state.selectedOptions[0]?.label ?? 'никого'}</p>\r
    </form>\r
  );\r
}\r
`,Y={...n(`select`),title:`Select`,usage:`Для выбора из заранее заданного списка, в том числе с поиском и несколькими значениями. Для списка команд используйте Dropdown, для иерархии — TreeSelect.`,primaryProps:[`options`,`value`,`onValueChange`,`multiple`,`showSearch`,`allowClear`,`disabled`,`loading`],description:`Поле выбора одного или нескольких вариантов из раскрывающегося списка.`,adapterDescription:`Адаптер сохраняет разметку и поведение выбора без оформления.`,notes:[`value управляется приложением, defaultValue задаёт только начальный выбор.`,`При одиночном выборе очистка возвращает null, при multiple — пустой массив.`,`Не вкладывайте кнопки или ссылки в optionRender.`,`Для вариантов произвольной высоты отключите виртуализацию через virtual={false}.`],examples:[{id:`basic`,title:`Один исполнитель`,description:`Выберите имя, найдите его через поиск или очистите поле крестиком. Под полем показан текущий выбор. Борис недоступен. Значение хранится в React через value и onValueChange.`,demo:(0,m.jsx)(g,{}),code:_},{id:`multiple`,title:`Несколько участников`,description:`Выберите несколько имён. Крестик на метке удаляет одного участника; очистка поля удаляет всех. При multiple значение — массив строк.`,demo:(0,m.jsx)(y,{}),code:b},{id:`limits`,title:`Количество меток и лимит выбора`,description:`maxTagCount скрывает лишние метки, но сохраняет выбор. maxCount ограничивает сам выбор: удалите одного участника во втором поле, чтобы выбрать Дашу.`,demo:(0,m.jsx)(S,{}),code:C},{id:`search`,title:`Поиск, группы и содержимое вариантов`,description:`В первом поле найдите Анну по имени или коду anna; варианты показывают оба значения. Во втором поле участники разделены на команды — заголовки групп не выбираются.`,demo:(0,m.jsx)(T,{}),code:E},{id:`appearance`,title:`Размер и оформление`,description:`По умолчанию Select использует заливку (filled). В первом примере высота уменьшена через controlSize="compact", во втором убраны фон и рамка через variant="borderless".`,demo:(0,m.jsx)(O,{}),code:k},{id:`states`,title:`Недоступность и загрузка`,description:`Первое поле заблокировано. Откройте второе, чтобы увидеть сообщение загрузки. Это постоянная демонстрация состояния, а не реальный запрос.`,demo:(0,m.jsx)(j,{}),code:M},{id:`tags`,title:`Свои метки`,description:`tagRender заменяет метку выбранного участника. Здесь используются Badge и Mark; кнопка удаления сохраняет доступное имя и обработчик Select.`,demo:(0,m.jsx)(P,{}),code:F},{id:`placement`,title:`Положение списка`,description:`Откройте список: он появится над полем по правому краю. Здесь автоперемещение отключено для демонстрации; обычно autoAdjustOverflow стоит оставить включённым.`,demo:(0,m.jsx)(L,{}),code:R},{id:`large`,title:`Длинный список`,description:`Введите «Участник 9999» или прокрутите список. Поиск работает по всем 10 000 вариантам, а в разметке отображается только видимая часть.`,demo:(0,m.jsx)(B,{}),code:V},{id:`composition`,title:`Свой компонент из публичного хука`,description:`В первом поле откройте список и наберите «н», чтобы перейти к Нине; Enter подтвердит выбор. Во втором найдите и выберите нескольких участников: поиск сохраняет предыдущий выбор. useSelect даёт клавиатуру, ARIA и форму; SelectOptionsAdapter — готовый список. Передавайте props частей целиком, включая ref и обработчики; nativeProps нужны для отправки и сброса. В списке без поиска Home/End переходят к краям, набор букв ищет префикс с паузой 500 мс; повтор буквы перебирает совпадения. При поиске Home/End остаются клавишами редактирования текста. Удаление варианта из options не удаляет сохранённое значение: это решает владелец данных.`,demo:(0,m.jsx)(W,{}),code:G},{id:`virtual-composition`,title:`Своя разметка и 10 000 вариантов`,description:`Откройте список и нажмите End: активным станет участник 9999, поскольку последний недоступен. Enter подтвердит выбор. Home возвращает первый вариант. Прокрутите список вручную: активный пункт остаётся в DOM, но прокрутка не прыгает к нему. useSelect и SelectOptionsAdapter сохраняют это поведение при замене содержимого строк. Высота строки фиксирована — 32 px, окно 128 px, overscan 1. Для строк разной высоты отключите virtual. Скрытый select содержит только выбранные варианты; для нативного автозаполнения нужен virtual=false. Виртуализация сокращает DOM, но фильтрация и подготовка данных всё ещё проходят по всему массиву.`,demo:(0,m.jsx)(q,{}),code:J}]};function X(){return(0,m.jsx)(r,{component:`select`,doc:Y})}export{X as SelectPage,Y as selectDoc};