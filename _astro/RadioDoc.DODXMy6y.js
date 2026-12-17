import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.CXtsTB8d.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{n as a}from"./Table.CPOr8wDW.js";var o=e(t(),1),s=i(),c=[{value:`basic`,label:`Базовый`},{value:`pro`,label:`Про`},{value:`enterprise`,label:`Корпоративный`,disabled:!0}];function l(){let[e,t]=(0,o.useState)(`basic`);return(0,s.jsxs)(`div`,{children:[(0,s.jsx)(a.Group,{label:`Тариф`,name:`plan`,value:e,onValueChange:t,options:c}),(0,s.jsxs)(`p`,{role:`status`,children:[`Выбран тариф: `,c.find(t=>t.value===e)?.label]})]})}var u=`import { useState } from 'react';\r
import { Radio } from '@dreadnought/ui/react';\r
\r
const options = [\r
  { value: 'basic', label: 'Базовый' },\r
  { value: 'pro', label: 'Про' },\r
  { value: 'enterprise', label: 'Корпоративный', disabled: true },\r
];\r
\r
export function RadioGroupDemo() {\r
  const [value, setValue] = useState('basic');\r
  return (\r
    <div>\r
      <Radio.Group\r
        label="Тариф"\r
        name="plan"\r
        value={value}\r
        onValueChange={setValue}\r
        options={options}\r
      />\r
      <p role="status">Выбран тариф: {options.find((option) => option.value === value)?.label}</p>\r
    </div>\r
  );\r
}\r
`;function d(){let[e,t]=(0,o.useState)(`Ежедневно`);return(0,s.jsxs)(`div`,{children:[(0,s.jsxs)(`fieldset`,{children:[(0,s.jsx)(`legend`,{children:`Частота уведомлений`}),(0,s.jsx)(a,{name:`frequency`,value:`daily`,defaultChecked:!0,onChange:()=>t(`Ежедневно`),children:`Ежедневно`}),(0,s.jsx)(a,{name:`frequency`,value:`weekly`,onChange:()=>t(`Раз в неделю`),children:`Раз в неделю`}),(0,s.jsx)(a,{name:`frequency`,value:`never`,onChange:()=>t(`Не получать`),children:`Не получать`})]}),(0,s.jsxs)(`p`,{role:`status`,children:[`Уведомления: `,e]})]})}var f=`import { useState } from 'react';\r
import { Radio } from '@dreadnought/ui/react';\r
\r
export function RadioStandaloneDemo() {\r
  const [frequency, setFrequency] = useState('Ежедневно');\r
  return (\r
    <div>\r
      <fieldset>\r
        <legend>Частота уведомлений</legend>\r
        <Radio\r
          name="frequency"\r
          value="daily"\r
          defaultChecked\r
          onChange={() => setFrequency('Ежедневно')}\r
        >\r
          Ежедневно\r
        </Radio>\r
        <Radio name="frequency" value="weekly" onChange={() => setFrequency('Раз в неделю')}>\r
          Раз в неделю\r
        </Radio>\r
        <Radio name="frequency" value="never" onChange={() => setFrequency('Не получать')}>\r
          Не получать\r
        </Radio>\r
      </fieldset>\r
      <p role="status">Уведомления: {frequency}</p>\r
    </div>\r
  );\r
}\r
`,p={...n(`radio`),title:`Radio`,usage:`Для выбора одного варианта из небольшого видимого набора. Для длинного списка используйте Select, для независимых вариантов — Checkbox.`,primaryProps:[`checked`,`disabled`,`value`,`Radio.Group.options`,`Radio.Group.value`,`Radio.Group.defaultValue`,`Radio.Group.onValueChange`,`Radio.Group.required`],description:`Группа переключателей для выбора одного варианта.`,adapterDescription:`Адаптер сохраняет разметку и поведение без оформления темы.`,notes:[`Стрелки переключают варианты внутри группы.`,`name связывает радиокнопки и задаёт имя поля формы.`,`value отдельной Radio — значение для отправки; checked управляет её выбором, defaultChecked задаёт начальный выбор.`],examples:[{id:`group`,title:`Группа тарифов`,description:`Выберите один тариф: текущий выбор показан под группой. Корпоративный тариф недоступен. Radio.Group получает строковое value и сообщает изменения через onValueChange.`,demo:(0,s.jsx)(l,{}),code:u},{id:`standalone`,title:`Отдельные радиокнопки`,description:`Выберите частоту уведомлений. Одинаковый name связывает отдельные Radio в группу: одновременно выбран только один вариант. defaultChecked задаёт начальный выбор.`,demo:(0,s.jsx)(d,{}),code:f}]};function m(){return(0,s.jsx)(r,{component:`radio`,doc:p})}export{m as RadioPage,p as radioDoc};