import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.CXtsTB8d.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{n as a}from"./modalPresentation.5HgXty_e.js";import{n as o}from"./SelectionMark.BS-7_h0W.js";import{t as s}from"./Button.COqypZuO.js";import{t as c}from"./Input.ByrbPZIJ.js";var l=e(t(),1),u=i();function d(){let e=(0,l.useId)();return(0,u.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,u.jsx)(`label`,{htmlFor:`${e}-outlined`,children:`Обычное поле с рамкой`}),(0,u.jsx)(c,{id:`${e}-outlined`,variant:`outlined`,placeholder:`Введите текст`}),(0,u.jsx)(`label`,{htmlFor:`${e}-filled`,children:`Компактное заполненное поле`}),(0,u.jsx)(c,{id:`${e}-filled`,controlSize:`compact`,variant:`filled`,placeholder:`Введите текст`,allowClear:!0}),(0,u.jsx)(`label`,{htmlFor:`${e}-borderless`,children:`Поле без рамки`}),(0,u.jsx)(c,{id:`${e}-borderless`,variant:`borderless`,placeholder:`Введите текст`})]})}var f=`import { useId } from 'react';\r
import { Input } from '@dreadnought/ui/react';\r
\r
export function InputAppearanceDemo() {\r
  const id = useId();\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <label htmlFor={\`\${id}-outlined\`}>Обычное поле с рамкой</label>\r
      <Input id={\`\${id}-outlined\`} variant="outlined" placeholder="Введите текст" />\r
      <label htmlFor={\`\${id}-filled\`}>Компактное заполненное поле</label>\r
      <Input\r
        id={\`\${id}-filled\`}\r
        controlSize="compact"\r
        variant="filled"\r
        placeholder="Введите текст"\r
        allowClear\r
      />\r
      <label htmlFor={\`\${id}-borderless\`}>Поле без рамки</label>\r
      <Input id={\`\${id}-borderless\`} variant="borderless" placeholder="Введите текст" />\r
    </div>\r
  );\r
}\r
`,p=[`Начало работы`,`Токены темы`,`Компоненты`];function m(){let e=(0,l.useId)(),[t,n]=(0,l.useState)(``),r=p.filter(e=>e.toLocaleLowerCase(`ru-RU`).includes(t.trim().toLocaleLowerCase(`ru-RU`)));return(0,u.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,u.jsx)(`label`,{htmlFor:e,children:`Поиск`}),(0,u.jsx)(c,{id:e,prefix:(0,u.jsx)(o,{name:`search`,"aria-hidden":!0}),allowClear:!0,clearLabel:`Очистить поиск`,value:t,onChange:e=>n(e.currentTarget.value),placeholder:`Поиск документов`}),(0,u.jsxs)(`p`,{role:`status`,children:[`Найдено документов: `,r.length]}),r.length?(0,u.jsx)(`ul`,{children:r.map(e=>(0,u.jsx)(`li`,{children:e},e))}):(0,u.jsx)(`p`,{children:`Ничего не найдено`})]})}var h=`import { useId, useState } from 'react';\r
import { Input, Icon } from '@dreadnought/ui/react';\r
\r
const documents = ['Начало работы', 'Токены темы', 'Компоненты'];\r
\r
export function InputSearchDemo() {\r
  const id = useId();\r
  const [query, setQuery] = useState('');\r
  const matches = documents.filter((title) =>\r
    title.toLocaleLowerCase('ru-RU').includes(query.trim().toLocaleLowerCase('ru-RU')),\r
  );\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <label htmlFor={id}>Поиск</label>\r
      <Input\r
        id={id}\r
        prefix={<Icon name="search" aria-hidden />}\r
        allowClear\r
        clearLabel="Очистить поиск"\r
        value={query}\r
        onChange={(event) => setQuery(event.currentTarget.value)}\r
        placeholder="Поиск документов"\r
      />\r
      <p role="status">Найдено документов: {matches.length}</p>\r
      {matches.length ? (\r
        <ul>\r
          {matches.map((title) => (\r
            <li key={title}>{title}</li>\r
          ))}\r
        </ul>\r
      ) : (\r
        <p>Ничего не найдено</p>\r
      )}\r
    </div>\r
  );\r
}\r
`;function g(){let e=(0,l.useId)();return(0,u.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,u.jsx)(`label`,{htmlFor:e,children:`Название`}),(0,u.jsx)(c,{id:e,defaultValue:`Dreadnought`,showCount:!0,maxLength:30,allowClear:!0,clearLabel:`Очистить название`})]})}var _=`import { useId } from 'react';\r
import { Input } from '@dreadnought/ui/react';\r
\r
export function InputCountDemo() {\r
  const id = useId();\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <label htmlFor={id}>Название</label>\r
      <Input\r
        id={id}\r
        defaultValue="Dreadnought"\r
        showCount\r
        maxLength={30}\r
        allowClear\r
        clearLabel="Очистить название"\r
      />\r
    </div>\r
  );\r
}\r
`;function v(){let e=(0,l.useId)(),[t,n]=(0,l.useState)(``);return(0,u.jsxs)(a,{style:{maxWidth:`32rem`,width:`100%`},onSubmit:e=>{e.preventDefault(),n(String(new FormData(e.currentTarget).get(`email`)??``))},children:[(0,u.jsx)(`label`,{htmlFor:e,children:`Электронная почта`}),(0,u.jsx)(c,{id:e,type:`email`,name:`email`,required:!0,autoComplete:`off`,placeholder:`name@example.com`}),(0,u.jsx)(s,{type:`submit`,children:`Сохранить почту`}),t&&(0,u.jsxs)(`p`,{role:`status`,children:[`Сохранённая почта: `,t]})]})}var y=`import { useId, useState } from 'react';\r
import { Button, Form, Input } from '@dreadnought/ui/react';\r
\r
export function InputEmailDemo() {\r
  const id = useId();\r
  const [saved, setSaved] = useState('');\r
  return (\r
    <Form\r
      style={{ maxWidth: '32rem', width: '100%' }}\r
      onSubmit={(event) => {\r
        event.preventDefault();\r
        setSaved(String(new FormData(event.currentTarget).get('email') ?? ''));\r
      }}\r
    >\r
      <label htmlFor={id}>Электронная почта</label>\r
      <Input\r
        id={id}\r
        type="email"\r
        name="email"\r
        required\r
        autoComplete="off"\r
        placeholder="name@example.com"\r
      />\r
      <Button type="submit">Сохранить почту</Button>\r
      {saved && <p role="status">Сохранённая почта: {saved}</p>}\r
    </Form>\r
  );\r
}\r
`;function b(){let e=(0,l.useId)();return(0,u.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,u.jsx)(`label`,{htmlFor:e,children:`Пароль`}),(0,u.jsx)(c,{id:e,type:`password`,name:`demo-password`,autoComplete:`new-password`,passwordVisibilityLabels:{show:`Показать пароль`,hide:`Скрыть пароль`}})]})}var x=`import { useId } from 'react';\r
import { Input } from '@dreadnought/ui/react';\r
\r
export function InputPasswordDemo() {\r
  const id = useId();\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <label htmlFor={id}>Пароль</label>\r
      <Input\r
        id={id}\r
        type="password"\r
        name="demo-password"\r
        autoComplete="new-password"\r
        passwordVisibilityLabels={{ show: 'Показать пароль', hide: 'Скрыть пароль' }}\r
      />\r
    </div>\r
  );\r
}\r
`;function S(){let e=(0,l.useId)(),[t,n]=(0,l.useState)(`1`);return(0,u.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,u.jsx)(`label`,{htmlFor:e,children:`Количество`}),(0,u.jsx)(c,{id:e,type:`number`,name:`quantity`,min:0,max:10,step:1,value:t,onChange:e=>n(e.currentTarget.value),stepButtonLabels:{decrease:`Уменьшить значение`,increase:`Увеличить значение`}}),(0,u.jsx)(`p`,{role:`status`,children:t===``?`Количество не задано`:`Количество: ${t}`})]})}var C=`import { useId, useState } from 'react';\r
import { Input } from '@dreadnought/ui/react';\r
\r
export function InputNumberDemo() {\r
  const id = useId();\r
  const [value, setValue] = useState('1');\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <label htmlFor={id}>Количество</label>\r
      <Input\r
        id={id}\r
        type="number"\r
        name="quantity"\r
        min={0}\r
        max={10}\r
        step={1}\r
        value={value}\r
        onChange={(event) => setValue(event.currentTarget.value)}\r
        stepButtonLabels={{ decrease: 'Уменьшить значение', increase: 'Увеличить значение' }}\r
      />\r
      <p role="status">{value === '' ? 'Количество не задано' : \`Количество: \${value}\`}</p>\r
    </div>\r
  );\r
}\r
`,w={...n(`input`),title:`Input`,usage:`Для одной строки текста, почты, пароля или числа. Для длинного текста используйте TextArea. Всегда задавайте видимую подпись, а не только placeholder.`,primaryProps:[`type`,`variant`,`controlSize`,`allowClear`,`prefix`,`suffix`,`invalid`],description:`Однострочное поле для текста, почты, пароля или числа.`,adapterDescription:`Адаптер создаёт поле и дополнительные кнопки без оформления. Для number шаг выполняет нативный input; готовый компонент использует Button.`,logicDescription:`Хук возвращает inputProps с ref, visibilityButtonProps для пароля и stepButtonProps для числа. Передайте полученные свойства своим элементам.`,examples:[{id:`appearance`,title:`Оформление и компактный размер`,description:`Введите текст в любое поле. outlined показывает рамку, filled — заполненный фон, borderless — поле без рамки. Среднее поле также использует controlSize="compact": размер не меняет смысл ввода.`,demo:(0,u.jsx)(d,{}),code:f},{id:`search`,title:`Поиск с иконкой и очисткой`,description:`Введите «токены»: список сократится до одного документа. Иконка задаётся через prefix, а фильтрация — обработчиком onChange в примере. «Очистить поиск» вернёт все документы и фокус в поле. Для неизвестного запроса появится пустой результат.`,demo:(0,u.jsx)(m,{}),code:h},{id:`count`,title:`Название со счётчиком символов`,description:`Измените начальное название Dreadnought: showCount обновляет счётчик, maxLength ограничивает ввод 30 символами. Крестик очищает текст и счётчик. defaultValue задаёт начальный текст; дальше поле хранит его само.`,demo:(0,u.jsx)(g,{}),code:_},{id:`email`,title:`Почта и нативная проверка формы`,description:`Введите адрес и нажмите «Сохранить почту». type="email" и required используют проверку браузера: пустое поле или текст без @ не отправятся. Корректный адрес появится под кнопкой. Это обычная форма без модели useForm и без запроса к серверу.`,demo:(0,u.jsx)(v,{}),code:y},{id:`password`,title:`Пароль с переключением видимости`,description:`Введите текст и нажмите иконку глаза. Видимость изменится без изменения самого значения; повторное нажатие скроет текст. passwordVisibilityLabels задаёт доступные названия кнопки «Показать пароль» и «Скрыть пароль».`,demo:(0,u.jsx)(b,{}),code:x},{id:`number`,title:`Количество с шагом и границами`,description:`Наведите курсор или установите фокус: появятся кнопки шага от 0 до 10. Очистите поле — результат отличит пустую строку от нуля. Ручной ввод автоматически не обрезается до границ min и max.`,demo:(0,u.jsx)(S,{}),code:C}],notes:[`Поддерживаются стандартные свойства input.`,`Управляемый value требует onChange или readOnly.`,`Для number используйте min, max и step; step="any" отключает кнопки шага.`,`className относится к обёртке.`,`Счётчик и maxLength используют длину UTF-16; некоторые символы, например эмодзи, занимают две единицы.`]};function T(){return(0,u.jsx)(r,{component:`input`,doc:w})}export{T as InputPage,w as inputDoc};