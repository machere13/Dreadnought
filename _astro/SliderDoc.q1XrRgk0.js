import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.DY2cLGcz.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{t as a}from"./Slider.DAvBAf9g.js";var o=e(t(),1),s=i();function c(){let[e,t]=(0,o.useState)(25);return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,s.jsxs)(`p`,{role:`status`,children:[`Громкость: `,e,`%`]}),(0,s.jsx)(a,{"aria-label":`Громкость`,value:e,onValueChange:t,tooltip:{formatter:e=>`${e}%`}})]})}var l=`import { useState } from 'react';\r
import { Slider } from '@dreadnought/ui/react';\r
\r
export function SliderVolumeDemo() {\r
  const [value, setValue] = useState(25);\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <p role="status">Громкость: {value}%</p>\r
      <Slider\r
        aria-label="Громкость"\r
        value={value}\r
        onValueChange={setValue}\r
        tooltip={{ formatter: (next) => \`\${next}%\` }}\r
      />\r
    </div>\r
  );\r
}\r
`;function u(){let[e,t]=(0,o.useState)([20,80]);return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,s.jsxs)(`p`,{role:`status`,children:[`Цена: `,e[0],`–`,e[1],` ₽`]}),(0,s.jsx)(a,{range:!0,min:0,max:100,step:5,value:e,onValueChange:t,slotProps:{thumb:[{"aria-label":`Цена от`},{"aria-label":`Цена до`}]},tooltip:{formatter:e=>`${e} ₽`}})]})}var d=`import { useState } from 'react';\r
import { Slider } from '@dreadnought/ui/react';\r
\r
export function SliderRangeDemo() {\r
  const [range, setRange] = useState<[number, number]>([20, 80]);\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <p role="status">\r
        Цена: {range[0]}–{range[1]} ₽\r
      </p>\r
      <Slider\r
        range\r
        min={0}\r
        max={100}\r
        step={5}\r
        value={range}\r
        onValueChange={setRange}\r
        slotProps={{ thumb: [{ 'aria-label': 'Цена от' }, { 'aria-label': 'Цена до' }] }}\r
        tooltip={{ formatter: (next) => \`\${next} ₽\` }}\r
      />\r
    </div>\r
  );\r
}\r
`;function f(){let[e,t]=(0,o.useState)(.4);return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,s.jsxs)(`p`,{role:`status`,children:[`Коэффициент: `,e.toFixed(1)]}),(0,s.jsx)(a,{"aria-label":`Дробное значение`,min:0,max:1,step:.1,value:e,onValueChange:t})]})}var p=`import { useState } from 'react';\r
import { Slider } from '@dreadnought/ui/react';\r
\r
export function SliderStepDemo() {\r
  const [value, setValue] = useState(0.4);\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <p role="status">Коэффициент: {value.toFixed(1)}</p>\r
      <Slider\r
        aria-label="Дробное значение"\r
        min={0}\r
        max={1}\r
        step={0.1}\r
        value={value}\r
        onValueChange={setValue}\r
      />\r
    </div>\r
  );\r
}\r
`,m={0:`Мало`,30:`Средне`,100:`Много`};function h(){let[e,t]=(0,o.useState)(30);return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,s.jsxs)(`p`,{role:`status`,children:[`Уровень: `,m[e],` (`,e,`)`]}),(0,s.jsx)(a,{"aria-label":`Уровень`,step:null,marks:m,value:e,onValueChange:t,tooltip:{formatter:e=>m[e]}})]})}var g=`import { useState } from 'react';\r
import { Slider } from '@dreadnought/ui/react';\r
\r
const marks: Record<number, string> = { 0: 'Мало', 30: 'Средне', 100: 'Много' };\r
\r
export function SliderMarksDemo() {\r
  const [value, setValue] = useState(30);\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <p role="status">\r
        Уровень: {marks[value]} ({value})\r
      </p>\r
      <Slider\r
        aria-label="Уровень"\r
        step={null}\r
        marks={marks}\r
        value={value}\r
        onValueChange={setValue}\r
        tooltip={{ formatter: (next) => marks[next] }}\r
      />\r
    </div>\r
  );\r
}\r
`,_={0:`0`,30:`30`,70:`70`,100:`100`};function v(){let[e,t]=(0,o.useState)([30,70]);return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,s.jsxs)(`p`,{role:`status`,children:[`Вертикальный диапазон: `,e[0],`–`,e[1]]}),(0,s.jsx)(a,{orientation:`vertical`,style:{height:`12rem`},range:!0,step:null,marks:_,value:e,onValueChange:t,slotProps:{thumb:[{"aria-label":`Вертикальный минимум`},{"aria-label":`Вертикальный максимум`}]}})]})}var y=`import { useState } from 'react';\r
import { Slider } from '@dreadnought/ui/react';\r
\r
const marks = { 0: '0', 30: '30', 70: '70', 100: '100' };\r
\r
export function SliderVerticalDemo() {\r
  const [range, setRange] = useState<[number, number]>([30, 70]);\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <p role="status">\r
        Вертикальный диапазон: {range[0]}–{range[1]}\r
      </p>\r
      <Slider\r
        orientation="vertical"\r
        style={{ height: '12rem' }}\r
        range\r
        step={null}\r
        marks={marks}\r
        value={range}\r
        onValueChange={setRange}\r
        slotProps={{\r
          thumb: [\r
            { 'aria-label': 'Вертикальный минимум' },\r
            { 'aria-label': 'Вертикальный максимум' },\r
          ],\r
        }}\r
      />\r
    </div>\r
  );\r
}\r
`;function b(){return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,s.jsx)(`p`,{children:`Недоступное значение: 50`}),(0,s.jsx)(a,{"aria-label":`Недоступное значение`,disabled:!0,defaultValue:50})]})}var x=`import { Slider } from '@dreadnought/ui/react';\r
\r
export function SliderDisabledDemo() {\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <p>Недоступное значение: 50</p>\r
      <Slider aria-label="Недоступное значение" disabled defaultValue={50} />\r
    </div>\r
  );\r
}\r
`,S={...n(`slider`),title:`Slider`,usage:`Для выбора значения или диапазона, когда полезно видеть положение на шкале. Для точного ввода числа с клавиатуры используйте Input с type="number".`,primaryProps:[`value`,`defaultValue`,`onValueChange`,`min`,`max`,`step`,`range`,`tooltip`],description:`Шкала с бегунками для выбора числа или диапазона.`,adapterDescription:`SliderAdapter создаёт шкалу и бегунки без оформления; useSlider управляет шагом, диапазоном, клавиатурой и перетаскиванием.`,examples:[{id:`volume`,title:`Одно значение: громкость`,description:`Измените громкость от 0 до 100%: число над шкалой и подсказка обновятся вместе. value хранится в React, onValueChange принимает новое число. Стрелки меняют его на 1, Home и End выбирают края шкалы.`,demo:(0,s.jsx)(c,{}),code:l},{id:`range`,title:`Диапазон цен`,description:`Два бегунка задают цену от и до в пределах 0–100 ₽ с шагом 5 ₽. range возвращает пару чисел. Бегунки не пересекаются, но могут совпасть. В slotProps.thumb каждому задано своё доступное имя; клавиатура меняет только сфокусированный бегунок.`,demo:(0,s.jsx)(u,{}),code:d},{id:`step`,title:`Дробный шаг`,description:`Коэффициент меняется от 0 до 1 с шагом 0.1. Сфокусируйте бегунок и нажмите стрелку вправо: 0.4 станет 0.5. min, max и step определяют допустимые значения; строка результата показывает принятое число.`,demo:(0,s.jsx)(f,{}),code:p},{id:`marks`,title:`Выбор только по отметкам`,description:`Нажмите «Мало», «Средне» или «Много». step=null разрешает только значения marks: 0, 30 и 100. Стрелки переходят между соседними отметками, а не прибавляют единицу. Подпись и число в результате показывают один и тот же выбор.`,demo:(0,s.jsx)(h,{}),code:g},{id:`vertical`,title:`Вертикальный диапазон`,description:`Минимум расположен снизу, максимум — сверху. Здесь доступны только отметки 0, 30, 70 и 100. ArrowUp увеличивает значение, ArrowDown уменьшает; горизонтальные стрелки не меняют выбор. Высота задана через style.height, подсказки по умолчанию показываются справа.`,demo:(0,s.jsx)(v,{}),code:y},{id:`disabled`,title:`Недоступная шкала`,description:`disabled оставляет значение 50, но блокирует перетаскивание, нажатия и клавиатуру. Бегунок пропускается при обходе Tab. defaultValue задаёт начальное значение без управляемого состояния React.`,demo:(0,s.jsx)(b,{}),code:x}],notes:[`Для диапазона задавайте отдельные имена бегункам через slotProps.thumb.`,`step=null требует хотя бы одну отметку внутри min/max.`,`tooltip=false отключает подсказки, tooltip.placement меняет их сторону.`,`В форме диапазон передаёт два значения с одним name: читайте их через FormData.getAll(name).`,`ref указывает на первый бегунок.`]};function C(){return(0,s.jsx)(r,{component:`slider`,doc:S})}export{C as SliderPage,S as sliderDoc};