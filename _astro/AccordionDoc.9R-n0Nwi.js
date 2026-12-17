import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.CXtsTB8d.js";import{u as i}from"./Documentation.module.B65P84lz.js";import{t as a}from"./jsx-runtime.BzgyUtJl.js";import{t as o}from"./Button.COqypZuO.js";import{t as s}from"./Input.ByrbPZIJ.js";var c=a();function l(){return(0,c.jsxs)(i,{children:[(0,c.jsxs)(i.Item,{value:`connect`,children:[(0,c.jsx)(i.Trigger,{children:`Как подключить компонент?`}),(0,c.jsx)(i.Panel,{children:`Импортируйте готовый компонент из @dreadnought/ui/react.`})]}),(0,c.jsxs)(i.Item,{value:`theme`,children:[(0,c.jsx)(i.Trigger,{children:`Как изменить оформление?`}),(0,c.jsx)(i.Panel,{children:`Задайте значения публичных токенов темы.`})]})]})}var u=`import { Accordion } from '@dreadnought/ui/react';\r
\r
export function AccordionFaqDemo() {\r
  return (\r
    <Accordion>\r
      <Accordion.Item value="connect">\r
        <Accordion.Trigger>Как подключить компонент?</Accordion.Trigger>\r
        <Accordion.Panel>Импортируйте готовый компонент из @dreadnought/ui/react.</Accordion.Panel>\r
      </Accordion.Item>\r
      <Accordion.Item value="theme">\r
        <Accordion.Trigger>Как изменить оформление?</Accordion.Trigger>\r
        <Accordion.Panel>Задайте значения публичных токенов темы.</Accordion.Panel>\r
      </Accordion.Item>\r
    </Accordion>\r
  );\r
}\r
`,d=e(t(),1);function f(){let[e,t]=(0,d.useState)([]);return(0,c.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,c.jsxs)(i,{multiple:!0,value:e,onValueChange:t,children:[(0,c.jsxs)(i.Item,{value:`delivery`,children:[(0,c.jsx)(i.Trigger,{children:`Доставка`}),(0,c.jsx)(i.Panel,{children:`Курьер доставит заказ в течение двух рабочих дней.`})]}),(0,c.jsxs)(i.Item,{value:`payment`,children:[(0,c.jsx)(i.Trigger,{children:`Оплата`}),(0,c.jsx)(i.Panel,{children:`Заказ можно оплатить картой при оформлении.`})]})]}),(0,c.jsx)(`div`,{children:(0,c.jsx)(o,{size:`compact`,variant:`secondary`,onClick:()=>t([]),disabled:e.length===0,children:`Закрыть все разделы`})})]})}var p=`import { useState } from 'react';\r
import { Accordion, Button } from '@dreadnought/ui/react';\r
\r
export function AccordionMultipleDemo() {\r
  const [value, setValue] = useState<string[]>([]);\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <Accordion multiple value={value} onValueChange={setValue}>\r
        <Accordion.Item value="delivery">\r
          <Accordion.Trigger>Доставка</Accordion.Trigger>\r
          <Accordion.Panel>Курьер доставит заказ в течение двух рабочих дней.</Accordion.Panel>\r
        </Accordion.Item>\r
        <Accordion.Item value="payment">\r
          <Accordion.Trigger>Оплата</Accordion.Trigger>\r
          <Accordion.Panel>Заказ можно оплатить картой при оформлении.</Accordion.Panel>\r
        </Accordion.Item>\r
      </Accordion>\r
      <div>\r
        <Button\r
          size="compact"\r
          variant="secondary"\r
          onClick={() => setValue([])}\r
          disabled={value.length === 0}\r
        >\r
          Закрыть все разделы\r
        </Button>\r
      </div>\r
    </div>\r
  );\r
}\r
`;function m(){return(0,c.jsx)(i,{children:[`eager`,`lazy`,`unmount`].map(e=>(0,c.jsxs)(i.Item,{value:e,children:[(0,c.jsx)(i.Trigger,{children:e}),(0,c.jsx)(i.Panel,{mountPolicy:e,children:(0,c.jsx)(s,{"aria-label":`Текст ${e}`,placeholder:`Введите черновик`})})]},e))})}var h=`import { Accordion, Input } from '@dreadnought/ui/react';\r
\r
export function AccordionLifecycleDemo() {\r
  return (\r
    <Accordion>\r
      {(['eager', 'lazy', 'unmount'] as const).map((policy) => (\r
        <Accordion.Item key={policy} value={policy}>\r
          <Accordion.Trigger>{policy}</Accordion.Trigger>\r
          <Accordion.Panel mountPolicy={policy}>\r
            <Input aria-label={\`Текст \${policy}\`} placeholder="Введите черновик" />\r
          </Accordion.Panel>\r
        </Accordion.Item>\r
      ))}\r
    </Accordion>\r
  );\r
}\r
`,g={...n(`accordion`),title:`Accordion`,usage:`Для FAQ и дополнительных пояснений, которые не нужны одновременно. Важные условия и обязательные действия оставляйте видимыми.`,primaryProps:[`multiple`,`value`,`defaultValue`,`onValueChange`,`Accordion.Item.value`,`Accordion.Trigger.disabled`,`Accordion.Panel.mountPolicy`],description:`Раскрывающиеся разделы для FAQ и пояснений. Поддерживает один или несколько открытых пунктов.`,adapterDescription:`Адаптер даёт доступные кнопки и панели без библиотечного оформления или декоративного индикатора.`,logicDescription:`Чистая функция переключает открытый пункт. Для собственного компонента разметку, ARIA и состояние нужно собрать отдельно.`,notes:[`Каждому Item нужны один Trigger и один Panel.`,`Используйте уникальные value и стабильные React keys.`,`Скрытая панель сохраняет оболочку; сохранённое содержимое не приостанавливает эффекты.`,`unmount очищает эффекты и локальное состояние, но не состояние родителя.`],examples:[{id:`faq`,title:`Один открытый раздел`,description:`Откройте вопрос о подключении, затем вопрос об оформлении: первый закроется. Повторное нажатие закрывает текущий раздел. Tab переключает кнопки; Enter и пробел раскрывают выбранный вопрос.`,demo:(0,c.jsx)(l,{}),code:u},{id:`multiple`,title:`Несколько открытых разделов`,description:`Откройте «Доставка» и «Оплата»: оба ответа останутся видимыми. «Закрыть все разделы» очищает управляемый массив value. multiple разрешает независимое раскрытие пунктов.`,demo:(0,c.jsx)(f,{}),code:p},{id:`lifecycle`,title:`Сохранение черновика после закрытия`,description:`Введите текст в lazy, переключитесь на другой раздел и вернитесь: черновик останется. В unmount он сбросится. eager создаёт поле сразу, lazy — при первом открытии; оба сохраняют его после закрытия.`,demo:(0,c.jsx)(m,{}),code:h}]};function _(){return(0,c.jsx)(r,{component:`accordion`,doc:g})}export{_ as AccordionPage,g as accordionDoc};