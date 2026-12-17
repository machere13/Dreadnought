import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.CXtsTB8d.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{t as a}from"./Loader.0Cc4uLtk.js";import{n as o}from"./SelectionMark.BS-7_h0W.js";import{t as s}from"./Button.COqypZuO.js";import{t as c}from"./Input.ByrbPZIJ.js";import{t as l}from"./Card.CFBvW3Mw.js";var u=i(),d=[`small`,`default`,`large`];function f(){return(0,u.jsx)(`div`,{style:{display:`flex`,gap:24,flexWrap:`wrap`,alignItems:`center`},children:d.map(e=>(0,u.jsx)(a,{size:e,label:`Загрузка: ${e}`,showLabel:!0},e))})}var p=`import { Loader } from '@dreadnought/ui/react';\r
\r
const sizes = ['small', 'default', 'large'] as const;\r
\r
export function LoaderSizesDemo() {\r
  return (\r
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>\r
      {sizes.map((size) => (\r
        <Loader key={size} size={size} label={\`Загрузка: \${size}\`} showLabel />\r
      ))}\r
    </div>\r
  );\r
}\r
`,m=e(t(),1);function h(){let[e,t]=(0,m.useState)(!1);return(0,u.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,u.jsx)(s,{style:{justifySelf:`start`},onClick:()=>t(e=>!e),children:e?`Завершить загрузку`:`Начать загрузку`}),(0,u.jsx)(a,{role:`region`,"aria-label":`Данные проекта`,loading:e,delay:200,label:`Загрузка данных`,showLabel:!0,children:(0,u.jsxs)(l,{title:`Данные проекта`,children:[(0,u.jsx)(`p`,{children:`Измените заметку перед загрузкой: после завершения она останется на месте.`}),(0,u.jsx)(c,{"aria-label":`Черновик проекта`,defaultValue:`Заметка`})]})})]})}var g=`import { useState } from 'react';\r
import { Button, Card, Input, Loader } from '@dreadnought/ui/react';\r
\r
export function LoaderOverlayDemo() {\r
  const [loading, setLoading] = useState(false);\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <Button style={{ justifySelf: 'start' }} onClick={() => setLoading((value) => !value)}>\r
        {loading ? 'Завершить загрузку' : 'Начать загрузку'}\r
      </Button>\r
      <Loader\r
        role="region"\r
        aria-label="Данные проекта"\r
        loading={loading}\r
        delay={200}\r
        label="Загрузка данных"\r
        showLabel\r
      >\r
        <Card title="Данные проекта">\r
          <p>Измените заметку перед загрузкой: после завершения она останется на месте.</p>\r
          <Input aria-label="Черновик проекта" defaultValue="Заметка" />\r
        </Card>\r
      </Loader>\r
    </div>\r
  );\r
}\r
`;function _(){return(0,u.jsx)(a,{indicator:(0,u.jsx)(o,{name:`clock`}),label:`Ожидание ответа`,showLabel:!0})}var v=`import { Icon, Loader } from '@dreadnought/ui/react';\r
\r
export function LoaderCustomDemo() {\r
  return <Loader indicator={<Icon name="clock" />} label="Ожидание ответа" showLabel />;\r
}\r
`,y={...n(`loader`),title:`Loader`,usage:`Когда операция выполняется, но её прогресс неизвестен. Если известны выполненный и общий объём, используйте Progress.`,primaryProps:[`loading`,`label`,`children`,`delay`,`size`],description:`Индикатор ожидания: отдельно или поверх содержимого, которое остаётся смонтированным.`,adapterDescription:`Адаптер задаёт aria-busy, доступное имя индикатора и inert для вложенного содержимого, без темы и готового кольца.`,examples:[{id:`loader-sizes`,title:`Отдельный индикатор и размеры`,description:`Без children Loader показывает только индикатор. Сравните small, default и large. loading по умолчанию включён; label задаёт доступное имя, showLabel выводит его рядом с графикой. Эти образцы постоянно активны, настоящей загрузки здесь нет.`,demo:(0,u.jsx)(f,{}),code:p},{id:`loader-overlay`,title:`Загрузка поверх содержимого`,description:`Измените заметку и нажмите «Начать загрузку». Поле заблокируется, через 200 мс появится индикатор. «Завершить загрузку» вернёт доступ к полю, сохранив текст. Быстрая операция не покажет индикатор. Запросы к сети не выполняются.`,demo:(0,u.jsx)(h,{}),code:g},{id:`loader-custom`,title:`Собственная графика ожидания`,description:`indicator заменяет стандартное кольцо любым React-элементом. Здесь использована Icon с именем clock. Доступное имя по-прежнему задаёт label у Loader.`,demo:(0,u.jsx)(_,{}),code:v}],notes:[(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)(`code`,{children:[`delay=`,200]}),` откладывает индикатор на 200 мс, но блокирует контент сразу.`]}),(0,u.jsxs)(u.Fragment,{children:[`Быстрые запросы не показывают индикатор; `,(0,u.jsxs)(`code`,{children:[`delay=`,0]}),` показывает сразу.`]}),(0,u.jsxs)(u.Fragment,{children:[`При `,(0,u.jsx)(`code`,{children:`loading=false`}),` индикатор исчезает и содержимое снова доступно.`]}),(0,u.jsx)(u.Fragment,{children:`Loader не показывает процент выполнения.`}),(0,u.jsx)(u.Fragment,{children:`Полноэкранный прелоадер — способ размещения Loader, не отдельный компонент.`})]};function b(){return(0,u.jsx)(r,{component:`loader`,doc:y})}export{b as LoaderPage,y as loaderDoc};