import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.BAf5U5Ar.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{t as a}from"./useForm.DU6DSZSX.js";import{t as o}from"./Button.CgnZ9k1z.js";import{t as s}from"./DatePicker.CuUuOqKS.js";import{t as c}from"./Form.DhVutE2L.js";import{t as l}from"./FormField.BO7OC6ni.js";var u=e(t(),1),d=i();function f(){let e=(0,u.useId)(),[t,n]=(0,u.useState)(`2026-10-12`);return(0,d.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,d.jsx)(`label`,{htmlFor:e,children:`Дата`}),(0,d.jsx)(s,{placeholder:`ГГГГ-ММ-ДД`,id:e,defaultValue:`2026-10-12`,onChange:n,locale:`ru-RU`}),(0,d.jsx)(`p`,{role:`status`,children:t?`Выбрана дата: ${t.split(`-`).reverse().join(`.`)}`:`Дата не выбрана`})]})}var p=`import { useId, useState } from 'react';\r
import { DatePicker } from '@dreadnought/ui/react';\r
\r
export function DatePickerDemo() {\r
  const id = useId();\r
  const [date, setDate] = useState<string | null>('2026-10-12');\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <label htmlFor={id}>Дата</label>\r
      <DatePicker placeholder="ГГГГ-ММ-ДД" id={id} defaultValue="2026-10-12" onChange={setDate} locale="ru-RU" />\r
      <p role="status">{date ? \`Выбрана дата: \${date.split('-').reverse().join('.')}\` : 'Дата не выбрана'}</p>\r
    </div>\r
  );\r
}\r
`;function m(){let e=(0,u.useId)(),[t,n]=(0,u.useState)([`2026-10-10`,`2026-10-20`]);return(0,d.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,d.jsx)(`p`,{id:e,children:`Период поездки`}),(0,d.jsx)(s,{mode:`range`,"aria-labelledby":e,value:t,onChange:n,minDate:`2026-01-01`,maxDate:`2026-12-31`,locale:`ru-RU`}),(0,d.jsx)(`p`,{role:`status`,children:t?`Период: ${t[0]} — ${t[1]}`:`Период не выбран`})]})}var h=`import { useId, useState } from 'react';\r
import { DatePicker } from '@dreadnought/ui/react';\r
\r
export function DatePickerRangeDemo() {\r
  const id = useId();\r
  const [range, setRange] = useState<readonly [string, string] | null>([\r
    '2026-10-10',\r
    '2026-10-20',\r
  ]);\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <p id={id}>Период поездки</p>\r
      <DatePicker\r
        mode="range"\r
        aria-labelledby={id}\r
        value={range}\r
        onChange={setRange}\r
        minDate="2026-01-01"\r
        maxDate="2026-12-31"\r
        locale="ru-RU"\r
      />\r
      <p role="status">{range ? \`Период: \${range[0]} — \${range[1]}\` : 'Период не выбран'}</p>\r
    </div>\r
  );\r
}\r
`;function g(){let[e,t]=(0,u.useState)(``),n=a({initialValues:{date:`2026-10-12`}}),r=n.field(`date`);return(0,d.jsxs)(c,{form:n,onFinish:e=>t(e.date??``),onReset:()=>t(``),children:[(0,d.jsx)(l,{label:`Дата встречи`,error:r.error,children:e=>(0,d.jsx)(s,{...e,name:`date`,value:r.value,onChange:r.setValue,onBlur:r.onBlur,locale:`ru-RU`})}),(0,d.jsxs)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`},children:[(0,d.jsx)(o,{type:`submit`,children:`Сохранить`}),(0,d.jsx)(o,{type:`reset`,variant:`secondary`,children:`Сбросить`})]}),e&&(0,d.jsx)(`p`,{role:`status`,"aria-label":`Сохранённая дата`,children:e})]})}var _=`import { useState } from 'react';\r
import { useForm } from '@dreadnought/react/logic';\r
import { Button, DatePicker, Form, FormField } from '@dreadnought/ui/react';\r
import type { CalendarDate } from '@dreadnought/ui/react';\r
\r
export function DatePickerFormDemo() {\r
  const [saved, setSaved] = useState('');\r
  const form = useForm<{ date: CalendarDate | null }>({\r
    initialValues: { date: '2026-10-12' },\r
  });\r
  const date = form.field('date');\r
  return (\r
    <Form\r
      form={form}\r
      onFinish={(values) => setSaved(values.date ?? '')}\r
      onReset={() => setSaved('')}\r
    >\r
      <FormField label="Дата встречи" error={date.error}>\r
        {(props) => (\r
          <DatePicker\r
            {...props}\r
            name="date"\r
            value={date.value}\r
            onChange={date.setValue}\r
            onBlur={date.onBlur}\r
            locale="ru-RU"\r
          />\r
        )}\r
      </FormField>\r
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>\r
        <Button type="submit">Сохранить</Button>\r
        <Button type="reset" variant="secondary">\r
          Сбросить\r
        </Button>\r
      </div>\r
      {saved && (\r
        <p role="status" aria-label="Сохранённая дата">\r
          {saved}\r
        </p>\r
      )}\r
    </Form>\r
  );\r
}\r
`;function v(){let e=(0,u.useId)(),[t,n]=(0,u.useState)(`2026-10-12`);return(0,d.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,d.jsx)(`label`,{htmlFor:e,children:`Дата доставки`}),(0,d.jsx)(s,{id:e,value:t,onChange:n,minDate:`2026-10-12`,maxDate:`2026-10-16`,locale:`ru-RU`}),(0,d.jsx)(`p`,{role:`status`,children:t?`Доставка: ${t}`:`Дата не выбрана`})]})}var y=`import { useId, useState } from 'react';\r
import { DatePicker } from '@dreadnought/ui/react';\r
\r
export function DatePickerLimitsDemo() {\r
  const id = useId();\r
  const [date, setDate] = useState<string | null>('2026-10-12');\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <label htmlFor={id}>Дата доставки</label>\r
      <DatePicker\r
        id={id}\r
        value={date}\r
        onChange={setDate}\r
        minDate="2026-10-12"\r
        maxDate="2026-10-16"\r
        locale="ru-RU"\r
      />\r
      <p role="status">{date ? \`Доставка: \${date}\` : 'Дата не выбрана'}</p>\r
    </div>\r
  );\r
}\r
`,b={...n(`datepicker`),title:`DatePicker`,description:`Выбор одной даты или периода — в календаре или с помощью ручного ввода.`,usage:(0,d.jsxs)(`p`,{children:[`Для даты встречи, доставки или поездки. Значение и ввод — `,(0,d.jsx)(`code`,{children:`YYYY-MM-DD`}),`, без времени и часового пояса. Для выбора времени используйте`,` `,(0,d.jsx)(`a`,{href:`/Dreadnought/components/timepicker/`,children:`TimePicker`}),`.`]}),adapterDescription:`DatePickerAdapter сохраняет поля, календарь и клавиатурное управление. Вы задаёте оформление сами.`,logicDescription:(0,d.jsxs)(d.Fragment,{children:[`useDatePicker управляет значением, черновиком и календарём. Разметку и отображение ошибок задаёте вы. Отдельные вычисления дат доступны в `,(0,d.jsx)(`a`,{href:`/Dreadnought/core/domains/`,children:`Core → Domains`}),`, цикл подтверждения и отмены — в`,` `,(0,d.jsx)(`a`,{href:`/Dreadnought/core/patterns/#get-draft-transition`,children:`Core → Patterns`}),`.`]}),primaryProps:[`mode`,`value`,`defaultValue`,`onChange`,`minDate`,`maxDate`,`disabledDate`,`allowClear`],examples:[{id:`single`,title:`Выбор одной даты`,description:`Выберите день в календаре или введите 2026-10-20 и нажмите Enter. Результат появится под полем. Крестик очищает дату.`,demo:(0,d.jsx)(f,{}),code:p},{id:`range`,title:`Выбор периода`,description:`Выберите начало и конец поездки в 2026 году. Результат обновится только после выбора обеих дат. В этом примере значение хранится в React-состоянии.`,demo:(0,d.jsx)(m,{}),code:h},{id:`limits`,title:`Ограничение доступных дат`,description:`Доставка доступна с 12 по 16 октября 2026 года включительно. Введите 2026-10-20: поле покажет ошибку, а принятая дата не изменится.`,demo:(0,d.jsx)(v,{}),code:y},{id:`form`,title:`Сохранение в форме`,description:`Измените дату и нажмите «Сохранить» — результат появится под кнопками, без отправки на сервер. «Сбросить» вернёт начальную дату. Попробуйте 2026-02-30: ошибка заблокирует сохранение.`,demo:(0,d.jsx)(g,{}),code:_}],notes:[(0,d.jsx)(d.Fragment,{children:`Enter, уход фокуса или отправка формы подтверждают ручной ввод. Escape возвращает последнее принятое значение.`}),(0,d.jsx)(d.Fragment,{children:`Незавершённый или ошибочный ввод остаётся в поле, не меняет значение и блокирует обычную отправку формы.`}),(0,d.jsxs)(d.Fragment,{children:[`В режиме `,(0,d.jsx)(`code`,{children:`range`}),` возвращается пара дат или `,(0,d.jsx)(`code`,{children:`null`}),`. Пока выбрана только первая дата, прежнее значение сохраняется.`]}),(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(`code`,{children:`minDate`}),` и `,(0,d.jsx)(`code`,{children:`maxDate`}),` включительны. `,(0,d.jsx)(`code`,{children:`disabledDate`}),` проверяет края диапазона, не дни между ними.`]}),(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(`code`,{children:`locale="ru-RU"`}),` переводит календарь, но не меняет формат ручного ввода.`]}),(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(`code`,{children:`defaultValue`}),` задаёт начальное значение. При `,(0,d.jsx)(`code`,{children:`value`}),` изменение и сброс контролирует родитель; обычная неуправляемая форма возвращает `,(0,d.jsx)(`code`,{children:`defaultValue`}),` при сбросе.`]})]};function x(){return(0,d.jsx)(r,{component:`datepicker`,doc:b})}export{x as DatePickerPage,b as datePickerDoc};