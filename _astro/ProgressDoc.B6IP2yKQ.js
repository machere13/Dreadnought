import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.BAf5U5Ar.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{t as a}from"./Button.CgnZ9k1z.js";import{t as o}from"./Progress.Bk0pHsuZ.js";var s=e(t(),1),c=i();function l(){let[e,t]=(0,s.useState)(35);return(0,c.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,c.jsx)(o,{value:e,"aria-label":`Загрузка файла`}),(0,c.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:12},children:[(0,c.jsx)(a,{size:`compact`,variant:`secondary`,disabled:e===0,onClick:()=>t(e=>Math.max(0,e-10)),children:`Уменьшить`}),(0,c.jsx)(a,{size:`compact`,variant:`secondary`,disabled:e===100,onClick:()=>t(e=>Math.min(100,e+10)),children:`Увеличить`})]})]})}var u=`import { useState } from 'react';\r
import { Button, Progress } from '@dreadnought/ui/react';\r
\r
export function ProgressValueDemo() {\r
  const [value, setValue] = useState(35);\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <Progress value={value} aria-label="Загрузка файла" />\r
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>\r
        <Button\r
          size="compact"\r
          variant="secondary"\r
          disabled={value === 0}\r
          onClick={() => setValue((current) => Math.max(0, current - 10))}\r
        >\r
          Уменьшить\r
        </Button>\r
        <Button\r
          size="compact"\r
          variant="secondary"\r
          disabled={value === 100}\r
          onClick={() => setValue((current) => Math.min(100, current + 10))}\r
        >\r
          Увеличить\r
        </Button>\r
      </div>\r
    </div>\r
  );\r
}\r
`;function d(){let[e,t]=(0,s.useState)(3);return(0,c.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,c.jsx)(o,{value:e,max:8,showPercent:!1,"aria-label":`Обработка документов`}),(0,c.jsxs)(`span`,{children:[e,` из 8 документов`]}),(0,c.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:12},children:[(0,c.jsx)(a,{size:`compact`,disabled:e===8,onClick:()=>t(e=>Math.min(8,e+1)),children:`Обработать следующий документ`}),(0,c.jsx)(a,{size:`compact`,variant:`secondary`,onClick:()=>t(0),children:`Начать заново`})]})]})}var f=`import { useState } from 'react';\r
import { Button, Progress } from '@dreadnought/ui/react';\r
\r
export function ProgressCountDemo() {\r
  const [value, setValue] = useState(3);\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <Progress value={value} max={8} showPercent={false} aria-label="Обработка документов" />\r
      <span>{value} из 8 документов</span>\r
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>\r
        <Button\r
          size="compact"\r
          disabled={value === 8}\r
          onClick={() => setValue((current) => Math.min(8, current + 1))}\r
        >\r
          Обработать следующий документ\r
        </Button>\r
        <Button size="compact" variant="secondary" onClick={() => setValue(0)}>\r
          Начать заново\r
        </Button>\r
      </div>\r
    </div>\r
  );\r
}\r
`;function p(){return(0,c.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,c.jsxs)(`div`,{children:[`Все данные переданы; результат ещё проверяется.`,(0,c.jsx)(o,{value:100,"aria-label":`Передача данных`})]}),(0,c.jsxs)(`div`,{children:[`Файл успешно сохранён.`,(0,c.jsx)(o,{value:100,status:`success`,"aria-label":`Загрузка завершена`})]}),(0,c.jsxs)(`div`,{children:[`Соединение прервалось на 65%.`,(0,c.jsx)(o,{value:65,status:`error`,"aria-label":`Ошибка загрузки`})]})]})}var m=`import { Progress } from '@dreadnought/ui/react';\r
\r
export function ProgressStatusDemo() {\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <div>\r
        Все данные переданы; результат ещё проверяется.\r
        <Progress value={100} aria-label="Передача данных" />\r
      </div>\r
      <div>\r
        Файл успешно сохранён.\r
        <Progress value={100} status="success" aria-label="Загрузка завершена" />\r
      </div>\r
      <div>\r
        Соединение прервалось на 65%.\r
        <Progress value={65} status="error" aria-label="Ошибка загрузки" />\r
      </div>\r
    </div>\r
  );\r
}\r
`,h={...n(`progress`),title:`Progress`,usage:`Для загрузки или обработки с известным общим объёмом. Если процент посчитать нельзя, используйте Loader.`,primaryProps:[`value`,`max`,`status`,`showPercent`],description:`Индикатор выполненной части работы с известным общим объёмом.`,adapterDescription:`Адаптер использует числовой core, задаёт доступную разметку и точную ширину заполнения, без темы и визуальных состояний.`,logicDescription:(0,c.jsx)(c.Fragment,{children:`Core ограничивает значение диапазоном и возвращает процент и ARIA. Завершение означает достижение max, а не успешность операции.`}),examples:[{id:`value`,title:`Прогресс от 0 до 100%`,description:`Кнопки меняют значение на 10, не выходя за границы. На границе соответствующая кнопка отключается. Это ручной пример: Progress сам не запускает и не отслеживает загрузку.`,demo:(0,c.jsx)(l,{}),code:u},{id:`count`,title:`Количество вместо процентов`,description:`Обработано 3 из 8 документов: value=3, max=8. Нажмите «Обработать следующий документ», чтобы увеличить счётчик. showPercent=false скрывает стандартный процент; подпись задаёт приложение.`,demo:(0,c.jsx)(d,{}),code:f},{id:`status`,title:`Завершение не равно успеху`,description:`100% означает, что объём работы выполнен, но не гарантирует успешный результат. status="success" и status="error" задаются отдельно: сравните обычные 100%, успешное завершение и ошибку на 65%.`,demo:(0,c.jsx)(p,{}),code:m}],notes:[`value и max должны быть конечными числами, max — больше нуля.`,`Значение ограничивается диапазоном [0, max].`,`Процент в подписи округляется, заполнение — нет: 3 из 8 даёт 38% и ширину 37.5%.`,`Если округление скрывает начало или конец загрузки, подпись показывает <1% или >99%.`,`Доступное имя операции задавайте через aria-label или aria-labelledby.`]};function g(){return(0,c.jsx)(r,{component:`progress`,doc:h})}export{g as ProgressPage,h as progressDoc};